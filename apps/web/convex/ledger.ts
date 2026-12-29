import { v } from "convex/values";

import type { QueryCtx } from "./_generated/server";
import { internalMutation } from "./_generated/server";

const monthStart = (now = Date.now()) => {
  const date = new Date(now);

  return Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), 1);
};

const PER_RUN = 50;
export const PER_MONTH = 200;
const ENGINE_RETRY_WINDOW = 30_000;

const thisMonth = async (ctx: QueryCtx, repoId: number) =>
  await ctx.db
    .query("rebuilds")
    .withIndex("repoId", (q) => q.eq("repoId", repoId).gte("_creationTime", monthStart()))
    .order("desc")
    .take(PER_MONTH);

export const open = internalMutation({
  args: {
    repoId: v.number(),
    name: v.string(),
    runId: v.number(),
    attempt: v.number(),
    patch: v.string(),
    agent: v.string(),
  },
  handler: async (ctx, row) => {
    const month = await thisMonth(ctx, row.repoId);

    const retried = month.find(
      (rebuild) =>
        rebuild.status === "running" &&
        rebuild.runId === row.runId &&
        (rebuild.attempt ?? 1) === row.attempt &&
        rebuild.patch === row.patch &&
        rebuild._creationTime > Date.now() - ENGINE_RETRY_WINDOW,
    );

    if (retried) {
      return { id: retried._id };
    }

    if (month.length >= PER_MONTH) {
      return { full: `autofork records up to ${PER_MONTH} rebuilds a fork a month` };
    }

    if (
      month.filter(
        (rebuild) => rebuild.runId === row.runId && (rebuild.attempt ?? 1) === row.attempt,
      ).length >= PER_RUN
    ) {
      return { full: `autofork records up to ${PER_RUN} rebuilds a run` };
    }

    return {
      id: await ctx.db.insert("rebuilds", {
        ...row,
        status: "running",
        endedAt: null,
      }),
    };
  },
});

export const close = internalMutation({
  args: {
    repoId: v.number(),
    id: v.string(),
    status: v.union(v.literal("done"), v.literal("stopped")),
  },
  handler: async (ctx, { repoId, id, status }) => {
    const key = ctx.db.normalizeId("rebuilds", id);
    const row = key === null ? null : await ctx.db.get(key);

    if (row === null || row.repoId !== repoId || row.status !== "running") {
      return false;
    }

    await ctx.db.patch(row._id, {
      status,
      endedAt: Date.now(),
    });

    return true;
  },
});

// GitHub ends a job after 6 hours: https://docs.github.com/en/actions/reference/limits
const JOB_TIME_LIMIT = 6 * 3_600_000;

export const expire = internalMutation({
  args: {},
  handler: async (ctx) => {
    const unreported = await ctx.db
      .query("rebuilds")
      .withIndex("status", (q) =>
        q.eq("status", "running").lt("_creationTime", Date.now() - JOB_TIME_LIMIT),
      )
      .take(500);

    await Promise.all(
      unreported.map(async (row) => {
        await ctx.db.patch(row._id, { status: "stopped" });
      }),
    );
  },
});
