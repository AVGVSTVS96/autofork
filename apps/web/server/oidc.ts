import * as Effect from "effect/Effect";
import * as Schedule from "effect/Schedule";
import * as Schema from "effect/Schema";

import { Problem } from "../shared/api.ts";
import { Refused, verifyOidc } from "../shared/oidc.ts";
import * as GitHub from "./github.ts";

const verify = (authorization: string | undefined) =>
  Effect.promise(async () => await verifyOidc(authorization)).pipe(
    Effect.catchDefect((defect) =>
      defect instanceof Refused
        ? Effect.fail(new Problem({ message: defect.message }))
        : Effect.die(defect),
    ),
  );

const hiccups = {
  while: (error: GitHub.GitHubError) =>
    error.status === 0 || error.status >= 500 || GitHub.busy(error),
  schedule: Schedule.exponential("1 second"),
  times: 3,
};

export const chatgptKey = Effect.fn(function* chatgptKey(authorization: string | undefined) {
  const claims = yield* verify(authorization);
  const [owner = "", name = ""] = claims.repository.split("/");

  return yield* GitHub.repoToken(owner, name).pipe(
    Effect.flatMap((token) => GitHub.secretKey(token, owner, name)),
    Effect.retry(hiccups),
  );
});

const CodexAuth = Schema.Union([
  Schema.Struct({ key_id: Schema.NonEmptyString, encrypted_value: Schema.NonEmptyString }),
  Schema.Struct({ tokens: Schema.Struct({ refresh_token: Schema.NonEmptyString }) }),
]);

export const saveCodexAuth = Effect.fn(function* saveCodexAuth(
  authorization: string | undefined,
  body: string,
) {
  const claims = yield* verify(authorization);

  const secret = yield* Schema.decodeUnknownEffect(Schema.fromJsonString(CodexAuth))(body).pipe(
    Effect.mapError(() => new Problem({ message: "that isn't a Codex sign-in" })),
  );

  const [owner = "", name = ""] = claims.repository.split("/");
  yield* GitHub.repoToken(owner, name).pipe(
    Effect.flatMap((token) =>
      "encrypted_value" in secret
        ? GitHub.send(token, "PUT", `/repos/${owner}/${name}/actions/secrets/CODEX_AUTH`, secret)
        : GitHub.setSecret(token, owner, name, "CODEX_AUTH", body),
    ),
    Effect.retry(hiccups),
  );
});

export const workflowToken = Effect.fn(function* workflowToken(authorization: string | undefined) {
  const claims = yield* verify(authorization);
  const [owner = "", name = ""] = claims.repository.split("/");
  const { token } = yield* GitHub.workflowToken(owner, name).pipe(Effect.retry(hiccups));

  return token;
});
