/* Ahlan! Egyptian Arabic with Noah & Amen — app logic (no build step) */
(() => {
  "use strict";

  // ---------------- State (saved on this device) ----------------
  const KEY = "ahlan-noah-amen-v1";
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { /* storage unavailable */ }
  const state = Object.assign({ stars: 0, done: {}, names: null, custom: [], showTr: true, showEn: true }, saved);
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* not saved */ } };
  const names = () => ({
    noah: Object.assign({}, DEFAULT_NAMES.noah, state.names && state.names.noah),
    amen: Object.assign({}, DEFAULT_NAMES.amen, state.names && state.names.amen),
  });

  // The rest of the family (fixed names): Baba, Mama and baby Layan
  const FAMILY = { F: { en: "Farishta", ar: "فريشتا", emoji: "👧" }, B: { en: "Baba", ar: "بابا", emoji: "👨" }, M: { en: "Mama", ar: "ماما", emoji: "👩" }, L: { en: "Layan", ar: "ليان", emoji: "👶" } };
  const PEOPLE = ["N", "A", "F", "B", "M", "L"];
  const charName = (w) => (w === "N" ? names().noah : w === "A" ? names().amen : FAMILY[w]);

  // ---------------- Helpers ----------------
  const $ = (s, el = document) => el.querySelector(s);
  const app = $("#app");
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // Replace {N}/{A} with the kids' names. lang "ar" → Arabic names.
  const fill = (s, lang) => {
    const n = names();
    const k = lang === "ar" ? "ar" : "en";
    return String(s ?? "").replaceAll("{N}", n.noah[k]).replaceAll("{A}", n.amen[k]);
  };
  const F = (s, lang) => esc(fill(s, lang));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };

  function toast(msg, ms = 1800) {
    const t = $("#toast");
    t.textContent = msg; t.hidden = false;
    clearTimeout(toast._t); toast._t = setTimeout(() => (t.hidden = true), ms);
  }
  function confetti() {
    const bits = ["⭐", "🎉", "🌟", "💛", "🎈"];
    for (let i = 0; i < 18; i++) {
      const s = document.createElement("span");
      s.className = "confetti"; s.textContent = bits[i % bits.length];
      s.style.left = Math.random() * 100 + "vw"; s.style.animationDelay = Math.random() * 0.5 + "s";
      document.body.appendChild(s); setTimeout(() => s.remove(), 2400);
    }
  }
  function award(key, n = 1) {
    if (key && state.done[key]) return;
    if (key) state.done[key] = true;
    const before = state.stars;
    state.stars += n; save(); renderStars();
    const won = CUPS.filter((c) => before < c.at && state.stars >= c.at).pop();
    if (won) setTimeout(() => cupWon(won), 1300);
  }
  // ----- Rewards: a cup and a prize every 20 stars, up to the grand prize at 100 -----
  // prize: new costumes in Dress Up (everyone can wear them), plus a real-life coupon to show Mama or Baba
  const CUPS = [
    { at: 20, cup: "🥉", name: "Bronze Cup", ar: "الكاس البرونز", color: "#cd7f32", prize: "🦸 A superhero cape", prizeAr: "بدلة سوبر هيرو", unlock: "cape", coupon: "You choose tonight's bedtime story 📖" },
    { at: 40, cup: "🥈", name: "Silver Cup", ar: "الكاس الفضة", color: "#adb5bd", prize: "👑 A golden crown", prizeAr: "تاج دهب", unlock: "crown", coupon: "A family dance party to your favourite song 💃" },
    { at: 60, cup: "🥇", name: "Gold Cup", ar: "الكاس الدهب", color: "#ffbe0b", prize: "🔺 A pharaoh costume", prizeAr: "لبس فرعون", unlock: "pharaoh", coupon: "An ice cream treat 🍦" },
    { at: 80, cup: "💎", name: "Diamond Cup", ar: "الكاس الألماظ", color: "#4cc9f0", prize: "🚀 An astronaut suit", prizeAr: "بدلة رائد فضاء", unlock: "astronaut", coupon: "A trip to the park with Baba 🛝" },
    { at: 100, cup: "🏆", name: "Grand Champion Trophy", ar: "كاس البطل", color: "#f15bb5", prize: "🏅 A champion's gold medal, a family party and a certificate", prizeAr: "ميدالية دهب وحفلة", unlock: "medal", grand: true, coupon: "A special surprise picked with Mama and Baba 🎁" },
  ];
  const CUP_SAY = "مبروك! كسبت الكاس!";
  const CHAMP_SAY = "مبروك! إنت البطل!";
  const unlocked = (u) => !u || CUPS.some((c) => c.unlock === u && state.stars >= c.at);
  function cupWon(c) {
    const old = $("#cupPop"); if (old) old.remove();
    const d = document.createElement("div");
    d.id = "cupPop"; d.className = "cup-pop";
    d.innerHTML = `<div class="cup-card" style="--cup:${c.color}">
        <div class="cup-big">${c.cup}</div>
        <h2>You won the ${esc(c.name)}!</h2>
        <p lang="ar" class="cup-ar">${c.grand ? CHAMP_SAY : CUP_SAY}</p>
        <p><b>Your prize:</b> ${esc(c.prize)}</p>
        <p class="coupon">🎟️ ${esc(c.coupon)}<br><small>Show this to Mama or Baba!</small></p>
        <div class="nav-row" style="justify-content:center">
          <a class="btn green" href="${c.grand ? "#/party" : "#/game/dress"}" style="text-decoration:none">${c.grand ? "🎉 Start the party" : "👗 Try it on"}</a>
          <a class="btn ghost" href="#/rewards" style="text-decoration:none">🏆 My cups</a>
        </div></div>`;
    d.addEventListener("click", (e) => { if (e.target === d || e.target.closest("a")) d.remove(); });
    document.body.appendChild(d);
    confetti(); setTimeout(confetti, 700);
    speak(c.grand ? CHAMP_SAY : CUP_SAY);
  }
  const renderStars = () => { $("#starCount").textContent = state.stars; };

  // ---------------- Speech (Arabic text-to-speech) ----------------
  let voices = [];
  const loadVoices = () => { voices = (window.speechSynthesis && speechSynthesis.getVoices()) || []; };
  if (window.speechSynthesis) { loadVoices(); speechSynthesis.onvoiceschanged = () => { loadVoices(); fillVoicePicker(); }; }
  const isEg = (v) => /ar[-_]EG/i.test(v.lang) || /egypt|salma|shakir/i.test(v.name);
  const arVoices = () => voices.filter((v) => /^ar/i.test(v.lang))
    .sort((a, b) => (isEg(b) - isEg(a)) || (/natural|online|neural/i.test(b.name) - /natural|online|neural/i.test(a.name)));
  // Chosen voice from Settings, else best Egyptian voice (Edge's "Salma"/"Shakir" natural voices are best), else any Arabic
  const arVoice = () => voices.find((v) => v.voiceURI === state.voice) || arVoices()[0] || null;
  function fillVoicePicker() {
    const sel = document.getElementById("voicePick");
    if (!sel) return;
    const list = arVoices(), cur = arVoice();
    sel.innerHTML = list.length
      ? list.map((v) => `<option value="${esc(v.voiceURI)}" ${cur && v.voiceURI === cur.voiceURI ? "selected" : ""}>${isEg(v) ? "🇪🇬 " : ""}${esc(v.name)} (${esc(v.lang)})</option>`).join("")
      : "<option>No Arabic voice on this device</option>";
    const eg = document.getElementById("egStatus");
    if (eg) eg.innerHTML = list.some(isEg)
      ? "✅ This device has an Egyptian voice (marked 🇪🇬)."
      : "⚠️ No Egyptian voice found on this device — see the tips below.";
  }
  const IS_IOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  // A phrase's key = its Arabic text without emoji (used to find family recordings)
  const clean = (t) => String(t).replace(/[\p{Extended_Pictographic}️‍]/gu, "").replace(/\s+/g, " ").trim();

  // ---------------- Family voice recordings ----------------
  // Saved in this browser (IndexedDB). Optional shared file "recordings.json" next to the app
  // (made with Export) is used on every device that has no recording of its own.
  const recs = new Map();     // key -> Blob (this device)
  let bundled = {};           // key -> file or data: URL (recordings.json = Gemini, family-voices.json = family)
  let family = {};            // key -> file, family recordings saved online
  const idb = new Promise((res) => {
    try {
      const r = indexedDB.open("ahlan-voices", 1);
      r.onupgradeneeded = () => r.result.createObjectStore("rec");
      r.onsuccess = () => res(r.result);
      r.onerror = () => res(null);
    } catch (e) { res(null); }
  });
  const tx = async (mode, fn) => {
    const db = await idb; if (!db) return null;
    return new Promise((res) => { const t = db.transaction("rec", mode); const out = fn(t.objectStore("rec")); t.oncomplete = () => res(out && out.result); t.onerror = () => res(null); });
  };
  const recLoaded = (async () => {
    const db = await idb;
    if (db) await new Promise((res) => {
      const c = db.transaction("rec").objectStore("rec").openCursor();
      c.onsuccess = () => { const cur = c.result; if (cur) { recs.set(cur.key, cur.value); cur.continue(); } else res(); };
      c.onerror = () => res();
    });
    await refreshVoices();
  })();
  // the newest voice lists (new Gemini clips arrive without an app update), past every cache
  async function refreshVoices() {
    const get = (f) => fetch(`${f}?t=${Date.now()}`, { cache: "no-store" }).then((r) => (r.ok ? r.json() : null)).catch(() => null);
    const [gem, fam] = await Promise.all([get("recordings.json"), get("family-voices.json")]);
    if (!gem && !fam) return; // offline: keep what we have
    if (fam) family = fam.recordings || {};
    bundled = Object.assign({}, gem ? gem.recordings : bundled, family);
  }
  const hasRec = (k) => recs.has(k) || !!bundled[k];
  const player = new Audio();  // one element, so iOS lets it keep playing after the first tap
  player.setAttribute("playsinline", "");
  let playerUrl = null;
  function playRec(k, onend) {
    if (playerUrl) URL.revokeObjectURL(playerUrl), (playerUrl = null);
    if (recs.has(k)) player.src = playerUrl = URL.createObjectURL(recs.get(k)); else player.src = bundled[k];
    player.onended = player.onerror = () => onend && onend();
    player.play().catch(() => onend && onend());
  }

  let warned = false;
  // Kid voices: Noah and Amen speak higher than a grown-up voice (Amen a little lower than Noah)
  const kidPitch = (s) => (s === "B" || s === "M" ? 1 : state.kidVoices === false ? 1 : s === "N" ? 1.55 : s === "L" ? 1.6 : 1.35);
  function speak(text, { rate = 0.8, onend, onstart, pitch = 1, kid = false } = {}) {
    const k = clean(text);
    stopSpeaking();
    // Make sure start/end always happen once (some iPhones skip these events)
    let started = false, ended = false;
    const est = 900 + k.length * 110 / rate;
    const start = () => { if (!started) { started = true; onstart && onstart(); } };
    const end = () => { if (!ended) { ended = true; start(); clearTimeout(t1); clearTimeout(t2); onend && onend(); } };
    const t1 = setTimeout(start, 700);
    const t2 = setTimeout(end, est + 4000);
    if (hasRec(k)) {
      // Optional: make grown-up recordings sound younger for the kids' lines
      const young = kid && state.youngRec;
      player.preservesPitch = player.webkitPreservesPitch = player.mozPreservesPitch = !young;
      player.onplaying = start; playRec(k, end);
      player.playbackRate = young ? 1.18 : 1;
      return;
    }
    if (!window.speechSynthesis) { clearTimeout(t2); setTimeout(end, est); return; }
    const u = new SpeechSynthesisUtterance(k);
    const v = arVoice();
    if (v) u.voice = v; else if (!warned) { warned = true; toast("Tip: see ⚙️ Settings to get an Arabic voice 🔊", 3500); }
    u.lang = v ? v.lang : "ar-EG";
    u.rate = rate; u.pitch = pitch;
    u.onstart = start; u.onend = end; u.onerror = end;
    speechSynthesis.speak(u);
  }
  function stopSpeaking() { try { player.pause(); } catch (e) {} window.speechSynthesis && speechSynthesis.cancel(); }

  // Arabic letter forms using zero-width joiners
  const ZWJ = "‍";
  const forms = (l, joins) => joins === false
    ? [["isolated", l], ["end", ZWJ + l]]
    : [["isolated", l], ["start", l + ZWJ], ["middle", ZWJ + l + ZWJ], ["end", ZWJ + l]];

  // ---------------- Views ----------------
  const views = {};

  views.home = () => {
    const n = names();
    const steps = allSteps(), doneN = steps.filter(stepDone).length;
    const cur = steps.find((st) => !stepDone(st)) || null;
    const XS = [50, 80, 50, 20];      // zig-zag across the map (percent)
    const GAP = 118, TOP = 74;        // px between stops, first stop offset
    let px = 50, k = 0;
    const zones = JOURNEY.map((z, zi) => {
      const H = TOP + z.steps.length * GAP - 20;
      const pts = z.steps.map((st, i) => ({ st, x: XS[(k + i) % 4], y: TOP + i * GAP }));
      k += z.steps.length;
      let d = `M ${px} 0`;
      let prev = { x: px, y: 0 };
      pts.forEach((p) => { const my = (prev.y + p.y) / 2; d += ` C ${prev.x} ${my}, ${p.x} ${my}, ${p.x} ${p.y}`; prev = p; });
      const last = pts[pts.length - 1];
      if (zi < JOURNEY.length - 1) d += ` C ${last.x} ${last.y + GAP / 2}, ${last.x} ${H}, ${last.x} ${H}`;
      px = last.x;
      return `
        <section class="zone z-${z.zone}" style="height:${H}px">
          <div class="zone-name"><b>${esc(z.en)}</b> <span lang="ar">${esc(z.ar)}</span></div>
          ${ZONE_DECO[z.zone]}
          <svg class="trail" viewBox="0 0 100 ${H}" preserveAspectRatio="none" aria-hidden="true">
            <path d="${d}" class="trail-bed"/><path d="${d}" class="trail-dash"/>
          </svg>
          ${pts.map(({ st, x, y }) => {
            const done = stepDone(st), here = st === cur;
            return `
            <a class="stop ${done ? "done" : ""} ${here ? "here" : ""}" href="${stepHref(st)}" style="left:${x}%;top:${y}px">
              <span class="stop-dot">${esc(st.e)}${done ? '<span class="stop-check">✓</span>' : ""}</span>
              <span class="stop-label">${F(st.en)}<br><span lang="ar">${esc(st.ar)}</span></span>
              ${here ? `<span class="stop-kids ${x > 60 ? "left" : ""}">${kidSVG("N", "mini")}${kidSVG("A", "mini")}</span>` : ""}
            </a>`;
          }).join("")}
        </section>`;
    }).join("");
    return `
      <section class="hero journey-hero">
        <div class="kids">${n.noah.emoji}${n.amen.emoji}</div>
        <div style="flex:1">
          <h1>Ahlan ${esc(n.noah.en)} & ${esc(n.amen.en)}! <span lang="ar">أهلًا!</span></h1>
          <p>${cur ? `Next stop: <b>${esc(cur.e)} ${F(cur.en)}</b>` : "You finished the whole journey! 🏆"}</p>
          <div class="progress" style="margin:8px 0 0;max-width:none"><div style="width:${(doneN / steps.length) * 100}%"></div></div>
          <p class="help" style="margin-top:4px">${doneN} of ${steps.length} stops</p>
        </div>
        ${cur ? `<a class="btn green go" href="${stepHref(cur)}">▶ Go!</a>` : ""}
      </section>
      <div class="map">
        <div class="map-start">🏠 Start <span lang="ar">يلا بينا!</span></div>
        ${zones}
        <div class="map-end">🏆 <span lang="ar">برافو!</span> Journey's end</div>
      </div>
`;
  };
  const ZONE_DECO = {
    garden: `<span class="zd" style="left:4%;top:16%">🌳</span><span class="zd" style="right:5%;top:40%">🌷</span><span class="zd" style="left:6%;top:64%">🦋</span><span class="zd" style="right:8%;top:84%">🌻</span><span class="zd" style="left:30%;top:90%">🐞</span>`,
    nile: `<div class="river"></div><span class="zd boat" style="top:30%">⛵</span><span class="zd" style="left:6%;top:12%">🌴</span><span class="zd" style="right:4%;top:62%">🐊</span><span class="zd" style="left:8%;top:78%">🐟</span><span class="zd" style="right:10%;top:12%">🦩</span>`,
    desert: `<span class="zd" style="left:5%;top:14%">🐪</span><span class="zd" style="right:6%;top:36%">🌵</span><span class="zd" style="left:7%;top:58%">🌴</span><span class="zd" style="right:5%;top:80%">🐫</span><span class="zd sun">☀️</span>`,
    pyramids: `<div class="pyr p1"></div><div class="pyr p2"></div><div class="pyr p3"></div><span class="zd" style="left:6%;top:60%">🦁</span><span class="zd" style="right:6%;top:18%">🌙</span>`,
  };
  const tile = (href, e, en, ar, desc, bg) =>
    `<a class="tile" href="${href}" style="background:${bg}"><span class="big">${e}</span><span class="t-en">${en}</span><span class="t-ar" lang="ar">${ar}</span><span class="t-desc">${desc}</span></a>`;

  // ----- Alphabet -----
  views.alphabet = () => `
    <h1>Alphabet <span lang="ar">الحروف</span></h1>
    <p class="sub">Arabic is read from right to left ⬅️. Tap a letter!</p>
    <div class="grid" dir="rtl">
      ${ALPHABET.map((a, i) => `
        <a class="card letter-btn" href="#/alphabet/${i}" style="text-decoration:none">
          ${state.done["letter-" + i] ? '<span class="done">⭐</span>' : ""}
          <div class="glyph">${a.l}</div>
          <div class="lname" dir="ltr">${a.name} · ${a.e}</div>
        </a>`).join("")}
    </div>`;

  views.letter = (i) => {
    i = Math.max(0, Math.min(ALPHABET.length - 1, +i || 0));
    const a = ALPHABET[i];
    award("letter-" + i);
    setTimeout(() => speak(`${a.ar}. ${a.word}`), 250);
    return `
      <div class="card letter-detail">
        <div class="glyph">${a.l}</div>
        <div><b>${a.name}</b> · <span lang="ar">${a.ar}</span></div>
        <div class="forms">${forms(a.l, a.joins).map(([n, f]) => `<div><div class="f">${f}</div><div class="fl">${n}</div></div>`).join("")}</div>
        <div class="word-show"><span class="em">${a.e}</span><span><span class="w" lang="ar">${a.word}</span><br><span class="tr">${a.tr}</span> · <span class="en">${a.en}</span></span></div>
        ${a.note ? `<div><span class="note">🇪🇬 ${a.note}</span></div>` : ""}
        <div class="nav-row">
          <a class="btn ghost" href="#/alphabet/${(i + 1) % ALPHABET.length}" style="text-decoration:none">⬅️ Next</a>
          <button class="btn blue speak" data-say="${esc(a.ar + ". " + a.word)}">🔊</button>
          <a class="btn ghost" href="#/alphabet/${(i - 1 + ALPHABET.length) % ALPHABET.length}" style="text-decoration:none">Back ➡️</a>
        </div>
      </div>`;
  };

  // ----- Books -----
  const allStories = () => STORIES.concat(state.custom.map((c) => Object.assign({ personal: true, custom: true }, c)));
  const bookCard = (s) => `
    <a class="book" href="#/story/${esc(s.id)}/0" style="border-left-color:${esc(s.color || "#ffd166")}">
      ${state.done["story-" + s.id] ? '<span class="done">⭐</span>' : ""}
      ${s.custom ? `<button class="del" data-del="${esc(s.id)}" title="Delete story">🗑️</button>` : ""}
      <div class="cover" style="background:${esc(s.color || "#ffd166")}33">${esc(s.cover || "📖")}</div>
      <div class="meta"><div class="b-ar">${F(s.title.ar, "ar")}</div><div class="b-en">${F(s.title.en)}</div></div>
    </a>`;

  views.books = () => `
    <h1>Story Books <span lang="ar">الحواديت</span></h1>
    <p class="sub">Classic little stories in Egyptian Arabic.</p>
    <div class="books">${allStories().filter((s) => !s.personal).map(bookCard).join("")}</div>`;

  views.mystories = () => {
    const n = names();
    return `
      <h1>${esc(n.noah.en)} & ${esc(n.amen.en)}'s Stories <span lang="ar">حكاياتنا</span></h1>
      <p class="sub">Stories starring ${esc(n.noah.en)} ${n.noah.emoji} and ${esc(n.amen.en)} ${n.amen.emoji}.</p>
      <div class="books">${allStories().filter((s) => s.personal).map(bookCard).join("")}</div>
      <p style="margin-top:20px"><a class="btn green" href="#/create" style="text-decoration:none">✍️ Write a new story</a></p>`;
  };

  views.story = (id, p) => {
    const s = allStories().find((x) => x.id === id);
    if (!s) return views.notFound();
    p = +p || 0;
    if (p >= s.pages.length) {
      award("story-" + s.id, 3);
      setTimeout(confetti, 100);
      return `
        <div class="reader">
          <div class="scene">🎉</div>
          <div class="the-end" lang="ar">خلصت الحدوتة!</div>
          <p class="tr">Khelset el-7addoota!</p><p class="en">The end! You earned ⭐⭐⭐</p>
          <div class="nav-row" style="justify-content:center">
            <a class="btn ghost" href="#/story/${esc(s.id)}/0" style="text-decoration:none">🔁 Read again</a>
            <a class="btn" href="${s.personal ? "#/mystories" : "#/books"}" style="text-decoration:none">📚 More stories</a>
          </div>
        </div>`;
    }
    const pg = s.pages[p];
    const ar = fill(pg.ar, "ar");
    return `
      <h2 style="text-align:center"><span lang="ar">${F(s.title.ar, "ar")}</span> · ${F(s.title.en)}</h2>
      <div class="toggles">
        <button class="chip ${state.showTr ? "on" : ""}" data-toggle="showTr">abc Sounds</button>
      </div>
      <div class="reader">
        <div class="scene" style="background:${esc(s.color || "#ffd166")}22;border-radius:18px">${esc(pg.e || "📖")}</div>
        ${pg.en ? `<div class="p-en-first">${F(pg.en)}</div>` : ""}
        <div class="p-ar" lang="ar">${esc(ar)}</div>
        ${state.showTr && pg.tr ? `<div class="p-tr tr">${F(pg.tr)}</div>` : ""}
        <div class="nav-row">
          <a class="btn ghost" href="#/story/${esc(s.id)}/${p + 1}" style="text-decoration:none">${p + 1 === s.pages.length ? "The end 🎉" : "Next ⬅️"}</a>
          ${pg.en ? `<button class="btn blue speak" id="readMe" data-text="${esc(fill(pg.en))}" data-ar="${esc(ar)}" aria-label="Read in English, then Arabic">🔊</button>` : `<button class="btn blue speak" data-say="${esc(ar)}">🔊</button>`}
          ${p > 0 ? `<a class="btn ghost" href="#/story/${esc(s.id)}/${p - 1}" style="text-decoration:none">➡️ Back</a>` : '<span style="width:90px"></span>'}
        </div>
        <div class="dots">${s.pages.map((_, i) => `<span class="${i === p ? "on" : ""}"></span>`).join("")}</div>
      </div>`;
  };

  // ----- Conversations -----
  views.convos = () => `
    <h1>Conversations <span lang="ar">الكلام</span></h1>
    <p class="sub">Watch ${esc(names().noah.en)} and ${esc(names().amen.en)} talk, then play a part yourself! 🎭</p>
    <div class="convo-list">
      ${CONVOS.map((c) => `
        <a class="convo-card2 scene-${c.scene}" href="#/convo/${c.id}">
          <span class="cc-kids">${kidSVG("N", "mini")}${kidSVG("A", "mini")}</span>
          <span class="cc-label"><span class="cc-e">${c.e}</span><b>${c.title}</b> ${state.done["convo-" + c.id] ? "⭐" : ""}<br><span lang="ar">${c.tAr}</span></span>
        </a>`).join("")}
    </div>`;

  // ---------- Cartoon kids (SVG) ----------
  // Every look can be changed in 🎨 Design the characters (saved on the device).
  const DEFAULT_LOOK = {
    // Noah: based on his photo — big dark curls, aqua puppy sweatshirt, paw-print pants, blue clogs
    N: { skin: "#ecc19b", hair: "#24150d", hairStyle: "bigcurls", eyes: "#3b2416", top: "sweater", shirt: "#4cc3e6", emblem: "puppy", bottom: "pants", pants: "#5fcbe8", pattern: "paws", shoe: "#5b7fe0", shoeStyle: "clogs", glasses: false, freckles: false },
    // Amen: based on his photo — short dark curls, blue polo with a grey collar and a round badge, light shorts, tall white socks, navy sneakers; a bit taller than Noah
    // Farishta (a girl): from her photo — long, straight dark-brown hair with a middle part, falling down her back, a long dusty-pink dress with sheer sleeves and a sparkly top
    F: { body: "teen", height: "taller", lashes: true, skin: "#f0d0b6", hair: "#3b2418", hairStyle: "straight", eyes: "#3b2416", top: "gown", shirt: "#cfa3b0", emblem: "none", bottom: "gown", pants: "#c9a3b1", pattern: "none", shoe: "#cfa3b0", shoeStyle: "clogs", glasses: false, freckles: false },
    // Baba: from his photo — short dark hair, round sunglasses, mustache and stubble, the red Egypt (مصر) shirt, black shorts, white sneakers
    B: { body: "adult", skin: "#e2b48e", hair: "#2a201a", hairStyle: "short", eyes: "#3b2416", beard: "stubble", glasses: "sun", top: "jersey", shirt: "#8e2f2c", emblem: "none", bottom: "shorts", pants: "#1d1d1f", pattern: "none", shoe: "#f2f2f2", shoeStyle: "sneakers", socks: "short", freckles: false },
    // Mama: from her photo — long dark hair, a cream padded headband, soft pink half-zip, long white skirt, a little crossbody bag, beige clogs
    M: { body: "adult", lashes: true, skin: "#ecc6a4", hair: "#2a1a12", hairStyle: "long", eyes: "#3b2416", headband: "padded", top: "halfzip", shirt: "#f6e4e8", emblem: "none", bottom: "skirt", pants: "#f8f5ef", pattern: "none", shoe: "#cdb79a", shoeStyle: "clogs", bag: true, glasses: false, freckles: false },
    // Baby Layan: a pink tutu dress and a pink tulle bow
    L: { height: "baby", lashes: true, skin: "#f3d3bf", hair: "#3a2618", hairStyle: "baby", eyes: "#4a5a75", headband: "bow", top: "tutu", shirt: "#f6b8c0", emblem: "none", bottom: "tutu", pants: "#f7c6cf", pattern: "none", shoe: "#f6b8c0", shoeStyle: "barefoot", glasses: false, freckles: false },
    A: { skin: "#efc8a2", hair: "#1e140e", hairStyle: "topcurls", eyes: "#3b2416", top: "polo", shirt: "#4d72a3", collar: "#a3abb5", emblem: "badge", bottom: "shorts", pants: "#cfc7bf", pattern: "none", shoe: "#1f2d5c", shoeStyle: "sneakers", socks: "tall", height: "tall", glasses: false, freckles: false },
  };
  const look = (who) => Object.assign({}, DEFAULT_LOOK[who], state.looks && state.looks[who]);
  // Ready-made outfits: one tap in the designer, or a book can dress a kid for its story (page.outfit = { N: "pajamas" }).
  // Pajamas: from Noah's photo — light grey PJs covered in little yellow lightning critters, barefoot.
  const OUTFITS = {
    pajamas: { top: "pajama", shirt: "#e4e7ec", emblem: "none", bottom: "pants", pants: "#e4e7ec", pattern: "lightning", shoeStyle: "barefoot" },
    egypt: { top: "jersey", shirt: "#8e2f2c", emblem: "none", bottom: "shorts", pants: "#1d1d1f", pattern: "none", shoeStyle: "sneakers", shoe: "#f2f2f2", socks: "short" },
    cozy: { top: "halfzip", shirt: "#f6e4e8", emblem: "none", bottom: "skirt", pants: "#f8f5ef", pattern: "none", shoeStyle: "clogs", shoe: "#cdb79a" },
    gown: { top: "gown", shirt: "#cfa3b0", emblem: "none", bottom: "gown", pants: "#c9a3b1", pattern: "none", shoeStyle: "clogs", shoe: "#cfa3b0" },
    pharaoh: { top: "pharaoh", shirt: "#f8f4e6", emblem: "none", bottom: "shorts", pants: "#f8f4e6", pattern: "none", shoeStyle: "clogs", shoe: "#c9a227", hat: "nemes" },
    astronaut: { top: "space", shirt: "#f1f3f5", emblem: "none", bottom: "pants", pants: "#e9ecef", pattern: "none", shoeStyle: "sneakers", shoe: "#ced4da", hat: "helmet" },
    tutu: { top: "tutu", shirt: "#f6b8c0", emblem: "none", bottom: "tutu", pants: "#f7c6cf", pattern: "none", shoeStyle: "barefoot" },
  };
  const OUTFIT_KEYS = ["top", "shirt", "emblem", "bottom", "pants", "pattern", "shoeStyle", "shoe", "collar", "socks", "bag", "hat", "cape", "medal"];
  const dressed = (who, outfit) => (outfit && OUTFITS[outfit] ? Object.assign(look(who), OUTFITS[outfit]) : look(who));
  // the pajama print: a little yellow critter face with red cheeks, and a lightning bolt
  const critter = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-6 -3 l-4 -11 l8 6z M6 -3 l4 -11 l-8 6z" fill="#f6d32d" stroke="#5a4a12" stroke-width=".8"/><path d="M-10 -14 l1.6 4.2 l2 -1.6z M10 -14 l-1.6 4.2 l-2 -1.6z" fill="#2b2b2b"/><ellipse rx="8" ry="6.6" fill="#f6d32d" stroke="#5a4a12" stroke-width=".8"/><circle cx="-3" cy="-1" r="1.2" fill="#2b2b2b"/><circle cx="3" cy="-1" r="1.2" fill="#2b2b2b"/><circle cx="-5.4" cy="2.4" r="1.7" fill="#e5383b"/><circle cx="5.4" cy="2.4" r="1.7" fill="#e5383b"/></g>`;
  const bolt = (x, y, k = 1) => `<path transform="translate(${x} ${y}) scale(${k})" d="M2 -9 l-7 10 h5 l-3 8 l9 -11 h-5 l3 -7z" fill="#f6d32d" stroke="#5a4a12" stroke-width=".8" stroke-linejoin="round"/>`;
  const shade = (hex, amt) => {
    const n = parseInt(hex.slice(1), 16);
    const f = (v) => Math.max(0, Math.min(255, Math.round(v + 255 * amt)));
    return "#" + [f(n >> 16), f((n >> 8) & 255), f(n & 255)].map((v) => v.toString(16).padStart(2, "0")).join("");
  };
  const HAIR = {
    // [behind the head, in front of the head]
    // long and straight, falling down the back (behind the body), middle part
    straight: (c, d) => [
      `<path class="ol" fill="${c}" d="M42 104 C38 50 68 28 100 28 C132 28 162 50 158 104 C160 130 156 150 150 162 L50 162 C44 150 40 130 42 104Z"/>`,
      `<path class="ol" fill="${c}" d="M44 100 C42 58 70 36 100 36 C130 36 158 58 156 100 C150 78 132 62 104 58 L100 64 L96 58 C68 62 50 78 44 100Z"/>
       <path d="M64 56 Q82 42 98 42 M136 56 Q118 42 102 42" stroke="#fff" stroke-opacity=".28" stroke-width="4" fill="none" stroke-linecap="round"/>`,
      `<path class="ol" fill="${c}" d="M48 120 C42 160 44 200 52 236 Q100 248 148 236 C156 200 158 160 152 120Z"/><path d="M60 150 v70 M140 150 v70" stroke="${d}" stroke-width="2.5" opacity=".5"/>`],
    short: (c, d) => [
      ``,
      `<path class="ol" fill="${c}" d="M44 94 C42 54 68 34 100 34 C132 34 158 54 156 94 C150 80 142 72 132 68 C120 62 110 66 100 62 C90 66 78 62 68 68 C58 72 50 82 44 94Z"/>
       <path d="M58 62 q10 -10 22 -6 M84 48 q12 -8 24 -2 M112 50 q12 -4 22 8 M70 58 q8 -4 14 0 M120 62 q6 -2 12 4" stroke="#6a5a50" stroke-width="3" fill="none" stroke-linecap="round"/>
       <path d="M64 48 Q96 32 130 44" stroke="#fff" stroke-opacity=".25" stroke-width="4" fill="none" stroke-linecap="round"/>`],
    long: (c, d) => [
      `<path class="ol" fill="${c}" d="M44 90 C40 44 70 26 100 26 C130 26 160 44 156 90 L166 204 Q151 216 136 204 L136 140 L64 140 L64 204 Q49 216 34 204Z"/>`,
      `<path class="ol" fill="${c}" d="M42 104 C40 56 68 34 100 34 C132 34 160 56 158 104 C152 76 128 60 102 58 L100 66 L98 58 C72 60 48 76 42 104Z"/>
       <path class="ol" fill="${c}" d="M42 92 C32 128 38 162 50 192 Q60 180 58 152 C56 130 54 112 56 98Z"/><path class="ol" fill="${c}" d="M158 92 C168 128 162 162 150 192 Q140 180 142 152 C144 130 146 112 144 98Z"/>
       <path d="M70 46 Q96 34 126 44" stroke="#fff" stroke-opacity=".25" stroke-width="4" fill="none" stroke-linecap="round"/>`],
    baby: (c, d) => [
      ``,
      `<path class="ol" fill="${c}" d="M54 74 C62 48 86 40 104 42 C126 44 144 58 150 78 C138 64 122 60 108 62 C98 58 80 60 68 66 C62 68 58 70 54 74Z"/>
       <path d="M100 44 q10 -12 -2 -18" stroke="${c}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`],
    curly: (c, d) => [
      `<g fill="${c}" class="ol">${[[52, 92], [48, 112], [58, 66], [76, 48], [100, 40], [124, 48], [142, 66], [152, 92], [152, 112]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="20"/>`).join("")}</g>`,
      `<g fill="${c}">${[[62, 66], [80, 54], [100, 50], [120, 54], [138, 66], [70, 76], [92, 66], [112, 66], [132, 76]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="13" class="ol"/>`).join("")}</g>
       <g fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="3" stroke-linecap="round"><path d="M74 50 q6 -6 12 -2"/><path d="M110 46 q6 -5 12 0"/><path d="M96 60 q5 -4 10 0"/></g>
       <g fill="none" stroke="${d}" stroke-width="2" opacity=".6"><path d="M62 66 q4 4 0 8"/><path d="M120 54 q4 4 0 8"/></g>`],
    bigcurls: (c, d) => [
      `<g fill="${c}" class="ol">${[[50, 80, 21], [46, 104, 18], [54, 124, 14], [66, 52, 22], [88, 38, 22], [112, 36, 22], [134, 46, 22], [152, 74, 21], [156, 102, 18], [148, 124, 14]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g>`,
      `<g fill="${c}">
         ${[[58, 74, 13], [74, 64, 14], [94, 60, 14], [114, 60, 14], [132, 66, 14], [146, 78, 12], [84, 78, 10], [104, 76, 11], [123, 80, 9], [48, 98, 10], [50, 114, 8], [152, 98, 10], [150, 114, 8]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" class="ol"/>`).join("")}
       </g>
       <g fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="2.5" stroke-linecap="round">
         ${[[72, 56], [94, 52], [116, 52], [134, 60], [62, 70], [104, 70]].map(([x, y]) => `<path d="M${x - 5} ${y} q5 -5 10 0"/>`).join("")}
       </g>`],
    topcurls: (c, d) => [
      `<path class="ol" fill="${c}" d="M44 100 C40 66 62 44 100 42 C138 44 160 66 156 100 C150 90 146 84 142 82 L58 82 C54 86 48 92 44 100Z"/>
       <g fill="${c}" class="ol">${[[60, 60, 15], [78, 44, 17], [100, 38, 18], [122, 44, 17], [140, 60, 15]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g>`,
      `<g fill="${c}">${[[62, 68, 11], [78, 58, 12], [96, 54, 12], [114, 56, 12], [132, 64, 11], [88, 68, 9], [106, 68, 9], [123, 72, 8], [52, 84, 7], [148, 84, 7]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" class="ol"/>`).join("")}</g>
       <g fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="2.5" stroke-linecap="round">${[[76, 52], [96, 48], [114, 50], [70, 64]].map(([x, y]) => `<path d="M${x - 5} ${y} q5 -5 10 0"/>`).join("")}</g>`],
    neat: (c, d) => [
      `<path class="ol" fill="${c}" d="M40 104 C34 52 68 30 100 30 C134 30 168 52 160 104 C154 92 150 84 146 80 L54 80 C50 86 44 94 40 104Z"/>`,
      `<path class="ol" fill="${c}" d="M44 92 C46 58 72 38 102 38 C132 38 156 58 156 90 C146 74 132 66 120 64 L126 78 L108 64 L104 80 L92 64 L84 78 L80 64 C66 68 52 78 44 92Z"/>
       <path d="M70 50 Q96 36 128 46" stroke="#fff" stroke-opacity=".35" stroke-width="5" fill="none" stroke-linecap="round"/>`],
    spiky: (c, d) => [
      `<path class="ol" fill="${c}" d="M42 100 C36 60 64 34 100 32 C136 34 164 60 158 100 Z"/>`,
      `<path class="ol" fill="${c}" d="M42 92 L36 58 L60 66 L58 34 L82 50 L92 22 L106 48 L122 24 L128 52 L150 38 L146 66 L166 64 L156 92 C142 76 126 70 100 70 C74 70 58 76 42 92Z"/>
       <path d="M78 46 L90 30 M110 44 L120 30" stroke="#fff" stroke-opacity=".4" stroke-width="4" stroke-linecap="round"/>`],
    buzz: (c, d) => [
      ``,
      `<path class="ol" fill="${c}" fill-opacity=".9" d="M44 92 C44 56 70 40 100 40 C130 40 156 56 156 92 C150 80 140 72 128 70 C112 66 88 66 72 70 C60 72 50 80 44 92Z"/>
       <g fill="${d}" opacity=".35">${Array.from({ length: 22 }, (_, i) => `<circle cx="${58 + (i % 11) * 8.5}" cy="${54 + Math.floor(i / 11) * 8 + (i % 2) * 3}" r="1.6"/>`).join("")}</g>`],
    wavy: (c, d) => [
      `<path class="ol" fill="${c}" d="M38 120 C28 60 64 28 100 28 C140 28 172 60 162 120 C156 110 152 100 150 92 L50 92 C48 102 44 112 38 120Z"/>`,
      `<path class="ol" fill="${c}" d="M42 96 C40 56 70 36 100 36 C132 36 160 56 158 96 C152 84 146 78 136 74 C128 84 116 70 106 76 C96 84 86 70 76 78 C66 84 58 80 52 84 C48 88 44 92 42 96Z"/>
       <path d="M64 56 Q92 40 130 52" stroke="#fff" stroke-opacity=".35" stroke-width="5" fill="none" stroke-linecap="round"/>`],
  };
  let kidSeq = 0;
  function kidSVG(who, extra = "", L = look(who)) {
    const id = "k" + who + ++kidSeq;
    const skinD = shade(L.skin, -0.12), shirtD = shade(L.shirt, -0.14), shirtL = shade(L.shirt, 0.1);
    const pantsD = shade(L.pants, -0.12), hairD = shade(L.hair, -0.1);
    let [hairBack, hairFront, hairBody = ""] = (HAIR[L.hairStyle] || HAIR.neat)(L.hair, hairD);
    if (L.hat === "nemes") hairBack = hairFront = hairBody = "";   // the pharaoh headdress covers the hair
    // grown-ups: longer legs and a slightly smaller head, so they stand taller than the kids
    // (a teen is in between: legs a little longer, head a little smaller)
    const DY = L.body === "adult" ? 42 : L.body === "teen" ? 24 : 0;
    const legT = DY ? `translate(0 236) scale(1 ${1 + DY / 70}) translate(0 -236)` : "";
    const headT = DY ? `translate(100 152) scale(${L.body === "adult" ? 0.86 : 0.93}) translate(-100 -152)` : "";
    const skirtLike = L.bottom === "skirt" || L.bottom === "tutu" || L.bottom === "gown";
    const legs = skirtLike
      ? (x) => `<rect class="ol" x="${x + 3}" y="236" width="18" height="70" rx="8" fill="${L.skin}"/>${L.socks === "tall" ? `<rect class="ol" x="${x + 2}" y="278" width="20" height="28" rx="4" fill="#fff"/>` : ""}`
      : L.bottom === "shorts"
      ? (x) => `<rect class="ol" x="${x}" y="236" width="24" height="34" rx="9" fill="${L.pants}"/><rect class="ol" x="${x + 3}" y="266" width="18" height="40" rx="8" fill="${L.skin}"/>${L.socks === "tall" ? `<rect class="ol" x="${x + 2}" y="278" width="20" height="28" rx="4" fill="#fff"/><rect x="${x + 3}" y="283" width="18" height="3" fill="#7d8794"/>` : `<rect x="${x + 3}" y="294" width="18" height="10" fill="#fff"/>`}`
      : (x) => `<rect class="ol" x="${x}" y="236" width="24" height="70" rx="10" fill="url(#${id}p)"/><path d="M${x + 6} 250 v40" stroke="${pantsD}" stroke-width="2" opacity=".6"/>
          ${L.pattern === "paws" ? [[x + 8, 252], [x + 16, 270], [x + 7, 288]].map(([px, py]) => paw(px, py)).join("") : ""}
          ${L.pattern === "lightning" ? critter(x + 12, 254, 0.8) + bolt(x + 9, 278, 0.9) + critter(x + 13, 293, 0.6) : ""}
          <rect x="${x + 1}" y="298" width="22" height="7" rx="3" fill="${pantsD}" opacity=".5"/>`;
    function paw(px, py) {
      return `<g fill="#3b3b4f" opacity=".75"><ellipse cx="${px}" cy="${py + 2}" rx="3.2" ry="2.6"/><circle cx="${px - 3.4}" cy="${py - 2}" r="1.3"/><circle cx="${px - 1.1}" cy="${py - 3.6}" r="1.3"/><circle cx="${px + 1.4}" cy="${py - 3.6}" r="1.3"/><circle cx="${px + 3.6}" cy="${py - 2}" r="1.3"/></g>`;
    }
    const shoe = (cx) => L.shoeStyle === "clogs"
      ? `<path class="ol" d="M${cx - 20} 320 q-2 -18 18 -20 q22 0 22 20 z" fill="${L.shoe}"/><rect class="ol" x="${cx - 21}" y="317" width="42" height="7" rx="3.5" fill="${shade(L.shoe, -0.15)}"/>
         <g fill="${shade(L.shoe, -0.25)}"><circle cx="${cx - 8}" cy="309" r="1.8"/><circle cx="${cx}" cy="306" r="1.8"/><circle cx="${cx + 8}" cy="309" r="1.8"/><circle cx="${cx - 2}" cy="313" r="1.8"/><circle cx="${cx + 6}" cy="314" r="1.8"/></g>
         <path d="M${cx - 18} 312 q-4 -8 4 -10" stroke="${shade(L.shoe, -0.2)}" stroke-width="3" fill="none"/>`
      : L.shoeStyle === "barefoot"
      ? `<ellipse class="ol" cx="${cx}" cy="316" rx="16" ry="8" fill="${L.skin}"/>`
      : `<path class="ol" d="M${cx - 20} 318 q0 -16 18 -16 q20 0 22 16 z" fill="${L.shoe}"/><rect class="ol" x="${cx - 21}" y="316" width="42" height="7" rx="3.5" fill="#fff"/><path d="M${cx - 6} 306 l8 0 M${cx - 7} 310 l10 0" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`;
    const arm = (x, front) => `
        <rect class="ol" x="${x}" y="158" width="24" height="44" rx="12" fill="${front ? `url(#${id}s)` : shirtD}"/>
        ${["sweater", "hoodie", "pajama", "halfzip", "gown", "space"].includes(L.top)
          ? `<rect class="ol" x="${x + 2}" y="194" width="20" height="34" rx="9" fill="${front ? L.shirt : shirtD}"/><rect class="ol" x="${x + 2}" y="220" width="20" height="9" rx="4" fill="${shirtD}"/>`
          : `<rect class="ol" x="${x + 3}" y="196" width="18" height="34" rx="9" fill="${front ? L.skin : skinD}"/>${L.top === "polo" ? `<rect class="ol" x="${x}" y="192" width="24" height="8" rx="3" fill="${L.collar || shirtD}"/><path d="M${x + 1} 197 h22" stroke="#fff" stroke-width="1.5"/>` : L.top === "jersey" ? `<rect class="ol" x="${x}" y="194" width="24" height="7" rx="3" fill="#2b1a1a"/><path d="M${x + 1} 197 h22" stroke="#c9a24f" stroke-width="1.2"/>` : L.top === "tutu" ? `<path d="M${x - 4} 166 q16 -16 32 0 q-4 10 -16 10 q-12 0 -16 -10z" fill="#fff" fill-opacity=".55" stroke="${shirtD}" stroke-width="1.5"/>` : ""}`}
        ${L.top === "pajama" && front ? critter(x + 12, 176, 0.75) + bolt(x + 11, 208, 0.8) : ""}
        <circle class="ol" cx="${x + 12}" cy="234" r="11" fill="${front ? L.skin : skinD}"/>
        <ellipse cx="${front ? x + 4 : x + 20}" cy="230" rx="4" ry="6" fill="${front ? L.skin : skinD}" class="ol"/>`;
    const top = L.top === "hoodie"
      ? `<path d="M74 150 q26 30 52 0" fill="${shirtD}" class="ol"/><path d="M90 162 v22 M110 162 v22" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="90" cy="186" r="3" fill="#fff"/><circle cx="110" cy="186" r="3" fill="#fff"/>
         <path d="M76 222 h48 v16 a6 6 0 0 1 -6 6 h-36 a6 6 0 0 1 -6 -6z" fill="${shirtD}" opacity=".7"/>`
      : L.top === "sweater"
      ? `<path d="M80 148 q20 14 40 0" stroke="${shirtD}" stroke-width="7" fill="none"/><rect x="58" y="236" width="84" height="9" rx="4" fill="${shirtD}" opacity=".55"/>`
      : L.top === "jersey"
      ? `<path d="M84 150 q16 12 32 0" stroke="#2b1a1a" stroke-width="5" fill="none"/>
         <g fill="#2b1a1a" opacity=".75">${[92, 100, 108].map((gx) => [160, 166, 172, 208, 214, 220, 226, 232].map((gy, i) => (i + gx) % 3 ? `<rect x="${gx - 2}" y="${gy}" width="4" height="3.5" rx="1"/>` : `<circle cx="${gx}" cy="${gy + 2}" r="1.8"/>`).join("")).join("")}</g>
         <text x="100" y="200" text-anchor="middle" font-size="25" font-weight="800" font-family="sans-serif" fill="#e9c77b" direction="rtl">مصر</text>
         <path transform="translate(76 168)" d="M-7 4 v-7 l3.5 3.5 l3.5 -6 l3.5 6 l3.5 -3.5 v7z" fill="#e9c77b"/>
         <g transform="translate(124 167)"><path d="M-7 -7 h14 v8 q0 7 -7 9 q-7 -2 -7 -9z" fill="#fff" stroke="#2b1a1a" stroke-width="1.2"/><rect x="-6" y="-6" width="4" height="12" fill="#d62828"/><rect x="2" y="-6" width="4" height="12" fill="#222"/></g>`
      : L.top === "halfzip"
      ? `<path class="ol" d="M80 146 l20 12 l20 -12 v9 l-20 12 l-20 -12z" fill="${shirtL}"/><path d="M100 158 v34" stroke="#9aa0a6" stroke-width="2.2"/><rect x="97" y="164" width="6" height="11" rx="2" fill="#c7ccd1" stroke="#7d848b" stroke-width="1"/><rect x="58" y="234" width="84" height="10" rx="5" fill="${shirtD}" opacity=".45"/>`
      : L.top === "pharaoh"
      ? `<path class="ol" d="M70 150 Q100 196 130 150 Q100 170 70 150Z" fill="#c9a227"/><path d="M72 154 Q100 186 128 154" stroke="#1d4e89" stroke-width="4" fill="none"/><path d="M76 160 Q100 182 124 160" stroke="#e63946" stroke-width="3" fill="none"/><rect x="62" y="226" width="76" height="10" fill="#c9a227"/>`
      : L.top === "space"
      ? `<path d="M82 148 q18 10 36 0" stroke="#adb5bd" stroke-width="6" fill="none"/><rect class="ol" x="84" y="180" width="32" height="26" rx="4" fill="#dee2e6"/><circle cx="92" cy="188" r="3" fill="#e63946"/><circle cx="100" cy="188" r="3" fill="#ffd23f"/><circle cx="108" cy="188" r="3" fill="#06d6a0"/><rect x="89" y="196" width="22" height="4" rx="2" fill="#4895ef"/>
         <g transform="translate(70 168)"><rect width="16" height="4" fill="#d62828"/><rect y="4" width="16" height="4" fill="#fff"/><rect y="8" width="16" height="4" fill="#222"/><rect width="16" height="12" fill="none" stroke="#666" stroke-width=".8"/></g><rect x="60" y="226" width="80" height="10" fill="#adb5bd"/>`
      : L.top === "gown"
      ? `<path d="M84 150 q16 10 32 0" stroke="${shirtD}" stroke-width="3" fill="none"/><path d="M68 166 q32 18 64 0 l4 60 q-36 10 -72 0z" fill="${shade(L.shirt, -0.12)}" opacity=".55"/>
         <g opacity=".9">${[[76, 172, 1], [90, 182, 0], [104, 176, 1], [118, 186, 0], [126, 172, 1], [82, 198, 0], [98, 204, 1], [114, 200, 0], [128, 210, 1], [88, 220, 1], [108, 226, 0], [72, 214, 0], [64, 170, 1], [136, 168, 0]].map(([x, y, w]) => `<circle cx="${x}" cy="${y}" r="${w ? 1.8 : 2.4}" fill="${w ? "#fff" : shade(L.shirt, -0.3)}"/>`).join("")}</g>`
      : L.top === "tutu"
      ? `<g stroke="${shirtD}" stroke-width="1.4" opacity=".5">${[72, 82, 92, 102, 112, 122].map((gx) => `<path d="M${gx} 160 v62"/>`).join("")}</g><path d="M84 150 q16 10 32 0" stroke="${shirtD}" stroke-width="4" fill="none"/>`
      : L.top === "pajama"
      ? `<path d="M82 149 q18 12 36 0" stroke="${shirtD}" stroke-width="6" fill="none"/>${critter(80, 172) + bolt(108, 170) + critter(122, 196) + bolt(76, 202) + critter(98, 222) + bolt(126, 228, 0.9)}`
      : L.top === "polo"
      ? `<path d="M80 150 l20 20 l20 -20 l-6 -6 l-14 14 l-14 -14z" fill="${L.collar || "#fff"}" class="ol"/><path d="M82 151 l18 18 l18 -18" stroke="#fff" stroke-width="1.6" fill="none"/><path d="M100 168 v26" stroke="${shirtD}" stroke-width="2"/><circle cx="100" cy="176" r="2.5" fill="${shirtD}"/><circle cx="100" cy="188" r="2.5" fill="${shirtD}"/>`
      : `<path d="M84 150 q16 14 32 0" stroke="${shirtD}" stroke-width="6" fill="none"/><rect x="56" y="226" width="88" height="8" fill="${shirtD}" opacity=".5"/>`;
    return `
    <svg class="kid kid-${who} ${extra}" viewBox="0 0 200 ${340 + DY}" aria-hidden="true">
      <defs>
        <radialGradient id="${id}f" cx="42%" cy="38%" r="70%"><stop offset="0" stop-color="${shade(L.skin, 0.06)}"/><stop offset="1" stop-color="${skinD}"/></radialGradient>
        <linearGradient id="${id}s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${shirtL}"/><stop offset="1" stop-color="${shirtD}"/></linearGradient>
        <linearGradient id="${id}p" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${L.pants}"/><stop offset="1" stop-color="${pantsD}"/></linearGradient>
        <pattern id="${id}n" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#f2c94c"/><rect width="12" height="6" fill="#1d4e89"/></pattern>
        <radialGradient id="${id}i" cx="50%" cy="60%" r="60%"><stop offset="0" stop-color="${shade(L.eyes, 0.25)}"/><stop offset="1" stop-color="${shade(L.eyes, -0.15)}"/></radialGradient>
      </defs>
      <ellipse cx="100" cy="${330 + DY}" rx="58" ry="8" fill="rgba(0,0,0,.18)"/>
      <g transform="translate(100 ${330 + DY}) scale(${{ baby: 0.66, short: 0.93, tall: 1.08, taller: 1.14 }[L.height] || 1}) translate(-100 -${330 + DY})"><g class="whole">
        ${L.cape ? `<path class="ol" d="M66 152 L38 302 Q100 320 162 302 L134 152Z" fill="#e63946"/><path d="M80 160 L64 300 M120 160 L136 300" stroke="#b5172b" stroke-width="3" opacity=".6"/>` : ""}
        ${hairBody ? `<g transform="${headT}">${hairBody}</g>` : ""}
        <g class="leg leg-l"><g transform="${legT}">${legs(74)}</g><g transform="translate(0 ${DY})">${shoe(84)}</g></g>
        <g class="leg leg-r"><g transform="${legT}">${legs(102)}</g><g transform="translate(0 ${DY})">${shoe(116)}</g></g>
        ${L.bottom === "gown" ? `<g transform="${legT}"><path class="ol" d="M60 228 h80 l20 82 q-60 10 -120 0z" fill="${L.pants}" fill-opacity=".95"/><path d="M50 300 q50 10 100 0" stroke="#fff" stroke-opacity=".35" stroke-width="4" fill="none"/><g fill="#fff" opacity=".7">${[[70, 250], [96, 262], [124, 248], [82, 284], [112, 290], [136, 280], [62, 296]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.4"/>`).join("")}</g></g>` : ""}
        ${L.bottom === "skirt" ? `<g transform="${legT}"><path class="ol" d="M62 228 h76 l14 74 q-52 10 -104 0z" fill="${L.pants}"/><path d="M80 240 l-6 60 M100 240 v62 M120 240 l6 60" stroke="${pantsD}" stroke-width="2.2" opacity=".6"/></g>` : ""}
        <g class="arm arm-back">${arm(38, false)}</g>
        <path class="ol torso" d="M62 162 q0 -14 16 -16 h44 q16 2 16 16 l4 72 q0 12 -12 12 h-60 q-12 0 -12 -12z" fill="url(#${id}s)"/>
        <path d="M66 168 q-2 40 2 70" stroke="#fff" stroke-opacity=".25" stroke-width="6" fill="none" stroke-linecap="round"/>
        ${top}
        ${L.emblem === "puppy" ? `
        <g transform="translate(100 200)">
          <path class="ol" d="M-22 -14 q-12 -2 -12 14 q0 12 8 14 q4 -16 4 -28z" fill="#8b5a2b"/><path class="ol" d="M22 -14 q12 -2 12 14 q0 12 -8 14 q-4 -16 -4 -28z" fill="#8b5a2b"/>
          <ellipse class="ol" cx="0" cy="0" rx="22" ry="20" fill="#f1d9b5"/>
          <path d="M-14 -16 q14 -8 28 0 q-4 8 -14 8 q-10 0 -14 -8z" fill="#8b5a2b"/>
          <circle cx="-8" cy="-2" r="3" fill="#2b1d14"/><circle cx="8" cy="-2" r="3" fill="#2b1d14"/><circle cx="-7" cy="-3" r="1" fill="#fff"/><circle cx="9" cy="-3" r="1" fill="#fff"/>
          <ellipse cx="0" cy="6" rx="5" ry="3.5" fill="#2b1d14"/><path d="M-6 11 q6 6 12 0" stroke="#2b1d14" stroke-width="2" fill="none" stroke-linecap="round"/>
        </g>` : L.emblem === "badge" ? `
        <g transform="translate(122 182)"><circle r="10" fill="none" stroke="#fff" stroke-width="2.2"/><circle r="6" fill="none" stroke="#fff" stroke-width="1.4"/><circle r="2" fill="#fff"/></g>` : L.emblem === "none" ? "" : `<text x="100" y="${L.top === "hoodie" ? 214 : 206}" text-anchor="middle" font-size="30" font-family="sans-serif" font-weight="800" fill="#fff" opacity=".9">${esc(L.emblem)}</text>`}
        ${L.bottom === "tutu" ? `<g><path class="ol" d="M56 228 q44 -12 88 0 l16 34 q-60 16 -120 0z" fill="${L.pants}" fill-opacity=".92"/><path d="M50 248 q50 14 100 0 l8 14 q-58 16 -116 0z" fill="#fff" fill-opacity=".4"/><path d="M60 232 q40 -8 80 0" stroke="${pantsD}" stroke-width="5" fill="none" stroke-linecap="round"/><g fill="none" stroke="${pantsD}" stroke-width="1.6" opacity=".6"><path d="M70 236 l-8 24 M90 236 l-3 28 M110 236 l3 28 M130 236 l8 24"/></g></g>` : ""}
        ${L.bag ? `<path d="M126 150 L68 226" stroke="#7d8078" stroke-width="5" stroke-linecap="round"/><rect class="ol" x="56" y="218" width="20" height="28" rx="8" fill="#f3efe6"/><path d="M58 228 h16" stroke="#c9c2b2" stroke-width="1.5"/>` : ""}
        ${L.cape ? `<circle class="ol" cx="72" cy="154" r="5" fill="#ffd23f"/><circle class="ol" cx="128" cy="154" r="5" fill="#ffd23f"/>` : ""}
        ${L.medal ? `<path d="M84 148 L100 186 L116 148" stroke="#1d4ed8" stroke-width="6" fill="none" stroke-linejoin="round"/><circle class="ol" cx="100" cy="194" r="12" fill="#ffd23f"/><path transform="translate(100 194)" d="M0 -7 l2 4.5 5 .5 -3.8 3.4 1.1 5 -4.3 -2.6 -4.3 2.6 1.1 -5 -3.8 -3.4 5 -.5z" fill="#e09f00"/>` : ""}
        <g class="arm arm-front">${arm(138, true)}</g>
        <g transform="${headT}"><g class="head">
          <path d="M88 140 h24 v14 q-12 6 -24 0z" fill="${skinD}"/>
          ${hairBack}
          <ellipse class="ol" cx="42" cy="106" rx="11" ry="14" fill="${L.skin}"/><ellipse class="ol" cx="158" cy="106" rx="11" ry="14" fill="${L.skin}"/>
          <path d="M40 102 q4 4 0 10 M160 102 q-4 4 0 10" stroke="${skinD}" stroke-width="3" fill="none"/>
          <ellipse class="ol" cx="100" cy="100" rx="58" ry="55" fill="url(#${id}f)"/>
          ${L.freckles ? `<g fill="${shade(L.skin, -0.3)}" opacity=".6"><circle cx="70" cy="120" r="1.6"/><circle cx="76" cy="124" r="1.6"/><circle cx="66" cy="125" r="1.6"/><circle cx="130" cy="120" r="1.6"/><circle cx="124" cy="124" r="1.6"/><circle cx="134" cy="125" r="1.6"/></g>` : ""}
          <g class="eyes">
            <ellipse cx="78" cy="104" rx="11" ry="13" fill="#fff" class="ol"/><ellipse cx="122" cy="104" rx="11" ry="13" fill="#fff" class="ol"/>
            <circle cx="79" cy="106" r="8.5" fill="url(#${id}i)"/><circle cx="121" cy="106" r="8.5" fill="url(#${id}i)"/>
            <circle cx="79" cy="107" r="4.2" fill="#1a1a1a"/><circle cx="121" cy="107" r="4.2" fill="#1a1a1a"/>
            <circle cx="83" cy="101" r="3.2" fill="#fff"/><circle cx="125" cy="101" r="3.2" fill="#fff"/>
            <circle cx="75" cy="111" r="1.6" fill="#fff"/><circle cx="117" cy="111" r="1.6" fill="#fff"/>
            <path d="M66 98 Q78 86 90 96 M110 96 Q122 86 134 98" stroke="#2b1d14" stroke-width="3.5" fill="none" stroke-linecap="round"/>
            ${L.lashes ? `<path d="M67 97 l-7 -3 M70 92 l-5 -6 M133 97 l7 -3 M130 92 l5 -6" stroke="#2b1d14" stroke-width="2.6" stroke-linecap="round"/>` : ""}
          </g>
          <g class="eyes-closed" stroke="#2b1d14" stroke-width="4" fill="none" stroke-linecap="round"><path d="M68 106 Q78 114 88 106"/><path d="M112 106 Q122 114 132 106"/></g>
          <path class="brows" d="M67 85 Q77 77 89 80 M111 80 Q123 77 133 85" stroke="${hairD}" stroke-width="4.5" fill="none" stroke-linecap="round"/>
          <path d="M98 114 q4 6 -1 8" stroke="${skinD}" stroke-width="3" fill="none" stroke-linecap="round"/>
          <ellipse cx="64" cy="122" rx="10" ry="6" fill="#ff7f9f" opacity=".35"/><ellipse cx="136" cy="122" rx="10" ry="6" fill="#ff7f9f" opacity=".35"/>
          ${L.beard === "stubble" ? `<path d="M52 116 Q58 152 100 156 Q142 152 148 116 Q138 142 100 148 Q62 142 52 116Z" fill="${L.hair}" opacity=".28"/><path d="M84 124 Q92 117 100 121 Q108 117 116 124 Q108 127.5 100 125 Q92 127.5 84 124Z" fill="${L.hair}"/>` : ""}
          <g class="m m-smile"><path d="M86 128 Q100 142 114 128 Q100 134 86 128Z" fill="#7a2e2e" stroke="#5a1f1f" stroke-width="2.5" stroke-linejoin="round"/><path d="M90 129 Q100 133 110 129 L109 132 Q100 135 91 132Z" fill="#fff"/></g>
          <g class="m m-open"><ellipse cx="100" cy="132" rx="12" ry="10" fill="#6b2323" stroke="#4a1414" stroke-width="2"/><path d="M91 126 h18 v3 h-18z" fill="#fff"/><ellipse cx="100" cy="138" rx="7" ry="4" fill="#ff6b81"/></g>
          <path class="m m-sad" d="M88 136 Q100 126 112 136" stroke="#5a1f1f" stroke-width="4" fill="none" stroke-linecap="round"/>
          <path class="tear" d="M130 112 q5 9 0 13 q-5 -4 0 -13z" fill="#4cc9f0"/>
          ${hairFront}
          ${L.hat === "nemes" ? `<path class="ol" d="M38 122 C34 60 64 34 100 34 C136 34 166 60 162 122 L172 192 Q152 200 140 188 L140 124 C140 96 124 72 100 72 C76 72 60 96 60 124 L60 188 Q48 200 28 192Z" fill="url(#${id}n)"/><path d="M58 80 Q100 58 142 80" stroke="#c9a227" stroke-width="9" fill="none" stroke-linecap="round"/><path class="ol" d="M100 54 q-6 -10 0 -18 q6 8 0 18z" fill="#c9a227"/>` : ""}
          ${L.hat === "crown" ? `<g transform="translate(100 30)"><path class="ol" d="M-32 14 L-36 -14 L-18 0 L0 -22 L18 0 L36 -14 L32 14Z" fill="#ffd23f"/><rect class="ol" x="-33" y="10" width="66" height="9" rx="3" fill="#f4b400"/><circle cx="0" cy="4" r="4.5" fill="#e63946"/><circle cx="-19" cy="7" r="3.2" fill="#4cc9f0"/><circle cx="19" cy="7" r="3.2" fill="#06d6a0"/></g>` : ""}
          ${L.headband === "padded" ? `<path d="M46 86 Q100 8 154 86" stroke="#2b2d42" stroke-width="17" fill="none" stroke-linecap="round"/><path d="M46 86 Q100 8 154 86" stroke="#f3ead8" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M60 66 Q100 26 140 66" stroke="#fff" stroke-width="3" stroke-opacity=".7" fill="none" stroke-linecap="round"/>` : ""}
          ${L.headband === "bow" ? `<path d="M50 84 Q100 22 150 84" stroke="#e8968f" stroke-width="5" fill="none" stroke-linecap="round"/><g transform="translate(70 54) rotate(-20)"><path d="M0 0 C-14 -20 -34 -10 -26 4 C-20 14 -8 8 0 0 C8 8 20 14 26 4 C34 -10 14 -20 0 0Z" fill="#f7b9c4" fill-opacity=".9" stroke="#e07a8c" stroke-width="1.6"/><path d="M0 0 l-8 22 M0 0 l8 22" stroke="#f7b9c4" stroke-width="5" stroke-linecap="round" opacity=".85"/><circle r="4.5" fill="#f19aab" stroke="#e07a8c" stroke-width="1.4"/></g>` : ""}
          ${L.glasses === "sun" ? `<g stroke="#b08d57" stroke-width="3"><circle cx="78" cy="105" r="16" fill="#3b2a22" fill-opacity=".9"/><circle cx="122" cy="105" r="16" fill="#3b2a22" fill-opacity=".9"/><path d="M94 104 q6 -4 12 0 M62 102 l-16 -4 M138 102 l16 -4" fill="none"/></g><path d="M70 98 q6 -5 12 -3 M114 98 q6 -5 12 -3" stroke="#fff" stroke-opacity=".55" stroke-width="3" fill="none" stroke-linecap="round"/>` : ""}
          ${L.glasses === true ? `<g fill="rgba(255,255,255,.15)" stroke="#2b2d42" stroke-width="3.5"><circle cx="78" cy="105" r="16"/><circle cx="122" cy="105" r="16"/><path d="M94 104 q6 -4 12 0 M62 102 l-16 -4 M138 102 l16 -4" fill="none"/></g>` : ""}
        ${L.hat === "helmet" ? `<circle cx="100" cy="98" r="80" fill="#bde0fe" fill-opacity=".22" stroke="#e9ecef" stroke-width="9"/><circle cx="100" cy="98" r="80" fill="none" stroke="#2b2d42" stroke-width="2.5"/><path d="M50 60 Q70 34 100 30" stroke="#fff" stroke-width="7" stroke-opacity=".7" fill="none" stroke-linecap="round"/><rect class="ol" x="56" y="166" width="88" height="14" rx="7" fill="#adb5bd"/>` : ""}
        </g></g>
      </g></g>
    </svg>`;
  }

  // ---------- Scenes ----------
  const SCENE_DECO = {
    garden: ["☀️ s1", "☁️ c1", "☁️ c2", "🏠 h", "🌷 f1", "🌼 f2", "🌷 f3", "🦋 fly"],
    park: ["☀️ s1", "☁️ c1", "🌳 t1", "🌳 t2", "🥅 goal", "🐦 fly"],
    kitchen: ["🪟 win", "🍎 shelf1", "🫖 shelf2", "🕰️ clock"],
    room: ["🪟 win", "🧸 shelf1", "🚂 shelf2", "🖼️ pic"],
    street: ["☀️ s1", "☁️ c1", "🏢 b1", "🏠 b2", "🏬 b3", "🌳 t2"],
    beach: ["☀️ s1", "☁️ c1", "⛵ sail", "🐚 f1", "⛱️ umb", "🌴 t2"],
    desert: ["☀️ s1", "🐪 f1", "🌴 t1", "🌵 f3", "_ pyr1", "_ pyr2"],
    class: ["_ board", "🖍️ crayon", "📚 books"],
    mimi: ["_ rail", "☀️ sky", "🪴 lamp"],
    night: ["🌙 moon", "⭐ st1", "⭐ st2", "✨ st3", "🛏️ bed", "🧸 shelf1"],
  };
  const PROPS = {
    ball: "⚽", kick: "⚽", sandwich: "🥪", banana: "🍌", water: "🥤", broken: "🤖💥", toy: "🧸",
    car: "🚗", cars: "🚗🚙🚕", hearts: "💛❤️💚", stars: "✨⭐✨", zzz: "💤", question: "❓",
  };
  const propHTML = (p, s) => {
    if (!p) return "";
    if (p === "cars") return ["🚗", "🚙", "🚕"].map((c, i) => `<span class="prop p-car" style="animation-delay:${i * 0.7}s">${c}</span>`).join("");
    if (p === "hearts" || p === "stars") return [...PROPS[p]].filter((c) => c.trim() && c !== "️").map((c, i) => `<span class="prop p-float from-${s}" style="--dx:${(i - 1) * 40}px;animation-delay:${i * 0.25}s">${c}</span>`).join("");
    return `<span class="prop p-${p} from-${s}">${PROPS[p]}</span>`;
  };

  views.convo = (id) => {
    const c = getScript(id);
    if (!c) return views.notFound();
    const n = names();
    const who = { N: n.noah, A: n.amen };
    return `
      <h1 class="cv-title">${c.e} ${c.title} <span lang="ar">${c.tAr}</span></h1>
      <div class="stage scene-${c.scene}" id="stage">
        ${SCENE_DECO[c.scene].map((d) => { const [e, cls] = d.split(" "); return `<span class="deco ${cls}">${e === "_" ? "" : e}</span>`; }).join("")}
        <div class="floor"></div>
        <div class="props" id="props"></div>
        <div class="showcard" id="showcard" hidden></div>
        <button class="char char-N" data-kid="N" aria-label="${esc(who.N.en)}">${kidSVG("N")}<span class="tag">${esc(who.N.en)}</span></button>
        <button class="char char-A" data-kid="A" aria-label="${esc(who.A.en)}">${kidSVG("A")}<span class="tag">${esc(who.A.en)}</span></button>
        <div class="sbubble" id="sbubble" hidden></div>
        <button class="cover" id="cvCover">
          <span class="cover-play">▶</span>
          <span class="cover-t">${c.title}<br><span lang="ar">${c.tAr}</span></span>
        </button>
      </div>
      <div class="subs" id="subs"></div>
      <div class="seg" id="seg">${c.lines.map((l, i) => `<button data-seg="${i}" class="seg-${l.s}" aria-label="Line ${i + 1}"></button>`).join("")}</div>
      <div class="controls">
        <button class="ctl" id="cvPrev" aria-label="Previous line">⏮</button>
        <button class="ctl big" id="cvPlay" aria-label="Play">▶️</button>
        <button class="ctl" id="cvNext" aria-label="Next line">⏭</button>
        <button class="ctl" id="cvAgain" aria-label="Say it again">🔁</button>
      </div>
      <div class="nextstep" id="nextStep" hidden></div>
      <div class="yourturn" id="yourTurn" hidden>
        <p>🎤 Your turn! Say it out loud:</p>
        <div class="row" style="justify-content:center">
          <button class="btn ghost" id="cvHint">👂 Help me</button>
          <button class="btn green" id="cvSaid">✅ I said it!</button>
        </div>
      </div>
      <div class="modes">
        <span>Play as:</span>
        <button class="chip ${cv.mode === "watch" ? "on" : ""}" data-mode="watch">🍿 Watch</button>
        <button class="chip ${cv.mode === "N" ? "on" : ""}" data-mode="N">${who.N.emoji} Be ${esc(who.N.en)}</button>
        <button class="chip ${cv.mode === "A" ? "on" : ""}" data-mode="A">${who.A.emoji} Be ${esc(who.A.en)}</button>
      </div>
      <div class="toggles">
        <button class="chip ${state.showTr ? "on" : ""}" data-toggle="showTr">abc Sounds</button>
        <button class="chip ${state.showEn ? "on" : ""}" data-toggle="showEn">🇬🇧 English</button>
      </div>
      <details class="card script">
        <summary><b>📜 Script</b> — tap a line to jump there</summary>
        ${c.lines.map((l, i) => `<button class="script-line s-${l.s}" data-seg="${i}"><b>${esc(who[l.s].en)}:</b> <span lang="ar">${F(l.ar, "ar")}</span> <span class="en">${F(l.en)}</span></button>`).join("")}
      </details>`;
  };

  // ---------- Lessons (built from the word lists and alphabet) ----------
  const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);
  function abcLesson(k) {
    const L = ALPHABET.slice(k * 7, k * 7 + 7);
    const lines = [{ s: "N", ar: "يلا نتعلم الحروف!", tr: "Yalla net3allem el-7roof!", en: "Let's learn letters!", act: "wave" }];
    L.forEach((a, i) => {
      const x = i % 2 ? "A" : "N", y = i % 2 ? "N" : "A";
      lines.push({ s: x, ar: `ده حرف ${a.ar}`, tr: `Da 7arf ${a.name}`, en: `This is the letter ${a.name}`, act: "point", show: { t: "letter", v: a.l } });
      lines.push({ s: y, ar: `${a.ar}... ${a.word}!`, tr: `${cap(a.name)}... ${a.tr}!`, en: `${a.name}... ${a.en}!`, act: "happy", show: { t: "pic", e: a.e, w: a.word, l: a.l } });
    });
    lines.push({ s: "A", ar: "برافو علينا!", tr: "Bravo 3aleina!", en: "Well done us!", act: "happy", both: true, prop: "stars" });
    return { id: "abc" + (k + 1), e: "🔤", title: `Letters ${k + 1}`, tAr: `${L[0].l} – ${L[L.length - 1].l}`, scene: "class", lesson: true, lines };
  }
  function wordLesson(cat) {
    const w = WORDS.find((x) => x.id === cat), T = TOPICS[cat];
    const lines = [{ s: "N", ar: `يلا نتعلم ${T.ar}!`, tr: `Yalla net3allem ${T.tr}!`, en: `Let's learn ${T.en}!`, act: "wave" }];
    w.items.forEach((it, i) => {
      const x = i % 2 ? "A" : "N", y = i % 2 ? "N" : "A";
      let ar = it.ar, tr = cap(it.tr), en = cap(it.en), show = { t: "pic", e: it.e, w: it.ar }, act = "point", act2 = "happy", prop;
      if (cat === "colors") { ar = `اللون ده ${it.ar}`; tr = `El-loon da ${it.tr}`; en = `This color is ${it.en}`; }
      else if (cat === "numbers") { show = { t: "count", e: COUNT_E[i % COUNT_E.length], n: i + 1, w: it.ar }; act = "think"; }
      else if (cat === "phrases") { act = PHRASE_ACTS[i] || "happy"; act2 = act; if (it.ar === "بحبك") prop = "hearts"; }
      else { const f = it.g === "f"; ar = `${f ? "دي" : "ده"} ${it.ar}`; tr = `${f ? "Di" : "Da"} ${it.tr}`; en = `This is… ${it.en}`; }
      lines.push({ s: x, ar, tr, en, act, show, prop });
      lines.push({ s: y, ar: it.ar + "!", tr: cap(it.tr) + "!", en: cap(it.en) + "!", act: act2, show, prop: prop || (i === w.items.length - 1 ? "stars" : undefined) });
    });
    lines.push({ s: "A", ar: "برافو علينا!", tr: "Bravo 3aleina!", en: "Well done us!", act: "happy", both: true, prop: "stars" });
    return { id: "learn-" + cat, e: w.e, title: cap(T.en), tAr: T.ar, scene: T.scene, lesson: true, lines };
  }
  const LESSONS = [0, 1, 2, 3].map(abcLesson).concat(Object.keys(TOPICS).map(wordLesson));
  const SCRIPTS = CONVOS.concat(LESSONS);
  const getScript = (id) => SCRIPTS.find((x) => x.id === id);
  // journey step → its page
  const stepScript = (st) => st.conv || (TOPICS[st.id] ? "learn-" + st.id : st.id);
  const stepHref = (st) => st.href || "#/convo/" + stepScript(st);
  const allSteps = () => JOURNEY.flatMap((z) => z.steps);
  window.ahlanMapOrder = () => allSteps().map(stepScript); // used by tools/gemini-voices.cjs (map order first)
  function stepDone(st) {
    if (st.id === "books") return STORIES.some((x) => !x.personal && state.done["story-" + x.id]);
    if (st.id === "mystories") return allStories().some((x) => x.personal && state.done["story-" + x.id]);
    if (st.id === "champion") return !!state.done["game-win"];
    return !!state.done["convo-" + stepScript(st)];
  }
  const showHTML = (sh) => {
    if (!sh) return "";
    if (sh.t === "letter") return `<div class="sc-letter">${esc(sh.v)}</div>`;
    if (sh.t === "count") return `<div class="sc-count" style="font-size:${sh.n <= 3 ? "2.6em" : sh.n <= 6 ? "1.7em" : ""}">${Array.from({ length: sh.n }, () => esc(sh.e)).join("")}</div><div class="sc-w"><b>${sh.n}</b> · ${esc(sh.w)}</div>`;
    return `<div class="sc-e">${esc(sh.e)}</div><div class="sc-w">${sh.l ? `<b class="sc-l">${esc(sh.l)}</b>` : ""}${esc(sh.w)}</div>`;
  };

  // ---------- Conversation player ----------
  const cv = { id: null, i: -1, playing: false, mode: "watch", token: 0, ended: false };
  const ACTS = ["wave", "happy", "jump", "point", "kick", "eat", "drink", "think", "sad", "give", "yawn", "sleep", "laugh"];
  const kidEl = (s) => document.querySelector(".char-" + s);
  function clearKids() {
    ["N", "A"].forEach((s) => { const k = kidEl(s); if (k) k.className = "char char-" + s; });
  }
  function initConvo(id) {
    cv.id = id; cv.i = -1; cv.playing = false; cv.ended = false; cv.token++;
    updateControls();
  }
  function updateControls() {
    const play = $("#cvPlay"); if (!play) return;
    play.textContent = cv.playing ? "⏸" : "▶️";
    document.querySelectorAll("#seg button").forEach((b, i) => { b.classList.toggle("done", i < cv.i); b.classList.toggle("now", i === cv.i); });
  }
  function cvShow(i) {
    const c = getScript(cv.id); if (!c) return;
    if (i < 0) i = 0;
    if (i >= c.lines.length) { cvFinish(c); return; }
    const my = ++cv.token;
    stopSpeaking();
    cv.i = i; cv.ended = false;
    const l = c.lines[i];
    const n = names(), who = { N: n.noah, A: n.amen };
    $("#cvCover") && ($("#cvCover").hidden = true);
    clearKids();
    const sp = kidEl(l.s), other = kidEl(l.s === "N" ? "A" : "N");
    sp.classList.add("speaker", "act-" + (l.act || "idle"));
    other.classList.add("listening");
    if (l.both) other.classList.add("act-" + l.act);
    $("#props").innerHTML = propHTML(l.prop, l.s);
    const sc = $("#showcard"), shKey = JSON.stringify(l.show || null);
    if (sc.dataset.k !== shKey) {
      sc.dataset.k = shKey; sc.hidden = !l.show; sc.innerHTML = showHTML(l.show);
      sc.style.animation = "none"; void sc.offsetWidth; sc.style.animation = "";
    }
    $("#nextStep").hidden = true;
    const ar = fill(l.ar, "ar");
    const yourTurn = cv.mode === l.s;
    const bub = $("#sbubble");
    bub.hidden = false;
    bub.className = "sbubble from-" + l.s + (yourTurn ? " yours" : "");
    bub.innerHTML = `${yourTurn ? '<div class="yt">🎤 دورك! Your turn</div>' : ""}<div lang="ar">${esc(ar)}</div>`;
    bub.style.animation = "none"; void bub.offsetWidth; bub.style.animation = "";
    cvSubs();
    $("#yourTurn").hidden = !yourTurn;
    updateControls();
    if (yourTurn) { sp.classList.add("glow"); return; }
    speak(ar, {
      pitch: kidPitch(l.s), kid: true,
      onstart: () => { if (my === cv.token) sp.classList.add("talking"); },
      onend: () => {
        if (my !== cv.token) return;
        sp.classList.remove("talking");
        if (cv.playing) setTimeout(() => { if (my === cv.token) cvShow(cv.i + 1); }, 650);
      },
    });
  }
  function cvSubs() {
    const c = getScript(cv.id), l = c && c.lines[cv.i], el = $("#subs");
    if (!el || !l) return;
    const who = l.s === "N" ? names().noah : names().amen;
    el.innerHTML = `<b style="color:var(--${l.s === "N" ? "noah" : "amen"})">${esc(who.en)}</b>
      ${state.showTr ? `<div class="tr">${F(l.tr)}</div>` : ""}${state.showEn ? `<div class="en">${F(l.en)}</div>` : ""}`;
  }
  function cvFinish(c) {
    cv.token++; cv.playing = false; cv.ended = true; cv.i = c.lines.length;
    clearKids();
    kidEl("N").classList.add("act-happy"); kidEl("A").classList.add("act-happy");
    $("#props").innerHTML = propHTML("stars", "N") + propHTML("hearts", "A");
    const bub = $("#sbubble"); bub.hidden = false; bub.className = "sbubble center";
    bub.innerHTML = `<div lang="ar">برافو! 🎉</div><div class="en" style="font-size:1rem">The end — tap ▶️ to watch again</div>`;
    $("#yourTurn").hidden = true;
    $("#subs").innerHTML = "";
    award("convo-" + c.id, 2); confetti();
    $("#showcard").hidden = true; $("#showcard").dataset.k = "";
    const steps = allSteps(), at = steps.findIndex((st) => stepScript(st) === c.id), nx = steps[at + 1];
    if (at >= 0) {
      $("#nextStep").hidden = false;
      $("#nextStep").innerHTML = nx
        ? `<a class="btn green" href="${stepHref(nx)}">Next stop: ${esc(nx.e)} ${F(nx.en)} ➡️</a> <a class="btn ghost" href="#/">🗺️ Map</a>`
        : `<a class="btn" href="#/">🗺️ Back to the map</a>`;
    }
    speak("برافو!");
    updateControls();
  }
  function cvPlayPause() {
    if (cv.playing) {
      cv.playing = false; cv.token++; stopSpeaking();
      document.querySelectorAll(".char.talking").forEach((k) => k.classList.remove("talking"));
      updateControls(); return;
    }
    cv.playing = true;
    cvShow(cv.ended || cv.i < 0 ? 0 : cv.i);
  }
  function kidTap(s) {
    const k = kidEl(s); if (!k || k.classList.contains("talking")) return;
    const n = names()[s === "N" ? "noah" : "amen"];
    k.classList.remove("poke"); void k.offsetWidth; k.classList.add("poke", "talking");
    speak(`أنا ${n.ar}!`, { pitch: kidPitch(s), kid: true, onend: () => k.classList.remove("talking") });
    setTimeout(() => k.classList.remove("poke"), 900);
  }

  // ----- Words -----
  views.words = (cat) => {
    const c = WORDS.find((w) => w.id === cat) || WORDS[0];
    return `
      <h1>Words <span lang="ar">الكلمات</span></h1>
      <div class="tabs">${WORDS.map((w) => `<a class="chip ${w.id === c.id ? "on" : ""}" href="#/words/${w.id}" style="text-decoration:none">${w.e} ${w.title}</a>`).join("")}</div>
      <p class="sub">Tap a card to hear it and flip it over.</p>
      <div class="grid">
        ${c.items.map((it) => `
          <button class="flip" data-say="${esc(it.ar)}">
            <div class="flip-inner">
              <div class="flip-face"><span class="em">${it.e}</span><span class="w" lang="ar">${esc(it.ar)}</span></div>
              <div class="flip-face back"><span class="tr">${esc(it.tr)}</span><span class="en">${esc(it.en)}</span></div>
            </div>
          </button>`).join("")}
      </div>`;
  };

  views.rewards = () => {
    const st = state.stars, next = CUPS.find((c) => st < c.at);
    const prev = next ? (CUPS[CUPS.indexOf(next) - 1] || { at: 0 }).at : 100;
    return `
    <h1>My Cups <span lang="ar">الكاسات</span></h1>
    <p class="sub">Every 20 ⭐ wins a cup and a prize. Keep going all the way to the Grand Champion Trophy at 100 ⭐!</p>
    <div class="card cup-progress">
      <div class="big-stars">⭐ ${st}</div>
      ${next ? `<div class="progress"><div style="width:${Math.min(100, ((st - prev) / (next.at - prev)) * 100)}%"></div></div>
      <p>${next.at - st} more ⭐ to the ${next.cup} <b>${esc(next.name)}</b></p>` : `<p>🏆 You won every cup! You're the Grand Champion!</p>`}
    </div>
    <div class="cups">
      ${CUPS.map((c) => {
        const got = st >= c.at;
        return `<div class="cupc ${got ? "got" : "locked"} ${c.grand ? "grand" : ""}" style="--cup:${c.color}">
          <div class="cup-ic">${got ? c.cup : "🔒"}</div>
          <div class="cup-at">${c.at} ⭐</div>
          <b>${esc(c.name)}</b><small lang="ar">${esc(c.ar)}</small>
          <p>🎁 ${esc(c.prize)}</p>
          ${got ? `<p class="coupon">🎟️ ${esc(c.coupon)}<br><small>Show this to Mama or Baba!</small></p>
            <a class="btn ${c.grand ? "green" : "ghost"}" href="${c.grand ? "#/party" : "#/game/dress"}" style="text-decoration:none">${c.grand ? "🎉 Party!" : "👗 Try it on"}</a>` : `<p class="help">Win it at ${c.at} ⭐</p>`}
        </div>`;
      }).join("")}
    </div>`;
  };
  views.party = () => {
    if (state.stars < 100) return views.rewards();
    const n = names();
    setTimeout(() => { confetti(); setTimeout(confetti, 900); setTimeout(confetti, 1800); speak(CHAMP_SAY); }, 300);
    return `
    <div class="party scene-night">
      <div class="party-title">🎉 Champion Party! <span lang="ar">حفلة البطل</span> 🎉</div>
      <div class="party-row">${PEOPLE.map((w) => `<div class="pchar act-jump">${kidSVG(w)}</div>`).join("")}<div class="pchar pet cat-play" style="position:relative;right:auto;bottom:auto;width:auto">${catSVG()}</div></div>
      <span class="fw f1">🎆</span><span class="fw f2">🎇</span><span class="fw f3">✨</span><span class="fw f4">🎆</span>
    </div>
    <div class="card certificate" id="cert">
      <div class="cert-top">🏆</div>
      <h2>Certificate of Champions</h2>
      <p lang="ar" class="cert-ar">شهادة البطل</p>
      <p>This certificate goes to</p>
      <p class="cert-name">${esc(n.noah.en)} &amp; ${esc(n.amen.en)}</p>
      <p>for collecting <b>100 stars</b> learning Egyptian Arabic!</p>
      <p lang="ar" style="font-size:1.4rem">برافو عليكم يا أبطال!</p>
      <p class="help">${new Date().toLocaleDateString()}</p>
    </div>
    <div class="nav-row" style="justify-content:center"><button class="btn" id="printCert">🖨️ Print the certificate</button><a class="btn ghost" href="#/rewards" style="text-decoration:none">🏆 My cups</a></div>`;
  };

  // ----- Games -----
  views.games = () => `
    <h1>Games <span lang="ar">ألعاب</span></h1>
    <p class="sub">Every right answer = ⭐</p>
    <div class="tiles">
      ${tile("#/game/letter", "🔤", "First Letter", "أول حرف", "Which letter does it start with?", "#219ebc")}
      ${tile("#/game/word", "🖼️", "Picture Match", "الصورة", "Find the right word", "#ef476f")}
      ${tile("#/game/listen", "👂", "Listen & Tap", "اسمع", "Hear a word, tap the picture", "#43aa8b")}
      ${tile("#/game/dress", "👗", "Dress Up", "نلبس إيه؟", "Change everyone's clothes", "#f15bb5")}
      ${tile("#/rewards", "🏆", "My Cups", "الكاسات", "A cup and a prize every 20 ⭐", "#ffbe0b")}
    </div>`;

  // ----- Dress Up: change anyone's clothes; every piece says its Arabic name -----
  const DRESS_TITLE = "نلبس إيه؟";
  const COLORS = [["#e63946", "أحمر", "red"], ["#1d4ed8", "أزرق", "blue"], ["#2a9d8f", "أخضر", "green"], ["#ffd166", "أصفر", "yellow"], ["#f4a3c0", "بمبي", "pink"], ["#f8f8f8", "أبيض", "white"], ["#222222", "أسود", "black"], ["#f77f00", "برتقاني", "orange"], ["#9b5de5", "بنفسجي", "purple"]];
  const WARDROBE = [
    { t: "👕 Tops", items: [
      { e: "👕", ar: "تيشيرت", en: "T-shirt", set: { top: "tee", emblem: "★" } },
      { e: "🧶", ar: "سويتشيرت", en: "sweater", set: { top: "sweater" } },
      { e: "🧥", ar: "هودي", en: "hoodie", set: { top: "hoodie" } },
      { e: "👔", ar: "قميص", en: "shirt", set: { top: "polo", emblem: "badge" } },
      { e: "⚽", ar: "فانلة مصر", en: "Egypt shirt", set: { top: "jersey", shirt: "#8e2f2c", emblem: "none" } },
      { e: "🤍", ar: "بلوفر", en: "pullover", set: { top: "halfzip", emblem: "none" } },
      { e: "🌙", ar: "بيجامة", en: "pajamas", set: OUTFITS.pajamas },
      { e: "👗", ar: "فستان", en: "dress", set: OUTFITS.tutu },
      { e: "💃", ar: "فستان طويل", en: "long dress", set: OUTFITS.gown },
    ] },
    { t: "🎨 Top color", key: "shirt", items: COLORS.map(([c, ar, en]) => ({ c, ar, en, set: { shirt: c } })) },
    { t: "👖 Bottoms", items: [
      { e: "👖", ar: "بنطلون", en: "trousers", set: { bottom: "pants", pattern: "none" } },
      { e: "🩳", ar: "شورت", en: "shorts", set: { bottom: "shorts" } },
      { e: "🥻", ar: "جيبة", en: "skirt", set: { bottom: "skirt" } },
      { e: "🩰", ar: "توتو", en: "tutu", set: { bottom: "tutu" } },
    ] },
    { t: "🎨 Bottom color", items: COLORS.map(([c, ar, en]) => ({ c, ar, en, set: { pants: c } })) },
    { t: "👟 Shoes", items: [
      { e: "👟", ar: "كوتشي", en: "sneakers", set: { shoeStyle: "sneakers" } },
      { e: "🩴", ar: "صندل", en: "clogs", set: { shoeStyle: "clogs" } },
      { e: "🦶", ar: "حافي", en: "barefoot", set: { shoeStyle: "barefoot" } },
    ] },
    { t: "🏆 Prizes", items: [
      { e: "🦸", ar: "بدلة سوبر هيرو", en: "superhero cape", need: "cape", set: { cape: true } },
      { e: "👑", ar: "تاج", en: "crown", need: "crown", set: { hat: "crown" } },
      { e: "🔺", ar: "فرعون", en: "pharaoh", need: "pharaoh", set: OUTFITS.pharaoh },
      { e: "🚀", ar: "رائد فضاء", en: "astronaut", need: "astronaut", set: OUTFITS.astronaut },
      { e: "🏅", ar: "ميدالية", en: "medal", need: "medal", set: { medal: true } },
      { e: "✖️", ar: "اقلع", en: "take off", set: { cape: false, hat: "none", medal: false } },
    ] },
    { t: "✨ Extras", items: [
      { e: "👓", ar: "نضارة", en: "glasses", set: { glasses: true } },
      { e: "🕶️", ar: "نضارة شمس", en: "sunglasses", set: { glasses: "sun" } },
      { e: "🎀", ar: "فيونكة", en: "bow", set: { headband: "bow" } },
      { e: "😇", ar: "طوق", en: "headband", set: { headband: "padded" } },
      { e: "👜", ar: "شنطة", en: "bag", set: { bag: true } },
      { e: "✖️", ar: "ولا حاجة", en: "nothing", set: { glasses: false, headband: "none", bag: false } },
    ] },
  ];
  let dressWho = "N";
  const wardrobeHTML = () => {
    const L = look(dressWho);
    return WARDROBE.map((sec, si) => `
      <div class="dopt"><b>${sec.t}</b><div class="dvals">
        ${sec.items.map((it, ii) => {
          if (!unlocked(it.need)) { const c = CUPS.find((x) => x.unlock === it.need); return `<button class="ward locked" data-locked="${c.at}" aria-label="Locked"><span class="we">🔒</span><span class="wa">${c.at} ⭐</span><small>${esc(it.en)}</small></button>`; }
          const on = Object.entries(it.set).every(([k, v]) => (L[k] ?? (k === "headband" || k === "hat" ? "none" : false)) === v);
          return `<button class="ward ${on ? "on" : ""}" data-wear="${si}.${ii}" aria-label="${esc(it.en)}">${it.c ? `<span class="sw" style="background:${it.c}"></span>` : `<span class="we">${it.e}</span>`}<span class="wa" lang="ar">${esc(it.ar)}</span><small>${esc(it.en)}</small></button>`;
        }).join("")}
      </div></div>`).join("");
  };
  views.dress = () => `
    <h1>Dress Up <span lang="ar">${DRESS_TITLE}</span></h1>
    <p class="sub">Pick someone, then tap the clothes. Each one says its name in Arabic! The new look shows up everywhere in the app.</p>
    <div class="tabs">${PEOPLE.map((w) => `<button class="chip ${w === dressWho ? "on" : ""}" data-dress-who="${w}">${charName(w).emoji} ${esc(charName(w).en)}</button>`).join("")}</div>
    <div class="dress-wrap">
      <button class="dress-stage scene-room" id="dressStage" aria-label="Say hello">
        <span class="dp-kid">${kidSVG(dressWho)}</span>
        <span class="tag">${esc(charName(dressWho).en)}</span>
      </button>
      <div class="design-opts">
        <div id="wardrobe">${wardrobeHTML()}</div>
        <div class="row" style="margin-top:8px"><button class="btn" id="dressRandom">🎲 Surprise me</button><button class="btn ghost" id="dressReset">↩️ Original clothes</button></div>
      </div>
    </div>`;
  function redress(sayIt) {
    const st = $("#dressStage .dp-kid");
    if (st) { st.innerHTML = kidSVG(dressWho); st.classList.remove("poke"); void st.offsetWidth; st.classList.add("poke"); }
    const w = $("#wardrobe"); if (w) w.innerHTML = wardrobeHTML();
    if (sayIt) speak(sayIt);
  }
  function wear(set) {
    state.looks = state.looks || {};
    state.looks[dressWho] = Object.assign(state.looks[dressWho] || {}, set);
    if (!state.done["dress-" + dressWho]) award("dress-" + dressWho, 1);
    save();
  }

  // what the app says for a right answer: shater / sa7 (correct) / hayel
  const CHEERS = ["شاطر!", "صح!", "هايل!"];
  let game = null;
  const ROUNDS = 8;
  // Listen & Tap levels (LISTEN_LEVELS in data.js): 10 questions each; level 15 mixes every level's words
  const LEVEL_PASS = 7;
  const levelWords = (n) => n === LISTEN_LEVELS.length
    ? [...new Map(LISTEN_LEVELS.flatMap((l) => l.words).map((w) => [w.ar, w])).values()]
    : LISTEN_LEVELS[n - 1].words;
  const levelOpen = (n) => n === 1 || (state.listenBest || {})[n - 1] >= LEVEL_PASS;
  const levelStars = (sc) => (sc >= 10 ? 3 : sc >= 9 ? 2 : sc >= LEVEL_PASS ? 1 : 0);
  views.levels = () => {
    const best = state.listenBest || {};
    return `
    <h1>Listen & Tap <span lang="ar">اسمع</span></h1>
    <p class="sub">Hear a word, tap the right picture. Get ${LEVEL_PASS} of 10 right the first time to open the next level!</p>
    <div class="levels">
      ${LISTEN_LEVELS.map((l, i) => {
        const n = i + 1, open = levelOpen(n), st = levelStars(best[n] || 0);
        return `<${open ? `a href="#/game/listen/${n}"` : "div"} class="lvl ${open ? "" : "locked"} ${st ? "done" : ""}">
          <span class="ln">${n}</span><span class="li">${open ? l.icon : "🔒"}</span>
          <b>${esc(l.en)}</b><small lang="ar">${esc(l.ar)}</small>
          <span class="ls">${"⭐".repeat(st)}${"☆".repeat(3 - st)}</span>
        </${open ? "a" : "div"}>`;
      }).join("")}
    </div>`;
  };
  function newGame(kind, lvl) {
    if (kind === "listen" && lvl) {
      const pool = levelWords(lvl);
      game = { kind, lvl, pool, qs: shuffle(pool).slice(0, 10), i: 0, score: 0, locked: false, choices: LISTEN_LEVELS[lvl - 1].choices };
      return;
    }
    const pool = kind === "letter"
      ? ALPHABET.map((a) => ({ e: a.e, ar: a.word, tr: a.tr, en: a.en, answer: a.l }))
      : WORDS.filter((w) => w.id !== "numbers" && w.id !== "phrases").flatMap((w) => w.items)
          .concat(ALPHABET.map((a) => ({ e: a.e, ar: a.word, tr: a.tr, en: a.en })));
    // unique by Arabic word
    const uniq = [...new Map(pool.map((p) => [p.ar, p])).values()];
    game = { kind, pool: uniq, qs: shuffle(uniq).slice(0, ROUNDS), i: 0, score: 0, locked: false };
  }
  views.game = (kind, lvl) => {
    lvl = kind === "listen" ? Math.min(LISTEN_LEVELS.length, Math.max(1, +lvl || 1)) : undefined;
    if (lvl && !levelOpen(lvl)) return views.levels();
    if (!game || game.kind !== kind || game.lvl !== lvl || game.i >= game.qs.length && game.finished) newGame(kind, lvl);
    if (lvl && game.i >= game.qs.length) {
      game.finished = true;
      state.listenBest = state.listenBest || {};
      const pass = game.score >= LEVEL_PASS, st = levelStars(game.score);
      if (game.score > (state.listenBest[lvl] || 0)) { state.listenBest[lvl] = game.score; save(); }
      if (pass) award("listen-" + lvl, 3);
      setTimeout(confetti, 100);
      const next = lvl < LISTEN_LEVELS.length && pass;
      return `
        <div class="card game">
          <div class="q">${pass ? "🏆" : "💪"}</div>
          <h1>Level ${lvl}: ${game.score} / ${game.qs.length}</h1>
          <p style="font-size:2rem;margin:0">${"⭐".repeat(st)}${"☆".repeat(3 - st)}</p>
          <p lang="ar" style="font-size:2rem;margin:0">${pass ? "برافو عليك!" : "شاطر! جرب تاني"}</p>
          <p class="tr">${pass ? (next ? "Bravo 3aleik! The next level is open!" : "Bravo 3aleik! You finished every level! 🎉") : `Shater! Garrab tani. Get ${LEVEL_PASS} right to open the next level.`}</p>
          <div class="nav-row" style="justify-content:center">
            ${next ? `<a class="btn green" href="#/game/listen/${lvl + 1}" style="text-decoration:none">Level ${lvl + 1} ➡️</a>` : ""}
            <button class="btn" id="again">🔁 Play again</button>
            <a class="btn ghost" href="#/game/listen" style="text-decoration:none">🔢 Levels</a>
          </div>
        </div>`;
    }
    if (game.i >= game.qs.length) {
      game.finished = true;
      if (game.score >= 6) award("game-win");
      setTimeout(confetti, 100);
      return `
        <div class="card game">
          <div class="q">🏆</div>
          <h1>${game.score} / ${game.qs.length}</h1>
          <p lang="ar" style="font-size:2rem;margin:0">${game.score >= 6 ? "برافو عليك!" : "شاطر! جرب تاني"}</p>
          <p class="tr">${game.score >= 6 ? "Bravo 3aleik!" : "Shater! Garrab tani"}</p>
          <div class="nav-row" style="justify-content:center">
            <button class="btn" id="again">🔁 Play again</button>
            <a class="btn ghost" href="#/games" style="text-decoration:none">🎮 Games</a>
          </div>
        </div>`;
    }
    const q = game.qs[game.i];
    let opts, prompt;
    if (kind === "letter") {
      opts = shuffle([q.answer, ...shuffle(ALPHABET.map((a) => a.l).filter((l) => l !== q.answer)).slice(0, 3)]);
      prompt = `<div class="q">${q.e}</div><p><span lang="ar" style="font-size:1.6rem">${q.ar}</span> · <span class="tr">${q.tr}</span></p><p>Which letter does it start with?</p>`;
      game.correct = q.answer;
      return gameShell(prompt, opts.map((o) => `<button class="choice" data-choice="${o}">${o}</button>`));
    }
    const wrong = shuffle(game.pool.filter((p) => p.ar !== q.ar && p.e !== q.e)).slice(0, (game.choices || 4) - 1);
    opts = shuffle([q, ...wrong]);
    game.correct = q.ar;
    if (kind === "word") {
      prompt = `<div class="q">${q.e}</div><p>Which word is <b>${esc(q.en)}</b>?</p>`;
      return gameShell(prompt, opts.map((o) => `<button class="choice" data-choice="${esc(o.ar)}" style="font-size:1.8rem">${esc(o.ar)}</button>`));
    }
    // listen
    setTimeout(() => speak(q.ar), 300);
    prompt = `${lvl ? `<p class="lvl-tag">Level ${lvl} · ${esc(LISTEN_LEVELS[lvl - 1].icon)} ${esc(LISTEN_LEVELS[lvl - 1].en)}</p>` : ""}<div class="q"><button class="btn blue" data-say="${esc(q.ar)}" style="font-size:2.5rem;padding:16px 28px">🔊</button></div><p>Listen… which picture is it?</p>`;
    return gameShell(prompt, opts.map((o) => `<button class="choice" data-choice="${esc(o.ar)}" aria-label="${esc(o.en)}" style="font-size:3rem">${o.e}</button>`), opts.length);
  };
  const gameShell = (prompt, buttons, n = 4) => `
    <div class="game">
      <div class="progress"><div style="width:${(game.i / game.qs.length) * 100}%"></div></div>
      <p class="sub">Question ${game.i + 1} of ${game.qs.length} · Score ${game.score}</p>
      ${prompt}
      <div class="choices ${n > 4 ? "c3" : ""}">${buttons.join("")}</div>
    </div>`;
  function answer(btn) {
    if (game.locked) return;
    const ok = btn.dataset.choice === game.correct;
    btn.classList.add(ok ? "right" : "wrong");
    if (!ok) { game.missed = true; speak("لأ، جرب تاني"); return; }
    game.locked = true;
    if (!game.missed) { game.score += 1; award(null, 1); }
    speak(CHEERS[(Math.random() * CHEERS.length) | 0]);
    setTimeout(() => { game.i++; game.locked = false; game.missed = false; render(); }, 1100);
  }

  // ----- Make a Story: English picture books -----
  const allBooks = () => BOOKS.concat(typeof BI_BOOKS !== "undefined" ? BI_BOOKS : [], state.books || []);
  const SCENE_LIST = [["garden", "🌷 Garden"], ["park", "🌳 Park"], ["beach", "🏖️ Beach"], ["desert", "🔺 Pyramids"], ["kitchen", "🍳 Kitchen"], ["room", "🧸 Bedroom"], ["night", "🌙 Night"], ["street", "🚗 Street"]];
  // Tap-to-hear Arabic words: {{Yalla|يلا|let's go}}
  const bookText = (t) => esc(fill(t)).replace(/\{\{(.+?)\|(.+?)\|(.+?)\}\}/g, (_, tr, ar, en) =>
    `<button class="aw" data-say="${ar}" title="${en}">${tr}<small lang="ar">${ar}</small></button>`);
  const bookPlain = (t) => fill(t).replace(/\{\{(.+?)\|(.+?)\|(.+?)\}\}/g, "$1");
  // the built-in books' pages, for tools/gemini-voices.cjs (the storyteller voice)
  const pageLines = (pg) => [{ k: clean(bookPlain(pg.text)), s: "story" }].concat(pg.ar ? [{ k: clean(fill(pg.ar, "ar")), s: "arstory" }] : []);
  window.ahlanBookLines = () => BOOKS.map((b) => ({ id: "bk-" + b.id, items: b.pages.flatMap(pageLines) }))
    .concat(STORIES.map((st) => ({ id: "bi-st-" + st.id, items: st.pages.filter((pg) => pg.en).map((pg) => ({ k: clean(fill(pg.en)), s: "story" })) })))
    .concat((typeof BI_BOOKS !== "undefined" ? BI_BOOKS : []).map((b) => ({ id: b.id, items: b.pages.flatMap((pg) => [{ k: clean(bookPlain(pg.text)), s: "story" }, { k: clean(fill(pg.ar, "ar")), s: "arstory" }]) })));
  // Pishy the cat: grey tabby with a white face blaze, white chest and white paws, yellow-green eyes.
  // Book pages show him with page.cat = sit | purr | play | sleep | walk.
  function catSVG() {
    const g = "#8b9099", gd = "#5c6169", w = "#fbfaf6";
    return `
    <svg class="cat" viewBox="0 0 200 200" aria-hidden="true">
      <ellipse cx="100" cy="192" rx="62" ry="7" fill="rgba(0,0,0,.18)"/>
      <g class="tail"><path class="ol" d="M138 178 q52 -6 44 -64 q-2 -14 -14 -10 q12 38 -34 58z" fill="${g}"/><path d="M170 120 l10 -4 M172 136 l10 0 M166 152 l9 5" stroke="${gd}" stroke-width="4" stroke-linecap="round"/></g>
      <path class="ol" d="M56 190 q-12 -66 44 -84 q56 18 44 84z" fill="${g}"/>
      <path d="M62 150 q8 -2 12 6 M138 150 q-8 -2 -12 6 M60 168 q8 -2 12 6 M140 168 q-8 -2 -12 6" stroke="${gd}" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M76 190 q-6 -50 24 -66 q30 16 24 66z" fill="${w}"/>
      <ellipse class="ol" cx="82" cy="188" rx="14" ry="8" fill="${w}"/><ellipse class="ol" cx="118" cy="188" rx="14" ry="8" fill="${w}"/>
      <g class="chead">
        <path class="ol" d="M50 64 l4 -44 l34 26z" fill="${g}"/><path d="M57 54 l2 -22 l18 14z" fill="#f4b6c2"/>
        <path class="ol" d="M150 64 l-4 -44 l-34 26z" fill="${g}"/><path d="M143 54 l-2 -22 l-18 14z" fill="#f4b6c2"/>
        <ellipse class="ol" cx="100" cy="80" rx="54" ry="46" fill="${g}"/>
        <path d="M88 40 q4 9 0 17 M100 36 v19 M112 40 q-4 9 0 17 M48 78 h12 M140 78 h12" stroke="${gd}" stroke-width="4" fill="none" stroke-linecap="round"/>
        <path d="M100 66 q-8 20 -36 30 q10 28 36 28 q26 0 36 -28 q-28 -10 -36 -30z" fill="${w}"/>
        <g class="ceyes"><ellipse cx="77" cy="78" rx="11" ry="12" fill="#cdbb5a" class="ol"/><ellipse cx="123" cy="78" rx="11" ry="12" fill="#cdbb5a" class="ol"/>
          <ellipse cx="77" cy="79" rx="4" ry="9" fill="#1a1a1a"/><ellipse cx="123" cy="79" rx="4" ry="9" fill="#1a1a1a"/>
          <circle cx="80" cy="73" r="2.6" fill="#fff"/><circle cx="126" cy="73" r="2.6" fill="#fff"/></g>
        <g class="ceyes-closed" stroke="#2b2b2b" stroke-width="3.5" fill="none" stroke-linecap="round"><path d="M67 80 q10 7 20 0"/><path d="M113 80 q10 7 20 0"/></g>
        <path d="M94 96 h12 l-6 7z" fill="#e48aa0" stroke="#9c4f63" stroke-width="1.5" stroke-linejoin="round"/>
        <path d="M100 103 q-5 8 -11 4 M100 103 q5 8 11 4" stroke="#5a4b4b" stroke-width="2.2" fill="none" stroke-linecap="round"/>
        <path d="M80 100 l-30 -4 M80 105 l-30 4 M120 100 l30 -4 M120 105 l30 4" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".9"/>
      </g>
    </svg>`;
  }

  function illus(pg, extra = "") {
    const kids = pg.kids || {};
    const solo = Object.keys(kids).length === 1 && !pg.cat;
    return `
      <div class="art stage scene-${esc(pg.scene || "garden")} ${extra}">
        ${(SCENE_DECO[pg.scene] || []).map((d) => { const [e, cls] = d.split(" "); return `<span class="deco ${cls}">${e === "_" ? "" : e}</span>`; }).join("")}
        <div class="floor"></div>
        ${PEOPLE.filter((s) => kids[s]).map((s) => `<div class="char char-${s} act-${esc(kids[s])} ${solo ? "solo" : ""}">${kidSVG(s, "", dressed(s, (pg.outfit || {})[s]))}</div>`).join("")}
        ${pg.cat ? `<div class="pet ${Object.keys(kids).length > 1 ? "pet-mid" : ""} cat-${esc(pg.cat)}">${catSVG()}</div>` : ""}
        ${(pg.items || []).map(([e, x, y, size, motion]) => `<span class="bitem ${motion ? "m-" + esc(motion) : ""}" style="left:${+x}%;top:${+y}%;font-size:${+size || 2.4}rem">${esc(e)}</span>`).join("")}
        ${pg.pic ? `<span class="bitem" style="left:50%;top:40%;font-size:4rem">${esc(pg.pic)}</span>` : ""}
      </div>`;
  }

  views.create = (tab = "library") => {
    const n = names();
    const tabs = `<div class="tabs">
        <a class="chip ${tab === "library" ? "on" : ""}" href="#/create">📚 Bedtime books</a>
        <a class="chip ${tab === "maker" ? "on" : ""}" href="#/create/maker">✨ Story Maker</a>
        <a class="chip ${tab === "write" ? "on" : ""}" href="#/create/write">✍️ Write your own</a>
      </div>`;
    if (tab === "maker") {
      const pick = (key, label, opts) => `
        <div class="dopt"><b>${label}</b><div class="dvals">
          ${opts.map(([v, e, t], i) => `<label class="mk"><input type="radio" name="${key}" value="${esc(v)}" ${i === 0 ? "checked" : ""}><span>${e} ${esc(t)}</span></label>`).join("")}
        </div></div>`;
      return `
        <h1>Story Maker ✨</h1>
        <p class="sub">Pick the parts and a new picture book appears, ready to read to ${esc(n.noah.en)}.</p>${tabs}
        <form class="design-opts" id="makerForm">
          ${pick("who", "Who is in the story?", [["N", n.noah.emoji, n.noah.en], ["both", "👫", `${n.noah.en} & ${n.amen.en}`], ["A", n.amen.emoji, n.amen.en]])}
          ${pick("place", "Where do they go?", Object.entries(MAKER.places).map(([k, v]) => [k, v.e, cap(v.en.replace("the ", ""))]))}
          ${pick("thing", "What do they bring?", Object.entries(MAKER.things).map(([k, v]) => [k, v.e, v.en]))}
          ${pick("buddy", "Who do they meet?", Object.entries(MAKER.buddies).map(([k, v]) => [k, v.e, v.en]))}
          ${pick("ending", "How does it end?", Object.entries(MAKER.endings).map(([k, v]) => [k, v.e, v.en]))}
          <div class="row" style="margin-top:10px"><button class="btn green" type="submit">✨ Make my book</button><button class="btn ghost" type="button" id="mkRandom">🎲 Surprise me</button></div>
        </form>`;
    }
    if (tab === "write") {
      return `
        <h1>Write your own ✍️</h1>
        <p class="sub">Write a story in English. Choose a picture for each page. Type <b>{N}</b> for ${esc(n.noah.en)} and <b>{A}</b> for ${esc(n.amen.en)}. Add an Arabic word like <code>{{Yalla|يلا|let's go}}</code> and it becomes tap-to-hear.</p>${tabs}
        <form class="form" id="storyForm">
          <div class="row">
            <label style="flex:0 0 90px">Cover<input name="cover" value="📖" maxlength="4"></label>
            <label style="flex:1">Title<input name="title" required placeholder="{N} and the Big Red Bus"></label>
          </div>
          <div id="pages"></div>
          <div class="row">
            <button type="button" class="btn ghost" id="addPage">➕ Add page</button>
            <button type="submit" class="btn green">💾 Save book</button>
          </div>
        </form>`;
    }
    return `
      <h1>Bedtime books <span lang="ar">حواديت</span></h1>
      <p class="sub">English picture books to read to ${esc(n.noah.en)}. Tap a <span class="aw" style="pointer-events:none">highlighted<small lang="ar">كلمة</small></span> word to hear it in Egyptian Arabic.</p>${tabs}
      <div class="books">
        ${allBooks().map((b) => `
          <a class="book ebook" href="#/book/${esc(b.id)}/0" style="border-left-color:${esc(b.color || "#ffd166")}">
            ${state.done["book-" + b.id] ? '<span class="done">⭐</span>' : ""}
            ${b.mine ? `<button class="del" data-delbook="${esc(b.id)}" title="Delete book">🗑️</button>` : ""}
            ${illus(b.pages[0], "mini-art")}
            <div class="meta"><div class="b-en">${esc(b.cover || "📖")} ${F(b.title)}</div><div class="help">${b.pages.length} pages${b.bi ? ' · English + <span lang="ar">عربي</span>' : ""}${b.mine ? " · made by you" : ""}</div></div>
          </a>`).join("")}
        <a class="book ebook newbook" href="#/create/maker"><div class="nb-icon">✨</div><div class="meta"><div class="b-en">Make a new book</div></div></a>
      </div>`;
  };

  const pageEditor = (n) => `
    <div class="page-edit">
      <b>Page ${n}</b>
      <div class="row">
        <label style="flex:1">Place<select name="scene">${SCENE_LIST.map(([v, t]) => `<option value="${v}">${t}</option>`).join("")}</select></label>
        <label style="flex:1">Who's in it<select name="who"><option value="both">Both boys</option><option value="N">${esc(names().noah.en)}</option><option value="A">${esc(names().amen.en)}</option><option value="">Nobody</option></select></label>
        <label style="flex:1">Doing<select name="act">${["happy", "wave", "jump", "point", "think", "laugh", "eat", "sad", "yawn", "sleep", "kick"].map((a) => `<option>${a}</option>`).join("")}</select></label>
        <label style="flex:0 0 90px">Picture<input name="pic" value="${["🦁", "🚌", "🎂", "🐢", "🌟"][(n - 1) % 5]}" maxlength="8"></label>
      </div>
      <label>Text<textarea name="text" rows="2" placeholder="{N} and {A} saw a big lion at the zoo. {{Asad|أسد|lion}}!"></textarea></label>
    </div>`;

  // Build a book from the Story Maker choices
  function makeBook(o) {
    const P = MAKER.places[o.place], B = MAKER.buddies[o.buddy], T = MAKER.things[o.thing], E = MAKER.endings[o.ending];
    const both = o.who === "both";
    const hero = both ? "{N} and {A}" : o.who === "N" ? "{N}" : "{A}";
    const kids = (act) => (both ? { N: act, A: act } : { [o.who]: act });
    const sc = P.scene;
    const pages = [
      { scene: sc, kids: kids("happy"), items: [], text: `One bright day, ${hero} went to ${P.en}. {{Yalla|يلا|let's go}}!` },
      { scene: sc, kids: kids("point"), items: [[T.e, 50, 64, 2.8, "bounce"]], text: `${hero} brought ${both ? "their" : "a"} ${T.en}. It was the best ${T.en} ever!` },
      { scene: sc, kids: kids("wave"), items: [[T.e, 40, 70, 2], [B.e, 56, 64, 3, "wag"]], text: `Then ${hero} met a little ${B.en}. {{Ahlan|أهلًا|hello}}, ${B.en}! In Arabic, ${B.en} is {{${B.tr}|${B.ar}|${B.en}}}.` },
      { scene: sc, kids: kids("sad"), items: [[T.e, 84, 24, 2.4, T.motion], [B.e, 50, 66, 2.6]], text: T.oops },
      { scene: sc, kids: kids("think"), items: [[B.e, 50, 50, 3, "run"], [T.e, 62, 40, 2.2]], text: B.help },
      { scene: sc, kids: kids("jump"), items: [[T.e, 44, 66, 2.6, "bounce"], [B.e, 58, 64, 2.6, "wag"], ["💛", 50, 40, 2, "float"]], text: `{{Shokran|شكرًا|thank you}}, ${B.en}! ${both ? "they" : o.who === "N" ? "{N}" : "{A}"} said. That means thank you!` },
      { scene: sc, kids: kids(E.act), items: [[E.e, 50, 52, 3, "float"], [B.e, 50, 70, 2.4]], text: E.text },
      { scene: sc, kids: kids(o.ending === "nap" ? "sleep" : "wave"), items: [[B.e, 50, 66, 2.6, "wag"], ["✨", 50, 40, 2, "twinkle"]], text: `${E.last}` },
    ];
    return { id: "mk-" + Date.now().toString(36), mine: true, cover: B.e, color: ["#ff8fab", "#ffd166", "#4cc9f0", "#80ed99", "#9b5de5"][Math.floor(Math.random() * 5)], title: `${hero} and the ${cap(B.en)}`, pages };
  }

  // ----- Book reader -----
  views.book = (id, p) => {
    const b = allBooks().find((x) => x.id === id);
    if (!b) return views.notFound();
    p = Math.max(0, +p || 0);
    if (p >= b.pages.length) {
      award("book-" + b.id, 2); setTimeout(confetti, 100);
      return `
        <div class="reader-end card">
          <div style="font-size:4rem">📖✨</div>
          <h1>The End!</h1>
          <p lang="ar" style="font-size:1.8rem;margin:0">خلصت الحدوتة!</p>
          <div class="nav-row" style="justify-content:center">
            <a class="btn ghost" href="#/book/${esc(b.id)}/0">🔁 Read again</a>
            <a class="btn" href="#/create">📚 More books</a>
          </div>
        </div>`;
    }
    const pg = b.pages[p];
    return `
      <div class="ebook-reader" id="ebook">
        <div class="ebook-title">${esc(b.cover || "📖")} ${F(b.title)}</div>
        <div class="spread turn" data-p="${p}">
          ${illus(pg)}
          <div class="ebook-text">
            <p>${bookText(pg.text)}</p>
            ${pg.ar ? `<p class="bi-ar" lang="ar" dir="rtl">${esc(fill(pg.ar, "ar"))}</p>${state.showTr !== false && pg.tr ? `<p class="bi-tr tr">${F(pg.tr)}</p>` : ""}` : ""}
            <div class="pg">Page ${p + 1} of ${b.pages.length}</div>
          </div>
        </div>
        <div class="controls">
          <a class="ctl" href="#/book/${esc(b.id)}/${p - 1}" ${p === 0 ? 'style="visibility:hidden"' : ""} aria-label="Previous page">◀</a>
          <button class="ctl big" id="readMe" data-text="${esc(bookPlain(pg.text))}" ${pg.ar ? `data-ar="${esc(fill(pg.ar, "ar"))}"` : ""} aria-label="Read to me">🔊</button>
          <a class="ctl" href="#/book/${esc(b.id)}/${p + 1}" aria-label="Next page">▶</a>
        </div>
        <p class="help" style="text-align:center">Swipe or tap ◀ ▶ to turn the page · 🔊 reads the page${b.bi ? " in English, then in Arabic" : " in English"}</p>
      </div>`;
  };

  // English read-aloud (for the book corner)
  function speakEn(text, onend) {
    const k = clean(text);
    if (hasRec(k)) { stopSpeaking(); player.preservesPitch = player.webkitPreservesPitch = true; player.playbackRate = 1; player.onplaying = null; playRec(k, onend); return; }
    if (!window.speechSynthesis) { toast("Read-aloud isn't supported here"); return; }
    stopSpeaking();
    const vs = voices.filter((v) => /^en/i.test(v.lang));
    const v = vs.find((x) => /natural|premium|enhanced|samantha|google us/i.test(x.name)) || vs.find((x) => /en[-_]US/i.test(x.lang)) || vs[0];
    const u = new SpeechSynthesisUtterance(text);
    if (v) u.voice = v;
    u.lang = v ? v.lang : "en-US"; u.rate = 0.85; u.pitch = 1.05;
    if (onend) {
      // some iPhones skip onend: a timer makes sure the Arabic still follows
      let done = false; const fin = () => { if (!done) { done = true; clearTimeout(tm); onend(); } };
      const tm = setTimeout(fin, 1500 + text.length * 90);
      u.onend = fin;
    }
    speechSynthesis.speak(u);
  }

  // ----- App version (shown at the bottom of Settings) -----
  const APP_V = ((document.querySelector('script[src*="app.js"]') || {}).src || "").match(/v=(\d+)/)?.[1] || "?";
  const UPD = { at: 0, state: "" };
  function versionLine() {
    const when = UPD.at ? new Date(UPD.at).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) : "";
    const st = UPD.state === "latest" ? `✅ Up to date (checked ${when})`
      : UPD.state === "offline" ? `📴 Offline: couldn't check (${when})`
      : UPD.state === "updating" ? "⏳ Updating…"
      : UPD.state === "pending" ? "⏳ A new version is on its way: it will show in a few minutes" : "Checking…";
    return `App version <b>${APP_V}</b> · ${st}<br><small>${Object.keys(bundled).length} voice clips ready</small>`;
  }

  // ----- Settings -----
  const SETTINGS = [
    { id: "design", href: "#/design", e: "🎨", t: "Characters", ar: "الشخصيات", c: "#ff6b4a", c1: "#ffb3a1" },
    { id: "voices", href: "#/voices", e: "🎙️", t: "Family Voices", ar: "صوت العيلة", c: "#2bb5f0", c1: "#8fdcff" },
    { id: "names", e: "✏️", t: "Kids' names", ar: "الأسامي", c: "#2fbf6a", c1: "#7ee8a1" },
    { id: "voice", e: "🔊", t: "Voice & sounds", ar: "الصوت", c: "#8e44ec", c1: "#c9a7ff" },
    { id: "franco", e: "🔤", t: "Reading the sounds", ar: "الفرانكو", c: "#ff9f1c", c1: "#ffd166" },
    { id: "progress", e: "⭐", t: "Stars & progress", ar: "النجوم", c: "#ff5d8f", c1: "#ff9ec0" },
    { id: "feedback", e: "💬", t: "Ideas & feedback", ar: "رأيك", c: "#14b8a6", c1: "#7ee0d2" },
  ];
  views.settings = (sub) => {
    const n = names();
    const page = SETTINGS.find((x) => x.id === sub && !x.href);
    if (!page) return `
      <h1>Settings <span lang="ar">الإعدادات</span></h1>
      <div class="set-grid">
        ${SETTINGS.map((x) => `<a class="set-tile" href="${x.href || "#/settings/" + x.id}" style="--c:${x.c};--c1:${x.c1}">
          <span class="set-ico">${x.e}</span><b>${x.t}</b><span lang="ar">${x.ar}</span></a>`).join("")}
      </div>
      <div class="ver-box">
        <p id="verLine">${versionLine()}</p>
        <button class="btn ghost" id="checkUpd" type="button">🔄 Check for updates</button>
      </div>`;
    const body = {
      names: () => `
      <form class="form" id="namesForm">
        <div class="row">
          <label style="flex:0 0 80px">Emoji<input name="nE" value="${esc(n.noah.emoji)}" maxlength="8"></label>
          <label style="flex:1">Name 1 (English)<input name="nEn" value="${esc(n.noah.en)}" required></label>
          <label style="flex:1">Name 1 (Arabic)<input name="nAr" class="ar" dir="rtl" value="${esc(n.noah.ar)}" required></label>
        </div>
        <div class="row">
          <label style="flex:0 0 80px">Emoji<input name="aE" value="${esc(n.amen.emoji)}" maxlength="8"></label>
          <label style="flex:1">Name 2 (English)<input name="aEn" value="${esc(n.amen.en)}" required></label>
          <label style="flex:1">Name 2 (Arabic)<input name="aAr" class="ar" dir="rtl" value="${esc(n.amen.ar)}" required></label>
        </div>
        <div class="row">
          <button class="btn green" type="submit">💾 Save names</button>
          <button class="btn ghost" type="button" data-say="${esc(n.noah.ar + " و " + n.amen.ar)}">🔊 Hear names</button>
        </div>
      </form>
`,
      franco: () => `
      <div class="card" style="text-align:left">
        <p>The sounds line uses <b>Franco</b> — the way Egyptians type Arabic on their phones:</p>
        <p><b>3</b> = ع (a deep "a" from the throat) · <b>7</b> = ح (a breathy h) · <b>2</b> = ء / ق (a tiny stop, like the middle of "uh-oh")<br>
        <b>kh</b> = خ (like Scottish "loch") · <b>gh</b> = غ (a gargly r) · <b>g</b> = ج (hard g, like "go")</p>
      </div>
`,
      voice: () => `
      <div class="form">
        <label>Read-aloud voice<select id="voicePick" style="font:inherit;padding:10px;border-radius:12px;border:2px solid #eee"></select></label>
        <p id="egStatus" style="margin:0"></p>
        <label class="switch"><input type="checkbox" id="sounds" ${state.sounds === false ? "" : "checked"}> 🫧 Pop sound when tapping buttons</label>
        <label class="switch"><input type="checkbox" id="kidVoices" ${state.kidVoices === false ? "" : "checked"}> 🧒 Kid voices for ${esc(n.noah.en)} &amp; ${esc(n.amen.en)} (higher, younger-sounding)</label>
        <label class="switch"><input type="checkbox" id="youngRec" ${state.youngRec ? "checked" : ""}> 🎙️ Make grown-up recordings sound younger in conversations</label>
        <div class="row"><button class="btn blue" type="button" data-say="أهلًا يا حبايبي! إزيكم النهارده؟ يلا نلعب!">🔊 Test voice</button></div>
        <div class="help">
          <b>Getting a real Egyptian voice:</b>
          <ul>
            ${IS_IOS ? `<li><b>iPhone / iPad:</b> Apple has no Egyptian voice yet. The best fix is <a href="#/voices">🎙️ Family Voices</a>: record Mama, Baba or Teta once, and the app plays them instead of the computer voice.</li>
            <li>For a clearer computer voice: Settings → Accessibility → Spoken Content → Voices → Arabic → <b>Majed</b> → download <b>Enhanced</b>, then pick it above.</li>` : ""}
            <li><b>Best &amp; free: open this app in Microsoft Edge</b> (Windows, Mac, or Android). Edge includes the natural Egyptian voices <b>Salma</b> and <b>Shakir</b> — pick one above.</li>
            <li><b>Windows:</b> Settings → Time &amp; language → Speech → Add voices → <i>Arabic (Egypt)</i>.</li>
            <li>iPhone, iPad, Android and Chrome only have standard (Gulf/MSA-style) Arabic voices — use <a href="#/voices">🎙️ Family Voices</a> for real Egyptian.</li>
          </ul>
        </div>
      </div>
`,
      feedback: () => `
      <p class="sub">Got an idea for a new story, game or word? Something not working? Tell us!</p>
      <div class="form">
        <div class="row fb-kinds">
          ${[["idea", "💡 New idea"], ["bug", "🐞 Something's wrong"], ["love", "❤️ We love it"]].map(([v, l], i) => `
            <label class="mk"><input type="radio" name="fbKind" value="${v}" ${i ? "" : "checked"} hidden><span>${l}</span></label>`).join("")}
        </div>
        <label>Short title<input id="fbTitle" maxlength="80" placeholder="e.g. A story about the zoo"></label>
        <label>Tell us more<textarea id="fbBody" rows="5" placeholder="What would you like, or what happened?"></textarea></label>
        <div class="row"><button class="btn green" type="button" id="fbSend">📨 Send</button></div>
        <p class="help">Sending opens GitHub with your message ready. Tap <b>Create</b> there (you'll need a free GitHub account). Please don't include private details: messages there are public.</p>
      </div>`,
      progress: () => `
      <div class="card">
        <div style="font-size:3rem">⭐ ${state.stars}</div>
        <p>${Object.keys(state.done).length} things finished</p>
        <button class="btn ghost" id="resetProgress">↩️ Reset stars</button>
      </div>`,
    }[page.id]();
    return `<h1>${page.e} ${page.t} <span lang="ar">${page.ar}</span></h1>${body}`;
  };

  // ----- Family Voices (recording studio) -----
  function phraseGroups() {
    const g = [];
    g.push({ id: "letters", title: "🔤 Alphabet", items: ALPHABET.map((a) => ({ ar: `${a.ar}. ${a.word}`, en: `${a.name} · ${a.en}` })) });
    allStories().forEach((st) => g.push({ id: "st-" + st.id, title: `${st.cover || "📖"} ${fill(st.title.en)}`, items: st.pages.map((p) => ({ ar: fill(p.ar, "ar"), en: fill(p.en), s: "arstory" })) }));
    LESSONS.forEach((c) => g.push({ id: "ls-" + c.id, title: `${c.e} Lesson: ${c.title}`, items: c.lines.map((l) => ({ ar: fill(l.ar, "ar"), en: fill(l.en), s: l.s })) }));
    CONVOS.forEach((c) => g.push({ id: "cv-" + c.id, title: `${c.e} ${c.title}`, items: c.lines.map((l) => ({ ar: fill(l.ar, "ar"), en: fill(l.en), s: l.s })) }));
    WORDS.forEach((w) => g.push({ id: "w-" + w.id, title: `${w.e} ${w.title}`, items: w.items.map((it) => ({ ar: it.ar, en: it.en })) }));
    g.push({ id: "game", title: "🎮 Games", items: CHEERS.concat("لأ، جرب تاني").map((ar) => ({ ar, en: "" })) });
    // words heard on their own in the games (Listen & Tap uses each letter's word too)
    g.push({ id: "gw", title: "🔤 Letter words (games)", items: ALPHABET.map((a) => ({ ar: a.word, en: a.en })) });
    // tapping Noah or Amen on the map
    const n = names();
    g.push({ id: "tap", title: "👆 Tap the kids", items: [{ ar: `أنا ${n.noah.ar}!`, en: `I'm ${n.noah.en}!`, s: "N" }, { ar: `أنا ${n.amen.ar}!`, en: `I'm ${n.amen.en}!`, s: "A" }]
      .concat(["F", "B", "M", "L"].map((w) => ({ ar: `أنا ${FAMILY[w].ar}!`, en: `I'm ${FAMILY[w].en}!`, s: w }))) });
    g.push({ id: "listen", title: "👂 Listen & Tap levels", items: LISTEN_LEVELS.flatMap((l) => l.words.map((w) => ({ ar: w.ar, en: w.en }))) });
    g.push({ id: "cups", title: "🏆 Cups", items: [{ ar: CUP_SAY, en: "Congratulations! You won the cup!" }, { ar: CHAMP_SAY, en: "Congratulations! You're the champion!" }] });
    g.push({ id: "dress", title: "👗 Dress up", items: [{ ar: DRESS_TITLE, en: "What shall we wear?" }].concat(WARDROBE.flatMap((sec) => sec.items.map((it) => ({ ar: it.ar, en: it.en })))) });
    // the Arabic word buttons inside the English books
    const bw = new Map();
    BOOKS.forEach((b) => b.pages.forEach((pg) => String(pg.text).replace(/\{\{(.+?)\|(.+?)\|(.+?)\}\}/g, (_, tr, ar, en) => bw.set(ar, en))));
    g.push({ id: "bkw", title: "📖 Arabic words in the books", items: [...bw].map(([ar, en]) => ({ ar, en })) });
    g.forEach((x) => x.items.forEach((it) => (it.k = clean(it.ar))));
    return g;
  }
  window.ahlanPhrases = phraseGroups; // used by tools/gemini-voices.cjs
  let openGroup = "letters";
  views.voices = () => {
    const groups = phraseGroups();
    const all = groups.flatMap((x) => x.items), done = all.filter((i) => hasRec(i.k)).length;
    const canRec = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
    return `
      <h1>Family Voices <span lang="ar">صوت العيلة</span></h1>
      <p class="sub">Record Mama, Baba or Teta saying each line in Egyptian Arabic. The app then plays <b>your voice</b> everywhere instead of the computer voice.</p>
      ${canRec ? "" : `<div class="note" style="display:block;background:#fff0f3">🎙️ The microphone isn't available here. Open the app from its own website (in Safari) to record. You can still play and import recordings.</div>`}
      <div class="card" style="text-align:left;margin:12px 0">
        <b>${done} / ${all.length}</b> lines recorded
        <div class="progress" style="margin:8px 0 0;max-width:none"><div style="width:${(done / all.length) * 100}%"></div></div>
        <p class="help">Tap 🎙️ to start, then tap ⏹️ when you finish. Recordings stay on this device. Use <b>Share / Export</b> to send them to the iPad (AirDrop) or keep a backup.</p>
        ${(() => {
          const waiting = [...recs.keys()].filter((k) => !family[k]).length;
          return cloud.token()
            ? `<p class="help">☁️ <b>Online saving is on.</b> New recordings upload by themselves and play on every device.</p>
               <div class="row">${waiting ? `<button class="btn green" id="cloudUpAll">☁️ Upload ${waiting} recording${waiting > 1 ? "s" : ""} from this device</button>` : ""}
               <button class="btn ghost" id="cloudOff">Turn off on this device</button></div>`
            : `<details class="cloud-setup"><summary>☁️ <b>Save recordings online for every device</b></summary>
               <p class="help">Recordings are saved in the app's GitHub repo (${esc(cloud.repo())}), so the iPhone, the iPad and Teta's phone all play them. You only need this on the device you <b>record</b> with:</p>
               <ol class="help"><li>On github.com: Settings → Developer settings → Personal access tokens → <b>Fine-grained tokens</b> → Generate new token.</li>
               <li>Repository access: <b>Only select repositories</b> → ${esc(cloud.repo().split("/")[1])}. Permissions → <b>Contents: Read and write</b>.</li>
               <li>Copy the token and paste it here. It stays on this device only.</li></ol>
               <div class="row"><input id="cloudToken" type="password" placeholder="github_pat_…" autocomplete="off" style="flex:1;min-width:200px">
               <button class="btn green" id="cloudOn">Save key</button></div></details>`;
        })()}
        <div class="row">
          <button class="btn blue" id="exportRecs">📤 Share / Export</button>
          <label class="btn ghost" style="cursor:pointer">📥 Import<input type="file" id="importRecs" accept=".json,application/json" hidden></label>
        </div>
      </div>
      ${groups.map((g) => {
        const d = g.items.filter((i) => hasRec(i.k)).length;
        return `<details class="card recgroup" data-group="${esc(g.id)}" ${g.id === openGroup ? "open" : ""} style="text-align:left;margin-bottom:10px">
          <summary><b>${esc(g.title)}</b> <span class="help">${d}/${g.items.length}${d === g.items.length ? " ✅" : ""}</span></summary>
          ${g.items.map((it) => `
            <div class="recrow">
              <div style="flex:1"><div class="b-ar" lang="ar">${esc(it.ar)}</div><div class="en">${esc(it.en)}</div></div>
              <button class="icon-btn" data-say="${esc(it.ar)}" aria-label="Play">${hasRec(it.k) ? "▶️" : "🔊"}</button>
              ${canRec ? `<button class="icon-btn rec" data-rec="${esc(it.k)}" aria-label="Record">🎙️</button>` : ""}
              ${family[it.k] ? `<span class="cloud-tag" title="Saved online">☁️</span>` : ""}
              ${recs.has(it.k) || (family[it.k] && cloud.token()) ? `<button class="icon-btn" data-unrec="${esc(it.k)}" aria-label="Delete recording">🗑️</button>` : ""}
            </div>`).join("")}
        </details>`;
      }).join("")}`;
  };

  let rec = null; // { key, mr, chunks, btn }
  async function toggleRecord(btn) {
    if (rec) { rec.mr.stop(); return; }          // a tap while recording = stop
    stopSpeaking();
    let stream;
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); }
    catch (e) { toast("Please allow the microphone 🎙️", 3000); return; }
    const type = ["audio/mp4", "audio/webm;codecs=opus", "audio/webm"].find((t) => window.MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(t));
    const mr = new MediaRecorder(stream, type ? { mimeType: type } : undefined);
    const chunks = [];
    const k = btn.dataset.rec;
    rec = { key: k, mr };
    mr.ondataavailable = (e) => e.data.size && chunks.push(e.data);
    mr.onstop = async () => {
      stream.getTracks().forEach((t) => t.stop());
      rec = null;
      btn.textContent = "🎙️"; btn.classList.remove("live");
      if (!chunks.length) return;
      const blob = new Blob(chunks, { type: mr.mimeType || type || "audio/mp4" });
      recs.set(k, blob); await tx("readwrite", (st) => st.put(blob, k));
      rememberOpen(); render(true);
      playRec(k);
      if (cloud.token()) cloud.upload([[k, blob]]);
    };
    mr.start();
    btn.textContent = "⏹️"; btn.classList.add("live");
  }
  const rememberOpen = () => { const o = document.querySelector("details.recgroup[open]"); if (o) openGroup = o.dataset.group; };
  // ----- Save family recordings online, in the app's GitHub repo, so every device plays them -----
  const cloud = {
    token: () => localStorage.getItem("ahlan-gh-token") || "",
    repo: () => (location.hostname.endsWith(".github.io") ? `${location.hostname.split(".")[0]}/${location.pathname.split("/")[1]}` : "maomran/egykid"),
    busy: false,
    async api(path, opts = {}) {
      const r = await fetch(`https://api.github.com/repos/${cloud.repo()}/contents/${path}`, {
        ...opts, cache: "no-store",
        headers: { Authorization: `Bearer ${cloud.token()}`, Accept: opts.raw ? "application/vnd.github.raw+json" : "application/vnd.github+json", ...(opts.body ? { "Content-Type": "application/json" } : {}) },
      });
      if (!r.ok && !(opts.ok404 && r.status === 404)) { const e = new Error((await r.json().catch(() => ({}))).message || "HTTP " + r.status); e.status = r.status; throw e; }
      return r.status === 404 ? null : opts.raw ? r.text() : r.json();
    },
    // change family-voices.json; tries again if someone else changed it at the same moment
    async editList(fn) {
      for (let i = 0; i < 4; i++) {
        const meta = await cloud.api("family-voices.json", { ok404: true });
        const list = meta ? JSON.parse(await cloud.api("family-voices.json", { raw: true })) : { app: "ahlan-noah-amen", recordings: {} };
        list.recordings = list.recordings || {};
        fn(list.recordings);
        const content = btoa(unescape(encodeURIComponent(JSON.stringify(list, null, 1))));
        try { await cloud.api("family-voices.json", { method: "PUT", body: JSON.stringify({ message: "Family Voices: update list", content, ...(meta ? { sha: meta.sha } : {}) }) }); family = list.recordings; return; }
        catch (e) { if (e.status !== 409 && e.status !== 422) throw e; }
      }
      throw new Error("Couldn't update the list, try again");
    },
    async upload(items) {
      if (cloud.busy) { toast("Still uploading… ☁️"); return; }
      cloud.busy = true;
      try {
        const done = {};
        for (const [k, blob] of items) {
          const ext = /webm/.test(blob.type) ? "webm" : "m4a";
          const h = [...new Uint8Array(await crypto.subtle.digest("SHA-1", new TextEncoder().encode(k)))].slice(0, 6).map((b) => b.toString(16).padStart(2, "0")).join("");
          const path = `voices/family/${h}-${Date.now().toString(36)}.${ext}`;
          const content = (await blobToDataURL(blob)).split(",")[1];
          await cloud.api(path, { method: "PUT", body: JSON.stringify({ message: "Family Voices: " + k.slice(0, 40), content }) });
          done[k] = path;
        }
        await cloud.editList((r) => Object.assign(r, done));
        Object.assign(bundled, done);
        toast(`☁️ Saved online — every device will have ${items.length > 1 ? "them" : "it"} in a minute or two`, 3500);
      } catch (e) {
        toast(e.status === 401 || e.status === 403 || e.status === 404 ? "☁️ Upload refused: check the GitHub key in Family Voices" : "☁️ Couldn't upload (" + e.message + "). It's still saved on this device.", 4500);
      } finally { cloud.busy = false; if (location.hash === "#/voices") { rememberOpen(); render(true); } }
    },
    async remove(k) {
      if (!cloud.token() || !family[k]) return;
      try { await cloud.editList((r) => delete r[k]); delete bundled[k]; toast("☁️ Removed online too"); } catch (e) { toast("☁️ Couldn't remove it online: " + e.message, 3500); }
    },
  };
  const blobToDataURL = (b) => new Promise((res) => { const r = new FileReader(); r.onload = () => res(r.result); r.readAsDataURL(b); });
  async function exportRecs() {
    if (!recs.size) { toast("Record something first 🎙️"); return; }
    const out = { app: "ahlan-noah-amen", version: 1, recordings: {} };
    for (const [k, b] of recs) out.recordings[k] = await blobToDataURL(b);
    const file = new File([JSON.stringify(out)], "recordings.json", { type: "application/json" });
    try {
      if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: "Family Voices" }); return; }
    } catch (e) { if (e.name === "AbortError") return; }
    const a = document.createElement("a");
    a.href = URL.createObjectURL(file); a.download = "recordings.json"; document.body.appendChild(a); a.click(); a.remove();
    toast("Saved recordings.json 📤");
  }
  async function importRecs(fileInput) {
    const f = fileInput.files[0]; if (!f) return;
    try {
      const data = JSON.parse(await f.text()).recordings || {};
      let n = 0;
      for (const [k, url] of Object.entries(data)) {
        const blob = await (await fetch(url)).blob();
        recs.set(k, blob); await tx("readwrite", (st) => st.put(blob, k)); n++;
      }
      toast(`Imported ${n} recordings 🎉`); rememberOpen(); render(true);
    } catch (e) { toast("That file didn't work 🙈"); }
  }

  // ----- Character designer -----
  const DESIGN = [
    ["outfit", "Outfit", ["everyday", "pajamas", "egypt", "cozy", "tutu", "gown"]],
    ["skin", "Skin", ["#fde0c5", "#ecc19b", "#f2c79b", "#e0ac69", "#c68642", "#8d5524", "#5c3a21"]],
    ["hairStyle", "Hair style", ["bigcurls", "topcurls", "curly", "neat", "spiky", "wavy", "buzz", "short", "long", "straight", "baby"]],
    ["hair", "Hair color", ["#24150d", "#1b1b1b", "#4a2c1a", "#7b4a26", "#b5651d", "#e6be8a", "#a52a2a"]],
    ["eyes", "Eyes", ["#2b2b2b", "#3b2416", "#6b4226", "#8e6b3e", "#4f7942", "#4a90d9"]],
    ["top", "Top", ["sweater", "hoodie", "tee", "polo", "pajama", "jersey", "halfzip", "tutu", "gown"]],
    ["shirt", "Top color", ["#4cc3e6", "#4d72a3", "#4895ef", "#43aa8b", "#ef476f", "#ffb703", "#9b5de5", "#f77f00", "#e9ecef", "#2b2d42"]],
    ["emblem", "Picture on top", ["puppy", "badge", "none", "★", "♥", "⚽", "☀", "✿", "⚡", "🦁", "🚀"]],
    ["bottom", "Bottoms", ["pants", "shorts", "skirt", "tutu", "gown"]],
    ["pattern", "Pattern", ["none", "paws", "lightning"]],
    ["pants", "Bottoms color", ["#5fcbe8", "#cfc7bf", "#33415c", "#3d5a80", "#f4a261", "#6c757d", "#2b2d42", "#a3b18a"]],
    ["shoeStyle", "Shoe style", ["sneakers", "clogs", "barefoot"]],
    ["shoe", "Shoe color", ["#5b7fe0", "#1f2d5c", "#ef476f", "#ffb703", "#06d6a0", "#118ab2", "#e9ecef", "#2b2d42"]],
    ["socks", "Socks", ["short", "tall"]],
    ["height", "Height", ["baby", "short", "normal", "tall", "taller"]],
    ["body", "Body", ["kid", "teen", "adult"]],
    ["glasses", "Glasses", [false, true, "sun"]],
    ["beard", "Beard", [false, "stubble"]],
    ["headband", "Headband", ["none", "padded", "bow"]],
    ["bag", "Bag", [false, true]],
    ["freckles", "Freckles", [false, true]],
    ["lashes", "Eyelashes", [false, true]],
  ];
  let designWho = "N";
  views.design = () => {
    const n = names(), L = look(designWho);
    const nm = charName;
    return `
      <h1>Design the characters 🎨</h1>
      <p class="sub">Make ${esc(n.noah.en)}, ${esc(n.amen.en)}, Farishta, Baba, Mama and baby Layan look like the real family. Changes show up everywhere in the app.</p>
      <div class="tabs">${PEOPLE.map((w) => `<button class="chip ${w === designWho ? "on" : ""}" data-dwho="${w}">${nm(w).emoji} ${esc(nm(w).en)}</button>`).join("")}</div>
      <div class="designer">
        <button class="design-preview scene-garden" data-kid-preview="${designWho}">
          <span class="dp-kid">${kidSVG(designWho, "", L)}</span>
          <span class="tag">${esc(nm(designWho).en)}</span>
        </button>
        <div class="design-opts">
          ${DESIGN.map(([key, label, vals]) => `
            <div class="dopt"><b>${label}</b><div class="dvals">
              ${vals.map((v) => {
                const on = key === "outfit" ? (L.outfit || "everyday") === v : L[key] === v;
                const isColor = typeof v === "string" && v.startsWith("#");
                const lbl = typeof v === "boolean" ? (v ? "Yes" : "No") : isColor ? "" : esc(v);
                return `<button class="dval ${on ? "on" : ""} ${isColor ? "swatch" : ""}" data-look="${key}" data-val="${esc(JSON.stringify(v))}" ${isColor ? `style="background:${v}"` : ""} aria-label="${label} ${esc(String(v))}">${lbl}</button>`;
              }).join("")}
            </div></div>`).join("")}
          <div class="row" style="margin-top:8px"><button class="btn ghost" id="lookReset">↩️ Back to original</button><a class="btn green" href="#/convo/hello" style="text-decoration:none">▶ See them talk</a></div>
        </div>
      </div>`;
  };

  views.notFound = () => `<div class="card"><h1>🙈 Oops!</h1><p><a href="#/">Go home</a></p></div>`;

  // ---------------- Router ----------------
  function route() {
    const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean).map(decodeURIComponent);
    const [a, b, c] = parts;
    switch (a) {
      case undefined: return views.home();
      case "alphabet": return b !== undefined ? views.letter(b) : views.alphabet();
      case "books": return views.books();
      case "mystories": return views.mystories();
      case "story": return views.story(b, c);
      case "convos": return views.convos();
      case "convo": return views.convo(b);
      case "words": return views.words(b);
      case "games": return views.games();
      case "rewards": return views.rewards();
      case "party": return views.party();
      case "game": return b === "dress" ? views.dress() : b === "listen" && !c ? views.levels() : views.game(b, c);
      case "create": return views.create(b);
      case "book": return views.book(b, c);
      case "settings": return views.settings(b);
      case "voices": return views.voices();
      case "design": return views.design();
      default: return views.notFound();
    }
  }
  // The ⬅️ button goes one level up, and from any main page straight to the map
  function upFrom(h) {
    const [a, b, c] = h.replace(/^#\/?/, "").split("/");
    if (a === "game" && b === "listen" && c) return "#/game/listen";
    if (a === "settings" && b) return "#/settings";
    if (a === "voices" || a === "design") return "#/settings";
    if (a === "game" || a === "rewards") return "#/games";
    if (a === "party") return "#/rewards";
    if (a === "alphabet" && b !== undefined) return "#/alphabet";
    if (a === "story") return "#/books";
    if (a === "book" || (a === "create" && b)) return "#/create";
    return "#/";
  }
  function render(keepScroll) {
    const y = window.scrollY;
    stopSpeaking();
    app.innerHTML = route();
    $("#backBtn").hidden = !location.hash || location.hash === "#/";
    const sect = (location.hash.match(/^#\/(\w+)/) || [, "home"])[1];
    const map = { home: "home", games: "games", game: "games", alphabet: "letters", words: "words", design: "design", create: "books", book: "books" };
    document.body.classList.toggle("no-dock", ["convo","book","story","game"].includes(sect));
  document.querySelectorAll(".dock a").forEach((a) => a.classList.toggle("on", a.dataset.sect === (map[sect] || "")));
    const n = names();
    $("#brandNames").textContent = `${n.noah.en} & ${n.amen.en}`;
    renderStars();
    if (location.hash.startsWith("#/create/write")) { const p = $("#pages"); p.insertAdjacentHTML("beforeend", pageEditor(1) + pageEditor(2) + pageEditor(3)); }
    fillVoicePicker();
    if (location.hash.startsWith("#/convo/")) initConvo(location.hash.split("/")[2]);
    window.scrollTo(0, keepScroll === true ? y : 0);
  }

  // ---------------- Events ----------------
  // In-page "tap again to confirm" (browser dialogs are blocked in some viewers)
  let armed = null;
  const confirmTap = (key, msg) => {
    if (armed === key) { armed = null; return true; }
    armed = key; toast(msg); setTimeout(() => { if (armed === key) armed = null; }, 3000);
    return false;
  };

  // A tiny "pop" when kids tap buttons (turn off in Settings)
  let actx = null;
  function pop() {
    if (state.sounds === false) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      const o = actx.createOscillator(), g = actx.createGain(), t0 = actx.currentTime;
      o.type = "sine"; o.frequency.setValueAtTime(520, t0); o.frequency.exponentialRampToValueAtTime(980, t0 + 0.08);
      g.gain.setValueAtTime(0.12, t0); g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.12);
      o.connect(g).connect(actx.destination); o.start(t0); o.stop(t0 + 0.13);
    } catch (e) { /* no sound */ }
  }
  document.addEventListener("click", (ev) => {
    const t = ev.target.closest("button, a");
    if (!t) return;
    if (t.matches(".btn, .ctl, .dock a, .stop, .chip, .tile, .choice, .dval, .icon-btn, .book, .convo-card2, .letter-btn, .set-tile")) pop();
    if (t.id === "backBtn") { location.hash = upFrom(location.hash); return; }
    if (t.dataset.del) {
      ev.preventDefault();
      if (confirmTap("del-" + t.dataset.del, "Tap 🗑️ again to delete")) { state.custom = state.custom.filter((s) => s.id !== t.dataset.del); save(); render(); }
      return;
    }
    if (t.dataset.toggle) {
      state[t.dataset.toggle] = !state[t.dataset.toggle]; save();
      if (location.hash.startsWith("#/convo/")) { t.classList.toggle("on", state[t.dataset.toggle]); cvSubs(); } else render();
      return;
    }
    if (t.dataset.choice !== undefined) { answer(t); return; }
    if (t.classList.contains("flip")) { t.classList.toggle("flipped"); speak(t.dataset.say); award("word-" + t.dataset.say); return; }
    if (t.id === "cvPlay" || t.id === "cvCover") { cvPlayPause(); return; }
    if (t.id === "cvNext") { cvShow(cv.i + 1); return; }
    if (t.id === "cvPrev") { cvShow(cv.i - 1); return; }
    if (t.id === "cvAgain") { cvShow(cv.i < 0 ? 0 : Math.min(cv.i, getScript(cv.id).lines.length - 1)); return; }
    if (t.dataset.seg !== undefined) { cv.playing = true; cvShow(+t.dataset.seg); $("#stage").scrollIntoView({ block: "nearest", behavior: "smooth" }); return; }
    if (t.dataset.kid) { kidTap(t.dataset.kid); return; }
    if (t.dataset.mode) { cv.mode = t.dataset.mode; document.querySelectorAll("[data-mode]").forEach((b) => b.classList.toggle("on", b === t)); if (cv.i >= 0 && !cv.ended) cvShow(cv.i); return; }
    if (t.id === "cvSaid") { award(null, 1); toast("Bravo! ⭐"); const k = document.querySelector(".char.glow"); k && k.classList.add("act-happy"); setTimeout(() => cvShow(cv.i + 1), 700); return; }
    if (t.id === "cvHint") { const l = getScript(cv.id).lines[cv.i]; const k = kidEl(l.s); speak(fill(l.ar, "ar"), { pitch: kidPitch(l.s), kid: true, onstart: () => k.classList.add("talking"), onend: () => k.classList.remove("talking") }); return; }
    if (t.id === "again") { game = null; render(); return; }
    if (t.id === "addPage") { const p = $("#pages"); p.insertAdjacentHTML("beforeend", pageEditor(p.children.length + 1)); return; }
    if (t.id === "resetProgress") { if (confirmTap("reset", "Tap again to reset stars")) { state.stars = 0; state.done = {}; save(); render(); } return; }
    if (t.dataset.dwho) { designWho = t.dataset.dwho; render(true); return; }
    if (t.dataset.look) {
      state.looks = state.looks || {}; state.looks[designWho] = state.looks[designWho] || {};
      const key = t.dataset.look, val = JSON.parse(t.dataset.val), mine = state.looks[designWho];
      if (key === "outfit") {
        // "pajamas" puts the whole outfit on; "everyday" takes it off again (back to the usual clothes)
        OUTFIT_KEYS.forEach((k) => delete mine[k]);
        if (OUTFITS[val]) Object.assign(mine, OUTFITS[val]);
      }
      mine[key] = val; save(); render(true); return;
    }
    if (t.id === "lookReset") { if (state.looks) delete state.looks[designWho]; save(); render(true); toast("Back to the original look"); return; }
    if (t.dataset.dressWho) { dressWho = t.dataset.dressWho; render(true); return; }
    if (t.dataset.locked) { toast(`Collect ${t.dataset.locked} ⭐ to win this prize! 🏆`); return; }
    if (t.id === "printCert") { window.print(); return; }
    if (t.dataset.wear) { const [si, ii] = t.dataset.wear.split(".").map(Number); const it = WARDROBE[si].items[ii]; wear(it.set); redress(it.ar); return; }
    if (t.id === "dressStage") { const st = $("#dressStage .dp-kid"); st.classList.add("talking"); speak(`أنا ${charName(dressWho).ar}!`, { pitch: kidPitch(dressWho), kid: dressWho !== "B" && dressWho !== "M", onend: () => st.classList.remove("talking") }); return; }
    if (t.id === "dressRandom") {
      const pick = (si) => WARDROBE[si].items[Math.floor(Math.random() * WARDROBE[si].items.length)];
      const top = pick(0), bot = pick(2);
      wear(Object.assign({ hat: "none", cape: false, medal: false }, top.set, top.set.bottom ? {} : bot.set, [OUTFITS.pajamas, OUTFITS.tutu, OUTFITS.gown].includes(top.set) ? {} : Object.assign({}, pick(1).set, pick(3).set), pick(4).set));
      redress(DRESS_TITLE); return;
    }
    if (t.id === "dressReset") { if (state.looks) delete state.looks[dressWho]; save(); redress(); toast("Back to the original clothes"); return; }
    if (t.dataset.kidPreview) { const k = t.querySelector(".dp-kid"); k.classList.remove("poke"); void k.offsetWidth; k.classList.add("poke", "talking"); speak(`أنا ${charName(designWho).ar}!`, { pitch: kidPitch(designWho), kid: designWho !== "B" && designWho !== "M", onend: () => k.classList.remove("talking") }); return; }
    if (t.id === "readMe") { const ar = t.dataset.ar; speakEn(t.dataset.text, ar ? () => setTimeout(() => speak(ar), 350) : null); return; }
    if (t.classList.contains("aw")) { speak(t.dataset.say); t.classList.add("said"); return; }
    if (t.id === "mkRandom") {
      document.querySelectorAll("#makerForm .dvals").forEach((g) => { const r = g.querySelectorAll("input"); r[Math.floor(Math.random() * r.length)].checked = true; });
      $("#makerForm").requestSubmit(); return;
    }
    if (t.dataset.delbook) {
      ev.preventDefault();
      if (confirmTap("delbook-" + t.dataset.delbook, "Tap 🗑️ again to delete this book")) { state.books = (state.books || []).filter((x) => x.id !== t.dataset.delbook); save(); render(); }
      return;
    }
    if (t.dataset.rec) { toggleRecord(t); return; }
    if (t.id === "checkUpd") {
      UPD.state = ""; const v = document.getElementById("verLine"); if (v) v.innerHTML = versionLine();
      checkForUpdate(true).then(() => { if (UPD.state === "latest") toast("You have the latest version ✅"); else if (UPD.state === "offline") toast("No internet: try again later 📴"); });
      return;
    }
    if (t.id === "fbSend") {
      const kind = (document.querySelector("input[name=fbKind]:checked") || {}).value || "idea";
      const tag = { idea: "💡 Idea", bug: "🐞 Problem", love: "❤️ Love" }[kind];
      const title = ($("#fbTitle").value || "").trim(), body = ($("#fbBody").value || "").trim();
      if (!title && !body) { toast("Write a few words first ✏️"); return; }
      const info = `\n\n---\nFrom the app · ${IS_IOS ? "iPhone/iPad" : navigator.platform || "device"} · ${new Date().toISOString().slice(0, 10)}`;
      const url = `https://github.com/${cloud.repo()}/issues/new?title=${encodeURIComponent(`${tag}: ${title || body.slice(0, 60)}`)}&body=${encodeURIComponent(body + info)}`;
      window.open(url, "_blank");
      toast("Opening GitHub… tap Create to send 📨", 3500);
      return;
    }
    if (t.id === "cloudOn") {
      const v = ($("#cloudToken").value || "").trim();
      if (!v) { toast("Paste the GitHub key first"); return; }
      localStorage.setItem("ahlan-gh-token", v);
      fetch(`https://api.github.com/repos/${cloud.repo()}`, { cache: "no-store", headers: { Authorization: `Bearer ${v}` } })
        .then((r) => r.json().then((j) => { if (!r.ok) throw new Error(j.message || r.status); if (!(j.permissions && j.permissions.push)) throw new Error("it can't save to " + cloud.repo() + " (needs Contents: Read and write)"); }))
        .then(() => { toast("☁️ Key works! Online saving is on"); rememberOpen(); render(true); })
        .catch((e) => { localStorage.removeItem("ahlan-gh-token"); toast("That key didn't work: " + e.message, 4000); });
      return;
    }
    if (t.id === "cloudOff") { localStorage.removeItem("ahlan-gh-token"); toast("Online saving turned off on this device"); rememberOpen(); render(true); return; }
    if (t.id === "cloudUpAll") { cloud.upload([...recs].filter(([k]) => !family[k])); return; }
    if (t.dataset.unrec) {
      if (confirmTap("unrec-" + t.dataset.unrec, "Tap 🗑️ again to delete this recording")) {
        recs.delete(t.dataset.unrec); tx("readwrite", (st) => st.delete(t.dataset.unrec)); cloud.remove(t.dataset.unrec); rememberOpen(); render(true);
      }
      return;
    }
    if (t.id === "exportRecs") { exportRecs(); return; }
    if (t.dataset.say) { speak(t.dataset.say); }
  });

  document.addEventListener("submit", (ev) => {
    ev.preventDefault();
    const f = ev.target;
    if (f.id === "namesForm") {
      const v = (k) => f.elements[k].value.trim();
      state.names = {
        noah: { en: v("nEn"), ar: v("nAr"), emoji: v("nE") || "🧒" },
        amen: { en: v("aEn"), ar: v("aAr"), emoji: v("aE") || "👦" },
      };
      save(); render(); toast("Names saved! 💛");
    }
    if (f.id === "storyForm") {
      const pages = [...f.querySelectorAll(".page-edit")].map((pe) => {
        const q = (k) => pe.querySelector(`[name="${k}"]`).value.trim();
        const who = q("who"), act = q("act");
        return { scene: q("scene"), kids: who === "both" ? { N: act, A: act } : who ? { [who]: act } : {}, items: q("pic") ? [[q("pic"), 50, 44, 3.4, "bounce"]] : [], text: q("text") };
      }).filter((p) => p.text);
      if (!pages.length) { toast("Write at least one page ✍️"); return; }
      const book = { id: "my-" + Date.now().toString(36), mine: true, cover: f.elements.cover.value.trim() || "📖", color: "#06d6a0", title: f.elements.title.value.trim(), pages };
      state.books = (state.books || []).concat(book); save();
      toast("Book saved! 📚"); location.hash = `#/book/${book.id}/0`;
    }
    if (f.id === "makerForm") {
      const v = (k) => f.querySelector(`[name="${k}"]:checked`).value;
      const book = makeBook({ who: v("who"), place: v("place"), thing: v("thing"), buddy: v("buddy"), ending: v("ending") });
      state.books = (state.books || []).concat(book); save();
      location.hash = `#/book/${book.id}/0`;
    }
  });

  document.addEventListener("change", (ev) => {
    if (ev.target.id === "importRecs") { importRecs(ev.target); return; }
    if (ev.target.id === "kidVoices") { state.kidVoices = ev.target.checked; save(); speak("أنا " + names().noah.ar + "!", { pitch: kidPitch("N"), kid: true }); return; }
    if (ev.target.id === "sounds") { state.sounds = ev.target.checked; save(); pop(); return; }
    if (ev.target.id === "youngRec") { state.youngRec = ev.target.checked; save(); return; }
    if (ev.target.id === "voicePick") { state.voice = ev.target.value; save(); fillVoicePicker(); speak("أهلًا! أنا هقرالكم الحواديت."); }
  });

  // Swipe left/right to turn book pages
  let sx = null, sy = null;
  document.addEventListener("touchstart", (e) => { if (e.target.closest("#ebook")) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; } }, { passive: true });
  document.addEventListener("touchend", (e) => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; sx = null;
    if (Math.abs(dx) < 50 || Math.abs(dy) > Math.abs(dx)) return;
    const m = location.hash.match(/^#\/book\/([^/]+)\/(\d+)/); if (!m) return;
    location.hash = `#/book/${m[1]}/${Math.max(0, +m[2] + (dx < 0 ? 1 : -1))}`;
  });
  document.addEventListener("keydown", (e) => {
    const m = location.hash.match(/^#\/book\/([^/]+)\/(\d+)/); if (!m) return;
    if (e.key === "ArrowRight") location.hash = `#/book/${m[1]}/${+m[2] + 1}`;
    if (e.key === "ArrowLeft" && +m[2] > 0) location.hash = `#/book/${m[1]}/${+m[2] - 1}`;
  });

  window.addEventListener("hashchange", () => render());
  // Opening the home-screen app starts on the map (but a reload after an update stays where it was)
  const standalone = window.navigator.standalone || (window.matchMedia && matchMedia("(display-mode: standalone)").matches);
  if (standalone && !sessionStorage.getItem("ahlan-updated") && location.hash && location.hash !== "#/") history.replaceState(null, "", "#/");
  render();
  // Loading screen: shows at least ~0.5 s, at most ~1.5 s. Meanwhile, look for a newer version
  // (reload straight into it) and load the voice list.
  (async () => {
    const splash = document.getElementById("splash");
    if (!splash) return;
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const fresh = location.protocol.startsWith("http") && !sessionStorage.getItem("ahlan-updated")
      ? siteVersion().then((v) => { if (v && v !== APP_V && reloadInto(v)) return new Promise(() => {}); })
      : Promise.resolve();
    await Promise.race([Promise.all([fresh, recLoaded, wait(500)]), wait(1500)]);
    splash.classList.add("gone");
    setTimeout(() => splash.remove(), 400);
  })();
  recLoaded.then(() => { if (location.hash.startsWith("#/voices")) render(true); });

  // Offline support + "Add to Home Screen" (only where service workers are allowed)
  if ("serviceWorker" in navigator && location.protocol === "https:") {
    // updateViaCache "none": always check for a new version; reload once when it takes over
    const hadController = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then((r) => r.update()).catch(() => {});
    let reloaded = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => { if (hadController && !reloaded) { reloaded = true; location.reload(); } });
    document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") navigator.serviceWorker.getRegistration().then((r) => r && r.update()); });
  }

  // A home-screen app on iPhone is usually just paused, not closed, so reopening it doesn't load
  // anything new. Each time it comes back on screen, compare each file's fingerprint (ETag) on the
  // website with the one we started with, and reload when anything changed.
  const APP_FILES = ["index.html", "app.js", "style.css", "data.js", "books.js"];
  // the version on the website: the ?v= number index.html loads app.js with
  // Reload into a newer version: ask for the page by its version number (so GitHub's servers can't
  // hand back an old copy), and only once per version, so it can never loop.
  function reloadInto(site) {
    const key = "ahlan-reloaded-for";
    if (site && sessionStorage.getItem(key) === site) { UPD.state = "pending"; return false; }
    if (site) sessionStorage.setItem(key, site);
    sessionStorage.setItem("ahlan-updated", "1");
    location.replace(location.pathname + "?v=" + (site || "0") + "." + Date.now().toString(36) + location.hash);
    return true;
  }
  function siteVersion() {
    return fetch(`index.html?t=${Date.now()}`, { cache: "no-store" }).then((r) => (r.ok ? r.text() : "")).then((t) => (t.match(/app\.js\?v=(\d+)/) || [])[1] || "").catch(() => "");
  }
  const tagOf = (f) => fetch(`${f}?t=${Date.now()}`, { method: "HEAD", cache: "no-store" })
    .then((r) => (r.ok ? r.headers.get("etag") || r.headers.get("last-modified") || "" : "")).catch(() => "");
  const tagsNow = () => Promise.all(APP_FILES.map(tagOf));
  let startTags = null, lastCheck = 0;
  if (location.protocol.startsWith("http")) tagsNow().then((t) => { startTags = t; checkForUpdate(true); });
  async function checkForUpdate(force) {
    if (!force && (!startTags || Date.now() - lastCheck < 20000 || rec)) return;
    lastCheck = Date.now();
    await refreshVoices();
    const [now, site] = await Promise.all([tagsNow(), siteVersion()]);
    const changed = (startTags && now.some((t, i) => t && startTags[i] && t !== startTags[i])) || (site && site !== APP_V);
    UPD.at = Date.now();
    UPD.state = now.every((t) => !t) && !site ? "offline" : changed ? "updating" : "latest";
    if (!changed) startTags = now; // after a reload that landed on the newest files
    if (changed && reloadInto(site)) return;
    if (!startTags && UPD.state !== "offline") startTags = now;
    const v = document.getElementById("verLine"); if (v) v.innerHTML = versionLine();
  }
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") checkForUpdate(); });
  window.addEventListener("pageshow", (e) => { if (e.persisted) checkForUpdate(); });
  window.addEventListener("focus", checkForUpdate);
  if (sessionStorage.getItem("ahlan-updated")) { sessionStorage.removeItem("ahlan-updated"); setTimeout(() => toast(`Updated to version ${APP_V} ✨`), 600); }
})();
