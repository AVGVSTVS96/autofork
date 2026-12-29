import { LIMITS, validLimit } from "@autofork/contract";
import type { Limits } from "@autofork/contract";

import { DIR } from "../layout.ts";
import { isObject } from "../platform/json.ts";

export const LIMITS_TAKE_NUMBERS = `"limits" in ${DIR}/config.json takes whole numbers, like ${JSON.stringify(LIMITS)}. Replace "rebuilds" with "runs" and remove "month" and "rebuild". Dollar limits no longer apply`;

export const isLimits = (value: unknown): value is Partial<Limits> | undefined =>
  value === undefined ||
  (isObject(value) &&
    !Array.isArray(value) &&
    Object.entries(value).every(([key, limit]) => validLimit(key, limit)));
