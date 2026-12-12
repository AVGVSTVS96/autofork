import { existsSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";

import type { Fork } from "../config/types.ts";
import { keepPatches } from "../config/write.ts";
import { DIR, patchFile, sourcePaths } from "../layout.ts";
import { gitBytes } from "../platform/git.ts";
import { stepPairs } from "./types.ts";
import type { Build } from "./types.ts";

export const refresh = (target: string, config: Fork, build: Build) => {
  keepPatches(target);
  const pairs = stepPairs(build.steps);

  for (const [index, id] of config.patches.entries()) {
    if (build.upstreamHas.has(id)) {
      continue;
    }
    const pair = pairs[index];
    const diff =
      pair === undefined
        ? Buffer.alloc(0)
        : gitBytes(
            build.dir,
            "diff-tree",
            "-p",
            "--binary",
            "--full-index",
            pair.from,
            pair.to,
            "--",
            ...sourcePaths(config),
          );

    if (diff.length > 0 || existsSync(patchFile(target, id))) {
      writeFileSync(patchFile(target, id), diff);
    }
  }
  for (const id of build.upstreamHas.keys()) {
    rmSync(path.join(target, DIR, id), { recursive: true, force: true });
  }
};
