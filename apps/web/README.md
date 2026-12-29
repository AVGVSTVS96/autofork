# autofork-app

The app behind [autofork.com](https://autofork.com): name an open source repo and the change you want, and get a fork in your GitHub account where an agent builds that change, and it goes back on top of every release.

```
"T3 Code, but always show context usage"
   │
   ├─ GitHub        sign in, the fork is made in your account
   ├─ ChatGPT       run the command locally and approve autofork in ChatGPT
   │  or Claude     Claude Code's sign-in, paste the code back
   │
   └─ your fork     .autofork/<change>/PATCH.md + the autofork workflow
                    the agent builds it in your own GitHub Actions,
                    on your own plan, and rebuilds it when a release breaks it
```

The sign-in goes straight into your fork as an Actions secret (`CLAUDE_CODE_OAUTH_TOKEN` or `CODEX_AUTH`). The app stores no tokens: your GitHub session is an encrypted cookie, and settings are read from your fork. Its Convex database keeps linked forks and public forks' agent run history, which anyone can read. For [Sign in with ChatGPT](https://developers.openai.com/siwc/token-sharing-open-source/sign-in), the local CLI handles the loopback callback and writes the secret with `gh`. The runner refreshes it directly with OpenAI, encrypts the replacement with GitHub’s repository key and sends the ciphertext to the app with GitHub OIDC. The app still accepts older Codex sessions for existing forks.

The engine is [autofork](https://github.com/AVGVSTVS96/autofork), the GitHub Action every fork runs.

## Stack

Effect v4 end to end: one `HttpApi` in `shared/api.ts`, served by `HttpApiBuilder` as a Vercel Function (`api/index.ts`) and called from React through `AtomHttpApi` and `@effect/atom-react`. Vite 8, React 19 with the compiler, TanStack Router.

## Run it

```sh
bun install
bun run dev
```

`.env.local` needs a GitHub App (contents, workflows, actions, secrets and administration write, user authorization on install) and a Convex deployment (`bunx convex dev`):

```
GITHUB_APP_ID=
GITHUB_APP_SLUG=
GITHUB_CLIENT_ID=
GITHUB_CLIENT_SECRET=
GITHUB_PRIVATE_KEY=
SESSION_SECRET=
VITE_CONVEX_URL=
CONVEX_SITE_URL=
AUTOFORK_SERVER_SECRET=
```

The Convex deployment needs `GITHUB_CLIENT_ID`, `GITHUB_PRIVATE_KEY`, `GITHUB_WEBHOOK_SECRET` (the App's webhook secret) and the same `AUTOFORK_SERVER_SECRET`. The App's callback URL is `https://<your site>/api/github/callback`, for both sign-in and installing. The App subscribes to Push events, with its webhook at `https://<your site>/api/github/hook` and that secret.

`vercel.json` sends `/api/ledger`, `/api/ledger/close`, `/api/link` and `/api/github/hook` to autofork.com's Convex deployment: point them at yours. `bun run dev` doesn't apply those rewrites, so locally they're at `<CONVEX_SITE_URL>/ledger` and so on.

## License

MIT
