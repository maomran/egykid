#!/usr/bin/env node
// Makes Egyptian Arabic voice clips for every line in the app with Gemini text-to-speech.
//
//   GEMINI_API_KEY=... node tools/gemini-voices.cjs            make clips that are missing
//   node tools/gemini-voices.cjs --dry                          just count the lines
//   node tools/gemini-voices.cjs --only=cv-football --redo      remake one conversation
//   node tools/gemini-voices.cjs --limit=5                      try a few first
//
// Clips go to voices/*.m4a and are listed in recordings.json, which the app already reads.
// Family recordings in recordings.json are kept and win over Gemini clips.
// Needs: Node 18+, ffmpeg, Playwright (to read the lines out of the app).
const fs = require("fs"), path = require("path"), http = require("http"), crypto = require("crypto");
const { spawnSync } = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const args = Object.fromEntries(process.argv.slice(2).map((a) => { const [k, v] = a.replace(/^--/, "").split("="); return [k, v ?? true]; }));
// Voice models to use, in order: when one reaches its daily limit, the next one carries on
const MODELS = ((args.model && args.model !== true ? args.model : "") || process.env.GEMINI_TTS_MODEL || "gemini-3.8-flash-tts,gemini-2.5-flash-preview-tts,gemini-3.8-flash-lite-tts")
  .split(",").map((m) => m.trim()).filter(Boolean);
let MODEL = MODELS[0];
// Newer models take the speaking style as a system instruction (or they read it aloud)
// how the speaking style is given: "inline" (2.x models), "transcript" (newer: labelled notes, then the line), "system", or "none"
// newer models read any directions aloud, so they get only the line
const styleMode = () => process.env.STYLE_MODE || (/^gemini-2\./.test(MODEL) ? "inline" : "none");
// When a model name is wrong, show the voice (TTS) models this key can use
async function listTtsModels() {
  try {
    const r = await fetch("https://generativelanguage.googleapis.com/v1beta/models?pageSize=1000", { headers: { "x-goog-api-key": KEY } });
    const j = await r.json();
    return (j.models || []).map((m) => m.name.replace("models/", "")).filter((n) => /tts|speech|audio/i.test(n));
  } catch (e) { return []; }
}
const KEY = process.env.GEMINI_API_KEY || "set-by-proxy";
// ----- Spending limit: stop before the running total (all runs together) could pass MAX_SPEND_CAD -----
// Uses the token counts Google sends back with every answer, at the published per-token prices (in US$).
const MAX_SPEND_CAD = Number(process.env.MAX_SPEND_CAD || 5);
const CAD_PER_USD = Number(process.env.CAD_PER_USD || 1.45);          // a little above the real rate, to be safe
const PRICE_IN = Number(process.env.PRICE_IN_PER_M || 0.5) / 1e6;     // US$ per text token sent
const PRICE_OUT = Number(process.env.PRICE_OUT_PER_M || 10) / 1e6;    // US$ per audio token received
const USAGE_FILE = path.join(ROOT, "voices", "usage.json");
const usage = fs.existsSync(USAGE_FILE) ? JSON.parse(fs.readFileSync(USAGE_FILE, "utf8")) : { since: new Date().toISOString().slice(0, 10), requests: 0, inputTokens: 0, outputTokens: 0, usd: 0 };
const spentCAD = () => usage.usd * CAD_PER_USD;
function addUsage(j, pcmBytes) {
  const m = j.usageMetadata || {};
  const tin = m.promptTokenCount || 120;
  const tout = m.candidatesTokenCount || Math.ceil((pcmBytes / 48000) * 32) || 200; // fall back to a high guess
  usage.requests++; usage.inputTokens += tin; usage.outputTokens += tout;
  usage.usd = +(usage.usd + tin * PRICE_IN + tout * PRICE_OUT).toFixed(6);
  fs.mkdirSync(path.dirname(USAGE_FILE), { recursive: true });
  fs.writeFileSync(USAGE_FILE, JSON.stringify({ ...usage, cad: +spentCAD().toFixed(4), limitCAD: MAX_SPEND_CAD }, null, 1));
}
const NEXT_CLIP_CAD = 0.05; // the most one clip (with a retry) could plausibly cost
const overBudget = () => spentCAD() + NEXT_CLIP_CAD >= MAX_SPEND_CAD;
const budgetMsg = () => `BUDGET: spent about C$${spentCAD().toFixed(2)} of the C$${MAX_SPEND_CAD} limit`;
const DEADLINE = Date.now() + Number(args.minutes || 600) * 60000; // stop in time to save what was made
const KID_PITCH = Number(process.env.KID_PITCH || 1.28); // >1 makes the kids' clips a bit higher

