/* Shared story player + small helpers. Each style supplies its own slides. */
(() => {
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

  window.H = {
    esc,
    tag: (name, cls, d, text, anim = "in") => `<${name} class="${cls} ${anim}" style="animation-delay:${d}s">${esc(text)}</${name}>`,
    html: (name, cls, d, inner, anim = "in") => `<${name} class="${cls} ${anim}" style="animation-delay:${d}s">${inner}</${name}>`,
    // cartoon icon of a given width (in cqw); the inner wrapper carries an optional looping motion (wig, pulse, bob)
    art: (name, size, d, motion = "", anim = "slam") =>
      `<div class="${anim}" style="width:${size}cqw;animation-delay:${d}s"><div class="${motion}">${ART(name)}</div></div>`,
    // cartoon icons raining down (used on every reveal)
    rain(names, n = 10) {
      let out = "";
      for (let i = 0; i < n; i++) out += `<div style="left:${Math.random() * 90}%;width:${9 + Math.random() * 9}cqw;animation-delay:${Math.random() * 1.6}s;animation-duration:${4.5 + Math.random() * 2}s">${ART(names[i % names.length])}</div>`;
      return `<div class="rain">${out}</div>`;
    },
    // rolling end credits, like the close of a film
    credits(delay = 0) {
      const L = ["A BME WRAPPED PRODUCTION", "", "STARRING", "EVERY SINGLE LEVEL", "100L · 200L · 300L · 400L · 500L", "", "WITH SPECIAL APPEARANCES BY", "THE 8 AM LECTURES", "THE EXAM TIMETABLE", "ONE VERY LOUD GROUP CHAT", "", "NO LAB REPORTS WERE HARMED", "IN THE MAKING OF THIS FILM", "", "THANK YOU, BME"];
      return `<div class="credits" style="animation-delay:${delay}s">${L.map((l) => `<p>${esc(l) || "&nbsp;"}</p>`).join("")}</div>`;
    },
    // round portrait: the photo if there is one, otherwise the initials on an orange disc
    avatar(photo, name = "", cls = "") { const ini = String(name).split(/\s+/).filter(Boolean).map((w) => w[0]).join("").slice(0, 2).toUpperCase(); return `<div class="avatar ${photo ? "" : "ph"} ${cls}">${photo ? `<img src="${esc(photo)}" alt="" onerror="this.parentNode.classList.add('ph');this.remove()">` : ""}<span>${esc(ini)}</span></div>`; },
    logo: () => '<div class="logo"><img src="logo.png" alt="NABES UNILORIN logo"></div>',
    rings: '<div class="rings"><i></i><i></i><i></i></div>',
    confetti(delay = 0, n = 44, colours = ["#e8a34c", "#c97b3d", "#f2d5a0", "#b5562a", "#fff3e0"]) {
      let bits = "";
      for (let i = 0; i < n; i++) bits += `<i style="left:${Math.random() * 100}%;background:${colours[i % colours.length]};animation-delay:${delay + Math.random() * 1.2}s"></i>`;
      return `<div class="confetti">${bits}</div>`;
    }
  };

  /* ---------- sound: a small synthesised film score + soft effects, all in code (no audio files) ----------
     Warm pads, a slow bell arpeggio and a soft pulse run under the whole story; every reveal gets a riser, a hit and a sparkle.
     To use a real track instead, set DEMO.music = "music.mp3" (the synthesised score is then skipped, effects stay). */
  let ac = null, muted = false, master = null, dryBus = null, wetBus = null, noiseBuf = null, musicEl = null;
  function audioInit() {
    if (ac) return;
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
    ac = new C();
    master = ac.createGain(); master.gain.value = muted ? 0 : .9;
    const comp = ac.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 3; comp.attack.value = .01; comp.release.value = .3;
    dryBus = ac.createGain(); wetBus = ac.createGain(); wetBus.gain.value = .7;
    const conv = ac.createConvolver(), n = Math.floor(ac.sampleRate * 2.8), ir = ac.createBuffer(2, n, ac.sampleRate);
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2.6); }
    conv.buffer = ir;
    dryBus.connect(comp); wetBus.connect(conv); conv.connect(comp); comp.connect(master); master.connect(ac.destination);
    noiseBuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const nd = noiseBuf.getChannelData(0); for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
  }
  const MIDI = (n) => 440 * Math.pow(2, (n - 69) / 12);
  // one voice: oscillator -> optional lowpass -> envelope -> dry + reverb send
  function note(f, when, dur, vol, o = {}) {
    if (!ac || muted) return;
    const t = ac.currentTime + when, osc = ac.createOscillator(), g = ac.createGain();
    osc.type = o.type || "sine"; osc.frequency.setValueAtTime(f, t); if (o.end) osc.frequency.exponentialRampToValueAtTime(o.end, t + dur);
    if (o.detune) osc.detune.value = o.detune;
    let n = osc; if (o.lp) { const fl = ac.createBiquadFilter(); fl.type = "lowpass"; fl.frequency.value = o.lp; osc.connect(fl); n = fl; }
    const a = o.a ?? .01;
    g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol, t + a);
    if (o.pad) { const r = o.r ?? 1; g.gain.setValueAtTime(vol, t + Math.max(a, dur - r)); g.gain.linearRampToValueAtTime(.0001, t + dur); }
    else g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    n.connect(g); g.connect(dryBus);
    const w = o.wet ?? .4; if (w > 0) { const s = ac.createGain(); s.gain.value = w; g.connect(s); s.connect(wetBus); }
    osc.start(t); osc.stop(t + dur + .1);
  }
  // filtered noise: whooshes, risers, soft ticks
  function noise(when, dur, vol, o = {}) {
    if (!ac || muted) return;
    const t = ac.currentTime + when, src = ac.createBufferSource(), fl = ac.createBiquadFilter(), g = ac.createGain();
    src.buffer = noiseBuf; src.loop = true; fl.type = o.type || "bandpass"; fl.Q.value = o.q ?? .8;
    fl.frequency.setValueAtTime(o.f0 || 800, t); if (o.f1) fl.frequency.exponentialRampToValueAtTime(o.f1, t + dur);
    const a = o.a ?? Math.min(.05, dur / 3);
    g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol, t + a); g.gain.setValueAtTime(vol, t + Math.max(a, dur - (o.r ?? .12))); g.gain.linearRampToValueAtTime(.0001, t + dur);
    src.connect(fl); fl.connect(g); g.connect(dryBus);
    const s = ac.createGain(); s.gain.value = o.wet ?? .25; g.connect(s); s.connect(wetBus);
    src.start(t); src.stop(t + dur + .1);
  }
  // kept for the older demos: a quick pitched blip
  function tone(freq, when = 0, vol = 0.2, dur = 0.2, type = "sine", end = freq / 2) { note(freq, when, dur, Math.min(vol, .12), { type, end, lp: 3200, wet: .3 }); }
  const stab = (notes, vol = .05) => notes.forEach((m, i) => { note(MIDI(m), 0, 2.8, vol, { type: "triangle", a: .02, r: 1.6, pad: true, lp: 2600, detune: i % 2 ? 5 : -5, wet: .6 }); note(MIDI(m), 0, 2.4, vol * .5, { type: "sawtooth", a: .02, r: 1.4, pad: true, lp: 1500, wet: .5 }); });
  const sparkle = (base, n = 8, vol = .04) => { for (let i = 0; i < n; i++) note(MIDI(base + [0, 4, 7, 12, 16, 19, 24, 28][i % 8]), i * .07, 1.6, vol * (1 - i / (n + 4)), { type: "sine", a: .004, wet: .9 }); };
  const SFX = {
    beat: () => { noise(0, .45, .035, { f0: 400, f1: 1800, type: "bandpass", q: .6 }); note(70, 0, .35, .09, { end: 45, wet: .1 }); },      // slide change: a soft low swoosh
    beep: () => note(880, 0, .3, .05, { a: .004, lp: 2400, wet: .25 }),
    ding: () => { note(1319, 0, 1.6, .06, { a: .003, wet: .8 }); note(1976, .06, 1.4, .035, { a: .003, wet: .8 }); },
    drum: () => { for (let i = 0; i < 6; i++) note(120, i * .09, .2, .07 + i * .012, { end: 55, a: .003, wet: .25 }); },
    fanfare: () => { stab([60, 64, 67, 74], .045); sparkle(72, 7, .035); },
    whine: () => note(220, 0, 2.2, .03, { type: "sawtooth", end: 1800, lp: 2200, a: .4, wet: .5 }),
    boom: () => { note(62, 0, 1.6, .22, { end: 26, a: .004, wet: .3 }); noise(0, .9, .06, { type: "lowpass", f0: 2200, f1: 120, q: .5, a: .004 }); stab([57, 60, 64, 72], .04); sparkle(76, 8, .03); },
    none: () => {}
  };

  /* the film score: Am - F - C - G, pad + sub + bell arpeggio + soft pulse, scheduled ahead of time */
  const PROG = [[57, 60, 64], [53, 57, 60], [48, 52, 55, 62], [55, 59, 62]], ROOT = [33, 29, 36, 31];
  const SC = { bpm: 74, step: 0, next: 0, timer: 0, level: .6 };
  function scheduleStep(s, w) {
    const bar = Math.floor(s / 8) % 4, i = s % 8, ch = PROG[bar], L = SC.level, barDur = 8 * 60 / SC.bpm / 2;
    if (i === 0) {
      ch.forEach((m, k) => { note(MIDI(m), w, barDur + 1.2, .016, { type: "triangle", a: 1.3, r: 1.5, pad: true, lp: 1300, detune: k % 2 ? 7 : -7, wet: .7 }); note(MIDI(m + 12), w, barDur + 1.2, .006, { type: "sine", a: 1.6, r: 1.5, pad: true, wet: .8 }); });
      note(MIDI(ROOT[bar]), w, barDur + .6, .1, { a: .05, r: .8, pad: true, wet: .15 });
    }
    if ([0, 2, 3, 5, 6].includes(i) && L > .15) { const m = ch[[0, 1, 2, 1, 2][[0, 2, 3, 5, 6].indexOf(i)] % ch.length] + 12; note(MIDI(m + (i === 6 ? 12 : 0)), w, 1.6, .02 * Math.min(1, L * 1.4), { a: .004, wet: .85 }); }
    if ((i === 0 || i === 4) && L > .35) note(96, w, .24, .1 * L, { end: 40, a: .003, wet: .05 });
    if (i % 2 === 1 && L > .5) noise(w, .05, .007 * L, { type: "highpass", f0: 6500, q: .3, wet: .1 });
  }
  function scoreTick() { if (!ac || ac.state === "closed") return; while (SC.next < ac.currentTime + .7) { if (!muted && !SC.clipOn) scheduleStep(SC.step, Math.max(0, SC.next - ac.currentTime)); SC.next += 60 / SC.bpm / 2; SC.step++; } }
  function score(cfg) {
    audioInit(); if (!ac) return;
    const src = (cfg && cfg.music) || (window.DEMO && DEMO.music);
    if (src) { if (!musicEl) { musicEl = new Audio(src); musicEl.loop = true; musicEl.volume = .7; } musicEl.muted = muted; musicEl.play().catch(() => {}); return; }
    if (SC.timer) return; SC.bpm = (cfg && cfg.bpm) || 74; SC.next = ac.currentTime + .15; SC.step = 0; SC.timer = setInterval(scoreTick, 120); scoreTick();
  }
  let clipEl = null, clipSrc = "";
  function clip(src) { if (!ac || src === clipSrc) return; clipSrc = src; SC.clipOn = !!src; const old = clipEl; clipEl = null;
    const fade = (el, to, done) => { const iv = setInterval(() => { el.volume = Math.max(0, Math.min(.85, el.volume + (to > el.volume ? .04 : -.04))); if (Math.abs(el.volume - to) < .05) { clearInterval(iv); el.volume = to; done && done(); } }, 60); };
    if (old) fade(old, 0, () => old.pause());
    if (src) { clipEl = new Audio(src); clipEl.loop = true; clipEl.volume = 0; clipEl.muted = muted; clipEl.play().catch(() => {}); fade(clipEl, .85); } }
  const setMuted = (m) => { muted = m; if (clipEl) clipEl.muted = m; if (master) master.gain.value = m ? 0 : .9; if (musicEl) musicEl.muted = m; };
  const riser = (dur = 1.8) => { noise(0, dur, .075, { type: "bandpass", f0: 300, f1: 5200, q: 1.2, a: dur * .9, r: .05, wet: .35 }); note(180, 0, dur, .03, { type: "sawtooth", end: 900, lp: 1800, a: dur * .9, wet: .4 }); };
  const hit = () => { SFX.boom(); };
  window.Story = {
    tone, sfx: (n) => (SFX[n] || SFX.none)(),
    run(cfg) {
      const bg = cfg.bg || null;
      const stage = $("stage"), slides = cfg.slides;
      stage.style.setProperty("--lb", (cfg.bars == null ? 6 : cfg.bars) + "cqh");
      stage.insertAdjacentHTML("beforeend", `
        <canvas id="grain"></canvas><div id="lb-t"></div><div id="lb-b"></div><div id="dip"></div>
        <div id="hud" hidden>
          <div id="bars">${slides.map(() => "<span><b></b></span>").join("")}</div>
          <div id="buttons"><a href="index.html">Styles</a><button id="mute" type="button">Sound on</button><button id="pause" type="button">Pause</button></div>
        </div>
        <div id="touch" hidden></div>
        <section id="start" class="panel">${cfg.start}
          <button id="play" type="button" class="big">Tap to start</button>
          <p class="small">Demo with placeholder content. Tap right to skip, left to go back, hold to pause.</p>
        </section>
        <section id="end" class="panel" hidden>
          <h2 class="title">That's a wrap</h2>
          <button id="replay" type="button" class="big">Watch again</button>
          <a class="big alt" href="index.html">Compare another style</a>
        </section>`);

      const fills = [...stage.querySelectorAll("#bars b")];
      const gc = $("grain"), gx = gc.getContext("2d"); gc.width = 200; gc.height = 340; const gi = gx.createImageData(200, 340); let gf = 0, uiTimer = 0;
      const showUI = () => { stage.classList.add("ui"); clearTimeout(uiTimer); uiTimer = setTimeout(() => stage.classList.remove("ui"), 2600); };
      stage.addEventListener("pointerdown", showUI); stage.addEventListener("pointermove", showUI);
      let riserT = 0, index = 0, elapsed = 0, playing = false, held = false, userPaused = false, revealed = false, last = 0;

      function show(i) {
        index = i; elapsed = 0; revealed = false; userPaused = false;
        const s = slides[i];
        $("slide").innerHTML = s.html;
        fills.forEach((f, n) => (f.style.width = n < i ? "100%" : "0"));
        (SFX[s.sfx || "beat"] || SFX.beat)();
        if (s.clip !== undefined) clip(s.clip); SC.level = s.level ?? .6; clearTimeout(riserT); if (s.reveal > 2 && ac && !Story.seeking) riserT = setTimeout(() => riser(3.4), (s.reveal - 3.4) * 1000);
        bg && bg.show && bg.show(i, s);
        if (!Story.seeking && cfg.dip !== false) { const d = $("dip"); d.classList.remove("go"); void d.offsetWidth; d.classList.add("go"); }
        sync();
      }
      function sync() {
        const stopped = !playing || held || userPaused || document.hidden;
        stage.classList.toggle("paused", playing && stopped);
        $("pause").textContent = userPaused ? "Play" : "Pause";
      }
      function frame(now) {
        const dt = Math.min((now - last) / 1000, 0.1);
        last = now;
        if ((gf++ % 3) === 0) { const q = gi.data; for (let k = 0; k < q.length; k += 4) { q[k] = q[k + 1] = q[k + 2] = Math.random() * 255; q[k + 3] = 255; } gx.putImageData(gi, 0, 0); }
        if (bg && bg.update && !(playing && (held || userPaused || document.hidden))) bg.update(dt, elapsed, slides[index], index, playing);
        if (playing && !held && !userPaused && !document.hidden) {
          elapsed += dt;
          const s = slides[index];
          fills[index].style.width = `${Math.min(100, (elapsed / s.s) * 100)}%`;
          $("slide").querySelectorAll("[data-count]").forEach((el) => {
            el.textContent = Math.round(Number(el.dataset.count) * (1 - (1 - Math.min(1, elapsed / 1.6)) ** 3));
          });
          if (s.reveal && !revealed && elapsed >= s.reveal) { revealed = true; (SFX[cfg.revealSfx || "fanfare"])();
            if (cfg.rain) $("slide").insertAdjacentHTML("beforeend", H.rain(cfg.rain, 10));
            bg && bg.reveal && bg.reveal(index, s);
            /* Shake is opt-in: only when a style explicitly sets quake:true. */
            if (cfg.quake === true) { stage.classList.add("quake"); setTimeout(() => stage.classList.remove("quake"), 700); }
            navigator.vibrate && navigator.vibrate([25]); }
          if (elapsed >= s.s) next();
        }
        requestAnimationFrame(frame);
      }
      function start(from = 0) {
        audioInit();
        ac && ac.resume(); score(cfg);
        $("start").hidden = true; $("end").hidden = true; $("hud").hidden = false; $("touch").hidden = false;
        playing = true; held = false;
        show(from);
      }
      function end() { playing = false; $("end").hidden = false; $("hud").hidden = true; $("touch").hidden = true; sync(); }
      const next = () => (index + 1 < slides.length ? show(index + 1) : end());
      const back = () => show(Math.max(0, elapsed > 1.5 ? index : index - 1));

      let downAt = 0, holdTimer = 0;
      const touch = $("touch");
      touch.addEventListener("pointerdown", (e) => {
        downAt = performance.now(); touch.setPointerCapture(e.pointerId);
        holdTimer = setTimeout(() => { held = true; sync(); }, 220);
      });
      touch.addEventListener("pointerup", (e) => {
        clearTimeout(holdTimer);
        if (held) { held = false; sync(); return; }
        const box = stage.getBoundingClientRect();
        (e.clientX - box.left < box.width * 0.32 ? back : next)();
      });
      touch.addEventListener("pointercancel", () => { clearTimeout(holdTimer); held = false; sync(); });
      stage.addEventListener("contextmenu", (e) => e.preventDefault());
      $("play").onclick = () => start(0);
      $("replay").onclick = () => start(0);
      $("pause").onclick = () => { userPaused = !userPaused; sync(); };
      $("mute").onclick = () => { muted = !muted; $("mute").textContent = muted ? "Sound off" : "Sound on"; setMuted(muted); };
      document.addEventListener("keydown", (e) => {
        if (!playing) return;
        if (e.key === "ArrowRight") next();
        else if (e.key === "ArrowLeft") back();
        else if (e.key === " ") { e.preventDefault(); userPaused = !userPaused; sync(); }
        else if (e.key.toLowerCase() === "m") $("mute").click();
      });
      document.addEventListener("visibilitychange", sync);

      requestAnimationFrame((n) => { last = n; requestAnimationFrame(frame); });
      // ?slide=3 jumps straight to a screen (handy for checking one)
      const jump = new URLSearchParams(location.search).get("slide");
      if (jump !== null) start(Math.max(0, Math.min(slides.length - 1, Number(jump) || 0)));
      // testing helper: ?slide=6&t=7 jumps to screen 6 and fast-forwards 7 seconds
      const tParam = Number(new URLSearchParams(location.search).get("t"));
      if (jump !== null && tParam > 0) {
        Story.seeking = true;
        let x = 0;
        while (x < tParam) {
          const d = Math.min(0.05, tParam - x); x += d; elapsed += d;
          const s = slides[index];
          if (s.reveal && !revealed && elapsed >= s.reveal) { revealed = true; bg && bg.reveal && bg.reveal(index, s); }
          bg && bg.update && bg.update(d, elapsed, s, index, true);
        }
        Story.seeking = false;
        fills[index].style.width = `${Math.min(100, (elapsed / slides[index].s) * 100)}%`;
        document.getAnimations().forEach((a) => { try { a.currentTime = tParam * 1000; } catch (e) {} });
      }
      window.BMEWRAP = { slides, start, show };
    }
  };
})();
