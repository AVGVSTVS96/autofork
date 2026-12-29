import { seal } from "@autofork/contract/secret";

import { AutoforkError } from "../failure.ts";
import { callEndpoint } from "../ledger/site.ts";
import { say } from "../platform/action.ts";
import { chatgptAuth, chatgptUrl } from "../platform/env.ts";
import { has, isFilled, parseJson, readBody } from "../platform/json.ts";
import { isSession, refresh, usage } from "./oauth.ts";
import type { Session } from "./oauth.ts";

const day = 86_400_000;
let session = chatgptAuth === undefined ? undefined : parseJson(chatgptAuth, isSession);

const renew = async (previous: Session) => {
  const response = chatgptUrl === undefined ? undefined : await callEndpoint(chatgptUrl);

  const key =
    response?.ok === true
      ? await readBody(
          response,
          (value) => has(value, "key", isFilled) && has(value, "key_id", isFilled),
        )
      : undefined;

  if (chatgptUrl === undefined || !key || Buffer.from(key.key, "base64").length !== 32) {
    throw new AutoforkError(
      "Can't save renewed ChatGPT access. Link the fork with npx autofork link and check codex-auth-url and id-token: write.",
    );
  }

  const next = await refresh(previous);
  const sealed = seal(JSON.stringify(next), key);
  const first = await callEndpoint(chatgptUrl, sealed);
  const saved = !first || first.status >= 500 ? await callEndpoint(chatgptUrl, sealed) : first;

  if (saved?.ok !== true) {
    throw new AutoforkError(
      "Couldn't save renewed ChatGPT access. Run npx autofork chatgpt again.",
    );
  }

  session = next;
};

let idleFailure: AutoforkError | undefined;

export const renewIdleSession = async () => {
  const age = session ? Date.now() - session.expires_at : 0;

  if (session && age > 14 * day && age < 30 * day) {
    try {
      await renew(session);
    } catch (error) {
      idleFailure =
        error instanceof AutoforkError ? error : new AutoforkError("ChatGPT renewal failed.");
      say(idleFailure.message);
    }
  }
};

export const chatgptEnv = async (env: NodeJS.ProcessEnv, minutes: number) => {
  if (chatgptAuth === undefined) {
    return env;
  }

  if (idleFailure) {
    throw idleFailure;
  }

  if (!session) {
    throw new AutoforkError("Invalid ChatGPT sign-in. Run npx autofork chatgpt again.");
  }

  if (session.expires_at < Date.now() + Math.min(minutes + 2, 55) * 60_000) {
    await renew(session);
  }

  say(`Using ChatGPT plan. Manage usage at ${usage}`);

  if (env.GITHUB_ACTIONS === "true") {
    process.stdout.write(`::add-mask::${session.access_token}\n`);
  }

  return { ...env, AUTOFORK_ACCESS_TOKEN: session.access_token };
};
