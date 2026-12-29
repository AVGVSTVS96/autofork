import { createHash, randomBytes } from "node:crypto";

import * as Effect from "effect/Effect";
import * as Option from "effect/Option";
import * as Schema from "effect/Schema";

import { Problem } from "../shared/api.ts";

const post = <A, I>(
  url: string,
  body: Readonly<Record<string, string | number>>,
  schema: Schema.Codec<A, I>,
) =>
  Effect.tryPromise({
    try: async () => {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "user-agent": "autofork",
        },
        body: JSON.stringify(body),
      });

      const text = await response.text();

      return {
        status: response.status,
        answer: Schema.decodeUnknownOption(Schema.fromJsonString(schema))(text),
      };
    },
    catch: () =>
      new Problem({ message: `Couldn't reach ${new URL(url).host}. Try again in a moment.` }),
  });

const CLAUDE_CODE_SETUP_TOKEN = {
  client: "9d1c250a-e61b-44d9-88ed-5944d1962f5e",
  authorize: "https://claude.com/cai/oauth/authorize",
  token: "https://platform.claude.com/v1/oauth/token",
  redirect: "https://platform.claude.com/oauth/code/callback",
  scope: "user:inference",
  year: 31_536_000,
};

const base64url = (bytes: Buffer) => bytes.toString("base64url");

export const claudeStart = () => {
  const verifier = base64url(randomBytes(32));
  const state = base64url(randomBytes(32));
  const url = new URL(CLAUDE_CODE_SETUP_TOKEN.authorize);
  url.search = new URLSearchParams({
    code: "true",
    client_id: CLAUDE_CODE_SETUP_TOKEN.client,
    response_type: "code",
    redirect_uri: CLAUDE_CODE_SETUP_TOKEN.redirect,
    scope: CLAUDE_CODE_SETUP_TOKEN.scope,
    code_challenge: base64url(createHash("sha256").update(verifier).digest()),
    code_challenge_method: "S256",
    state,
  }).toString();

  return { url: url.toString(), verifier, state };
};

const ClaudeToken = Schema.Struct({ access_token: Schema.NonEmptyString });

export const claudeToken = Effect.fn(function* claudeToken(
  pasted: string,
  expected: { readonly verifier: string; readonly state: string },
) {
  const [code = "", state] = pasted.trim().split("#");

  if (code === "" || state !== expected.state) {
    return yield* new Problem({
      message:
        "That isn't the code from this sign-in. Copy the whole code from Claude's page and paste it again.",
    });
  }

  const { status, answer } = yield* post(
    CLAUDE_CODE_SETUP_TOKEN.token,
    {
      grant_type: "authorization_code",
      code,
      state,
      redirect_uri: CLAUDE_CODE_SETUP_TOKEN.redirect,
      client_id: CLAUDE_CODE_SETUP_TOKEN.client,
      code_verifier: expected.verifier,
      expires_in: CLAUDE_CODE_SETUP_TOKEN.year,
    },
    ClaudeToken,
  );

  if (status !== 200 && status !== 400 && status !== 401) {
    return yield* new Problem({
      message: `Claude's sign-in answered ${status}. Try again in a minute.`,
    });
  }

  if (status !== 200 || Option.isNone(answer)) {
    return yield* new Problem({
      message:
        "Claude didn't accept that code. Codes work once and expire quickly, so sign in again for a new one.",
    });
  }

  return answer.value.access_token;
});
