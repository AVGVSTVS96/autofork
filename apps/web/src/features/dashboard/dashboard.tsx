import { useAtomRefresh, useAtomValue } from "@effect/atom-react";
import { getRouteApi, Link } from "@tanstack/react-router";
import * as AsyncResult from "effect/reactivity/AsyncResult";

import type { MyFork } from "../../../shared/api.ts";
import { Live, rebuilding, useActivity } from "../../lib/activity/live.tsx";
import type { Activity } from "../../lib/activity/live.tsx";
import * as client from "../../lib/api/client.ts";
import { repoIcon } from "../../lib/repos/known.ts";
import { Gauge, Meter } from "../../ui/meter.tsx";
import { Nav } from "../../ui/nav.tsx";
import { Retry } from "../../ui/retry.tsx";

const route = getRouteApi("/forks");

const schedule = (fork: MyFork, activity: Activity | undefined) => {
  if (fork.private) {
    return "private: autofork.com shows runs for public forks";
  }

  if (activity === undefined) {
    return "";
  }

  return activity.linked ? "on time" : "GitHub's schedule";
};

const Row = ({ fork, activity }: { fork: MyFork; activity: Activity | undefined }) => {
  const { limits } = fork.settings;
  const running = activity?.rebuilds.some(rebuilding);

  return (
    <li className="dash-row">
      <Link
        to="/$owner/$name"
        params={{ owner: fork.owner, name: fork.name }}
        search={{}}
        className="dash-name"
      >
        <img
          src={
            fork.upstream === null
              ? `https://github.com/${fork.owner}.png?size=40`
              : repoIcon(fork.upstream)
          }
          alt=""
        />
        <span>
          <b>
            {fork.owner}/{fork.name}
          </b>
          <small>
            {schedule(fork, activity)}
            {running === true ? " · rebuilding now" : ""}
          </small>
        </span>
      </Link>
      <span className="gauges dash-activity">
        <Gauge
          value={activity ? activity.rebuilds.length : "–"}
          of={`of ${limits.runs} agent runs`}
          used={activity?.rebuilds.length ?? 0}
          cap={limits.runs}
        />
      </span>
    </li>
  );
};

const Forks = () => {
  const mine = useAtomValue(client.mine);
  const retry = useAtomRefresh(client.mine);

  const activity = useActivity(
    AsyncResult.isSuccess(mine)
      ? mine.value.filter((fork) => !fork.private).map((fork) => `${fork.owner}/${fork.name}`)
      : [],
  );

  if (AsyncResult.isFailure(mine)) {
    return <Retry className="note" message={client.failure(mine.cause)} onRetry={retry} />;
  }

  if (!AsyncResult.isSuccess(mine)) {
    return <p className="note wait">Loading your forks…</p>;
  }

  if (mine.value.length === 0) {
    return (
      <p className="note">Forks you make on autofork show up here, along with their agent runs.</p>
    );
  }

  const activityOf = (fork: MyFork) =>
    activity?.find((row) => row.name === `${fork.owner}/${fork.name}`.toLowerCase());

  return (
    <ul className="card list dash">
      {mine.value.map((fork) => (
        <Row key={fork.repoId} fork={fork} activity={activityOf(fork)} />
      ))}
    </ul>
  );
};

const PREVIEW = [
  { name: 62, rebuilds: 45 },
  { name: 48, rebuilds: 20 },
];

const SignedOut = () => (
  <section className="card gate">
    <ul className="list dash" aria-hidden="true">
      {PREVIEW.map((row) => (
        <li key={row.name} className="dash-row">
          <span className="dash-name">
            <i className="sk face" />
            <i className="sk" style={{ width: `${row.name}%` }} />
          </span>
          <span className="gauges dash-activity">
            <Meter used={row.rebuilds} cap={100} />
          </span>
        </li>
      ))}
    </ul>
    <div className="gate-cta">
      <p>See your forks and their latest agent runs.</p>
      <a className="btn primary" href="/api/github/start?back=/forks">
        Sign in with GitHub
      </a>
    </div>
  </section>
);

export const Dashboard = () => {
  const me = useAtomValue(client.me);
  const signedOut = AsyncResult.isSuccess(me) && me.value === null;
  const { error } = route.useSearch();

  return (
    <div className="page bare">
      <Nav />
      <main className="fork">
        <header className="fork-head">
          <h1>Your forks</h1>
        </header>
        {error === undefined ? null : <p className="bad">{error}</p>}
        {signedOut ? (
          <SignedOut />
        ) : (
          <Live>
            <Forks />
          </Live>
        )}
      </main>
    </div>
  );
};
