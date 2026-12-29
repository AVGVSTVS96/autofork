<a href="https://autofork.com"><picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/AVGVSTVS96/autofork/main/brand/readme/header-dark.png">
<img alt="autofork: Customized forks that maintain themselves." src="https://raw.githubusercontent.com/AVGVSTVS96/autofork/main/brand/readme/header-light.png">
</picture></a>

Personal forks of open-source apps that auto-track upstream. Each change you make is saved in plain words, in a `PATCH.md`. On every upstream release your changes go back on top, and when one no longer applies, an agent rebuilds it from what you wrote, in your fork's own GitHub Actions, on your Claude or ChatGPT plan.

Fork something at [autofork.com](https://autofork.com), or from a terminal:

```sh
npx autofork fork pingdotgg/t3code
```

That forks the repo, clones it, adds the autofork workflow and removes the workflows it copied from upstream, which would run in your fork too. Set `CLAUDE_CODE_OAUTH_TOKEN` first (`claude setup-token` prints one) and it adds that secret too; otherwise it prints how to add a Claude or ChatGPT sign-in. Already have a fork? Run `npx autofork init` inside it, with upstream's `owner/repo` if it isn't a GitHub fork.

When upstream has a README.md, the fork also gets a patch, `.autofork/fork-readme`, that's only a `PATCH.md`: the first sync with an agent builds it into one line under your README's title saying it's a personal fork that updates itself with autofork, and syncs before that follow upstream without it. To drop it, delete the line and the folder.

## Sign in with ChatGPT

Run `npx autofork chatgpt --repo owner/repo` on the computer with your browser, with the GitHub CLI signed in. Approve autofork’s use of your ChatGPT plan. Only connect forks whose workflows and code you trust. The command saves a separate session in each fork’s `CODEX_AUTH` secret. For a fork you set up from the CLI, run [`npx autofork link`](#on-time) in the checkout so the workflow can renew access.

Set autofork’s limit and credit access in [ChatGPT settings → Usage](https://chatgpt.com/settings/usage). Forks connected from the same computer share that limit. Use `--account work` for a separate account or workspace. The CLI saves the registration and fork identifiers under `~/.config/autofork`. It keeps no local access or refresh tokens.

Existing Codex sign-ins still work. To switch to autofork’s own limit, run the command above once per fork after upgrading the action. Run it again if access expires. To disconnect a fork, delete its `CODEX_AUTH` secret. To revoke the whole registration, disconnect autofork in ChatGPT settings.

## Agents

```sh
npx skills add AVGVSTVS96/autofork
```

Your agent then knows how to fork a repo and keep its changes as patches.

## Patches

Each change you keep is a folder in `.autofork/`:

```
.autofork/context-usage/
├── PATCH.md              the intent (what you want and why)
└── context-usage.patch   the diff
```

Change the code, write the `PATCH.md`, and save the diff:

```sh
npx autofork save context-usage
```

Or just write the `PATCH.md` and push. The workflow has an agent build it.

Patches go on in the alphabetical order of their folder names, each on top of the ones before it. A patch the others need, like one that makes a package split out of a monorepo build on its own, needs a name that sorts first, like `0-standalone`.

A `PATCH.md` is plain prose: the intent — what you want and why, not how it's built or where it goes in the code. Every sentence should still hold after upstream rewrites that code, so an agent can rebuild it on whatever upstream looks like next. For example:

```md
Always show each thread's context window.
```

## Updates

When upstream publishes a release, the workflow rebuilds your fork on it. Patches that still apply go in with git. When one doesn't, an agent rebuilds it from its `PATCH.md`, starting from what git could still apply. When your `setup` or `verify` command fails with the patches, and upstream didn't break it on its own, an agent fixes the patches. Once `verify` passes, the result is pushed as a signed commit.

When upstream matches a patch's intent — built in, or via a setting — autofork removes `.autofork/<id>/` and opens an issue on your fork. The fork takes upstream's version, and the agent isn't called for that patch again. If you want your own version back, revert the commit or add a `PATCH.md` saying how yours differs from upstream's.

A patch git still applies cleanly is only checked against upstream line for line. The agent checks whether upstream matches a patch's intent when it heals or fixes a patch. To have it check now, delete `<id>.patch` and the next sync rebuilds the patch from its `PATCH.md`.

The agent only runs when a patch is new or a release breaks one, a release makes `setup` or `verify` fail, or upstream changes a workflow your fork keeps. A check that fails at random costs a run too, so it should give the same answer every time. Between releases, the workflow's scheduled check is git only and ends in seconds. When the autofork step fails, runs out of time or is cancelled, it opens an issue on your fork saying why, and the next sync that goes through closes it. A rebuild that fails or runs out of time isn't retried until upstream or your fork changes, even when autofork.com starts the run; re-running the failed run while nothing has landed on the branch since, or starting the workflow by hand (Run workflow), retries it.

Commit straight to your fork and the workflow leaves it alone until upstream moves. A rebuild would drop changes no patch holds, so then it stops once and lists them: save them as a patch and push, and the next run syncs.

`.github/workflows/` is your fork's own, and the rest of `.github/` syncs like any other code: a change your fork makes there is a patch, like any other. When upstream changes a workflow your fork keeps a copy of, the sync's agent brings over what your copy needs and keeps what it does differently. Pushing that takes a token that can push workflow files, which a workflow's own GitHub token can't. Forks made on autofork.com get one from [autofork's GitHub app](https://github.com/apps/autofork-app). For a fork you set up yourself, install the app on it and give the autofork step `workflow-token-url: https://autofork.com/api/github/token` and the workflow `id-token: write`. Code the sync runs (setup, verify, the agent) can reach that token too, so it can push workflow files as well as code ([#10](https://github.com/AVGVSTVS96/autofork/issues/10)). Without one, autofork opens an issue instead, so you can bring the change over or delete your copy.

To follow a channel like nightlies, put its tag pattern in `follow`, like `"v*-nightly.*"`. The fork then moves to the newest release whose tag matches. To follow a branch instead, set `"follow": "main"`. The fork then moves to the newest commit on it whose checks passed, or the newest commit with `"green": false`.

An app that updates itself, like a desktop app, updates from upstream's releases until the fork publishes its own. The skill's [release steps](https://github.com/AVGVSTVS96/autofork/blob/main/skills/autofork/releases.md) set that up once: a release workflow that runs after each sync, the updater pointed at the fork, and builds signed so they can update without upstream's keys or certificates. [My T3 Code fork](https://github.com/AVGVSTVS96/t3code/releases) works this way.

## Agent limits

Each fork sets its own limits in `.autofork/config.json`. These are the defaults:

```json
"limits": { "runs": 10, "minutes": 30 }
```

Each agent launch counts toward `runs` for the UTC calendar month, including failed attempts. Each session stops after `minutes`. Use whole numbers and at least one minute. Set `runs` to zero to disable the agent. Git can still sync changes that apply cleanly. If a sync needs more runs than remain, it waits until the first of next month or until you raise the limit.

The action keeps its count in the fork's GitHub Actions cache. Clearing or losing that cache resets the count. Local runs have a separate count per checkout. Public forks with `id-token: write` also show agent activity on autofork.com. Anyone can see the patch name, agent, status, times and link to the workflow. Private forks keep their activity local.

**Upgrading from dollar limits:** rename `rebuilds` to `runs`, remove `month` and `rebuild`, and optionally set `minutes`. This version no longer estimates costs or passes a dollar cap to Claude. Run and time limits cannot guarantee a spending limit. If you use an API key, check your provider's billing controls before upgrading.

Code that `setup`, `verify` or the agent runs can reach the run's GitHub sign-in like the job's other tokens ([#10](https://github.com/AVGVSTVS96/autofork/issues/10)). If a cloud account (AWS, Google Cloud, Azure) trusts GitHub sign-ins from your fork, remove `id-token: write` or scope that trust to other workflows.

## On time

GitHub runs the workflow on its `cron` line, but its scheduled runs can start hours late. A workflow `fork` or `init` writes checks every 15 minutes, or hourly on a private repo (or when `gh` can't tell), unless you pick another with `--every 5m|15m|1h|1d`; an existing `autofork.yml` keeps its own. Runs are free on public repos, and a fork of a public repo is public; on a private repo each run bills Actions minutes. To have your fork synced within a minute of upstream changing:

```sh
npx autofork link
```

It opens autofork.com, where you sign in with GitHub and add autofork's GitHub app to the fork. autofork.com then checks upstream every minute and starts the fork's workflow when it changes. GitHub's schedule stays on as the backup. To unlink, remove the app from the fork. With the app on, code the sync runs can also push workflow files, as above.

## Config

`.autofork/config.json`:

```json
{
  "upstream": "pingdotgg/t3code",
  "follow": "releases",
  "setup": "pnpm install --no-frozen-lockfile --ignore-scripts",
  "generated": ["pnpm-lock.yaml"],
  "verify": "pnpm --filter @t3tools/web typecheck"
}
```

| key         |                                                                                                                                                                                                                                                                                                                                               |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `upstream`  | `owner/repo`, or any git URL                                                                                                                                                                                                                                                                                                                  |
| `follow`    | `releases` (the release GitHub marks as upstream's latest, or its newest version tag when it has no GitHub releases), a channel (a tag pattern like `v*-nightly.*`: the newest release whose tag matches) or a branch. Default: `releases`, or the default branch if upstream has no releases                                                 |
| `setup`     | the command that installs dependencies in the rebuild, like `pnpm install --no-frozen-lockfile`. It runs before `verify` and the agent                                                                                                                                                                                                        |
| `generated` | files `setup` writes, like lockfiles. They're left out of patches and rebuilt by `setup` once the patches are in, so they never conflict. They need your own `setup`                                                                                                                                                                          |
| `verify`    | the command that checks a build. Without one, the next agent that builds or heals a patch picks it from upstream's CI, with `setup` too if there's none, and saves them in `picked`                                                                                                                                                           |
| `picked`    | the `setup` and `verify` an agent picked. They work like yours, except that when one fails on upstream alone, the sync drops them and goes on, and the next agent that builds or heals a patch picks again. Your own `setup` or `verify` replaces the pick of the same name, and once `verify` is yours, a picked `setup` counts as yours too |
| `agent`     | the command that rebuilds a patch, prompt on stdin. Default: Claude Code, with only its shell and file tools and no MCP servers, when `CLAUDE_CODE_OAUTH_TOKEN` is set, otherwise Codex, without your Codex config or ChatGPT apps, when it's signed in through [Sign in with ChatGPT](#sign-in-with-chatgpt) or a local Codex session        |
| `green`     | when following a branch, `false` takes upstream's newest commit even when its checks failed                                                                                                                                                                                                                                                   |
| `limits`    | Monthly agent runs and minutes per session. See [Agent limits](#agent-limits).                                                                                                                                                                                                                                                                |

`.github/workflows/autofork.yml` is yours too: change how often it checks on its `cron` line, and set up the tools `setup` and `verify` need (Node, Bun, Rust) before the autofork step, with your package manager's cache on so `setup` is quick. The action takes `heal: false` to apply what still fits without calling the agent, if you want rebuilds on one schedule and heals on another. With Codex, its `codex-auth-url`, which `init` and `fork` write, saves a refreshed sign-in back to the secret once the fork is [linked](#on-time); like reporting agent activity, that needs the workflow's `id-token: write`.

## Commands

`npx autofork --help` lists them: `fork`, `init`, `save`, `status`, `sync` and `link`.

## Roadmap

autofork keeps forks current today. The agent behind it is meant to grow into automatic maintenance of any codebase, and autofork is its first packaging: set up in one step, with an app to see and manage your forks and their agent runs.

**What we're building next**

- An option to re-check every change against what you asked for on each new release, not only when a release breaks it.
- A first install of a fork's app on a Mac that needs no developer certificate from you.

## History

- **May 2026:** [pi-patcher](https://github.com/AVGVSTVS96/pi-patcher) keeps patches to the [pi](https://github.com/earendil-works/pi) coding agent working across updates. Proof of concept.
- **June:** [PATCH.md](https://patchmd.vercel.app), the format.
- **July:** [herdr](https://github.com/AVGVSTVS96/herdr), the first fork rebuilt from patches. Proof of concept.
- **October:** forks of [Claude Code's plugins](https://github.com/AVGVSTVS96/claude-plugins-official), [Buzz](https://github.com/AVGVSTVS96/buzz) and [T3 Code](https://github.com/AVGVSTVS96/t3code), in daily use.
- **October:** autofork.

## Contributing

See [CONTRIBUTING.md](https://github.com/AVGVSTVS96/autofork/blob/main/CONTRIBUTING.md).

## License

MIT
