import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

export interface DatabaseHandle {
  close(): void;
}

export function openDatabase(dataDirectory: string): DatabaseHandle {
  mkdirSync(dataDirectory, { recursive: true, mode: 0o700 });
  const filename = join(dataDirectory, "job-search-assistant.sqlite");
  const client = new Database(filename);
  client.pragma("journal_mode = WAL");
  client.pragma("foreign_keys = ON");
  client.pragma("busy_timeout = 5000");

  // Initialize the typed Drizzle connection without defining product tables.
  const orm = drizzle(client);
  void orm;

  return {
    close: () => client.close(),
  };
}
