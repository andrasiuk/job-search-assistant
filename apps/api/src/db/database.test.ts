import { existsSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { openDatabase } from "./database.js";

const temporaryDirectories: string[] = [];

afterEach(() => {
  for (const directory of temporaryDirectories.splice(0)) {
    rmSync(directory, { recursive: true, force: true });
  }
});

describe("SQLite infrastructure", () => {
  it("opens an isolated database under the configured data directory", () => {
    const directory = mkdtempSync(join(tmpdir(), "job-search-api-test-"));
    temporaryDirectories.push(directory);
    const database = openDatabase(directory);
    database.close();

    expect(existsSync(join(directory, "job-search-assistant.sqlite"))).toBe(true);
  });
});
