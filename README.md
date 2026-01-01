# Billionaires Boardroom

> **AI simulation.** The seven seats are modelled on Indian founders' public work. They are not the people, do not speak for them, and are not affiliated with or endorsed by them. See [NOTICE.md](NOTICE.md).

Bring a hard business decision and seven AI seats argue it out, then hand you a scored verdict. Each seat is a simulation built from one Indian founder's public talks, interviews, podcasts, shareholder letters and writing, and it talks the way that founder does in public, Hinglish included. A Chair runs three rounds (open, debate, vote), scores the options and writes the verdict.

An Indian adaptation of [nateherkai/roast-room](https://github.com/nateherkai/roast-room) by Nate Herk (MIT).

| Seat | Pillar | The question it owns |
|---|---|---|
| Nandan Nilekani | Strategy and scale bets | Is this the right bet for India at scale, and does it ride the public rails or fight them? |
| Kunal Shah | Product and consumer demand | Do Indian customers want this enough to switch, and which slice of India can pay? |
| Deepinder Goyal | Unit economics and execution | Does each order make money at scale, and can you execute faster than anyone else? |
| Shantanu Deshpande | Brand and attention | Why would India notice and remember this, and is it a brand or just a product? |
| Falguni Nayar | Distribution and channels | How does this reach the buyer, and what does each channel cost? |
| Harsh Mariwala | People, family and running without the founder | Who runs this, and can the business work when the founder steps back? |
| Nikhil Kamath | Money and capital | What does this do to cash and risk, and is the money worth taking at this price? |

Seats appear as AI-generated cartoon caricatures. No real photos, no voice clones. Initials avatars are included as a fallback (set `art: "svg"` on a seat in `app/lib/seats.mjs`).

## Use it

Pick the place you already work. The portable Claude chat and ChatGPT packs run in one conversation (quick mode by default: four seats, two rounds). Claude Code and Codex in this repo write live session files.

For the local room, run `npm install` once after cloning or updating. The browser request validator uses Zod; `npm test` uses Vitest. Use Node 24 for installation and development. The room itself supports Node 20+, but the installed Vitest 5 requires Node 22.12 or later in the 22.x line, Node 24.x, or Node 26+.

### Claude Code (full experience: seven parallel seats, live room, PDF)

1. Clone this repo and open it: `claude`
2. Optional, to watch the council around a table: `npm start`, then open http://localhost:4730 (Node 20+). Or run `npm run start:claude` to also type decisions into the room's question box; it runs them through Claude Code on your plan (run `claude` once first and log in).
3. Type `/billionaires-boardroom` and your decision. Add `--quick` for four seats and two rounds. `/billionaires-boardroom ask deepinder ...` asks one seat.

A full council is 21 sub-agent runs, roughly 1M tokens.

### Codex

- In this repo: just ask, for example "put this decision in the Billionaires Boardroom". `AGENTS.md` tells Codex how to run it.
- Anywhere else: copy `dist/codex/billionaires-boardroom/` into your Codex skills folder (see `dist/codex/INSTALL.md`).
- From the local browser: install and sign in to the Codex CLI (`codex login`), then run `npm run start:codex` and open http://localhost:4730. Submit your decision in the question box. This uses your saved Codex CLI authentication, not Claude credits. Codex plays the simulated seats sequentially, writes the same live session files, and checks quotes before the verdict. Browser submissions fill missing details with stated assumptions. Logs are in `sessions/.codex-runs/`. To make `npm start` use Codex too, set `COUNCIL_RUNNER=codex` in your local `.env`.

### Claude (claude.ai)

Download `dist/claude-chat/billionaires-boardroom.zip`, then enable code execution in Claude's Settings > Capabilities, then go to Customize > Skills > + > Create skill > Upload a skill. Start a chat with "Billionaires Boardroom: should I ...".

### ChatGPT

Create a Project or a GPT. Paste `dist/chatgpt/instructions.md` into its instructions, upload the eight files in `dist/chatgpt/knowledge/`, and add the conversation starters from `dist/chatgpt/conversation-starters.md`. Keep a GPT private or share it by link; please do not list it in the GPT Store under a founder's name.

## How the seats are built

Nothing is trained. Each seat is a set of instructions plus a brain of eight markdown files (`.claude/skills/billionaires-boardroom/brains/<slug>/`) distilled from 23 to 34 public sources per founder (about 217K to 261K words each, hosts included). Every quote in a brain carries a source id, is checked word for word against its source, and earnings-call and panel quotes are checked for who actually spoke. During a council, any quote a seat cannot back with its brain is dropped. Each brain's `sources.md` lists its sources and its gaps. The raw transcripts are not published.

## Use and removal

Free and non-commercial. Do not use a seat, a caricature or a founder's name to advertise, sell or endorse anything. If you are one of these founders or represent them and want a seat changed or removed, see [NOTICE.md](NOTICE.md); we remove it within 48 hours.

Not financial, legal or investment advice.

## License

MIT, inherited from the upstream Roast Room. See `LICENSE` and `NOTICE.md`.
