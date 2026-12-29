import { spawn } from "node:child_process";
import { once } from "node:events";
import { closeSync, openSync, readFileSync, rmSync } from "node:fs";

import type { Agent, LedgerClose, LedgerOpen } from "@autofork/contract";

import { usage } from "../chatgpt/oauth.ts";
import { chatgptEnv } from "../chatgpt/session.ts";
import type { Config } from "../config/types.ts";
import { AutoforkError, NoRoomError } from "../failure.ts";
import { shortfall, startRun } from "../ledger/ledger.ts";
import { callSite, reportsToSite } from "../ledger/site.ts";
import { say } from "../platform/action.ts";
import { has, isText, readBody } from "../platform/json.ts";
import { agentCommand, runLabel } from "./command.ts";
import { claudeText, codexText } from "./output.ts";

const readers = {
  claude: claudeText,
  codex: codexText,
};

const openRow = async (row: LedgerOpen) => {
  const opened = await callSite("ledger", row);

  if (opened?.status === 403) {
    const refused = await readBody(opened, (value) => has(value, "error", isText));
    say(`autofork.com didn't record this rebuild: ${refused?.error ?? "refused"}`);

    return { id: undefined, refused: true };
  }

  const answer =
    opened?.status === 201
      ? await readBody(opened, (value) => has(value, "id", isText))
      : undefined;

  return { id: answer?.id, refused: false };
};

export const execute = async (
  dir: string,
  agent: Agent,
  command: string,
  prompt: string,
  env: NodeJS.ProcessEnv,
  timeout: number,
) => {
  const printed = `${dir}-agent.out`;
  const out = openSync(printed, "w");

  try {
    const child = spawn("sh", ["-c", command], {
      cwd: dir,
      env: { ...env, CLAUDE_CODE_ENTRYPOINT: runLabel },
      detached: true,
      stdio: ["pipe", agent === "custom" ? "inherit" : out, "inherit"],
    });

    let timedOut = false;

    const stop = () => {
      if (child.pid !== undefined) {
        try {
          process.kill(-child.pid, "SIGKILL");
        } catch (error) {
          if (!has(error, "code", isText) || error.code !== "ESRCH") {
            throw error;
          }
        }
      }
    };

    process.once("SIGINT", stop);
    process.once("SIGTERM", stop);

    const timer = setTimeout(() => {
      timedOut = true;
      stop();
    }, timeout);

    try {
      child.stdin?.on("error", (error: NodeJS.ErrnoException) => {
        if (error.code !== "EPIPE") {
          say(error.message);
        }
      });
      child.stdin?.end(prompt);
      await once(child, "exit");
      const ok = child.exitCode === 0;

      return { ok: ok && !timedOut, stdout: readFileSync(printed), timedOut };
    } finally {
      clearTimeout(timer);
      process.off("SIGINT", stop);
      process.off("SIGTERM", stop);
    }
  } finally {
    closeSync(out);
    rmSync(printed, { force: true });
  }
};

export const runAgent = async (
  config: Config,
  dir: string,
  what: string,
  prompt: string,
  env: NodeJS.ProcessEnv = process.env,
) => {
  const { limits } = config;
  const short = shortfall(dir, limits);

  if (short !== undefined) {
    throw new NoRoomError(`${what} waits: ${short.full}`, short.why);
  }

  const { agent, command } = agentCommand(config, dir);

  const environment = agent === "codex" ? await chatgptEnv(env, limits.minutes) : env;

  startRun(dir);
  const { id, refused } = await openRow({ patch: what, agent });

  const { ok, stdout, timedOut } = await execute(
    dir,
    agent,
    command,
    prompt,
    environment,
    limits.minutes * 60_000,
  );

  if (timedOut) {
    say(`${what} stopped after ${limits.minutes} minutes`);
  }

  if (agent !== "custom") {
    readers[agent](stdout);
  }

  const status = ok ? "done" : "stopped";

  const answer =
    id === undefined
      ? undefined
      : await callSite("ledger/close", { id, status } satisfies LedgerClose);

  const closed = answer?.ok === true;

  if (reportsToSite && !refused && !closed) {
    say("couldn't report this agent run to autofork.com");
  }

  if (!ok && agent === "codex" && stdout.includes("subscription_sharing_usage_limit_exceeded")) {
    throw new AutoforkError(
      `ChatGPT reached a plan or app limit. Manage usage at ${usage} and rerun the workflow when ready.`,
    );
  }

  return ok;
};
