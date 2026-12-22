import { defineAction, z, type ActionsModule, type Ctx } from "@hatch/space-sdk";
import { asc, eq } from "drizzle-orm";
import * as schema from "./schema";

const dayShape = z.object({
  date: z.string(),
  completed: z.array(z.string()),
  added: z.array(z.string()),
  energyRating: z.number().int().min(1).max(10).nullable(),
});

type DayShape = z.infer<typeof dayShape>;

function parseIds(raw: string): string[] {
  try {
    const v: unknown = JSON.parse(raw);
    return Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}

function toDay(row: typeof schema.dailyState.$inferSelect): DayShape {
  return {
    date: row.date,
    completed: parseIds(row.completed),
    added: parseIds(row.added),
    energyRating: row.energyRating ?? null,
  };
}

function shiftDate(dateStr: string, days: number): string {
  const d = new Date(`${dateStr}T00:00:00`);
  d.setDate(d.getDate() + days);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${dd}`;
}

function computeStreak(days: DayShape[], today: string): number {
  const active = new Set(days.filter((d) => d.completed.length > 0).map((d) => d.date));
  let cursor = today;
  if (!active.has(cursor)) cursor = shiftDate(cursor, -1);
  let streak = 0;
  while (active.has(cursor)) {
    streak += 1;
    cursor = shiftDate(cursor, -1);
  }
  return streak;
}

const stateResponse = z.object({
  days: z.array(dayShape),
  streak: z.number().int().nonnegative(),
});

async function loadState(
  ctx: Ctx,
  today: string,
): Promise<z.infer<typeof stateResponse>> {
  const db = ctx.db<typeof schema>();
  const rows = await db
    .select()
    .from(schema.dailyState)
    .orderBy(asc(schema.dailyState.date));
  const days = rows.map(toDay);
  return { days, streak: computeStreak(days, today) };
}

async function upsertDay(
  ctx: Ctx,
  date: string,
  patch: Partial<{ completed: string[]; added: string[]; energyRating: number | null }>,
): Promise<void> {
  const db = ctx.db<typeof schema>();
  const existing = await db
    .select()
    .from(schema.dailyState)
    .where(eq(schema.dailyState.date, date))
    .limit(1);
  const row = existing[0];
  const next = {
    completed: patch.completed ?? (row ? parseIds(row.completed) : []),
    added: patch.added ?? (row ? parseIds(row.added) : []),
    energyRating:
      patch.energyRating !== undefined ? patch.energyRating : (row?.energyRating ?? null),
  };
  if (row) {
    await db
      .update(schema.dailyState)
      .set({
        completed: JSON.stringify(next.completed),
        added: JSON.stringify(next.added),
        energyRating: next.energyRating,
        updatedAt: new Date(),
      })
      .where(eq(schema.dailyState.date, date));
  } else {
    await db.insert(schema.dailyState).values({
      date,
      completed: JSON.stringify(next.completed),
      added: JSON.stringify(next.added),
      energyRating: next.energyRating,
    });
  }
}

export const Actions = {
  getState: defineAction({
    description: "Returns all saved daily state (checklist completion, added exercises, energy ratings) plus the current streak.",
    request: z.object({ today: z.string().regex(/^\d{4}-\d{2}-\d{2}$/) }),
    response: stateResponse,
    async handler(ctx, args) {
      return loadState(ctx, args.today);
    },
  }),

  setItemDone: defineAction({
    description: "Marks one checklist item done or not done for a date and returns the refreshed state.",
    request: z.object({
      today: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
      date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
      itemId: z.string().min(1).max(80),
      done: z.boolean(),
    }),
    response: stateResponse,
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const existing = await db
        .select()
        .from(schema.dailyState)
        .where(eq(schema.dailyState.date, args.date))
        .limit(1);
      const current = existing[0] ? parseIds(existing[0].completed) : [];
      const next = args.done
        ? Array.from(new Set([...current, args.itemId]))
        : current.filter((id) => id !== args.itemId);
      await upsertDay(ctx, args.date, { completed: next });
      ctx.invalidateQueries();
      return loadState(ctx, args.today);
    },
  }),

  addExerciseToDay: defineAction({
    description: "Adds an exercise to a day's checklist (from the Exercises tab) and returns the refreshed state.",
    request: z.object({
      today: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
      date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
      exerciseId: z.string().min(1).max(80),
    }),
    response: stateResponse,
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const existing = await db
        .select()
        .from(schema.dailyState)
        .where(eq(schema.dailyState.date, args.date))
        .limit(1);
      const current = existing[0] ? parseIds(existing[0].added) : [];
      const next = Array.from(new Set([...current, args.exerciseId]));
      await upsertDay(ctx, args.date, { added: next });
      ctx.invalidateQueries();
      return loadState(ctx, args.today);
    },
  }),

  removeExerciseFromDay: defineAction({
    description: "Removes an added exercise from a day's checklist and returns the refreshed state.",
    request: z.object({
      today: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
      date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
      exerciseId: z.string().min(1).max(80),
    }),
    response: stateResponse,
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const existing = await db
        .select()
        .from(schema.dailyState)
        .where(eq(schema.dailyState.date, args.date))
        .limit(1);
      const current = existing[0] ? parseIds(existing[0].added) : [];
      await upsertDay(ctx, args.date, {
        added: current.filter((id) => id !== args.exerciseId),
      });
      ctx.invalidateQueries();
      return loadState(ctx, args.today);
    },
  }),

  setEnergyRating: defineAction({
    description: "Saves the 1–10 self-rated energy level for a date and returns the refreshed state.",
    request: z.object({
      today: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
      date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
      rating: z.number().int().min(1).max(10),
    }),
    response: stateResponse,
    async handler(ctx, args) {
      await upsertDay(ctx, args.date, { energyRating: args.rating });
      ctx.invalidateQueries();
      return loadState(ctx, args.today);
    },
  }),
} satisfies ActionsModule;
