(() => {
  const W = window.WRAP;
  const $ = (id) => document.getElementById(id);
  const stage = $("stage");
  const slideEl = $("slide");

  /* ---------- small helpers ---------- */
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const at = (seconds, cls = "in") => `class="${cls}" style="animation-delay:${seconds}s"`;
  const tag = (name, cls, seconds, text, anim = "in") =>
    `<${name} class="${cls} ${anim}" style="animation-delay:${seconds}s">${esc(text)}</${name}>`;
  const initials = (name) => name.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  const rings = '<div class="rings"><i></i><i></i><i></i></div>';

  const face = (name, photo, seconds) =>
    `<div class="face slam" style="animation-delay:${seconds}s${photo ? `;background-image:url('${encodeURI(photo)}')` : ""}">${photo ? "" : esc(initials(name))}</div>`;

  /* Calm confetti: fewer, slower, muted department colours (DESIGN.md). */
  const confetti = (delay) => {
    const colours = ["#e8a34c", "#c97b3d", "#f2d5a0", "#b5562a", "#fff3e0"];
    let bits = "";
    for (let i = 0; i < 36; i++) {
      bits += `<i style="left:${Math.random() * 100}%;background:${colours[i % 5]};animation-delay:${delay + Math.random() * 1.6}s"></i>`;
    }
    return `<div class="confetti">${bits}</div>`;
  };

  /* ---------- the story: one entry per screen ---------- */
  const slides = [];
  const add = (seconds, html, opts = {}) => slides.push({ seconds, html, ...opts });

  for (const s of W.intro) {
    add(5, `<div class="screen">${rings}
      ${tag("p", "kicker", 0.1, s.kicker)}
      ${tag("h2", "title", 0.5, s.title, "slam")}
      ${tag("p", "sub", 1.3, s.sub)}</div>`);
  }

  add(3, `<div class="screen">${tag("h2", "title", 0.1, "First, your vitals.", "slam")}</div>`);

  for (const s of W.stats) {
    add(5, `<div class="screen">${rings}
      <div class="number slam" data-count="${Number(s.number)}">0</div>
      ${tag("p", "sub", 0.8, s.label)}
      ${tag("p", "small", 2.2, s.note)}</div>`);
  }

  for (const m of W.moments) {
    const shots = m.photos.slice(0, 3).map((p, i) =>
      `<div class="shot slam" style="animation-delay:${0.4 + i * 0.45}s"><div${p ? ` style="background-image:url('${encodeURI(p)}')"` : ""}>${p ? "" : "Photo"}</div></div>`).join("");
    add(6, `<div class="screen" style="--bg:#241207;--acc:#8c4a12">
      ${tag("h2", "title", 0.1, m.title)}
      <div class="collage">${shots}</div>
      ${tag("p", "sub", 1.8, m.line)}</div>`);
  }

  add(4, `<div class="screen">${rings}
    ${tag("p", "kicker", 0.1, "We kept receipts all year")}
    ${tag("h2", "title", 0.6, "Now, the awards.", "slam")}</div>`);

  const REVEAL = 4; // seconds from the clue to the name
  const jumps = [];
  for (const a of W.awards) {
    jumps.push({ title: a.name, index: slides.length, card: a });
    add(9, `<div class="screen" style="--bg:${esc(a.colour)};--acc:${esc(a.colour)}">${rings}
      <div class="hide-away out" style="animation-delay:${REVEAL - 0.3}s">
        ${tag("p", "kicker", 0.1, a.name)}
        ${tag("p", "sub", 0.7, a.clue)}
        <div class="question">Who?</div>
      </div>
      ${tag("p", "kicker", REVEAL, a.name)}
      ${face(a.winner, a.photo, REVEAL + 0.1)}
      ${tag("h2", "name", REVEAL + 0.4, a.winner, "slam")}
      ${tag("p", "stamp", REVEAL + 1.4, a.detail, "slam")}
      ${confetti(REVEAL + 0.2)}</div>`, { reveal: REVEAL });
  }

  const B = W.ballon;
  jumps.push({ title: "Ballon d'Or", index: slides.length, card: { name: "Ballon d'Or", winner: B.winner, detail: B.detail, photo: B.photo, colour: "#3a2a08" } });

  add(5, `<div class="screen gala"><div class="spot"></div>
    ${tag("p", "kicker", 0.2, "One award left. You voted.")}
    ${tag("h2", "title", 0.9, "The Ballon d'Or", "slam")}</div>`, { gold: true });

  add(7, `<div class="screen gala"><div class="spot"></div>
    ${tag("p", "kicker", 0.1, "The nominees")}
    <ul class="nominees">${B.nominees.map((n, i) => `<li ${at(0.5 + i * 0.7)}>${esc(n)}</li>`).join("")}</ul></div>`, { gold: true });

  add(10, `<div class="screen gala"><div class="spot"></div>
    <div class="hide-away out" style="animation-delay:3.2s">
      ${tag("p", "sub", 0.2, "And the Ballon d'Or goes to")}
      <div class="question">...</div>
    </div>
    ${tag("p", "kicker", 3.5, "Ballon d'Or 2026")}
    ${face(B.winner, B.photo, 3.6)}
    ${tag("h2", "name", 3.9, B.winner, "slam")}
    ${tag("p", "sub", 4.8, B.detail)}
    ${tag("p", "stamp", 5.6, `${B.votes} votes`, "slam")}
    ${confetti(3.7)}</div>`, { gold: true, reveal: 3.5 });

  add(8, `<div class="screen">${rings}
    ${tag("h2", "title", 0.2, W.outro.title, "slam")}
    ${tag("p", "sub", 1.2, W.outro.sub)}
    ${tag("p", "kicker", 3, `BME Wrapped ${W.year}`)}</div>`);

  /* ---------- sound (soft, optional) ---------- */
  let audio = null, muted = false;
  try { muted = localStorage.getItem("bmewrap-muted") === "1"; } catch { /* private mode */ }
  const music = W.music ? Object.assign(new Audio(W.music), { loop: true, volume: 0.45 }) : null;
  if (music) music.muted = muted;
  let musicWarned = false;

  function thump(freq, when = 0, volume = 0.16) {
    if (!audio || muted) return;
    const t = audio.currentTime + when;
    const osc = audio.createOscillator(), gain = audio.createGain();
    osc.frequency.setValueAtTime(freq, t);
    osc.frequency.exponentialRampToValueAtTime(freq / 2, t + 0.18);
    gain.gain.setValueAtTime(volume, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
    osc.connect(gain).connect(audio.destination);
    osc.start(t);
    osc.stop(t + 0.22);
  }
  const heartbeat = () => { thump(110, 0, 0.14); thump(90, 0.16, 0.1); };
  const fanfare = () => [392, 494, 587].forEach((f, i) => thump(f * 2, i * 0.12, 0.07));

  /* ---------- player ---------- */
  let index = 0, elapsed = 0, playing = false, last = 0, held = false, userPaused = false, revealed = false;
  let countEl = null;

  const bars = $("bars");
  bars.innerHTML = slides.map(() => "<span><b></b></span>").join("");
  bars.setAttribute("role", "progressbar");
  bars.setAttribute("aria-label", "Story progress");
  bars.setAttribute("aria-valuemin", "0");
  bars.setAttribute("aria-valuemax", String(slides.length));
  const fills = [...bars.querySelectorAll("b")];

  function show(i) {
    index = i;
    elapsed = 0;
    revealed = false;
    const s = slides[i];
    slideEl.innerHTML = s.html;
    countEl = slideEl.querySelector("[data-count]"); // cached once, not per frame
    stage.classList.toggle("gold", !!s.gold);
    fills.forEach((f, n) => (f.style.width = n < i ? "100%" : "0"));
    bars.setAttribute("aria-valuenow", String(i + 1));
    heartbeat();
  }

  function seek(t) {
    const s = slides[index];
    elapsed = Math.min(Math.max(0, t), s.seconds);
    if (s.reveal && elapsed >= s.reveal) revealed = true;
    document.getAnimations?.().forEach((a) => { try { a.currentTime = elapsed * 1000; } catch { /* not seekable */ } });
  }

  function sync() {
    const stopped = !playing || held || userPaused || document.hidden;
    stage.classList.toggle("paused", playing && stopped);
    $("pause").textContent = userPaused ? "Play" : "Pause";
    if (music) {
      if (stopped) music.pause();
      else music.play().catch(() => {
        if (!musicWarned) { musicWarned = true; toast("Tap once more for sound."); }
      });
    }
  }

  function frame(now) {
    const dt = Math.min((now - last) / 1000, 0.1);
    last = now;
    if (playing && !held && !userPaused && !document.hidden) {
      elapsed += dt;
      const s = slides[index];
      fills[index].style.width = `${Math.min(100, (elapsed / s.seconds) * 100)}%`;
      if (countEl) countEl.textContent = Math.round(Number(countEl.dataset.count) * (1 - (1 - Math.min(1, elapsed / 1.6)) ** 3));
      if (s.reveal && !revealed && elapsed >= s.reveal) { revealed = true; fanfare(); }
      if (elapsed >= s.seconds) next();
    }
    requestAnimationFrame(frame);
  }

  function preloadPhotos() {
    const urls = new Set();
    for (const m of W.moments) for (const p of m.photos) if (p) urls.add(p);
    for (const a of W.awards) if (a.photo) urls.add(a.photo);
    if (B.photo) urls.add(B.photo);
    for (const u of urls) { const img = new Image(); img.src = u; }
  }

  function start(from = 0) {
    if (!audio) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audio = new Ctx();
    }
    audio?.resume();
    preloadPhotos();
    $("start").hidden = true;
    $("menu").hidden = true;
    $("hud").hidden = false;
    $("touch").hidden = false;
    playing = true;
    userPaused = held = false;
    show(Math.max(0, Math.min(slides.length - 1, from)));
    sync();
  }

  function menu() {
    playing = false;
    $("menu").hidden = false;
    $("hud").hidden = true;
    $("touch").hidden = true;
    sync();
  }

  const next = () => (index + 1 < slides.length ? show(index + 1) : menu());
  const back = () => show(Math.max(0, elapsed > 1.5 ? index : index - 1));

  /* ---------- controls: tap zones, hold-to-pause (220ms), swipe guard ---------- */
  let downAt = 0, downX = 0, downY = 0, holdTimer = 0;
  $("touch").addEventListener("pointerdown", (e) => {
    downAt = performance.now();
    downX = e.clientX; downY = e.clientY;
    try { $("touch").setPointerCapture(e.pointerId); } catch { /* older webviews */ }
    holdTimer = setTimeout(() => { held = true; sync(); }, 220);
  });
  $("touch").addEventListener("pointerup", (e) => {
    clearTimeout(holdTimer);
    if (held) { held = false; sync(); return; } // a hold was a pause, never also an advance
    if (performance.now() - downAt > 450) return;
    if (Math.hypot(e.clientX - downX, e.clientY - downY) > 24) return; // was a swipe, ignore
    const box = stage.getBoundingClientRect();
    (e.clientX - box.left < box.width * 0.32 ? back : next)();
    sync();
  });
  $("touch").addEventListener("pointercancel", () => { clearTimeout(holdTimer); held = false; sync(); });
  stage.addEventListener("contextmenu", (e) => e.preventDefault());

  $("play").onclick = (e) => { e.currentTarget.blur(); start(0); };
  $("replay").onclick = (e) => { e.currentTarget.blur(); start(0); };
  $("open-menu").onclick = (e) => { e.currentTarget.blur(); menu(); };
  $("pause").onclick = (e) => { e.currentTarget.blur(); userPaused = !userPaused; sync(); };

  function syncMute() {
    $("mute").textContent = muted ? "Sound off" : "Sound on";
    if (music) music.muted = muted;
    try { localStorage.setItem("bmewrap-muted", muted ? "1" : "0"); } catch { /* ignore */ }
  }
  $("mute").onclick = (e) => { e.currentTarget.blur(); muted = !muted; syncMute(); };
  syncMute();

  document.addEventListener("keydown", (e) => {
    if (!playing || e.repeat) return;
    if (e.key === "ArrowRight") next();
    else if (e.key === "ArrowLeft") back();
    else if (e.code === "Space") {
      e.preventDefault();
      if (document.activeElement?.tagName === "BUTTON") document.activeElement.blur();
      userPaused = !userPaused;
    }
    else if (e.key.toLowerCase() === "m") { muted = !muted; syncMute(); }
    else if (e.key === "Escape") menu();
    sync();
  });
  document.addEventListener("visibilitychange", sync);

  /* ---------- menu and shareable cards ---------- */
  for (const j of jumps) {
    const li = document.createElement("li");
    li.innerHTML = `<button type="button" class="jump">${esc(j.title)}</button><button type="button" class="save">Save card</button>`;
    li.querySelector(".jump").onclick = () => start(j.index);
    li.querySelector(".save").onclick = () => saveCard(j.card);
    $("list").appendChild(li);
  }

  let toastTimer = 0;
  function toast(message) {
    $("toast").textContent = message;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => ($("toast").textContent = ""), 3000);
  }

  const loadImage = (src) => new Promise((done) => {
    if (!src) return done(null);
    const img = new Image();
    img.onload = () => done(img);
    img.onerror = () => done(null);
    img.src = src;
  });

  function wrapText(ctx, text, y, size, family, maxWidth = 900) {
    ctx.font = `${size}px ${family}`;
    let line = "";
    for (const word of text.split(" ")) {
      const trial = line ? `${line} ${word}` : word;
      if (line && ctx.measureText(trial).width > maxWidth) {
        ctx.fillText(line, 540, y, maxWidth);
        y += size * 1.15;
        line = word;
      } else line = trial;
    }
    ctx.fillText(line, 540, y, maxWidth);
    return y + size * 1.15;
  }

  async function drawCard(card, photo) {
    const canvas = Object.assign(document.createElement("canvas"), { width: 1080, height: 1920 });
    const ctx = canvas.getContext("2d");
    const heavy = '"Archivo Black", "Arial Black", sans-serif';
    const plain = '700 SIZE "Space Grotesk", sans-serif';
    /* Card keeps the award colour (now muted) with cream type — no neon. */
    ctx.fillStyle = card.colour;
    ctx.fillRect(0, 0, 1080, 1920);
    ctx.textAlign = "center";
    ctx.fillStyle = "#fff3e0";
    ctx.font = plain.replace("SIZE", "44px");
    ctx.fillText(`BME WRAPPED ${W.year}`, 540, 170);
    wrapText(ctx, card.name, 330, 76, heavy);

    ctx.save();
    ctx.beginPath();
    ctx.arc(540, 860, 300, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255,243,224,.18)";
    ctx.fill();
    ctx.clip();
    if (photo) {
      const scale = Math.max(600 / photo.width, 600 / photo.height);
      ctx.drawImage(photo, 540 - (photo.width * scale) / 2, 860 - (photo.height * scale) / 2, photo.width * scale, photo.height * scale);
    } else {
      ctx.fillStyle = "#fff3e0";
      ctx.font = `200px ${heavy}`;
      ctx.fillText(initials(card.winner), 540, 930);
    }
    ctx.restore();
    ctx.lineWidth = 18;
    ctx.strokeStyle = "#fff3e0";
    ctx.beginPath();
    ctx.arc(540, 860, 300, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = "#fff3e0";
    const y = wrapText(ctx, card.winner, 1320, 96, heavy);
    ctx.font = plain.replace("SIZE", "44px");
    wrapText(ctx, card.detail, y + 30, 44, '"Space Grotesk", sans-serif');

    ctx.strokeStyle = "#ffb65c";
    ctx.lineWidth = 8;
    ctx.stroke(new Path2D("M0 1760H380l35-30 35 30h30l25 30 40-150 40 200 35-80h50l45-45 45 45H1080"));
    return canvas;
  }

  const toBlob = (canvas) => new Promise((done) => {
    try { canvas.toBlob(done, "image/png"); } catch { done(null); }
  });

  async function saveCard(card) {
    await document.fonts.ready;
    const photo = await loadImage(card.photo);
    // A page opened straight from disk may not export a photo, so fall back to initials.
    const blob = (await toBlob(await drawCard(card, photo))) || (await toBlob(await drawCard(card, null)));
    if (!blob) return toast("Could not make the card on this device.");
    const name = `bmewrap-${card.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.png`;
    const file = new File([blob], name, { type: "image/png" });
    if (navigator.canShare?.({ files: [file] })) {
      try { await navigator.share({ files: [file] }); return; } catch (e) { if (e.name === "AbortError") return; }
    }
    const link = Object.assign(document.createElement("a"), { href: URL.createObjectURL(blob), download: name });
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 5000);
    toast("Card saved to your downloads.");
  }

  window.BMEWRAP = { slides, show, start, seek }; // handy for testing a single screen
  requestAnimationFrame((now) => { last = now; requestAnimationFrame(frame); });

  /* ?slide=7 jumps to a screen; &t=5 fast-forwards (ported from the demos). */
  const q = new URLSearchParams(location.search);
  if (q.has("slide")) {
    start(Number(q.get("slide")) || 0);
    const t = Number(q.get("t"));
    if (t > 0) seek(t);
  }
})();
