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
    logo: () => '<div class="logo"><img src="logo.png" alt="NABES UNILORIN logo"></div>',
    rings: '<div class="rings"><i></i><i></i><i></i></div>',
    confetti(delay = 0, n = 44, colours = ["#e8a34c", "#c97b3d", "#f2d5a0", "#b5562a", "#fff3e0"]) {
      let bits = "";
      for (let i = 0; i < n; i++) bits += `<i style="left:${Math.random() * 100}%;background:${colours[i % colours.length]};animation-delay:${delay + Math.random() * 1.2}s"></i>`;
      return `<div class="confetti">${bits}</div>`;
    }
  };

  /* ---------- sound (tiny synthesised effects, no files) ---------- */
  let ac = null, muted = false;
  function tone(freq, when = 0, vol = 0.2, dur = 0.2, type = "sine", end = freq / 2) {
    if (!ac || muted) return;
    const t = ac.currentTime + when, o = ac.createOscillator(), g = ac.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    o.frequency.exponentialRampToValueAtTime(end, t + dur);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g).connect(ac.destination);
    o.start(t); o.stop(t + dur + 0.02);
  }
  const SFX = {
    beat: () => { tone(110, 0, .15); tone(90, .16, .11); },
    beep: () => tone(880, 0, .1, .35, "square", 880),
    ding: () => { tone(1318, 0, .14, .5, "sine", 1318); tone(1760, .09, .1, .6, "sine", 1760); },
    drum: () => { for (let i = 0; i < 7; i++) tone(130, i * .07, .1 + i * .015, .12, "triangle", 60); },
    fanfare: () => [392, 494, 587].forEach((f, i) => tone(f * 2, i * .12, .07, .3, "triangle", f * 2)),
    whine: () => tone(180, 0, .07, 2.2, "sawtooth", 2600),
    boom: () => { tone(70, 0, .4, .9, "sine", 28); tone(140, 0, .2, .5, "triangle", 40); },
    none: () => {}
  };

  let droneGain = null, droneLP = null;
  function drone() {
    if (!ac || droneGain) return;
    droneGain = ac.createGain(); droneGain.gain.value = 0; droneGain.connect(ac.destination);
    droneLP = ac.createBiquadFilter(); droneLP.type = "lowpass"; droneLP.frequency.value = 360; droneLP.connect(droneGain);
    [[55, "sawtooth", .5], [82.41, "sine", .4], [110.3, "sawtooth", .22], [164.8, "sine", .14]].forEach(([f, ty, v]) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = ty; o.frequency.value = f; g.gain.value = v; o.connect(g).connect(droneLP); o.start(); });
    const lfo = ac.createOscillator(), lg = ac.createGain(); lfo.frequency.value = .07; lg.gain.value = 140; lfo.connect(lg).connect(droneLP.frequency); lfo.start();
    droneGain.gain.linearRampToValueAtTime(muted ? 0 : .04, ac.currentTime + 5);
  }
  function swell() { if (!droneGain || muted) return; const t = ac.currentTime; droneLP.frequency.cancelScheduledValues(t); droneLP.frequency.setValueAtTime(droneLP.frequency.value, t); droneLP.frequency.linearRampToValueAtTime(1200, t + .6); droneLP.frequency.linearRampToValueAtTime(360, t + 4); droneGain.gain.linearRampToValueAtTime(.07, t + .6); droneGain.gain.linearRampToValueAtTime(.04, t + 4); }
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
      let index = 0, elapsed = 0, playing = false, held = false, userPaused = false, revealed = false, last = 0;

      function show(i) {
        index = i; elapsed = 0; revealed = false; userPaused = false;
        const s = slides[i];
        $("slide").innerHTML = s.html;
        fills.forEach((f, n) => (f.style.width = n < i ? "100%" : "0"));
        (SFX[s.sfx || "beat"] || SFX.beat)();
        bg && bg.show && bg.show(i, s);
        if (!Story.seeking) { const d = $("dip"); d.classList.remove("go"); void d.offsetWidth; d.classList.add("go"); }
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
            bg && bg.reveal && bg.reveal(index, s); swell();
            /* Shake is opt-in: only when a style explicitly sets quake:true. */
            if (cfg.quake === true) { stage.classList.add("quake"); setTimeout(() => stage.classList.remove("quake"), 700); }
            navigator.vibrate && navigator.vibrate([25]); }
          if (elapsed >= s.s) next();
        }
        requestAnimationFrame(frame);
      }
      function start(from = 0) {
        if (!ac) { const C = window.AudioContext || window.webkitAudioContext; if (C) ac = new C(); }
        ac && ac.resume(); drone();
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
      $("mute").onclick = () => { muted = !muted; $("mute").textContent = muted ? "Sound off" : "Sound on"; if (droneGain) droneGain.gain.value = muted ? 0 : .04; };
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
