import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

// One row per calendar date (viewer-local YYYY-MM-DD).
// completed / added are JSON arrays of string ids, stored as text.
export const dailyState = sqliteTable("daily_state", {
  date: text("date").primaryKey(),
  completed: text("completed").notNull().default("[]"),
  added: text("added").notNull().default("[]"),
  energyRating: integer("energy_rating"),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});
