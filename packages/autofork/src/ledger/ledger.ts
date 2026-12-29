import { existsSync, readFileSync, renameSync, writeFileSync } from "node:fs";

import type { Limits } from "@autofork/contract";

import { AutoforkError } from "../failure.ts";
import { DIR } from "../layout.ts";
import { output } from "../platform/action.ts";
import { ledgerPath } from "../platform/env.ts";
import { has, isNumber, isObject, isText, parseJson } from "../platform/json.ts";

const tally = (dir: string) => {
  const file = ledgerPath ?? `${dir}-ledger.json`;
  const month = new Date().toISOString().slice(0, 7);

  if (!existsSync(file)) {
    return { file, month, runs: 0 };
  }

  const saved = parseJson(readFileSync(file, "utf-8"), isObject);

  if (has(saved, "month", isText)) {
    if (saved.month !== month) {
      return { file, month, runs: 0 };
    }

    if (has(saved, "runs", isNumber) && Number.isSafeInteger(saved.runs) && saved.runs >= 0) {
      return { file, month, runs: saved.runs };
    }

    if (has(saved, "rebuilds", Array.isArray)) {
      return { file, month, runs: saved.rebuilds.length };
    }
  }

  throw new AutoforkError(`Cannot read the agent run count in ${file}`);
};

export const startRun = (dir: string) => {
  const { file, month, runs } = tally(dir);
  writeFileSync(`${file}.tmp`, JSON.stringify({ month, runs: runs + 1 }));
  renameSync(`${file}.tmp`, file);
  output({ ledger: "changed" });
};

const nextMonth = () => {
  const next = new Date();

  next.setUTCMonth(next.getUTCMonth() + 1, 1);

  return next.toLocaleDateString("en-US", { month: "short", timeZone: "UTC" });
};

export const shortfall = (
  dir: string,
  limits: Limits,
  count = 1,
): { why: string; full: string } | undefined => {
  const { runs } = tally(dir);

  if (runs + count <= limits.runs) {
    return undefined;
  }

  const some = count === 1 ? "an agent run" : `${count} agent runs`;
  const why = `${some} won't fit in this month's ${limits.runs} (${runs} used)`;
  const raise = `raise "runs" in "limits" in ${DIR}/config.json`;

  const when =
    count > limits.runs
      ? `It needs you to ${raise}.`
      : `It runs ${nextMonth()} 1 (UTC), or ${raise}.`;

  return { why, full: `${why}. ${when}` };
};
