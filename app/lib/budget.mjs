import fs from "node:fs";
import path from "node:path";
import { DATA_DIR, env } from "./env.mjs";

// USD per million tokens (Anthropic first-party rates). Cache writes are the
// 5-minute TTL rate (1.25x input). Unknown models are billed at the top tier so
// the ledger over-counts rather than under-counts.
const PRICES = {
  "claude-opus-5-5": { input: 4, output: 20, cacheWrite: 5, cacheRead: 0.2 },
  "claude-sonnet-5-5": { input: 2, output: 10, cacheWrite: 2.5, cacheRead: 0.2 },
  "claude-haiku-5-5": { input: 0.1, output: 0.5, cacheWrite: 0.125, cacheRead: 0.01 },
};
const FALLBACK = { input: 10, output: 50, cacheWrite: 12.5, cacheRead: 1 };

// What a council could cost at most, held back before it starts so the last
// council never runs the total past the cap.
export const RESERVE = { full: 2.5, quick: 1 };

export const CAP_USD = Number(env("BUDGET_USD")) || 20;
const FILE = path.join(DATA_DIR, "spend.json");

let ledger = load();

function load() {
  try {
    return JSON.parse(fs.readFileSync(FILE, "utf8"));
  } catch {
    return { totalUsd: 0, calls: 0, byModel: {}, byUser: {}, councils: {} };
  }
}

function save() {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const tmp = FILE + ".tmp";
  fs.writeFileSync(tmp, JSON.stringify(ledger, null, 1));
  fs.renameSync(tmp, FILE);
}

export function costOf(model, u = {}) {
  const p = PRICES[model] || FALLBACK;
  return (
    ((u.input_tokens || 0) * p.input +
      (u.output_tokens || 0) * p.output +
      (u.cache_creation_input_tokens || 0) * p.cacheWrite +
      (u.cache_read_input_tokens || 0) * p.cacheRead) / 1e6
  );
}

/** Record one API call against the ledger. `tag` is { user, council }. */
export function record(model, usage, tag = {}) {
  const usd = costOf(model, usage);
  ledger.totalUsd += usd;
  ledger.calls += 1;
  ledger.byModel[model] = (ledger.byModel[model] || 0) + usd;
  if (tag.user) ledger.byUser[tag.user] = (ledger.byUser[tag.user] || 0) + usd;
  if (tag.council) ledger.councils[tag.council] = (ledger.councils[tag.council] || 0) + usd;
  save();
  return usd;
}

export const spent = () => ledger.totalUsd;
export const paused = () => ledger.totalUsd >= CAP_USD;

/** Can a new council of this mode start without risking the cap? */
export function canStart(mode) {
  return ledger.totalUsd + (RESERVE[mode] || RESERVE.full) <= CAP_USD;
}

export function summary() {
  return {
    capUsd: CAP_USD,
    spentUsd: Number(ledger.totalUsd.toFixed(4)),
    remainingUsd: Number(Math.max(0, CAP_USD - ledger.totalUsd).toFixed(4)),
    paused: paused(),
    canStartFull: canStart("full"),
    canStartQuick: canStart("quick"),
    calls: ledger.calls,
  };
}
