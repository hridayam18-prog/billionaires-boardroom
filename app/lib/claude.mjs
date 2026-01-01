import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";
import { REPO_ROOT, SESSIONS_DIR } from "./env.mjs";

export function createClaudeRunner({ launch = spawn, root = REPO_ROOT, sessions = SESSIONS_DIR } = {}) {
  let current = null;
  return {
    status: () => current,
    busy: () => current !== null && current.exitCode === null,
    start(prompt, mode) {
      if (current?.exitCode === null) throw new Error("A Claude council is already running.");
      const runs = path.join(sessions, ".claude-runs");
      fs.mkdirSync(runs, { recursive: true });
      const log = path.join(runs, `${new Date().toISOString().replace(/[:.]/g, "-")}.log`);
      const out = fs.openSync(log, "a");
      const run = current = { started: Date.now(), log: path.relative(root, log), exitCode: null };
      let closed = false;
      function finish(code, error) {
        if (closed) return;
        closed = true;
        run.exitCode = code ?? -1;
        if (error) fs.appendFileSync(log, `\nClaude failed: ${error.message}\n`);
        fs.closeSync(out);
      }
      const tools = ["Read", "Write", "Edit", "Glob", "Grep", "Agent", "Task",
        "Bash(python .claude/skills/billionaires-boardroom/scripts/check_quotes.py:*)",
        "Bash(python3 .claude/skills/billionaires-boardroom/scripts/check_quotes.py:*)"].join(",");
      try {
        // Only fixed arguments reach the Windows shell; the decision is stdin data.
        const child = launch("claude", ["-p", "--permission-mode", "acceptEdits", "--allowedTools",
          process.platform === "win32" ? `"${tools}"` : tools],
        { cwd: root, shell: process.platform === "win32", stdio: ["pipe", out, out], windowsHide: true });
        child.on("error", (error) => finish(-1, error));
        child.on("close", (code) => finish(code));
        child.stdin.on("error", (error) => {
          if (!closed) fs.appendFileSync(log, `\nCould not send the decision: ${error.message}\n`);
        });
        child.stdin.end(
          `/billionaires-boardroom ${mode === "quick" ? "--quick " : ""}${prompt}\n\n` +
          "(Sent from the room's browser box. Nobody is at the terminal to answer questions: do not ask any. " +
          "Treat this as \"just run it\" and fill any gaps with stated assumptions.)\n");
      } catch (error) {
        finish(-1, error);
      }
      return run;
    },
  };
}
