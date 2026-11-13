// Cross-platform caption environment setup for faster-whisper.
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const toolsDir = path.join(root, "tools");
const venvDir = path.join(toolsDir, ".venv");
const reqFile = path.join(toolsDir, "captions", "requirements.txt");

const candidates = process.platform === "win32"
  ? ["python", "python3.12", "python3.11", "python3.13", "py"]
  : ["python3.12", "python3.11", "python3.13", "python3", "python"];

let foundPy = null;
for (const cmd of candidates) {
  const r = spawnSync(cmd, ["--version"], { encoding: "utf8" });
  if (r.status === 0) {
    const out = (r.stdout || r.stderr || "").trim();
    const m = out.match(/Python (\d+)\.(\d+)/);
    if (m) {
      const major = parseInt(m[1], 10);
      const minor = parseInt(m[2], 10);
      if (major === 3 && minor >= 10 && minor <= 13) {
        foundPy = cmd;
        console.log(`Found compatible Python: ${cmd} (${out})`);
        break;
      }
    }
  }
}

if (!foundPy) {
  console.error("Need Python 3.11, 3.12 or 3.13. (Found none matching on PATH)");
  process.exit(1);
}

const ff = spawnSync("ffmpeg", ["-version"], { encoding: "utf8" });
if (ff.status !== 0) {
  console.error("Need ffmpeg. Ensure ffmpeg is installed and on PATH.");
  process.exit(1);
}

console.log(`Creating virtualenv in ${venvDir}...`);
const venvRes = spawnSync(foundPy, ["-m", "venv", venvDir], { stdio: "inherit" });
if (venvRes.status !== 0) {
  console.error("Failed to create python virtual environment.");
  process.exit(venvRes.status ?? 1);
}

const pipExe = process.platform === "win32"
  ? path.join(venvDir, "Scripts", "pip.exe")
  : path.join(venvDir, "bin", "pip");

console.log("Upgrading pip...");
spawnSync(pipExe, ["install", "--quiet", "--upgrade", "pip"], { stdio: "inherit" });

console.log("Installing faster-whisper requirements...");
const pipReq = spawnSync(pipExe, ["install", "-r", reqFile], { stdio: "inherit" });
if (pipReq.status !== 0) {
  console.error("Failed to install caption requirements.");
  process.exit(pipReq.status ?? 1);
}

console.log("Done. The first 'npm run sync' downloads the Whisper model once (small = about 480 MB).");

