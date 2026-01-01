# Billionaires Boardroom (for Codex and other agents)

A council of seven AI seats, each modelled on the public work of an Indian founder (Nandan Nilekani, Kunal Shah, Deepinder Goyal, Shantanu Deshpande, Falguni Nayar, Harsh Mariwala, Nikhil Kamath), debates one business decision and returns a scored verdict. The seats are simulations, not the people, and are not affiliated with or endorsed by them. Read `NOTICE.md`.

## When the user brings a decision

Run the skill in `.claude/skills/billionaires-boardroom/SKILL.md`. You cannot spawn the seat sub-agents, so use its "Without sub-agents" section: play every seat yourself, one at a time, reading `.claude/agents/council-<seat>.md` and `.claude/skills/billionaires-boardroom/brains/<slug>/` for each. Write the session folder under `sessions/` exactly as `references/live-room.md` describes, so the local room (`npm start`, then http://localhost:4730) can play it. If you would rather stay in one conversation without files, follow `references/single-chat.md`.

For one quick question to one seat: `ask <seat> <question>` (seats: nandan, kunal, deepinder, shantanu, falguni, harsh, nikhil).

## Rules

- Every answer the user sees carries the simulation label. A seat never claims to be the real person.
- Only verbatim quotes with a source id from a seat's brain may be shown as the founder's words. Run `python .claude/skills/billionaires-boardroom/scripts/check_quotes.py <session folder>` before the verdict.
- Decline requests to make a seat or a founder endorse, advertise or sell anything.
- Money in rupees (₹, lakh, crore). The Chair writes plain English: short sentences, no hype, no em dashes.

## Working on the code

- `app/`: the local room (Node 20+ runtime). Run `npm install` before `npm start`; use Node 24 for development and tests.
- If the user asks to set up, start or open the room, do all of it for them: if Node.js or Python 3 is missing, say so and offer to install it, run `npm install`, run `npm start` in the background, and tell them to open http://localhost:4730.
- Never commit `.env` or session transcripts you were not asked to keep.
