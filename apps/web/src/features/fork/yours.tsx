import { useAtomValue } from "@effect/atom-react";
import * as AsyncResult from "effect/reactivity/AsyncResult";

import type { Fork, Settings } from "../../../shared/api.ts";
import { Live, useActivity } from "../../lib/activity/live.tsx";
import * as client from "../../lib/api/client.ts";
import { ActivityCard } from "./activity-card.tsx";
import { SettingsCard } from "./settings-card.tsx";
import { useEdited } from "./use-edited.ts";

const RunHistory = ({ fork, settings }: { fork: Fork; settings: Settings | null }) => {
  const activity = useActivity([`${fork.owner}/${fork.name}`])?.[0];

  return <ActivityCard activity={activity} settings={settings} fork={fork} />;
};

const Cards = ({ fork }: { fork: Fork }) => {
  const loaded = useAtomValue(client.settings(fork.owner, fork.name));
  const [settings, setSettings] = useEdited(AsyncResult.isSuccess(loaded) ? loaded.value : null);

  return (
    <>
      <RunHistory fork={fork} settings={settings} />
      {AsyncResult.isFailure(loaded) ? (
        <p className="fine bad">{client.failure(loaded.cause)}</p>
      ) : null}
      {settings === null ? null : (
        <SettingsCard fork={fork} settings={settings} onSaved={setSettings} />
      )}
    </>
  );
};

export const Yours = ({ fork }: { fork: Fork }) => (
  <Live>
    <Cards fork={fork} />
  </Live>
);
