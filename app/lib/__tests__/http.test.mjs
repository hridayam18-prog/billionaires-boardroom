import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { Readable } from "node:stream";
import { afterEach, describe, expect, it } from "vitest";
import { publicFile, readJson } from "../http.mjs";

const folders = [];
afterEach(() => {
  for (const folder of folders.splice(0)) fs.rmSync(folder, { recursive: true, force: true });
});

describe("public file boundary", () => {
  it("rejects traversal, prefix siblings, directories and linked private files", () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "bb-static-test-"));
    folders.push(root);
    const publicDir = path.join(root, "public");
    const privateDir = path.join(root, "public-backup");
    fs.mkdirSync(publicDir);
    fs.mkdirSync(privateDir);
    fs.writeFileSync(path.join(publicDir, "index.html"), "public");
    fs.writeFileSync(path.join(privateDir, "secret.txt"), "private");
    fs.symlinkSync(privateDir, path.join(publicDir, "linked"), process.platform === "win32" ? "junction" : "dir");
    expect(publicFile(publicDir, path.join(publicDir, "index.html"))).toBe(fs.realpathSync(path.join(publicDir, "index.html")));
    for (const target of ["../public-backup/secret.txt", "linked/secret.txt", ".", "missing.txt"]) {
      expect(publicFile(publicDir, path.join(publicDir, target))).toBeNull();
    }
  });
});

describe("JSON request reader", () => {
  it("preserves UTF-8 characters split between chunks", async () => {
    const bytes = Buffer.from('{"prompt":"Should I charge ₹500?"}');
    const offset = bytes.indexOf(Buffer.from("₹")) + 1;
    expect(await readJson(Readable.from([bytes.subarray(0, offset), bytes.subarray(offset)]))).toEqual({ prompt: "Should I charge ₹500?" });
  });
  it("rejects malformed JSON and oversized bodies with client errors", async () => {
    await expect(readJson(Readable.from([Buffer.from("{")]))).rejects.toMatchObject({ status: 400 });
    await expect(readJson(Readable.from([Buffer.alloc(100_001)]))).rejects.toMatchObject({ status: 413 });
  });
});