// Who says what: a Gemini voice and how to say it
const DIALECT = "in Egyptian Arabic (Cairo dialect, Masri, not Modern Standard Arabic)";
const CAST = {
  // Bubbly, expressive Egyptian kids (original voices, not any TV character's)
  // Noah and Amen: natural, everyday Egyptian kids (original voices, not any TV character's)
  N: { voice: process.env.NOAH_VOICE || "Puck", kid: true, how: `Say this ${DIALECT}, in the natural, little voice of a 4-year-old Egyptian boy talking to his cousin at home. Relaxed and friendly, like a real child speaking, clear and not too fast:` },
  A: { voice: process.env.AMEN_VOICE || "Fenrir", kid: true, how: `Say this ${DIALECT}, in the natural, little voice of a 5-year-old Egyptian boy talking to his cousin at home. Relaxed and friendly, like a real child speaking, clear and not too fast:` },
  // the English picture books: an original, bubbly storyteller
  story: { voice: process.env.STORY_VOICE || "Leda", pitch: Number(process.env.STORY_PITCH || 1.04), how: "Read this children's picture-book page aloud in English, like a bubbly, giggly little British girl telling her very favourite story: super excited and expressive, a big smile in your voice, little gasps and giggles where they fit, clear and not too fast. Noah and Amen are two boys' names. Say any Egyptian Arabic words (like yalla or habibi) the Egyptian way:" },
  // alphabet, words and stories: a bubbly Egyptian teacher for little kids
  // the Arabic half of every story: a different voice from the English storyteller
  arstory: { voice: process.env.AR_STORY_VOICE || "Achird", pitch: 1, how: `Read this ${DIALECT}, like a warm, friendly Egyptian dad reading a bedtime story to his little boy: calm and gentle, every word clear, not too fast:` },
  // the rest of the family (original voices)
  F: { voice: process.env.FARISHTA_VOICE || "Zephyr", pitch: 1.06, how: `Say this ${DIALECT}, in the friendly, cheerful voice of a 13-year-old Egyptian girl talking to her little cousin:` },
  B: { voice: process.env.BABA_VOICE || "Orus", pitch: 1, how: `Say this ${DIALECT}, in the warm, cheerful voice of a young Egyptian dad playing with his kids at home:` },
  M: { voice: process.env.MAMA_VOICE || "Aoede", pitch: 1, how: `Say this ${DIALECT}, in the warm, loving voice of a young Egyptian mom talking to her little kids:` },
  L: { voice: process.env.LAYAN_VOICE || "Leda", kid: true, how: `Say this ${DIALECT}, in the tiny, giggly voice of a 2-year-old Egyptian girl:` },
  narrator: { voice: process.env.NARRATOR_VOICE || "Leda", pitch: Number(process.env.NARRATOR_PITCH || 1.04), how: `Say this ${DIALECT}, like a bubbly, giggly young Egyptian girl teaching little kids their letters and words: super excited and expressive, a big smile in your voice, every word clear, a short happy pause between a letter's name and its word, not too fast:` },
};

