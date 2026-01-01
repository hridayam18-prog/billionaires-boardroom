import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { EventEmitter } from "node:events";
import { afterEach, expect, it, vi } from "vitest";
import { createClaudeRunner } from "../claude.mjs";

const folders = [];
afterEach(() => {
  for (const folder of folders.splice(0)) fs.rmSync(folder, { recursive: true, force: true });
});

function fixture() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "bb-claude-test-"));
  folders.push(root);
  const child = new EventEmitter();
  child.stdin = new EventEmitter();
  child.stdin.end = vi.fn();
  const launch = vi.fn(() => child);
  return { root, child, launch, runner: createClaudeRunner({ root, sessions: path.join(root, "sessions"), launch }) };
}

it("keeps browser shell metacharacters on stdin and preserves fixed tool permissions", () => {
  const f = fixture();
  const prompt = 'Should I charge ₹500? & echo unsafe | $(whoami) "quoted"';
  f.runner.start(prompt, "quick");
  const [command, args, options] = f.launch.mock.calls[0];
  expect(command).toBe("claude");
  expect(args.join(" ")).not.toContain(prompt);
  expect(args.at(-1)).toContain("Bash(python .claude/skills/billionaires-boardroom/scripts/check_quotes.py:*)");
  expect(options.shell).toBe(process.platform === "win32");
  expect(options.windowsHide).toBe(true);
  expect(f.child.stdin.end.mock.calls[0][0]).toContain(`/billionaires-boardroom --quick ${prompt}`);
  expect(() => f.runner.start(prompt, "full")).toThrow("already running");
  f.child.emit("close", 0);
  expect(f.runner.busy()).toBe(false);
});

it("survives stdin and launch failures and releases the runner", () => {
  const f = fixture();
  const run = f.runner.start("Should I raise prices?", "full");
  f.child.stdin.emit("error", new Error("EPIPE"));
  f.child.emit("error", new Error("ENOENT"));
  f.child.emit("close", -1);
  expect(f.runner.busy()).toBe(false);
  expect(run.exitCode).toBe(-1);
  expect(fs.readFileSync(path.join(f.root, run.log), "utf8")).toContain("ENOENT");
  f.launch.mockImplementationOnce(() => { throw new Error("Cannot launch CLI"); });
  expect(f.runner.start("Should I hire now?", "full").exitCode).toBe(-1);
});
