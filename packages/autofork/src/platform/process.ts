import { spawn, spawnSync } from "node:child_process";

export const MAX_OUTPUT = 2 ** 30;

export const run = (command: string, args: string[], cwd: string, env?: NodeJS.ProcessEnv) => {
  const result = spawnSync(command, args, { cwd, env, maxBuffer: MAX_OUTPUT });
  const stderr: Buffer | undefined = result.stderr;

  return {
    ok: result.status === 0,
    out: result.stdout,
    err: stderr?.toString().trim() ?? "",
  };
};

export const installed = (bin: string) => run("sh", ["-c", `command -v ${bin}`], ".").ok;

const OPENERS = new Map<string, string>([
  ["darwin", "open"],
  ["win32", "explorer"],
]);

export const openInBrowser = (page: string) => {
  spawn(OPENERS.get(process.platform) ?? "xdg-open", [page], { detached: true, stdio: "ignore" })
    // oxlint-disable-next-line no-empty-function -- the page's address is printed above, so a browser that won't open needs nothing more
    .on("error", () => {})
    .unref();
};
