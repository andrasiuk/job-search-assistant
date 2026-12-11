import { describe, expect, it } from "vitest";
import { loadConfig } from "./config.js";

describe("loadConfig", () => {
  it("uses safe local defaults", () => {
    expect(loadConfig({})).toMatchObject({
      NODE_ENV: "development",
      API_HOST: "127.0.0.1",
      API_PORT: 3000,
      DATA_DIR: "./data",
      LOG_LEVEL: "info",
    });
  });

  it("parses a configured port", () => {
    expect(loadConfig({ API_PORT: "4312" }).API_PORT).toBe(4312);
  });

  it("fails without echoing invalid environment values", () => {
    expect(() => loadConfig({ API_PORT: "not-a-port", API_TOKEN: "private-value" })).toThrow(
      "Invalid environment configuration",
    );
  });
});
