// Smoke test: one Chair setup call and one seat card, no full council.
import { SEATS, systemFor, parseCard, checkQuotes } from "../lib/seats.mjs";
import * as ai from "../lib/anthropic.mjs";
import { MODELS } from "../lib/council.mjs";

const sys = systemFor("deepinder");
console.log("deepinder system chars:", sys[0].text.length);

const t0 = Date.now();
const card = await ai.stream({
  model: MODELS.seat, system: sys, maxTokens: 900,
  messages: [{ role: "user", content: `BILLIONAIRES BOARDROOM COUNCIL, ROUND 1 OF 3: OPENING POSITION
You hold the DEEPINDER seat. THE BRIEF: A ₹18 lakh/month hair-oil brand (60% marketplaces, 32% margin after GST) wants to raise price from ₹499 to ₹649. Options: (A) raise everywhere now, (B) raise on own site only, (C) keep ₹499.
Answer under 200 words in this shape:
SEAT: DEEPINDER
STANCE: ...
OPTION SCORES: A n/10 · B n/10 · C n/10
PILLAR SCORE: n/10
CONFIDENCE: n/5
RUIN RISK: none | possible | likely
DOOR: one-way | two-way
THE CALL: one sentence.
WHY: 1. with a framework and source id, e.g. (framework, AG-S002)` }],
});
console.log(`seat card in ${((Date.now() - t0) / 1000).toFixed(1)}s\n`, card);
console.log(parseCard(card, ["A", "B", "C"]));
console.log(checkQuotes("deepinder", card));
console.log(ai.usage);
