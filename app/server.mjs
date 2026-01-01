import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { createClaudeRunner } from "./lib/claude.mjs";
import { APP_ROOT, env } from "./lib/env.mjs";
import { SEATS } from "./lib/seats.mjs";
import { startCouncil, getSession, subscribe, listSaved, loadSaved, MODELS } from "./lib/council.mjs";
import { usage } from "./lib/anthropic.mjs";
import * as watch from "./lib/watch.mjs";
import { createCodexRunner, councilRequest } from "./lib/codex.mjs";
import { publicFile, readJson, RequestError } from "./lib/http.mjs";
import * as budget from "./lib/budget.mjs";

const PORT = Number(process.env.PORT) || 4730;
const HOST = process.env.HOST || "127.0.0.1";
// This build runs on your own machine only: never expose the room on a public address.
if (!["127.0.0.1", "::1", "localhost"].includes(HOST)) { console.error("Refusing to start: this build runs on your own machine only (no public hosting)."); process.exit(1); }
const PUBLIC = path.join(APP_ROOT, "public");
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp", ".ico": "image/x-icon", ".json": "application/json", ".ttf": "font/ttf", ".txt": "text/plain; charset=utf-8" };

let running = null; // one council at a time (API runner)

// "viewer" (default): the room plays councils that /billionaires-boardroom runs in Claude Code.
// "api": the room can also run councils itself on ANTHROPIC_API_KEY (COUNCIL_RUNNER=api in .env).
// "claude": the browser box hands the decision to Claude Code running headless on this
//   machine (your Claude plan, not API credits); the room plays it like any viewer council.
const RUNNER_RAW = (process.env.COUNCIL_RUNNER || env("COUNCIL_RUNNER") || "viewer").toLowerCase();
const RUNNER = RUNNER_RAW === "api" ? "api" : ["claude", "codex"].includes(RUNNER_RAW) ? RUNNER_RAW : "viewer";
watch.startWatching();
const codex = createCodexRunner({ onExit: (run) => watch.stopIncomplete(run.sessionId, `Codex stopped before finishing the council. See ${run.log}`) });

const claude = createClaudeRunner();

function send(res, code, body, type = "application/json") {
  res.writeHead(code, { "content-type": type, "cache-control": "no-store" });
  res.end(typeof body === "string" ? body : JSON.stringify(body));
}

function sendFile(res, file) {
  file = publicFile(PUBLIC, file);
  if (!file) return send(res, 404, "Not found", "text/plain");
  res.writeHead(200, { "content-type": TYPES[path.extname(file)] || "application/octet-stream", "cache-control": "no-store" });
  fs.createReadStream(file).pipe(res);
}

const server = http.createServer(async (req, res) => {
  try {
    let url;
    let p;
    try {
      url = new URL(req.url, `http://${req.headers.host}`);
      p = decodeURIComponent(url.pathname);
    } catch {
      throw new RequestError(400, "Invalid request URL.");
    }
    if (p === "/healthz") return send(res, 200, "ok", "text/plain");
    const user = "local";
    if (p === "/api/me") return send(res, 200, { email: user, budget: budget.summary() });
    if (p === "/api/seats") return send(res, 200, { seats: SEATS, models: MODELS, runner: RUNNER, hasKey: Boolean(env("ANTHROPIC_API_KEY")) });
    if (p === "/api/usage") return send(res, 200, { ...usage, budget: budget.summary() });
    let decision;
    if (p === "/api/council" && req.method === "POST") {
      const roomOrigin = url.origin;
      if (req.headers.origin && req.headers.origin !== roomOrigin) return send(res, 403, { error: "Submit decisions from this room." });
      if (req.headers["content-type"]?.split(";")[0].trim() !== "application/json") return send(res, 415, { error: "Send the decision as JSON." });
      const parsed = councilRequest.safeParse(await readJson(req));
      if (!parsed.success) {
        return send(res, 400, { error: "Enter a decision of 10 to 4,000 characters and choose quick or full mode." });
      }
      decision = parsed.data;
    }
    if (p === "/api/council" && req.method === "POST" && RUNNER === "codex") {
      if (codex.busy() || watch.runningId()) return send(res, 409, { error: "A council is already in session. Wait for its verdict." });
      const run = codex.start(decision.prompt.replace(/\r/g, ""), decision.mode);
      return send(res, 200, { codex: true, sessionId: run.sessionId });
    }
    if (p === "/api/council" && req.method === "POST" && RUNNER === "claude") {
      if (claude.busy() || watch.runningId()) return send(res, 409, { error: "A council is already in session. Wait for its verdict." });
      claude.start(decision.prompt.replace(/\r/g, ""), decision.mode);
      return send(res, 200, { claude: true });
    }
    if (p === "/api/council" && req.method === "POST") {
      if (RUNNER !== "api") return send(res, 403, { error: "This room is a viewer. Run /billionaires-boardroom in Claude Code, or set COUNCIL_RUNNER=api in .env." });
      if (running && getSession(running)?.status === "running") return send(res, 409, { error: "A council is already in session. Wait for its verdict." });
      const { prompt, mode: m } = decision;
      if (!budget.canStart(m)) {
        const b = budget.summary();
        return send(res, 402, { error: b.paused || !b.canStartQuick
          ? `The room is paused: $${b.spentUsd.toFixed(2)} of the $${b.capUsd} cap is used.`
          : `Only $${b.remainingUsd.toFixed(2)} of the $${b.capUsd} cap is left. That covers a quick council, not a full one.` });
      }
      const s = startCouncil(prompt, m, user);
      running = s.id;
      return send(res, 200, { id: s.id });
    }
    if (p.startsWith("/api/stream/")) {
      const id = p.split("/").pop();
      const s = getSession(id) || watch.getLive(id);
      if (!s) return send(res, 404, { error: "no such session" });
      res.writeHead(200, { "content-type": "text/event-stream", "cache-control": "no-store", connection: "keep-alive" });
      res.write(": connected\n\n");
      const ping = setInterval(() => res.write(": ping\n\n"), 15000);
      res.on("close", () => clearInterval(ping));
      return subscribe(s, res);
    }
    if (p === "/api/sessions") {
      const all = [...listSaved(), ...watch.listLive()].sort((a, b) => (a.id < b.id ? 1 : -1));
      const apiRunning = running && getSession(running)?.status === "running" ? running : null;
      return send(res, 200, { sessions: all, running: apiRunning, live: watch.runningId(), claude: claude.status(), codex: codex.status() });
    }
    if (p.startsWith("/api/sessions/")) {
      const id = p.split("/").pop();
      const x = watch.getLive(id);
      const j = loadSaved(id) || (x && { id, title: x.title, mode: x.mode, status: x.status, events: x.events });
      return j ? send(res, 200, j) : send(res, 404, { error: "not found" });
    }
    // static
    return sendFile(res, path.normalize(path.join(PUBLIC, p === "/" ? "index.html" : p)));
  } catch (e) {
    send(res, e instanceof RequestError ? e.status : e instanceof SyntaxError ? 400 : 500, { error: String(e.message || e) });
  }
});

server.listen(PORT, HOST, () => console.log(`Billionaires Boardroom on http://${HOST === "0.0.0.0" ? "0.0.0.0" : "localhost"}:${PORT} (${RUNNER === "api" ? "viewer + API runner" : RUNNER === "codex" ? "browser box runs Codex" : RUNNER === "claude" ? "browser box runs Claude Code on your plan" : "viewer: run /billionaires-boardroom in Claude Code"}; spend $${budget.spent().toFixed(2)} of $${budget.CAP_USD} cap)`));
