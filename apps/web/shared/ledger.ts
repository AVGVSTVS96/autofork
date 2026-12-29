import type { LedgerClose, LedgerOpen, LinkAsk } from "@autofork/contract";
import * as Option from "effect/Option";
import * as Schema from "effect/Schema";

const RepoPart = Schema.String.check(Schema.isPattern(/^(?!\.\.?$)[\w.-]+$/u));

const Open: Schema.Codec<LedgerOpen, LedgerOpen> = Schema.Struct({
  patch: Schema.String,
  agent: Schema.Literals(["claude", "codex", "custom"]),
});

const Close: Schema.Codec<LedgerClose, LedgerClose> = Schema.Struct({
  id: Schema.String,
  status: Schema.Literals(["done", "stopped"]),
});

const Link: Schema.Codec<LinkAsk, LinkAsk> = Schema.Struct({ owner: RepoPart, name: RepoPart });

const decode =
  <A>(schema: Schema.Codec<A, A>) =>
  async (request: Request) =>
    Option.getOrUndefined(Schema.decodeUnknownOption(schema)(await request.json()));

export const readLedgerOpen = decode(Open);

export const readLedgerClose = decode(Close);

export const readLinkAsk = decode(Link);
