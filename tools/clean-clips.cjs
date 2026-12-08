#!/usr/bin/env node
// Removes the burst of noise at the end of saved voice clips (see tail-noise.cjs).
//   node tools/clean-clips.cjs          fix the clips in voices/
//   node tools/clean-clips.cjs --dry    only list what would change
const fs = require("fs"), path = require("path");
const { spawnSync } = require("child_process");
const { tailCut, RATE } = require("./tail-noise.cjs");
const FFMPEG = (() => { try { return require("ffmpeg-static") || "ffmpeg"; } catch (e) { return "ffmpeg"; } })();
const dry = process.argv.includes("--dry");
const dir = path.join(__dirname, "..", "voices");
let fixed = 0, total = 0;
for (const name of fs.readdirSync(dir).filter((n) => n.endsWith(".m4a")).sort()) {
  const file = path.join(dir, name);
  total++;
  const pcm = spawnSync(FFMPEG, ["-loglevel", "error", "-i", file, "-f", "s16le", "-ac", "1", "-ar", String(RATE), "-"], { maxBuffer: 1e9 }).stdout;
  const s = new Int16Array(pcm.buffer, pcm.byteOffset, pcm.length / 2);
  const keep = tailCut(s);
  if (keep >= s.length) continue;
  fixed++;
  console.log(`${name}: ${(s.length / RATE).toFixed(2)}s → ${(keep / RATE).toFixed(2)}s`);
  if (dry) continue;
  const cut = Buffer.from(s.buffer, s.byteOffset, keep * 2);
  const tmp = file + ".tmp.m4a";
  const r = spawnSync(FFMPEG, ["-loglevel", "error", "-y", "-f", "s16le", "-ar", String(RATE), "-ac", "1", "-i", "pipe:0", "-af", "afade=t=out:st=" + Math.max(0, keep / RATE - 0.03).toFixed(3) + ":d=0.03", "-c:a", "aac", "-b:a", "48k", tmp], { input: cut });
  if (r.status !== 0) { console.log("  ffmpeg failed: " + r.stderr); continue; }
  fs.renameSync(tmp, file);
}
console.log(`${fixed} of ${total} clips ${dry ? "would be" : "were"} cleaned`);
