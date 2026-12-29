import { expect, test } from "bun:test";
import { mkdtempSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { setTimeout as wait } from "node:timers/promises";

import { execute } from "../../src/agent/run.ts";
import { isLimits } from "../../src/config/limits.ts";

test("limits accept zero runs and require positive whole minutes", () => {
  expect(isLimits({ runs: 0, minutes: 1 })).toBe(true);

  for (const limits of [
    { minutes: 0 },
    { minutes: 0.3 },
    { runs: -1 },
    { runs: 0.1 },
    { minutes: 40_000 },
    { month: 10 },
    { rebuild: 20 },
    { rebuilds: 0 },
  ]) {
    expect(isLimits(limits)).toBe(false);
  }
});

test("timeout stops child processes and removes temporary output", async () => {
  const dir = mkdtempSync(path.join(tmpdir(), "agent-"));

  const result = await execute(
    dir,
    "claude",
    "(sleep 0.3; touch leaked) & wait",
    "",
    process.env,
    100,
  );

  expect(result.timedOut).toBe(true);
  expect(result.ok).toBe(false);
  await wait(350);
  expect(existsSync(path.join(dir, "leaked"))).toBe(false);
  expect(existsSync(`${dir}-agent.out`)).toBe(false);
});
