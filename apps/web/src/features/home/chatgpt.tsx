import { useAtomSet, useAtomValue } from "@effect/atom-react";
import * as Exit from "effect/Exit";
import type * as Atom from "effect/reactivity/Atom";
import { useState } from "react";

import * as client from "../../lib/api/client.ts";
import { useStarted } from "./started.ts";
import type { Fork } from "./started.ts";

export const ChatGPT = ({ fork, change }: { fork: Fork | null; change: Atom.Atom<string> }) => {
  const finish = useAtomSet(client.chatgptFinish, { mode: "promiseExit" });
  const text = useAtomValue(change);
  const started = useStarted();
  const [copied, setCopied] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (fork === null) {
    return null;
  }

  const { owner, name } = fork;
  const command = `npx autofork chatgpt --repo ${owner}/${name}`;

  const copy = async () => {
    await navigator.clipboard.writeText(command);
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
    }, 1400);
  };

  const start = async () => {
    setBusy(true);
    setError(null);
    const result = await finish({ params: { owner, name }, payload: { change: text } });
    setBusy(false);
    Exit.match(result, {
      onSuccess: started,
      onFailure: (cause) => {
        setError(client.failure(cause));
      },
    });
  };

  return (
    <div className="device">
      <p>
        Run this in a terminal with Node.js and the GitHub CLI signed in. It opens ChatGPT in your
        browser and saves access to this fork’s GitHub Actions secrets.
      </p>
      <button
        type="button"
        className="code"
        onClick={() => {
          void copy();
        }}
      >
        {command}
        <span>{copied ? "Copied" : "Copy"}</span>
      </button>
      <p className="fine">
        Your connected forks share autofork’s limit.{" "}
        <a href="https://chatgpt.com/settings/usage" target="_blank" rel="noreferrer">
          Manage usage in ChatGPT
        </a>
      </p>
      <button
        type="button"
        className="btn primary"
        disabled={busy}
        onClick={() => {
          void start();
        }}
      >
        {busy ? "Starting…" : "I’ve signed in, start the build"}
      </button>
      {error === null ? null : (
        <p className="bad" role="alert">
          {error}
        </p>
      )}
    </div>
  );
};
