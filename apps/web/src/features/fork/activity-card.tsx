import type { Fork, Settings } from "../../../shared/api.ts";
import { rebuilding } from "../../lib/activity/live.tsx";
import type { Activity } from "../../lib/activity/live.tsx";
import { Item } from "../../ui/item.tsx";
import { Gauge } from "../../ui/meter.tsx";

const day = (at: number) =>
  new Date(at).toLocaleDateString(undefined, { month: "short", day: "numeric" });

type Rebuild = Activity["rebuilds"][number];

const rebuildState = (row: Rebuild) => {
  if (rebuilding(row)) {
    return "now";
  }

  return row.status === "done" ? "ok" : "bad";
};

const ending = (row: Rebuild) => {
  if (row.status === "stopped") {
    return ["stopped"];
  }

  return row.status === "running" && !rebuilding(row) ? ["never reported"] : [];
};

const duration = (row: Rebuild) => {
  if (row.endedAt === null) {
    return rebuilding(row) ? "Running" : "–";
  }

  const seconds = Math.round((row.endedAt - row.startedAt) / 1000);

  return seconds < 60 ? `${seconds}s` : `${Math.floor(seconds / 60)}m ${seconds % 60}s`;
};

const Rebuilt = ({ row }: { row: Rebuild }) => (
  <Item
    state={rebuildState(row)}
    end={duration(row)}
    detail={
      <p className="why">
        {[row.agent, day(row.startedAt), ...ending(row)].join(" · ")} ·{" "}
        <a href={row.runUrl} target="_blank" rel="noreferrer">
          run
        </a>
      </p>
    }
  >
    {row.patch}
  </Item>
);

const Rebuilds = ({ activity }: { activity: Activity | undefined }) => {
  if (activity === undefined) {
    return <Item state="wait">Loading runs…</Item>;
  }

  return activity.rebuilds.length > 0 ? (
    activity.rebuilds.map((row) => <Rebuilt key={row.id} row={row} />)
  ) : (
    <Item state="wait">No agent runs this month.</Item>
  );
};

const Timer = ({
  activity,
  owner,
  name,
}: {
  activity: Activity | undefined;
  owner: string;
  name: string;
}) =>
  activity?.linked === true ? (
    <p className="fine timer">
      On time: autofork starts a run within a minute of upstream changing.
    </p>
  ) : (
    <p className="fine timer">
      Runs on GitHub&apos;s schedule, which can start hours late.{" "}
      <a href={`/link/${owner}/${name}`}>Run it on time</a>
    </p>
  );

export const ActivityCard = ({
  activity,
  settings,
  fork,
}: {
  activity: Activity | undefined;
  settings: Settings | null;
  fork: Fork;
}) => {
  const limits = settings?.limits;

  return (
    <section className="card activity">
      <div className="run-head">
        <b>This month</b>
      </div>
      {activity !== undefined && limits !== undefined ? (
        <div className="gauges">
          <Gauge
            value={activity.rebuilds.length}
            of={`of ${limits.runs} agent runs`}
            used={activity.rebuilds.length}
            cap={limits.runs}
          />
        </div>
      ) : null}
      <ul className="list">
        <Rebuilds activity={activity} />
      </ul>
      <Timer activity={activity} owner={fork.owner} name={fork.name} />
    </section>
  );
};
