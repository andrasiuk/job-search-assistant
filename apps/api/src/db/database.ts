import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

export function openDatabase(dataDirectory: string) {
  mkdirSync(dataDirectory, { recursive: true, mode: 0o700 });
  const filename = join(dataDirectory, "job-search-assistant.sqlite");
  const client = new Database(filename);
  client.pragma("journal_mode = WAL");
  client.pragma("foreign_keys = ON");
  client.pragma("busy_timeout = 5000");

  return {
    client,
    orm: drizzle(client),
    close: () => client.close(),
  };
}
