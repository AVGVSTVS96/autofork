import { expect, test } from "bun:test";
import { appendFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import path from "node:path";

import { file, harness, readJson, stub, write } from "../harness.ts";

const { home, autoforkWith, autofork, sh } = harness();
const bin = path.join(home, "bin");
const env = { HOME: home, PATH: `${bin}:${process.env.PATH}` };

stub(
  bin,
  "gh",
  `case "$*" in
  "api repos/me/one "*) echo 1 ;;
  "api repos/me/two "*) echo 2 ;;
  "secret set CODEX_AUTH --repo me/"*) cat > "$HOME/secret" ;;
  *) exit 1 ;;
esac`,
);

const browser = `node --input-type=module - "$1" <<'JS'
import { writeFileSync } from "node:fs";
const url = new URL(process.argv[2]);
const params = url.searchParams;
writeFileSync(process.env.HOME + "/authorize", url.href);
const back = new URL(params.get("redirect_uri"));
back.searchParams.set("state", "unrelated");
if ((await fetch(back)).status !== 400) process.exit(1);
back.searchParams.set("state", params.get("state"));
back.searchParams.set("code", "test-code");
if (params.get("client_id") === "dynamic_agent_client") back.searchParams.set("client_id", "issued");
if (process.env.DENY) back.searchParams.set("error", "access_denied");
await fetch(back);
JS`;

stub(bin, "xdg-open", browser);

stub(bin, "open", browser);

appendFileSync(
  path.join(home, "fake-api.mjs"),
  `
import { createHash, generateKeyPairSync, sign } from "node:crypto";
const base = globalThis.fetch;
const root = process.env.HOME;
let pair;
const encode = value => Buffer.from(JSON.stringify(value)).toString("base64url");
globalThis.fetch = async (url, init = {}) => {
  const { body, headers } = init;
  if (String(url) === "https://auth.openai.com/.well-known/jwks.json") {
    return Response.json({keys:[{...pair.publicKey.export({format:"jwk"}), kid:"test"}]});
  }
  if (String(url) === "https://auth.openai.com/api/accounts/oauth/token") {
    appendFileSync(root + "/grants", body.get("grant_type") + "\\n");
    if (body.get("resource") !== "https://api.openai.com/v1" || body.get("client_id") !== "issued") return new Response(null, {status:400});
    const data = { access_token:"short-lived", refresh_token:"replacement", expires_in:3600 };
    if (body.get("grant_type") === "refresh_token") {
      if (body.get("refresh_token") !== "original" || body.has("scope")) return new Response(null,{status:400});
      return Response.json(data);
    }
    const params = new URL(readFileSync(root + "/authorize", "utf8")).searchParams;
    if (body.get("code") !== "test-code" || params.get("redirect_uri") !== body.get("redirect_uri") ||
        createHash("sha256").update(body.get("code_verifier")).digest("base64url") !== params.get("code_challenge")) return new Response(null,{status:400});
    pair = generateKeyPairSync("rsa",{modulusLength:2048});
    const claims = {iss:"https://auth.openai.com",aud:"issued",sub:process.env.SUBJECT || "me",nonce:process.env.NONCE || params.get("nonce"),exp:Math.floor(Date.now()/1000)+600};
    const jwt = encode({alg:"RS256",kid:"test"})+"."+encode(claims);
    const signature = sign("sha256",Buffer.from(jwt),pair.privateKey).toString("base64url");
    return Response.json({...data,id_token:jwt+"."+(process.env.BAD_SIGNATURE || signature), scope: process.env.SCOPE || params.get("scope")});
  }
  if (url === "https://site.test/api/chatgpt/auth" && headers.authorization === "Bearer oidc-autofork") {
    if (process.env.NO_KEY) return new Response(null,{status:403});
    if (!body) return Response.json({key_id:"github-key",key:Buffer.alloc(32,7).toString("base64")});
    if (process.env.SAVE_FAILED) return new Response(null, {status:503});
    writeFileSync(root + "/sealed", body);
    return new Response(null,{status:204});
  }
  return base(url,init);
};
`,
);

const login = (repo: string, extra: NodeJS.ProcessEnv = {}) =>
  autoforkWith({ ...env, ...extra }, home, "chatgpt", "--repo", repo);

test("the loopback login validates identity, shares one registration across forks and gives each its own host", () => {
  const result = login("me/one");
  expect(result.ok).toBe(true);
  expect(result.log).not.toContain("short-lived");
  expect(result.log).not.toContain("replacement");
  const first = new URL(file(home, "authorize"));
  expect(first.origin + first.pathname).toBe("https://auth.openai.com/api/accounts/authorize");
  expect(first.searchParams.get("client_id")).toBe("dynamic_agent_client");
  expect(first.searchParams.get("agent_name_hint")).toBe("autofork");
  expect(first.searchParams.get("redirect_uri")).toMatch(
    /^http:\/\/127\.0\.0\.1:\d+\/auth\/callback$/u,
  );
  expect(first.searchParams.get("ext_agent_host_id")).toMatch(/^urn:uuid:/u);
  expect(first.searchParams.get("scope")).toContain("chatgpt.tokens.use.direct");
  expect(readJson(home, "secret")).toMatchObject({
    client_id: "issued",
    access_token: "short-lived",
    refresh_token: "replacement",
  });
  const fileName = ".config/autofork/chatgpt-default.json";
  expect(readJson(home, fileName)).toEqual({ client_id: "issued", subject: "me" });
  expect(statSync(path.join(home, fileName)).mode % 0o1000).toBe(0o600);

  expect(login("me/two").ok).toBe(true);
  const second = new URL(file(home, "authorize")).searchParams;
  expect(second.get("client_id")).toBe("issued");
  expect(second.has("agent_name_hint")).toBe(false);
  expect(second.get("ext_agent_host_id")).not.toBe(first.searchParams.get("ext_agent_host_id"));
  expect(second.get("state")).not.toBe(first.searchParams.get("state"));

  expect(login("me/one").ok).toBe(true);
  expect(new URL(file(home, "authorize")).searchParams.get("ext_agent_host_id")).toBe(
    first.searchParams.get("ext_agent_host_id"),
  );
});

test("a denied grant, missing plan permission, wrong account, nonce or signature never replaces a working secret", () => {
  expect(login("me/one").ok).toBe(true);
  write(home, "secret", "unchanged");
  write(home, "grants", "");
  expect(login("me/one", { DENY: "1" }).ok).toBe(false);
  expect(file(home, "grants")).toBe("");

  for (const extra of [
    { SCOPE: "openid" },
    { SUBJECT: "another" },
    { NONCE: "another" },
    { BAD_SIGNATURE: "bad" },
  ]) {
    expect(login("me/one", extra).ok).toBe(false);
  }

  expect(file(home, "secret")).toBe("unchanged");
});

test("renewal checks GitHub access before rotating, saves ciphertext, and gives only the access token to Codex", () => {
  const mine = path.join(home, "mine");
  const source = path.join(home, "upstream");
  mkdirSync(source);
  sh(source, "git init -q && echo hello > app && git add -A && git commit -qm first");
  sh(home, "git clone -q upstream mine");
  expect(autofork(mine, "init", source, "--verify", "true").ok).toBe(true);
  sh(
    mine,
    "mkdir -p .autofork/greet && echo greet > .autofork/greet/PATCH.md && git add -A && git commit -qm track",
  );
  stub(
    bin,
    "codex",
    `set -e
cat >/dev/null
[ "$AUTOFORK_ACCESS_TOKEN" = short-lived ]
[ -z "$AUTOFORK_CHATGPT$CODEX_AUTH$ACTIONS_ID_TOKEN_REQUEST_TOKEN" ]
[ -f "$HOME/sealed" ]
echo "$*" > "$HOME/args"
echo world >> app`,
  );

  const run = (extra: NodeJS.ProcessEnv) =>
    autoforkWith(
      {
        ...env,
        AUTOFORK_CHATGPT: JSON.stringify({
          client_id: "issued",
          access_token: "expired",
          refresh_token: "original",
          expires_at: Date.now() - 1000,
        }),
        CLAUDE_CODE_OAUTH_TOKEN: "",
        CODEX_AUTH_URL: "https://site.test/api/chatgpt/auth",
        ACTIONS_ID_TOKEN_REQUEST_URL: "https://token.test/?run=1",
        ACTIONS_ID_TOKEN_REQUEST_TOKEN: "oidc",
        AUTOFORK_URL: "https://site.test",
        SITE_LOG: path.join(home, "site"),
        ...extra,
      },
      mine,
      "sync",
    );

  write(home, "grants", "");
  expect(run({ NO_KEY: "1" }).ok).toBe(false);
  expect(file(home, "grants")).toBe("");
  expect(existsSync(path.join(home, "args"))).toBe(false);
  const failed = run({ SAVE_FAILED: "1" });
  expect(failed.ok).toBe(false);
  expect(failed.log).toContain("Couldn't save renewed ChatGPT access");
  expect(file(home, "grants")).toBe("refresh_token\n");
  expect(existsSync(path.join(home, "args"))).toBe(false);
  write(home, "grants", "");

  const result = run({});
  expect(result.ok).toBe(true);
  expect(result.log).toContain("https://chatgpt.com/settings/usage");
  expect(file(home, "grants")).toBe("refresh_token\n");
  expect(readJson(home, "sealed").key_id).toBe("github-key");
  expect(file(home, "sealed")).not.toContain("replacement");
  expect(file(home, "args")).toContain('base_url="https://api.openai.com/v1"');
  expect(file(home, "args")).toContain('env_key="AUTOFORK_ACCESS_TOKEN"');
  expect(file(home, "args")).not.toContain("short-lived");
  expect(file(mine, "app")).toContain("world");
  write(home, "grants", "");
  expect(run({}).output.result).toBe("current");
  expect(file(home, "grants")).toBe("");

  const idle = JSON.stringify({
    client_id: "issued",
    access_token: "expired",
    refresh_token: "original",
    expires_at: Date.now() - 15 * 86_400_000,
  });

  expect(run({ AUTOFORK_CHATGPT: idle }).output.result).toBe("current");
  expect(file(home, "grants")).toBe("refresh_token\n");
});
