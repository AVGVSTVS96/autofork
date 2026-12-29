export const EVERY = {
  "5m": "2-59/5 * * * *",
  "15m": "7-59/15 * * * *",
  "1h": "17 * * * *",
  "1d": "17 6 * * *",
} as const;

export type Every = keyof typeof EVERY;

export const isEvery = (value: string): value is Every => Object.hasOwn(EVERY, value);

export const LIMITS = { runs: 10, minutes: 30 } as const;

export interface Limits {
  readonly runs: number;
  readonly minutes: number;
}

export const validLimit = (key: string, value: unknown): value is number =>
  typeof value === "number" &&
  Number.isSafeInteger(value) &&
  ((key === "runs" && value >= 0) ||
    (key === "minutes" && value >= 1 && value <= Math.floor(2_147_483_647 / 60_000)));
