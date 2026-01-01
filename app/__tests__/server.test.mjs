import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import net from "node:net";
import http from "node:http";
import { spawn, spawnSync } from "node:child_process";
import { once } from "node:events";
import { fileURLToPath } from "node:url";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

const root = fileURLToPath(new URL("../../", import.meta.url));

it.each(["0.0.0.0", "::", "192.0.2.1"])("refuses to bind to a public address %s", (host) => {
  const result = spawnSync(process.execPath, ["app/server.mjs"], {
    cwd: root, windowsHide: true, encoding: "utf8", timeout: 5000,
    env: { ...process.env, HOST: host },
  });
  expect(result.status).toBe(1);
  expect(result.stderr).toContain("Refusing to start");
});

const runners = ["viewer", "claude", "codex", "api"];

describe.each(runners)("%s HTTP boundary", (runner) => {
  let child;
  let folder;
  let port;
  beforeAll(async () => {
    folder = fs.mkdtempSync(path.join(os.tmpdir(), "bb-server-test-"));
    const reservation = net.createServer();
    reservation.listen(0, "127.0.0.1");
    await once(reservation, "listening");
    port = reservation.address().port;
    await new Promise((resolve) => reservation.close(resolve));
    child = spawn(process.execPath, ["app/server.mjs"], {
      cwd: root, windowsHide: true, stdio: ["ignore", "pipe", "pipe"],
      env: { ...process.env, HOST: "127.0.0.1", PORT: String(port), COUNCIL_RUNNER: runner,
        SESSIONS_DIR: path.join(folder, "sessions"), DATA_DIR: path.join(folder, "data"), ANTHROPIC_API_KEY: "" },
    });
    await new Promise((resolve, reject) => {
      const timeout = setTimeout(() => reject(new Error("Server startup timed out")), 5000);
      child.once("error", (error) => { clearTimeout(timeout); reject(error); });
      child.once("exit", (code) => { clearTimeout(timeout); reject(new Error(`Server exited: ${code}`)); });
      child.stdout.on("data", (chunk) => {
        if (chunk.toString().includes("Billionaires Boardroom on")) { clearTimeout(timeout); resolve(); }
      });
    });
  });
  afterAll(async () => {
    if (child && child.exitCode === null) {
      const closed = once(child, "close");
      child.kill();
      await closed;
    }
    if (folder) fs.rmSync(folder, { recursive: true, force: true });
  });

  function request(url, { method = "GET", headers = {}, body = "" } = {}) {
    return new Promise((resolve, reject) => {
      const req = http.request({ hostname: "127.0.0.1", port, path: url, method, headers }, (res) => {
        let text = "";
        res.setEncoding("utf8");
        res.on("data", (chunk) => { text += chunk; });
        res.on("end", () => resolve({ status: res.statusCode, text }));
      });
      req.on("error", reject);
      req.end(body);
    });
  }

  it("serves the room, seats, sessions and bundled PDF dependencies", async () => {
    expect((await request("/")).text).toContain("Billionaires Boardroom");
    const seats = await request("/api/seats");
    expect(seats.status).toBe(200);
    expect(JSON.parse(seats.text).seats).toHaveLength(7);
    expect(JSON.parse(seats.text).runner).toBe(runner);
    expect(JSON.parse((await request("/api/sessions")).text).sessions).toEqual([]);
    for (const file of ["/pdf.js", "/vendor/jspdf.umd.min.js", ...["SourceSerif4-Regular.ttf", "SourceSerif4-Semibold.ttf", "SourceSerif4-Bold.ttf", "InstrumentSerif-Regular.ttf"].map((name) => `/brand/fonts/${name}`)]) {
      expect((await request(file)).status).toBe(200);
    }
  });

  it("rejects malformed input, cross-origin submissions and non-JSON before starting any council", async () => {
    for (const input of [null, {}, { prompt: 42 }, { prompt: "short" }, { prompt: "x".repeat(4001) }, { prompt: "Should I hire now?", mode: "bad" }]) {
      expect((await request("/api/council", { method: "POST", headers: { "content-type": "application/json", origin: `http://127.0.0.1:${port}` }, body: JSON.stringify(input) })).status).toBe(400);
    }
    expect((await request("/api/council", { method: "POST", headers: { "content-type": "text/plain" }, body: '{}' })).status).toBe(415);
    expect((await request("/api/council", { method: "POST", headers: { "content-type": "application/json", origin: "https://other.invalid" }, body: '{}' })).status).toBe(403);
    expect((await request("/api/council", { method: "POST", headers: { "content-type": "application/json" }, body: '{' })).status).toBe(400);
    expect((await request("/api/council", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ prompt: "x".repeat(100_001) }) })).status).toBe(413);
  });

  it("rejects encoded traversal and malformed URLs without crashing", async () => {
    for (const url of ["/..%2f..%2fpackage.json", "/..%5c..%5cpackage.json", "/%2e%2e%2fpublic-backup/secret.txt"]) {
      expect((await request(url)).status).toBe(404);
    }
    expect((await request("/%zz")).status).toBe(400);
    expect((await request("/", { headers: { host: "[" } })).status).toBe(400);
    expect((await request("/healthz")).status).toBe(200);
  });
});
