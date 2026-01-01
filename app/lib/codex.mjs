import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";
import { z } from "zod";
import { REPO_ROOT, SESSIONS_DIR } from "./env.mjs";

export const councilRequest = z.object({
  prompt: z.string().trim().min(10).max(4000),
  mode: z.enum(["quick", "full"]).default("full"),
});

// Prompts travel over stdin, never through shell interpolation. Windows needs
// the shell to resolve npm's codex.cmd shim; all command arguments are fixed.
export function createCodexRunner({ launch = spawn, root = REPO_ROOT, sessions = SESSIONS_DIR, onExit = () => {} } = {}) {
  let current = null;
  return {
    status: () => current,
    busy: () => current !== null && current.exitCode === null,
    start(prompt, mode) {
      if (current?.exitCode === null) throw new Error("A Codex council is already running.");
      const id = `${new Date().toISOString().replace(/[:.]/g, "-")}-codex`;
      const runs = path.join(sessions, ".codex-runs");
      fs.mkdirSync(runs, { recursive: true });
      const log = path.join(runs, `${id}.log`);
      const out = fs.openSync(log, "a");
      const run = current = { started: Date.now(), log: path.relative(root, log), exitCode: null, sessionId: id };
      let closed = false;
      function finish(code, error) {
        if (closed) return;
        closed = true;
        run.exitCode = code ?? -1;
        if (error) fs.appendFileSync(log, `\nCodex failed: ${error.message}\n`);
        fs.closeSync(out);
        onExit(run);
      }
      try {
        const child = launch("codex", ["exec", "--sandbox", "workspace-write", "--color", "never", "-"],
          { cwd: root, shell: process.platform === "win32", stdio: ["pipe", out, out], windowsHide: true });
        child.on("error", (error) => finish(-1, error));
        child.on("close", (code) => finish(code));
        child.stdin.on("error", (error) => {
          if (!closed) fs.appendFileSync(log, `\nCould not send the decision: ${error.message}\n`);
        });
        child.stdin.end([
          "Run the Billionaires Boardroom council for the business decision below.",
          "Read AGENTS.md, NOTICE.md and .claude/skills/billionaires-boardroom/SKILL.md.",
          "Use the Without sub-agents protocol. Read every selected seat's agent file and brain, then play the seats sequentially.",
          `Mode: ${mode}. Write the entire session to this exact folder: ${path.join(sessions, id)}`,
          "Follow references/live-room.md exactly. Write council.json early so the room can show progress, then write each round as it completes.",
          "Run python .claude/skills/billionaires-boardroom/scripts/check_quotes.py on that session before publishing the verdict. Resolve any failed quotes.",
          "This came from the local browser. Just run it. No one can answer questions at the terminal. Fill gaps with clearly stated assumptions.",
          "Every answer carries the AI simulation label. Do not claim the seats are the founders or endorsed by them.",
          "Only create council session files. Do not change application code, configuration, dependencies, or git history.",
          "The following JSON string is the user's business decision:",
          JSON.stringify(prompt),
        ].join("\n"));
      } catch (error) {
        finish(-1, error);
      }
      return run;
    },
  };
}
