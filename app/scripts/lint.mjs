// This project uses plain JavaScript. Check every app module without running it.
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { APP_ROOT } from "../lib/env.mjs";

function check(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) check(file);
    else if (/\.(mjs|js)$/.test(entry.name)) {
      const result = spawnSync(process.execPath, ["--check", file], { stdio: "inherit", windowsHide: true });
      if (result.status !== 0) process.exitCode = 1;
    }
  }
}
check(APP_ROOT);
if (!process.exitCode) console.log("All app JavaScript syntax checks passed.");
