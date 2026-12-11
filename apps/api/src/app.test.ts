import pino from "pino";
import { afterEach, describe, expect, it } from "vitest";
import { createServer, type Server } from "node:http";
import { createApp } from "./app.js";

let server: Server | undefined;

async function startServer(logger = pino({ level: "silent" })): Promise<string> {
  const listener = createServer(createApp(logger));
  server = listener;
  await new Promise<void>((resolve) => listener.listen(0, "127.0.0.1", resolve));
  const address = listener.address();
  if (!address || typeof address === "string") throw new Error("Test server did not bind");
  return `http://127.0.0.1:${address.port}`;
}

afterEach(async () => {
  if (!server) return;
  await new Promise<void>((resolve, reject) => {
    server?.close((error) => (error ? reject(error) : resolve()));
  });
  server = undefined;
});

describe("API infrastructure routes", () => {
  it("returns the stable health contract", async () => {
    const baseUrl = await startServer();

    const response = await fetch(`${baseUrl}/health`);
    expect(response.status).toBe(200);
    expect(await response.json()).toMatchObject({ status: "ok", service: "api" });
  });

  it("returns a sanitized not-found response", async () => {
    const baseUrl = await startServer();

    const response = await fetch(`${baseUrl}/not-a-route`);
    expect(response.status).toBe(404);
    expect(await response.json()).toEqual({
      error: { code: "NOT_FOUND", message: "The requested resource was not found." },
    });
  });

  it("omits malformed JSON request content from logs", async () => {
    const messages: string[] = [];
    const logger = pino(
      { level: "error", base: null },
      {
        write(message) {
          messages.push(message);
        },
      },
    );
    const baseUrl = await startServer(logger);
    const marker = "synthetic-request-content";
    const response = await fetch(`${baseUrl}/not-a-route`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: `{"value":"${marker}",`,
    });

    expect(response.status).toBe(500);
    expect(await response.json()).toEqual({
      error: { code: "INTERNAL_ERROR", message: "An unexpected error occurred." },
    });
    expect(messages.length).toBe(1);
    expect(messages.some((message) => message.includes(marker))).toBe(false);
    expect(JSON.parse(messages.join(""))).toEqual({
      level: 50,
      time: expect.any(Number),
      msg: "Request failed",
    });
  });
});
