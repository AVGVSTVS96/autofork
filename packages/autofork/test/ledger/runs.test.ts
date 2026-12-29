import { expect, test } from "bun:test";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

import { configure, file, harness, parse, readJson, stub, write } from "../harness.ts";
import type { JsonObject } from "../harness.ts";

const h = harness();
const { home, sh, autofork, autoforkWith } = h;

const runFork = (name: string, limits?: JsonObject) => {
  const origin = path.join(home, name);
  const mine = path.join(home, `${name}-fork`);
  mkdirSync(origin);
  sh(
    origin,
    "git init -q && echo 'export const app = 1;' > app.js && git add -A && git commit -qm init",
  );
  sh(home, `git clone -q ${origin} ${name}-fork`);
  expect(autofork(mine, "init", origin, "--verify", "true").ok).toBe(true);

  if (limits) {
    configure(mine, { limits }, 0);
  }

  sh(mine, "git add -A && git commit -qm 'track upstream'");

  return mine;
};

const wish = (mine: string, id: string, agent?: string) => {
  mkdirSync(path.join(mine, ".autofork", id), { recursive: true });
  write(mine, `.autofork/${id}/PATCH.md`, `app.js says ${id}.\n`);
  configure(mine, { agent }, 0);
  sh(mine, `git add -A && git commit -qm ${id}`);
};

