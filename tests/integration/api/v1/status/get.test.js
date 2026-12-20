import { describe, expect, inject, test } from "vitest";
import database from "../../../../../infra/database.js";

const baseUrl = inject("baseUrl");

describe("GET /api/v1/status", () => {
  test("retorna 200 com a data atual e os dados do banco", async () => {
    const response = await fetch(`${baseUrl}/api/v1/status`);
    expect(response.status).toBe(200);

    const body = await response.json();

    const updatedAt = new Date(body.updated_at);
    expect(body.updated_at).toBe(updatedAt.toISOString());
    expect(Math.abs(Date.now() - updatedAt.getTime())).toBeLessThan(10_000);

    const versionResult = await database.query("SHOW server_version;");
    expect(body.dependencies.database.version).toBe(
      versionResult.rows[0].server_version,
    );
    expect(body.dependencies.database.version).toMatch(/^19\./);

    const maxConnectionsResult = await database.query("SHOW max_connections;");
    expect(body.dependencies.database.max_connections).toBe(
      Number(maxConnectionsResult.rows[0].max_connections),
    );

    expect(body.dependencies.database.opened_connections).toBe(1);
  });
});

describe("GET /api/v1/status sem asserções", () => {
  test("acessa a rota sem verificar nada", async () => {
    await fetch(`${baseUrl}/api/v1/status`);
  });
});
