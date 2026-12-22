DROP TABLE entries;
--> statement-breakpoint
CREATE TABLE daily_state (
  date TEXT PRIMARY KEY,
  completed TEXT NOT NULL DEFAULT '[]',
  added TEXT NOT NULL DEFAULT '[]',
  energy_rating INTEGER,
  updated_at INTEGER NOT NULL
);
