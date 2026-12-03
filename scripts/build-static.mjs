// Builds a static export into ./out.
// Static exports can't include POST route handlers, so app/api is moved
// aside for the duration of the build and always restored afterwards.
import { spawnSync } from "node:child_process";
import { existsSync, renameSync, cpSync, rmSync } from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const apiDir = path.join(root, "app", "api");
const parkedDir = path.join(root, ".api-parked-for-static-build");

if (existsSync(parkedDir)) {
  console.error(
    `${parkedDir} already exists (a previous static build was interrupted).\n` +
      "Move it back to app/api, then run this again.",
  );
  process.exit(1);
}

function safeMove(from, to) {
  for (let i = 0; i < 5; i++) {
    try {
      renameSync(from, to);
      return;
    } catch (err) {
      if (err.code === "EPERM" && i < 4) {
        Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 300);
      } else if (err.code === "EPERM") {
        // Fallback: copy and remove on Windows file lock
        cpSync(from, to, { recursive: true });
        rmSync(from, { recursive: true, force: true });
        return;
      } else {
        throw err;
      }
    }
  }
}

const hasApi = existsSync(apiDir);
if (hasApi) safeMove(apiDir, parkedDir);

let status = 1;
try {
  const result = spawnSync("npx", ["next", "build"], {
    cwd: root,
    stdio: "inherit",
    shell: process.platform === "win32",
    env: { ...process.env, STATIC_EXPORT: "1" },
  });
  status = result.status ?? 1;
} finally {
  if (hasApi && existsSync(parkedDir)) {
    safeMove(parkedDir, apiDir);
  }
}

process.exit(status);
