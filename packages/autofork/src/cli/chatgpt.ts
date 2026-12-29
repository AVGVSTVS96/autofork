import { spawnSync } from "node:child_process";
import { randomUUID } from "node:crypto";
import { once } from "node:events";
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { homedir } from "node:os";
import path from "node:path";

import { authorize, exchange, isAccount, usage } from "../chatgpt/oauth.ts";
import type { Account } from "../chatgpt/oauth.ts";
import { AutoforkError } from "../failure.ts";
import { say } from "../platform/action.ts";
import { origin } from "../platform/github.ts";
import { isFilled, isObject, parseJson } from "../platform/json.ts";
import { openInBrowser, run } from "../platform/process.ts";
import { flag } from "./args.ts";

const save = (file: string, contents: string) => {
  const temporary = `${file}.${randomUUID()}`;
  writeFileSync(temporary, contents, { mode: 0o600, flag: "wx" });
  renameSync(temporary, file);
};

const signIn = async (host: string, account?: Account) => {
  const server = createServer();
  server.listen(0, "127.0.0.1");
  await once(server, "listening");

  try {
    const address = server.address();

    if (!isObject(address)) {
      throw new AutoforkError("Couldn't open the local ChatGPT callback.");
    }

    const local = `127.0.0.1:${address.port}`;
    const redirect = `http://${local}/auth/callback`;
    const attempt = authorize(redirect, host, account);
    const signal = AbortSignal.timeout(600_000);
    server.on("request", (request, response) => {
      response.setHeader("cache-control", "no-store");
      response.setHeader("referrer-policy", "no-referrer");

      if (
        request.method !== "GET" ||
        request.headers.host !== local ||
        request.url?.startsWith("/auth/callback?") !== true
      ) {
        response.writeHead(400).end("Invalid callback.");

        return;
      }

      const params = new URL(request.url, redirect).searchParams;

      if (params.get("state") !== attempt.state) {
        response.writeHead(400).end("Invalid state.");

        return;
      }

      response.end("Return to your terminal to finish signing in. You can close this tab.");
      server.emit("authorized", params);
    });

    const received = once(server, "authorized", { signal });
    say(`Continue with ChatGPT in your browser:\n${attempt.url.href}`);
    openInBrowser(attempt.url.href);
    const args: unknown[] = await received;
    const [params] = args;

    if (params instanceof URLSearchParams) {
      return await exchange(attempt, params);
    }
  } catch (error) {
    if (!(error instanceof Error && error.name === "AbortError")) {
      throw error;
    }
  } finally {
    server.close();
  }

  throw new AutoforkError("ChatGPT sign-in timed out. Run the command again.");
};

export const chatgpt = async (cwd: string, args: string[]) => {
  const repo = args.includes("--repo") ? flag(args, "--repo") : origin(cwd);
  const label = args.includes("--account") ? flag(args, "--account") : "default";

  if (
    !isFilled(repo) ||
    !/^[\w.-]+\/[\w.-]+$/u.test(repo) ||
    !isFilled(label) ||
    !/^[\w-]+$/u.test(label)
  ) {
    throw new AutoforkError("usage: autofork chatgpt --repo owner/repo [--account name]");
  }

  const info = run("gh", ["api", `repos/${repo}`, "--jq", "select(.permissions.admin) | .id"], cwd);
  const id = info.out?.toString().trim();

  if (!info.ok || !id || !/^\d+$/u.test(id)) {
    throw new AutoforkError(`Sign in to gh with admin access to ${repo} first.`);
  }

  const dir = path.join(homedir(), ".config", "autofork");
  mkdirSync(dir, { recursive: true, mode: 0o700 });
  const file = path.join(dir, `chatgpt-${label}.json`);
  const account = existsSync(file) ? parseJson(readFileSync(file, "utf-8"), isAccount) : undefined;

  if (!account && existsSync(file)) {
    throw new AutoforkError(`Can't read the saved ChatGPT registration in ${file}.`);
  }

  const hostFile = path.join(dir, `host-${id}`);

  if (!existsSync(hostFile)) {
    writeFileSync(hostFile, `urn:uuid:${randomUUID()}`, { flag: "wx", mode: 0o600 });
  }

  say(
    `Connecting ${repo}'s GitHub Actions to your ChatGPT plan (${label}). Only continue if you trust this fork and its workflows.`,
  );
  const result = await signIn(readFileSync(hostFile, "utf-8"), account);
  save(file, JSON.stringify(result.account));

  const saved = spawnSync("gh", ["secret", "set", "CODEX_AUTH", "--repo", repo], {
    cwd,
    input: JSON.stringify(result.session),
  });

  if (saved.status !== 0) {
    throw new AutoforkError(
      `gh couldn't save CODEX_AUTH for ${repo}. Check access and sign in again.`,
    );
  }

  say(`${repo} can now use your ChatGPT plan. Manage autofork's usage at ${usage}`);
};
