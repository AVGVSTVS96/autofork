import { say } from "../platform/action.ts";
import { has, isFilled, isObject, isText } from "../platform/json.ts";

const isList = (value: unknown): value is unknown[] => Array.isArray(value);

const isResult = (value: unknown): value is object =>
  has(value, "type", (type) => type === "result");

const isEvent = <Type extends string>(value: unknown, type: Type): value is Record<"type", Type> =>
  has(value, "type", (found: unknown): found is Type => found === type);

export const claudeText = (out: Buffer) => {
  let parsed: unknown;

  try {
    parsed = JSON.parse(out.toString().trim().split("\n").at(-1) ?? "");
  } catch {
    process.stderr.write(out);

    return;
  }

  const report: unknown = isList(parsed) ? parsed.findLast((message) => isResult(message)) : parsed;

  if (!isObject(report)) {
    return;
  }

  const said = [
    has(report, "result", isText) ? report.result : undefined,
    ...(has(report, "errors", isList) ? report.errors : []),
  ];

  for (const line of said) {
    if (isText(line)) {
      say(line);
    }
  }
};

export const codexText = (out: Buffer) => {
  for (const line of out.toString().split("\n")) {
    let event: unknown;

    try {
      event = JSON.parse(line);
    } catch {
      if (line.trim()) {
        say(line);
      }

      continue;
    }

    const said = isEvent(event, "item.completed")
      ? has(event, "item", (item) => has(item, "text", isText)) && event.item.text
      : has(event, "message", isText) && event.message;

    if (isText(said)) {
      say(said);
    }

    if (
      isEvent(event, "turn.failed") &&
      has(event, "error", (failure) => has(failure, "message", isFilled))
    ) {
      say(event.error.message);
    }
  }
};
