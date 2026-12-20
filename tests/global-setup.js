import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import database from "../infra/database.js";

const require = createRequire(import.meta.url);
const nextBin = require.resolve("next/dist/bin/next");

const PORT = process.env.TEST_PORT || "3001";
const BASE_URL = `http://localhost:${PORT}`;

async function waitForServer(server, timeoutMs = 30_000) {
  const deadline = Date.now() + timeoutMs;

  while (Date.now() < deadline) {
    if (server.exitCode !== null) {
      throw new Error(`O servidor encerrou com código ${server.exitCode}`);
    }
    try {
      await fetch(BASE_URL);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }

  throw new Error(`O servidor não respondeu em ${timeoutMs} ms`);
}

async function waitForDatabase(timeoutMs = 30_000) {
  const deadline = Date.now() + timeoutMs;
  let lastError;

  while (Date.now() < deadline) {
    try {
      await database.query("SELECT 1;");
      return;
    } catch (error) {
      lastError = error;
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }

  throw new Error(
    `O banco de dados não respondeu em ${timeoutMs} ms: ${lastError?.message}`,
  );
}

export default async function setup({ provide }) {
  await waitForDatabase();

  const server = spawn(process.execPath, [nextBin, "start", "-p", PORT], {
    stdio: ["ignore", "ignore", "inherit"],
  });

  const stopServer = () =>
    new Promise((resolve) => {
      if (server.exitCode !== null || server.signalCode !== null) {
        return resolve();
      }
      server.once("exit", resolve);
      server.kill("SIGTERM");
    });

  try {
    await waitForServer(server);
  } catch (error) {
    await stopServer();
    throw error;
  }

  provide("baseUrl", BASE_URL);

  return stopServer;
}
