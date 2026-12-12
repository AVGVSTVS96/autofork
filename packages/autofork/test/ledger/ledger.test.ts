import { expect, test } from "bun:test";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

import { openLedger, rebuildsOf } from "../../src/ledger/ledger.ts";

const row = (patch: string) => ({
  patch,
  agent: "claude",
  cap: 20,
  cost: 1,
  status: "done",
  at: "",
});

const ledgerWith = (month: string, rebuilds: unknown[]) => {
  const file = path.join(mkdtempSync(path.join(tmpdir(), "ledger-")), "ledger.json");
  writeFileSync(file, JSON.stringify({ month, rebuilds }));
  openLedger(file);
};

test("rebuildsOf counts this month's rebuilds of one patch", () => {
  ledgerWith(new Date().toISOString().slice(0, 7), [row("wave"), row("shout"), row("wave")]);
  expect(rebuildsOf("wave")).toBe(2);
  expect(rebuildsOf("shout")).toBe(1);
  expect(rebuildsOf("idle")).toBe(0);
});

test("rebuildsOf leaves out earlier months", () => {
  ledgerWith("2000-01", [row("wave")]);
  expect(rebuildsOf("wave")).toBe(0);
});
