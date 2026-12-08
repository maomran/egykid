// Finds the short burst of noise some Gemini voice models add after the speech ends.
// The burst is: dead silence (at least 100 ms below -55 dB), then at most 0.25 s of loud, hissy sound, right at the end.
// Returns the sample count to keep (or the full length when there's nothing to cut).
const RATE = 24000, FRAME = 240; // 10 ms frames at 24 kHz

function frames(s) {
  const out = [];
  for (let i = 0; i + FRAME <= s.length; i += FRAME) {
    let e = 0, z = 0;
    for (let j = i; j < i + FRAME; j++) { e += s[j] * s[j]; if (j > i && (s[j] >= 0) !== (s[j - 1] >= 0)) z++; }
    out.push({ db: 10 * Math.log10(e / FRAME / 1073741824 + 1e-12), zcr: z / FRAME });
  }
  return out;
}

// Second kind: after the last word, a brief dip to near-silence, then a short, quiet hiss
// (under 0.12 s, never louder than -25 dB). A real "s"/"sh" ending flows straight out of the word
// with no dip, and is louder, so it's kept.
function softHissCut(f, n) {
  const QUIET = -48, HISS_ZCR = 0.25, MAX_HISS = 12, MAX_DB = -25, MIN_SPEECH = 25;
  let j = f.length - 1;
  while (j >= 0 && f[j].db <= QUIET) j--;                                   // silence at the very end
  let hiss = 0, peak = -200;
  while (j >= 0 && f[j].db > QUIET && f[j].zcr >= HISS_ZCR) { peak = Math.max(peak, f[j].db); j--; hiss++; }
  if (hiss === 0 || hiss > MAX_HISS || peak > MAX_DB) return n;
  let dip = 0;
  while (j >= 0 && f[j].db <= QUIET) { j--; dip++; }                        // the dip before the hiss
  if (dip === 0 || j + 1 < MIN_SPEECH) return n;
  return Math.min(n, (j + 1 + 1) * FRAME);                                  // keep 10 ms into the dip
}

function tailCut(s) {
  const loud = burstCut(s);
  if (loud < s.length) return loud;
  return softHissCut(frames(s), s.length);
}

function burstCut(s) {
  const f = frames(s);
  const SILENT = -55, MIN_GAP = 10, MAX_TAIL = 25, MIN_SPEECH = 25, LOUD = -20;
  // walk back from the end over the tail (non-silent frames)
  let end = f.length;
  let i = end - 1;
  while (i >= 0 && f[i].db < SILENT) i--;           // trailing silence, if any
  const tailEnd = i + 1;
  while (i >= 0 && f[i].db >= SILENT) i--;          // the last sound
  const tailStart = i + 1;
  let gap = 0;
  while (i >= 0 && f[i].db < SILENT) { i--; gap++; } // the silence before it
  const tailLen = tailEnd - tailStart;
  if (gap < MIN_GAP || tailLen === 0 || tailLen > MAX_TAIL || i + 1 < MIN_SPEECH) return s.length;
  const tail = f.slice(tailStart, tailEnd);
  const zcr = tail.reduce((a, x) => a + x.zcr, 0) / tail.length;
  if (zcr < 0.2) return s.length;                   // sounds like speech, keep it
  if (Math.max(...tail.map((x) => x.db)) < LOUD) return s.length; // the bursts are loud; a quiet ending is a real word fading out
  return Math.min(s.length, (i + 1 + 3) * FRAME);  // keep up to 30 ms into the silence
}

module.exports = { tailCut, RATE };
