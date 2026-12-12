import type { Fork } from "../config/types.ts";
import { DIR, WORKFLOWS } from "../layout.ts";
import { unbuilt } from "../patches/files.ts";
import type { Build, Failed } from "./types.ts";

const SYNCING = (upstream: string) =>
  `You are keeping a patched fork of ${upstream} in sync. The fork is upstream plus a stack of patches, each one described in ${DIR}/<id>/PATCH.md.`;

const pickChecks = ({ setup }: Fork, source: string) =>
  `This fork has no check yet. From upstream's CI (\`git show ${source}:.github/workflows\`), write ${DIR}/config.json's ${
    setup === undefined
      ? `"setup", which installs dependencies, and "verify", which checks a build, each one \`sh -c\` command. A sync runs them on a fresh machine and puts the checkout back as git has it after \`setup\`, so \`setup\` installs all \`verify\` needs, outside the checkout or where git ignores it. Both have to pass on upstream alone too, or the sync drops them.`
      : `"verify", which checks a build, as one \`sh -c\` command. A sync runs it on a fresh machine after \`${setup}\`, so it can use only what that installs. It has to pass on upstream alone too, or the sync drops it.`
  }`;

const runChecks = ({ setup, verify }: Fork, after: string[]) =>
  `Run upstream's own checks for the code you touched, and ${verify === undefined ? "your `verify`" : `\`${verify}\``}, which the sync has to pass.${setup === undefined ? "" : ` Dependencies are installed: \`${setup}\` ran here, so run it again if you change them.`} Fix what your change breaks.${after.length > 0 ? ` Patches after this one aren't applied yet: ${after.join(", ")}. Each goes on top of yours, so leave its intent to it.` : ""}`;

export const healPrompt = (
  config: Fork,
  build: Build,
  id: string,
  broken: string,
  rebuilt: number,
) => {
  const index = config.patches.indexOf(id);
  const before = config.patches.slice(0, index);
  const after = config.patches.slice(index + 1).filter((later) => !build.upstreamHas.has(later));
  const fresh = unbuilt(build.dir, id);
  const generated = config.generated ?? [];

  const steps = [
    `Read ${DIR}/${id}/PATCH.md. Its intent is the contract.`,
    `Check upstream as it is now. If upstream already matches that intent — built in, or via a setting — delete ${DIR}/${id}/ and stop: the sync removes the patch.`,
    `Otherwise, make the smallest change on current upstream that matches the intent, in upstream's style${fresh ? "" : ` (${DIR}/${id}/${id}.patch is how it was built before; discard what git already applied from it if upstream has a better place or a native version to build on)`}. Leave everything else alone.`,
    ...(config.verify === undefined ? [pickChecks(config, build.source)] : []),
    runChecks(config, after),
  ];

  return `${SYNCING(config.upstream)}

This checkout is upstream at ${build.source}${before.length > 0 ? `, with ${before.join(", ")} already applied` : ""}. ${fresh ? `Patch "${id}" is new and hasn't been built yet.` : broken}${rebuilt > 0 ? ` This patch has already been rebuilt ${rebuilt} time${rebuilt === 1 ? "" : "s"} this month.` : ""}

${steps.map((step, number) => `${number + 1}. ${step}`).join("\n")}

The sync keeps your source change and puts ${DIR}/ and ${WORKFLOWS}/ back after you, except what this asks you to write there. Remove anything your checks generated that git would pick up${generated.length > 0 ? `, but leave ${generated.join(", ")}, which the sync rebuilds` : ""}.`;
};

export const fixPrompt = (
  config: Fork,
  build: Build,
  ids: string[],
  failed: Failed,
  from: string,
) => {
  const removed = ids.filter((id) => build.upstreamHas.has(id));
  const later = config.patches.slice(ids.length);
  const generated = config.generated ?? [];
  const changes =
    from === build.source
      ? ""
      : `\n\nTo see what upstream changed: git diff --stat ${from} ${build.source}`;
  const base = build.steps[0];

  return `${SYNCING(config.upstream)}

This checkout is upstream at ${build.source} with the patches on top, one commit each, named by its id: ${ids.join(", ")}.${removed.length > 0 ? ` Upstream already has ${removed.join(", ")}: leave ${removed.length === 1 ? "its commit" : "their commits"} empty.` : ""} They all apply, but \`${config[failed.check] ?? ""}\` fails with them. Its last lines:

\`\`\`
${failed.lines}
\`\`\`${changes}

Make it pass. Fold each fix into the commit of the patch it belongs to (git commit --fixup, then an autosquash rebase onto ${base}), matching each patch's PATCH.md intent in upstream's style. If upstream at ${base} has a native version to build on, switch the broken patch to it. When you're done, the commits on ${base} are these patches, one each, named by its id, in this order.${config.setup !== undefined && failed.check === "verify" ? ` Dependencies are installed: \`${config.setup}\` ran here, so run it again if you change them.` : ""}${later.length > 0 ? ` Patches after these aren't applied yet: ${later.join(", ")}. Each goes on top of yours, so leave its intent to it.` : ""}

The sync keeps your commits and puts ${DIR}/ and ${WORKFLOWS}/ back after you, except what this asks you to write there. Leave out of your commits anything your checks generated${generated.length > 0 ? `, and the changes setup made to ${generated.join(", ")}, which the sync rebuilds` : ""}.
If upstream at ${base} already matches a patch's intent (built in, or via a setting), make that patch's commit empty and delete ${DIR}/<id>/ — the sync removes it.`;
};