function serve() {
  const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json" };
  const srv = http.createServer((q, r) => {
    let f = path.join(ROOT, decodeURIComponent(q.url.split("?")[0]));
    if (f.endsWith("/")) f += "index.html";
    if (!f.startsWith(ROOT) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { "content-type": types[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(r);
  });
  return new Promise((res) => srv.listen(0, () => res(srv)));
}

let MAP_ORDER = [];
async function readLines() {
  const { chromium } = require("playwright");
  const srv = await serve();
  // PW_CHANNEL=chrome uses the Chrome already on GitHub's machines (no browser download)
  const b = await chromium.launch(process.env.PW_CHANNEL ? { channel: process.env.PW_CHANNEL } : {});
  const p = await b.newPage();
  await p.goto(`http://localhost:${srv.address().port}/#/settings`);
  await p.waitForFunction(() => window.ahlanPhrases);
  MAP_ORDER = await p.evaluate(() => (window.ahlanMapOrder ? window.ahlanMapOrder() : []));
  const groups = await p.evaluate(() => window.ahlanPhrases().concat(window.ahlanBookLines ? window.ahlanBookLines() : []).map((g) => ({ id: g.id, items: g.items.map((i) => ({ k: i.k, s: i.s || "" })) })));
  await b.close(); srv.close();
  return groups;
}

const pitchOf = (who) => (who.kid ? KID_PITCH : who.pitch || 1);
// ffmpeg: the ready-made one from npm (ffmpeg-static) when installed, else the system one
const FFMPEG = (() => { try { return require("ffmpeg-static") || "ffmpeg"; } catch (e) { return "ffmpeg"; } })();
const { tailCut } = require("./tail-noise.cjs");
function toM4a(pcm, out, p) {
  // drop the burst of noise some models add after the speech
  const keep = tailCut(new Int16Array(pcm.buffer, pcm.byteOffset, Math.floor(pcm.length / 2)));
  pcm = pcm.subarray(0, keep * 2);
  const trim = "silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse";
  const pitch = p !== 1 ? `,asetrate=${Math.round(24000 * p)},aresample=24000,atempo=${(1 / p).toFixed(4)}` : "";
  const r = spawnSync(FFMPEG, ["-loglevel", "error", "-y", "-f", "s16le", "-ar", "24000", "-ac", "1", "-i", "pipe:0", "-af", trim + pitch, "-c:a", "aac", "-b:a", "48k", out], { input: pcm });
  if (r.status !== 0) throw new Error("ffmpeg: " + r.stderr);
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function tts(text, who) {
  if (overBudget()) throw new Error(budgetMsg());
  const body = {
    ...(styleMode() === "system"
      ? { systemInstruction: { parts: [{ text: `${who.how.replace(/:\s*$/, ".")} Speak ONLY the user's text, exactly as written. Never read these directions aloud.` }] }, contents: [{ role: "user", parts: [{ text }] }] }
      : styleMode() === "transcript"
      ? { contents: [{ parts: [{ text: `DIRECTOR'S NOTES (never read these aloud): ${who.how.replace(/:\s*$/, ".")}\n\nTRANSCRIPT (read only this, exactly):\n${text}` }] }] }
      : styleMode() === "none"
      ? { contents: [{ parts: [{ text }] }] }
      : { contents: [{ parts: [{ text: `${who.how}\n${text}` }] }] }),
    generationConfig: { responseModalities: ["AUDIO"], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: who.voice } } } },
  };
  for (let attempt = 1; ; attempt++) {
    let r;
    try { r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
      method: "POST", signal: AbortSignal.timeout(120000), headers: { "content-type": "application/json", "x-goog-api-key": KEY }, body: JSON.stringify(body),
    }); } catch (e) { if (attempt >= 6) throw e; console.log(`  … ${e.name}: no answer, trying again`); await sleep(5000); continue; }
    const j = await r.json().catch(() => ({}));
    const data = j.candidates?.[0]?.content?.parts?.find((x) => x.inlineData)?.inlineData?.data;
    if (j.usageMetadata || data) addUsage(j, data ? data.length * 0.75 : 0);
    if (r.ok && data) {
      const pcm = Buffer.from(data, "base64");
      // a clip far longer than its line could take means the directions were read aloud: don't keep it
      const secs = pcm.length / 48000, most = 3 + [...text].length * 0.2;
      if (secs > most) { if (attempt >= 3) throw new Error(`TOO LONG: ${secs.toFixed(1)}s for a ${[...text].length}-letter line (directions read aloud?)`); console.log(`  … clip too long (${secs.toFixed(1)}s), trying again`); continue; }
      return pcm;
    }
    if (overBudget()) throw new Error(budgetMsg());
    const msg = j.error?.message || `HTTP ${r.status}`;
    if (r.status === 429 && /PerDay|per day|limit: 0/i.test(msg)) throw new Error("QUOTA: " + msg);
    if (r.status === 429 && Date.now() < DEADLINE) attempt = Math.min(attempt, 2); // keep waiting out per-minute limits
    if (r.status === 404 || /not found|is not supported/i.test(msg)) throw new Error(`MODEL: "${MODEL}" wasn't found. Voice models for this key: ${(await listTtsModels()).join(", ") || "(couldn't list them)"}`);
    if (attempt >= 4 || r.status === 400 || r.status === 401 || r.status === 403) throw new Error(msg);
    const hint = (JSON.stringify(j).match(/"retryDelay":"(\d+)/) || [])[1];
    const wait = Math.min(hint ? Number(hint) * 1000 + 500 : 2000 * 2 ** attempt, 15 * 60000, Math.max(0, DEADLINE - Date.now()));
    if (Date.now() + wait >= DEADLINE) throw new Error("TIME: out of time for this run");
    console.log(`  … ${msg.slice(0, 80)} — waiting ${Math.round(wait / 1000)}s`);
    await sleep(wait);
  }
}

(async () => {
  // --only takes a group id start (cv-football, bk-) or a plain word: alphabet, letters, conversations, lessons, stories, words, books, bilingual, games
  const ALIAS = { al: "letters", alpha: "letters", alphabet: "letters", abc: "letters", letter: "letters", conv: "cv-", convo: "cv-", convos: "cv-", conversation: "cv-", conversations: "cv-", lesson: "ls-", lessons: "ls-", story: "st-", stories: "st-", word: "w-", words: "w-", book: "bk-", books: "bk-", bi: "bi-", bilingual: "bi-", game: "game", games: "game" };
  const all = await readLines();
  const wants = String(args.only === true ? "" : args.only || "").toLowerCase().split(/[\s,]+/).filter(Boolean).map((w) => ALIAS[w] || w);
  const groups = all.filter((g) => !wants.length || wants.some((w) => g.id.toLowerCase().startsWith(w)));
  if (wants.length && !groups.length) { console.log(`No group matches "${args.only}". Try: alphabet, conversations, lessons, stories, words, books, games, or one of: ${all.map((g) => g.id).join(", ")}`); process.exitCode = 1; return; }
  // the map first (its lessons and conversations, tapping the kids), then the rest
  const ORDER = ["ls-", "cv-", "tap", "letters", "gw", "game", "st-", "bi-", "w-", "bkw", "bk-"];
  const rank = (id) => {
    const stop = MAP_ORDER.findIndex((sid) => id === "ls-" + sid || id === "cv-" + sid);
    if (stop >= 0) return stop / 1000;              // map stops first, in the order you walk them
    const i = ORDER.findIndex((p) => id.startsWith(p)); return 1 + (i < 0 ? ORDER.length : i);
  };
  groups.sort((a, b) => rank(a.id) - rank(b.id));
  const jobs = new Map();
  for (const g of groups) for (const it of g.items) if (it.k && !jobs.has(it.k)) jobs.set(it.k, CAST[it.s] ? it.s : "narrator");

  const recFile = path.join(ROOT, "recordings.json");
  const rec = fs.existsSync(recFile) ? JSON.parse(fs.readFileSync(recFile, "utf8")) : {};
  rec.recordings = rec.recordings || {};
  const famFile = path.join(ROOT, "family-voices.json");
  const fam = fs.existsSync(famFile) ? JSON.parse(fs.readFileSync(famFile, "utf8")).recordings || {} : {};
  const isFamily = (k) => fam[k] || (rec.recordings[k] && !String(rec.recordings[k]).startsWith("voices/"));

  // a clip is remade when it's missing or its voice/style changed (the file name comes from both)
  const clipName = (k, who) => "voices/" + crypto.createHash("sha1").update(`${k}|${who.voice}|${who.how}|${pitchOf(who)}`).digest("hex").slice(0, 12) + ".m4a";
  const todo = [...jobs].filter(([k, s]) => !isFamily(k) && (args.redo || rec.recordings[k] !== clipName(k, CAST[s]) || !fs.existsSync(path.join(ROOT, rec.recordings[k]))));
  console.log(`Key ${process.env.GEMINI_API_KEY ? "found" : "MISSING (add the GEMINI_API_KEY secret)"}`);
  console.log(`${jobs.size} lines in ${groups.length} groups; ${todo.length} to make (models: ${MODELS.join(" → ")})`);
  if (args.dry) { todo.slice(0, 15).forEach(([k, s]) => console.log(`  [${s}] ${k}`)); return; }

  fs.mkdirSync(path.join(ROOT, "voices"), { recursive: true });
  let made = 0, failed = 0;
  const list = todo.slice(0, Number(args.limit) || Infinity);
  for (let n = 0; n < list.length; n++) {
    const [k, s] = list[n];
    const who = CAST[s];
    const name = clipName(k, who);
    try {
      toM4a(await tts(k, who), path.join(ROOT, name), pitchOf(who));
      const old = rec.recordings[k];
      rec.recordings[k] = name; made++;
      if (old && old !== name && old.startsWith("voices/") && !Object.values(rec.recordings).includes(old)) fs.rmSync(path.join(ROOT, old), { force: true });
      fs.writeFileSync(recFile, JSON.stringify(rec)); // save as we go, so a stop loses nothing
      console.log(`✓ ${made}/${todo.length} [${s}] ${k} (${MODEL})`);
    } catch (e) {
      if (/QUOTA/.test(e.message) && MODELS.indexOf(MODEL) < MODELS.length - 1) {
        MODEL = MODELS[MODELS.indexOf(MODEL) + 1];
        console.log(`  ↪ daily limit reached, switching to ${MODEL}`);
        n--; continue; // same line again with the next model
      }
      failed++; console.log(`✗ [${s}] ${k}: ${e.message}`); if (/API key|PERMISSION|401|403|QUOTA|TIME:|BUDGET:|MODEL:|prepay|credits are depleted/i.test(e.message)) { console.log(/TIME:/.test(e.message) ? "Out of time: run it again to carry on." : "Stopping: fix the problem above, then run again."); break; } }
  }
  console.log(`Spent so far (all runs, estimated): about C$${spentCAD().toFixed(2)} of C$${MAX_SPEND_CAD}, ${usage.requests} requests since ${usage.since}`);
  console.log(`Done: ${made} made, ${failed} failed. Clips are in voices/, listed in recordings.json.`);
})();
