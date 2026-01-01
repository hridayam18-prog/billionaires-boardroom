import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { EventEmitter } from "node:events";
import { afterEach, describe, expect, it, vi } from "vitest";
import { councilRequest, createCodexRunner } from "../codex.mjs";

const folders = [];
afterEach(() => {
  for (const folder of folders.splice(0)) fs.rmSync(folder, { recursive: true, force: true });
});

function fixture(launchOverride) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "roast-codex-test-"));
  folders.push(root);
  const child = new EventEmitter();
  child.stdin = new EventEmitter();
  child.stdin.end = vi.fn();
  const launch = launchOverride || vi.fn(() => child);
  const onExit = vi.fn();
  const runner = createCodexRunner({ root, sessions: path.join(root, "sessions"), launch, onExit });
  return { root, child, launch, onExit, runner };
}

describe("browser decision validation", () => {
  it.each([null, {}, { prompt: 42 }, { prompt: "short" }, { prompt: "x".repeat(4001) }, { prompt: "A valid decision here", mode: "invalid" }])("rejects malformed input %j", (input) => {
    expect(councilRequest.safeParse(input).success).toBe(false);
  });
  it("trims a decision and defaults to full council", () => {
    expect(councilRequest.parse({ prompt: "  Should I raise my prices?  " })).toEqual({ prompt: "Should I raise my prices?", mode: "full" });
  });
});

describe("Codex CLI runner", () => {
  it("sends shell metacharacters only on stdin, with the sequential skill and quote check", () => {
    const f = fixture();
    const decision = 'Should I raise prices? & echo unsafe | $(whoami) "quoted"';
    const run = f.runner.start(decision, "quick");
    const [command, args, options] = f.launch.mock.calls[0];
    expect(command).toBe("codex");
    expect(args).toEqual(["exec", "--sandbox", "workspace-write", "--color", "never", "-"]);
    expect(options.cwd).toBe(f.root);
    expect(options.windowsHide).toBe(true);
    const instruction = f.child.stdin.end.mock.calls[0][0];
    expect(instruction).toContain(JSON.stringify(decision));
    expect(instruction).toContain("Without sub-agents");
    expect(instruction).toContain("check_quotes.py");
    expect(instruction).toContain(path.join(f.root, "sessions", run.sessionId));
    expect(instruction).toContain("Mode: quick");
    expect(f.runner.busy()).toBe(true);
    expect(() => f.runner.start("Another decision", "full")).toThrow("already running");
    f.child.emit("close", 0);
    expect(f.runner.busy()).toBe(false);
    expect(f.runner.status().exitCode).toBe(0);
    expect(f.onExit).toHaveBeenCalledExactlyOnceWith(run);
  });
  it("records missing CLI failures once and permits another attempt", () => {
    const f = fixture();
    const run = f.runner.start("Should I raise prices?", "full");
    f.child.emit("error", new Error("spawn codex ENOENT"));
    f.child.emit("close", -1);
    expect(f.runner.busy()).toBe(false);
    expect(f.onExit).toHaveBeenCalledTimes(1);
    expect(fs.readFileSync(path.join(f.root, run.log), "utf8")).toContain("ENOENT");
    const next = f.runner.start("Should I open a shop?", "full");
    expect(next.exitCode).toBeNull();
    f.child.emit("close", 1);
    expect(f.runner.status().exitCode).toBe(1);
  });
  it("handles synchronous launch failures and nonzero exits", () => {
    const f = fixture(() => { throw new Error("Cannot launch CLI"); });
    const run = f.runner.start("Should I raise prices?", "full");
    expect(run.exitCode).toBe(-1);
    expect(f.runner.busy()).toBe(false);
    expect(f.onExit).toHaveBeenCalledOnce();
  });
});
