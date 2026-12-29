import { createHash, randomBytes } from "node:crypto";

import { createRemoteJWKSet, jwtVerify } from "jose";

import { AutoforkError } from "../failure.ts";
import { has, isFilled, isNumber, readBody } from "../platform/json.ts";

const issuer = "https://auth.openai.com";
export const resource = "https://api.openai.com/v1";
export const usage = "https://chatgpt.com/settings/usage";
const keys = createRemoteJWKSet(new URL("/.well-known/jwks.json", issuer));
const register = "dynamic_agent_client";
const permission = "chatgpt.tokens.use.direct";
const random = () => randomBytes(32).toString("base64url");

export interface Account {
  client_id: string;
  subject: string;
}

export const isAccount = (value: unknown): value is Account =>
  has(value, "client_id", isFilled) &&
  value.client_id !== register &&
  has(value, "subject", isFilled);

export const authorize = (redirect: string, host: string, account?: Account) => {
  const state = random();
  const nonce = random();
  const verifier = random();
  const url = new URL("/api/accounts/authorize", issuer);
  url.search = new URLSearchParams({
    ...(account
      ? { client_id: account.client_id }
      : { client_id: register, agent_name_hint: "autofork" }),
    ext_agent_host_id: host,
    response_type: "code",
    redirect_uri: redirect,
    scope: `openid profile email offline_access resource.invoke ${permission}`,
    resource,
    state,
    nonce,
    code_challenge_method: "S256",
    code_challenge: createHash("sha256").update(verifier).digest("base64url"),
  }).toString();

  return { url, state, nonce, verifier, redirect, account };
};

export interface Session {
  client_id: string;
  access_token: string;
  refresh_token: string;
  expires_at: number;
}

export const isSession = (value: unknown): value is Session =>
  has(value, "client_id", isFilled) &&
  value.client_id !== register &&
  has(value, "access_token", isFilled) &&
  has(value, "refresh_token", isFilled) &&
  has(value, "expires_at", isNumber);

const tokens = async (client: string, grant: Record<string, string>) => {
  const response = await fetch(`${issuer}/api/accounts/oauth/token`, {
    method: "POST",
    body: new URLSearchParams({ client_id: client, resource, ...grant }),
    redirect: "error",
    signal: AbortSignal.timeout(15_000),
  }).catch(() => null);

  if (!response || response.status >= 500 || response.status === 429) {
    throw new AutoforkError("ChatGPT sign-in is unavailable. Try again later.");
  }

  const data = await readBody(response, (value) => has(value, "access_token", isFilled));

  if (
    !response.ok ||
    !data ||
    !has(data, "refresh_token", isFilled) ||
    !has(data, "expires_in", isNumber) ||
    data.expires_in <= 0
  ) {
    throw new AutoforkError("ChatGPT couldn't renew access. Run npx autofork chatgpt again.");
  }

  if (
    (grant.grant_type === "authorization_code" || Object.hasOwn(data, "scope")) &&
    (!has(data, "scope", isFilled) || !data.scope.split(/\s+/u).includes(permission))
  ) {
    throw new AutoforkError(
      `Allow autofork to use your ChatGPT plan, then sign in again. Manage usage at ${usage}`,
    );
  }

  return {
    session: {
      client_id: client,
      access_token: data.access_token,
      refresh_token: data.refresh_token,
      expires_at: Date.now() + data.expires_in * 1000,
    },
    identity: has(data, "id_token", isFilled) ? data.id_token : undefined,
  };
};

export const exchange = async (attempt: ReturnType<typeof authorize>, params: URLSearchParams) => {
  const { account, redirect, state, verifier, nonce } = attempt;
  const code = params.get("code");
  const client = params.get("client_id") ?? account?.client_id;

  if (
    params.get("state") !== state ||
    params.has("error") ||
    !isFilled(code) ||
    !isFilled(client) ||
    client === register ||
    (account && account.client_id !== client)
  ) {
    throw new AutoforkError("ChatGPT sign-in was cancelled or didn't match this request.");
  }

  const { session, identity } = await tokens(client, {
    grant_type: "authorization_code",
    code,
    code_verifier: verifier,
    redirect_uri: redirect,
  });

  const verified = await jwtVerify(identity ?? "", keys, {
    issuer,
    audience: client,
    algorithms: ["RS256"],
    requiredClaims: ["exp", "sub", "nonce"],
  }).catch(() => null);

  if (
    !verified ||
    verified.payload.nonce !== nonce ||
    !isFilled(verified.payload.sub) ||
    (account && verified.payload.sub !== account.subject)
  ) {
    throw new AutoforkError(
      "Couldn't verify this ChatGPT account. To add a different one, use --account <name>.",
    );
  }

  return { session, account: { client_id: client, subject: verified.payload.sub } };
};

export const refresh = async (session: Session) => {
  const result = await tokens(session.client_id, {
    grant_type: "refresh_token",
    refresh_token: session.refresh_token,
  });

  return result.session;
};
