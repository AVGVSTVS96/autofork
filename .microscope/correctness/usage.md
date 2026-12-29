# How autofork is used

Judge findings against this, and name a realistic trigger for anything you call blocking.

- **Scale.** A handful of forks, each following one public upstream, each syncing a few times a day at most. Syncs of one fork run one at a time (`concurrency: autofork`).
- **Agent runs.** Git-only syncs use no agent runs.
- **Limits.** Each agent launch counts locally, including failures and timeouts. Dashboard reports never determine whether a run can start.
- **Trust.** Code that `setup`, `verify` or the agent runs already holds every credential in the job, including `contents: write` and the agent's sign-in. Deleting env vars doesn't stop determined code (`/proc/<pid>/environ`); the README says so. A forged ledger report only changes that fork's activity history.
- **Files.** autofork writes `.autofork/config.json` and `.github/workflows/autofork.yml` itself, in one format.
- **Decided trade-offs.** `id-token: write` is on by default so public forks can report agent activity. Answers already given on this PR stand unless a finding brings new evidence.