test("a sync waits before paying for any rebuild when the month has no room for all it needs", () => {
  const mine = runFork("capped", { runs: 2 });
  const ledger = path.join(home, "capped-ledger.json");
  const runs = path.join(home, "capped-runs");
  const month = new Date().toISOString().slice(0, 7);
  const old = { patch: "old", agent: "claude", cap: 20, cost: 3, status: "done", at: "" };
  writeFileSync(ledger, JSON.stringify({ month, rebuilds: [old] }));
  const build = `id=$(grep -o 'Patch "[a-z]*"' | cut -d'"' -f2)\necho $id >> ${runs}\necho "// $id" >> app.js`;
  wish(mine, "one", build);
  wish(mine, "two", build);
  const head = sh(mine, "git rev-parse HEAD");

  const sync = (limits: JsonObject) => {
    configure(mine, { limits }, 0);
    sh(mine, "git diff --quiet || git commit -qam limits");

    return autoforkWith({ AUTOFORK_LEDGER: ledger }, mine, "sync");
  };

  const waiting = autoforkWith({ AUTOFORK_LEDGER: ledger }, mine, "sync");
  expect(waiting.ok).toBe(true);
  expect(waiting.output.result).toBe("waiting");
  expect(waiting.output.limits).toMatch(/^one, two wait: 2 agent runs won't fit/u);
  expect(waiting.log).toMatch(
    /autofork: one, two wait: 2 agent runs won't fit in this month's 2 \(1 used\)\. It runs \w{3} 1 \(UTC\), or raise "runs" in "limits" in \.autofork\/config\.json\.\n$/u,
  );
  expect(existsSync(runs)).toBe(false);
  expect(sh(mine, "git rev-parse HEAD")).toBe(head);

  const never = sync({ runs: 1 });
  expect(never.log).toContain(
    'one, two wait: 2 agent runs won\'t fit in this month\'s 1 (1 used). It needs you to raise "runs" in "limits" in .autofork/config.json.',
  );
  expect(existsSync(runs)).toBe(false);

  writeFileSync(ledger, JSON.stringify({ month: "2000-01", rebuilds: [old] }));
  const built = sync({ runs: 2 });
  expect(built.output).toMatchObject({ result: "synced", ledger: "changed" });
  expect(file(home, "capped-runs")).toBe("one\ntwo\n");
  expect(readJson(home, "capped-ledger.json")).toEqual({ month, runs: 2 });
});

test("Claude reports the run without pricing or fetching site totals", () => {
  const mine = runFork("billed");
  const bin = path.join(home, "billed-bin");
  stub(
    bin,
    "claude",
    `cat > /dev/null
echo "$*" > ${home}/claude-args
env > ${home}/claude-env
echo '// built' >> app.js
echo '{"type":"result","subtype":"success","is_error":false,"result":"built it","total_cost_usd":1.25,"modelUsage":{"claude-opus-5-5":{"inputTokens":10,"outputTokens":20,"cacheReadInputTokens":100,"cacheCreationInputTokens":5,"costUSD":1.2},"claude-haiku-5-5":{"inputTokens":1,"outputTokens":2,"cacheReadInputTokens":0,"cacheCreationInputTokens":0,"costUSD":0.05}}}'`,
  );
  const siteLog = path.join(home, "billed-site.log");

  const site = {
    PATH: `${bin}:${process.env.PATH}`,
    CLAUDE_CODE_OAUTH_TOKEN: "token",
    ACTIONS_ID_TOKEN_REQUEST_URL: "https://token.test/?run=1",
    ACTIONS_ID_TOKEN_REQUEST_TOKEN: "request",
    AUTOFORK_URL: "https://site.test",
    SITE_LOG: siteLog,
  };

  wish(mine, "five");

  const { ok, log } = autoforkWith(
    {
      ...site,
      CLAUDECODE: "1",
      CLAUDE_CODE_ENTRYPOINT: "sdk-cli",
    },
    mine,
    "sync",
  );

  expect(ok).toBe(true);
  expect(log).toContain("built it\n");
  expect(file(home, "claude-args")).toContain(
    "-p --dangerously-skip-permissions --output-format json --tools Bash,Read,Edit,Write,Glob,Grep --strict-mcp-config\n",
  );
  expect(file(home, "claude-env")).not.toContain("ACTIONS_ID_TOKEN_REQUEST");
  expect(file(home, "claude-env")).toContain("CLAUDE_CODE_ENTRYPOINT=autofork\n");

  const calls = file(home, "billed-site.log")
    .trim()
    .split("\n")
    .map((line) => parse(line));

  expect(calls).toEqual([
    {
      method: "POST",
      path: "/api/ledger",
      auth: "Bearer oidc-autofork",
      body: { patch: "five", agent: "claude" },
    },
    {
      method: "POST",
      path: "/api/ledger/close",
      auth: "Bearer oidc-autofork",
      body: {
        id: "row-1",
        status: "done",
      },
    },
  ]);

  wish(mine, "retried");

  const retried = autoforkWith(
    {
      ...site,
      SITE_FAIL_ONCE: "/api/ledger/close",
      CLAUDECODE: "",
      CLAUDE_CODE_ENTRYPOINT: "mine",
    },
    mine,
    "sync",
  );

  expect(retried.log).not.toContain("couldn't report");
  expect(file(home, "claude-env")).toContain("CLAUDE_CODE_ENTRYPOINT=mine\n");
  expect(file(home, "billed-site.log")).toContain(
    '"path":"/api/ledger/close","auth":"Bearer oidc-autofork","body":{"id":"row-1","status":"done"',
  );
});

test("a private fork's rebuild stays in its own tally when autofork.com records public forks only", () => {
  const mine = runFork("private");
  const bin = path.join(home, "private-bin");
  const ledger = path.join(home, "private-ledger.json");
  const siteLog = path.join(home, "private-site.log");
  stub(
    bin,
    "claude",
    `cat > /dev/null
echo '// built' >> app.js
echo '{"type":"result","subtype":"success","is_error":false,"result":"built it","total_cost_usd":0.5}'`,
  );
  wish(mine, "hidden");

  const { ok, log } = autoforkWith(
    {
      PATH: `${bin}:${process.env.PATH}`,
      CLAUDE_CODE_OAUTH_TOKEN: "token",
      ACTIONS_ID_TOKEN_REQUEST_URL: "https://token.test/?run=1",
      ACTIONS_ID_TOKEN_REQUEST_TOKEN: "request",
      AUTOFORK_URL: "https://site.test",
      AUTOFORK_LEDGER: ledger,
      SITE_LOG: siteLog,
      SITE_PRIVATE: "1",
    },
    mine,
    "sync",
  );

  expect(ok).toBe(true);
  expect(log).toContain(
    "autofork.com didn't record this rebuild: autofork.com shows runs on public forks only",
  );
  expect(log).not.toContain("couldn't report");
  expect(file(home, "private-site.log")).not.toContain("/api/ledger/close");
  expect(readJson(home, "private-ledger.json")).toMatchObject({
    runs: 1,
  });
});

test("on GitHub's runners with no agent signed in, a sync follows upstream without a patch that was never built, and stops at one upstream broke, saying what to add", () => {
  const mine = runFork("signed-out");
  const origin = path.join(home, "signed-out");
  const bin = path.join(home, "signed-out-bin");
  stub(
    bin,
    "claude",
    `[ "$1 $2" = "auth status" ] && { printf '{\\n  "loggedIn": false,\\n  "authMethod": "none"\\n}\\n'; exit 1; }
cat > /dev/null
echo run >> ${home}/signed-out-runs
echo 'export const app = "ten";' > app.js`,
  );
  const ledger = path.join(home, "signed-out-ledger.json");

  const runner = (environment: string) =>
    autoforkWith(
      {
        PATH: `${bin}:${process.env.PATH}`,
        CLAUDE_CODE_OAUTH_TOKEN: "",
        CODEX_HOME: path.join(home, "signed-out-codex"),
        RUNNER_ENVIRONMENT: environment,
        AUTOFORK_LEDGER: ledger,
      },
      mine,
      "sync",
    );

  wish(mine, "ten");
  sh(origin, "echo 'export const other = 2;' > other.js && git add -A && git commit -qm other");

  const unbuilt = runner("github-hosted");

  expect(unbuilt.ok).toBe(true);
  expect(unbuilt.log).toContain(
    "autofork: the fork follows upstream without ten until a sync with an agent builds it",
  );
  expect(unbuilt.output.result).toBe("synced");
  expect(file(mine, "other.js")).toBe("export const other = 2;\n");
  expect(existsSync(path.join(home, "signed-out-runs"))).toBe(false);
  expect(runner("github-hosted").output.result).toBe("current");

  const local = runner("self-hosted");

  expect(local.log).toContain("built ten");
  expect(file(mine, "app.js")).toBe('export const app = "ten";\n');
  expect(file(home, "signed-out-runs")).toBe("run\n");

  sh(origin, "echo 'export const app = 3;' > app.js && git commit -qam three");
  const broken = runner("github-hosted");

  expect(broken.ok).toBe(false);
  expect(broken.output.error).toBe(
    "Claude Code isn't signed in, so no agent can run: give the autofork step CLAUDE_CODE_OAUTH_TOKEN (claude setup-token prints one), or CODEX_AUTH for ChatGPT, from the fork's secrets",
  );
  expect(file(home, "signed-out-runs")).toBe("run\n");
  expect(readJson(home, "signed-out-ledger.json").runs).toBe(1);
});

test("Codex returns its message without a session file or price table", () => {
  const mine = runFork("priced");
  const bin = path.join(home, "priced-bin");
  const codexHome = path.join(home, "priced-codex");
  mkdirSync(codexHome);
  write(codexHome, "auth.json", "{}");
  stub(
    bin,
    "codex",
    `cat > /dev/null
echo "$*" > ${home}/codex-args
echo '// built' >> app.js
echo '{"type":"thread.started","thread_id":"thread-9"}'
echo '{"type":"item.completed","item":{"type":"agent_message","text":"built it"}}'
echo '{"type":"turn.completed","usage":{"input_tokens":1000,"cached_input_tokens":400,"cache_write_input_tokens":100,"output_tokens":50}}'`,
  );
  const ledger = path.join(home, "priced-ledger.json");
  wish(mine, "seven");

  const { ok, log } = autoforkWith(
    {
      PATH: `${bin}:${process.env.PATH}`,
      CLAUDE_CODE_OAUTH_TOKEN: "",
      CODEX_HOME: codexHome,
      AUTOFORK_LEDGER: ledger,
    },
    mine,
    "sync",
  );

  expect(ok).toBe(true);
  expect(file(home, "codex-args")).toContain("exec --json");
  expect(log).toContain("built it");
  expect(readJson(home, "priced-ledger.json").runs).toBe(1);
});

test("a failed launch uses a run even when the site is offline", () => {
  const mine = runFork("failure", { runs: 1 });
  wish(mine, "fails", "cat >/dev/null; exit 1");

  const env = {
    AUTOFORK_LEDGER: path.join(home, "failure.json"),
    ACTIONS_ID_TOKEN_REQUEST_URL: "https://token.test/?run=1",
    ACTIONS_ID_TOKEN_REQUEST_TOKEN: "request",
    AUTOFORK_URL: "https://offline.test",
  };

  expect(autoforkWith(env, mine, "sync").ok).toBe(false);
  expect(readJson(home, "failure.json").runs).toBe(1);
  expect(autoforkWith(env, mine, "sync").output.result).toBe("waiting");
});
