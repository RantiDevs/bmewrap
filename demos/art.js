/* Funny cartoon icons, drawn as inline SVG. ART("heart") gives a full <svg>; ART.inner("heart") gives just the shapes. */
window.ART = (() => {
  const S = 'stroke="#1d0f06" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"';
  const eyes = (x1, x2, y, r = 7) =>
    `<g ${S} fill="#fff"><circle cx="${x1}" cy="${y}" r="${r}"/><circle cx="${x2}" cy="${y}" r="${r}"/></g>` +
    `<circle cx="${x1 + r * 0.2}" cy="${y + r * 0.15}" r="${r * 0.45}" fill="#1d0f06"/><circle cx="${x2 + r * 0.2}" cy="${y + r * 0.15}" r="${r * 0.45}" fill="#1d0f06"/>`;
  const smile = (x, y, w = 10, d = 8) => `<path d="M${x - w} ${y}Q${x} ${y + d} ${x + w} ${y}" fill="none" ${S}/>`;
  const sparkle = (x, y, s = 1, c = "#ffd166") =>
    `<path transform="translate(${x} ${y}) scale(${s})" d="M0-8l2.4 5.6L8 0 2.4 2.4 0 8-2.4 2.4-8 0l5.6-2.4z" fill="${c}" stroke="#1d0f06" stroke-width="1.6" stroke-linejoin="round"/>`;

  const I = {
    heart: () =>
      `<path d="M50 88C12 62 6 36 21 23C33 13 46 19 50 31C54 19 67 13 79 23C94 36 88 62 50 88Z" fill="#ff4d3d" ${S}/>` +
      `<path d="M23 33C25 27 30 25 34 27" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/>` +
      eyes(38, 62, 46) + smile(50, 62, 9, 9) +
      `<circle cx="29" cy="58" r="4" fill="#ff9a92"/><circle cx="71" cy="58" r="4" fill="#ff9a92"/>`,

    brain: () =>
      `<path d="M50 18C40 8 20 12 20 29C8 31 6 50 18 56C14 70 30 82 44 76V84H56V76C70 82 86 70 82 56C94 50 92 31 80 29C80 12 60 8 50 18Z" fill="#ff9ec0" ${S}/>` +
      `<path d="M50 20V76" fill="none" stroke="#d6628f" stroke-width="3" stroke-dasharray="3 5"/>` +
      `<path d="M26 40Q33 33 40 40M60 40Q67 33 74 40" fill="none" stroke="#d6628f" stroke-width="3" stroke-linecap="round"/>` +
      `<g ${S} fill="rgba(255,255,255,.6)"><circle cx="36" cy="52" r="10"/><circle cx="64" cy="52" r="10"/></g><path d="M46 52H54" fill="none" ${S}/>` +
      `<circle cx="38" cy="53" r="3.6" fill="#1d0f06"/><circle cx="66" cy="53" r="3.6" fill="#1d0f06"/>` +
      `<path d="M42 68Q52 75 62 65" fill="none" ${S}/>` +
      `<g transform="translate(56 70)"><rect width="40" height="22" rx="10" fill="#2b2b33" ${S}/><path d="M11 6v10M6 11h10" stroke="#fff" stroke-width="3"/><circle cx="27" cy="8" r="2.8" fill="#ff9a1f"/><circle cx="32" cy="14" r="2.8" fill="#6ee7ff"/></g>`,

    eyes: () =>
      `<g ${S} fill="#fff"><ellipse cx="28" cy="56" rx="21" ry="25"/><ellipse cx="72" cy="56" rx="21" ry="25"/></g>` +
      `<circle cx="35" cy="48" r="11" fill="#7a4310"/><circle cx="79" cy="48" r="11" fill="#7a4310"/>` +
      `<circle cx="36" cy="48" r="5.5" fill="#1d0f06"/><circle cx="80" cy="48" r="5.5" fill="#1d0f06"/>` +
      `<circle cx="39" cy="44" r="3" fill="#fff"/><circle cx="83" cy="44" r="3" fill="#fff"/>` +
      `<path d="M8 26Q26 10 46 24M54 24Q74 10 92 26" fill="none" stroke="#1d0f06" stroke-width="5" stroke-linecap="round"/>` +
      sparkle(90, 12, 1.2) + sparkle(8, 84, .8, "#fff"),

    legs: () =>
      `<rect x="14" y="6" width="28" height="22" rx="5" fill="#ff7a00" ${S}/>` +
      `<rect x="21" y="28" width="14" height="38" fill="#c98a4b" ${S}/><rect x="21" y="52" width="14" height="14" fill="#fff" ${S}/>` +
      `<path d="M17 66H35Q45 70 45 82H12Q12 70 17 66Z" fill="#222" ${S}/>` +
      `<g transform="rotate(-35 62 22)"><rect x="48" y="6" width="28" height="22" rx="5" fill="#ff7a00" ${S}/>` +
      `<rect x="55" y="28" width="14" height="38" fill="#c98a4b" ${S}/><rect x="55" y="52" width="14" height="14" fill="#fff" ${S}/>` +
      `<path d="M51 66H69Q79 70 79 82H46Q46 70 51 66Z" fill="#222" ${S}/></g>` +
      `<circle cx="82" cy="24" r="14" fill="#ffc933" ${S}/><path d="M82 15l6 4.5-2.3 7h-7.4l-2.3-7z" fill="#1d0f06"/>` +
      `<path d="M60 10l-8-4M62 28l-9 1" fill="none" ${S}/>` + sparkle(96, 44, .8),

    trophy: () =>
      `<path d="M28 10H72V36Q72 58 50 62Q28 58 28 36Z" fill="#ffc933" ${S}/>` +
      `<path d="M28 18H14Q12 40 32 44M72 18H86Q88 40 68 44" fill="none" ${S}/>` +
      `<rect x="44" y="62" width="12" height="14" fill="#ffc933" ${S}/><path d="M28 92V84Q28 76 36 76H64Q72 76 72 84V92Z" fill="#7a2a00" ${S}/>` +
      `<path d="M35 17V34" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/>` +
      eyes(41, 59, 30, 6) + smile(50, 42, 7, 6) + sparkle(88, 62, 1),

    lungs: () =>
      `<path d="M50 6V40M50 40Q40 46 36 52M50 40Q60 46 64 52" fill="none" stroke="#1d0f06" stroke-width="6" stroke-linecap="round"/>` +
      `<path d="M42 28C28 28 10 56 10 76C10 88 22 90 30 85C40 80 44 70 44 56Z" fill="#ff9aa2" ${S}/>` +
      `<path d="M58 28C72 28 90 56 90 76C90 88 78 90 70 85C60 80 56 70 56 56Z" fill="#ff9aa2" ${S}/>` +
      eyes(28, 72, 62, 6) + smile(50, 78, 10, 9),

    skull: () =>
      `<path d="M50 8C26 8 14 26 16 44C17 54 24 58 28 62V80H72V62C76 58 83 54 84 44C86 26 74 8 50 8Z" fill="#f5efe6" ${S}/>` +
      `<ellipse cx="36" cy="46" rx="10" ry="12" fill="#1d0f06"/><ellipse cx="64" cy="46" rx="10" ry="12" fill="#1d0f06"/>` +
      `<circle cx="39" cy="42" r="3" fill="#fff"/><circle cx="67" cy="42" r="3" fill="#fff"/>` +
      `<path d="M50 56L45 66H55Z" fill="#1d0f06"/><path d="M38 80V70M46 80V70M54 80V70M62 80V70" fill="none" ${S}/>` +
      `<text x="70" y="20" font-size="15" font-weight="700" font-family="sans-serif" fill="#1d0f06">zzz</text>`,

    clock: () =>
      `<circle cx="26" cy="22" r="11" fill="#ffc933" ${S}/><circle cx="74" cy="22" r="11" fill="#ffc933" ${S}/>` +
      `<path d="M32 88L26 97M68 88L74 97" fill="none" ${S}/>` +
      `<circle cx="50" cy="56" r="34" fill="#fff" ${S}/><circle cx="50" cy="56" r="27" fill="#ffe8cc"/>` +
      eyes(40, 60, 48, 5) + `<path d="M42 72H58" fill="none" ${S}/>` +
      `<path d="M50 58V40M50 58L63 64" fill="none" ${S} stroke-width="4.5"/><circle cx="50" cy="58" r="3" fill="#1d0f06"/>`,

    ball: () =>
      `<circle cx="50" cy="50" r="38" fill="#fff" ${S}/>` +
      `<path d="M50 30l17 12-6.5 20H39.5L33 42z" fill="#1d0f06"/>` +
      `<path d="M50 30V12M67 42L84 36M61 62L72 78M39 62L28 78M33 42L16 36" fill="none" ${S}/>` + sparkle(88, 14, 1),

    tube: () =>
      `<path d="M36 44H64V74Q64 92 50 92Q36 92 36 74Z" fill="#ff9a1f"/>` +
      `<path d="M36 8H64V74Q64 92 50 92Q36 92 36 74Z" fill="none" ${S}/>` +
      `<rect x="31" y="4" width="38" height="9" rx="4.5" fill="#ffd9a8" ${S}/>` +
      eyes(44, 56, 62, 4.6) + smile(50, 74, 5, 5) +
      `<circle cx="44" cy="30" r="3" fill="none" stroke="#1d0f06" stroke-width="2"/><circle cx="56" cy="24" r="2" fill="none" stroke="#1d0f06" stroke-width="2"/>`,

    mic: () =>
      `<rect x="35" y="6" width="30" height="46" rx="15" fill="#9aa0a8" ${S}/><path d="M35 30H65" fill="none" ${S}/>` +
      eyes(44, 56, 19, 4.6) + smile(50, 38, 5, 4) +
      `<path d="M22 38Q22 70 50 70Q78 70 78 38" fill="none" ${S}/><path d="M50 70V86M32 92H68" fill="none" ${S}/>`,

    camera: () =>
      `<path d="M34 28L40 16H60L66 28Z" fill="#2b2b33" ${S}/><rect x="8" y="28" width="84" height="56" rx="10" fill="#2b2b33" ${S}/>` +
      `<circle cx="50" cy="56" r="20" fill="#fff" ${S}/><circle cx="50" cy="56" r="12" fill="#4cc9ff"/><circle cx="46" cy="52" r="4" fill="#fff"/>` +
      `<rect x="72" y="34" width="14" height="8" rx="2" fill="#ffd166" ${S}/>` + sparkle(86, 14, 1.3, "#fff"),

    crown: () =>
      `<path d="M12 80L8 30L32 52L50 20L68 52L92 30L88 80Z" fill="#ffc933" ${S}/>` +
      `<circle cx="8" cy="28" r="5" fill="#ff4d3d" ${S}/><circle cx="50" cy="17" r="5" fill="#ff4d3d" ${S}/><circle cx="92" cy="28" r="5" fill="#ff4d3d" ${S}/>` +
      `<circle cx="30" cy="68" r="4.5" fill="#6ee7ff" ${S}/><circle cx="50" cy="64" r="4.5" fill="#ff4d3d" ${S}/><circle cx="70" cy="68" r="4.5" fill="#6ee7ff" ${S}/>`
  };

  const wrap = (inner, cls = "") => `<svg class="art ${cls}" viewBox="0 0 100 100" aria-hidden="true">${inner}</svg>`;
  const art = (name, cls) => wrap(I[name](), cls);
  art.inner = (name) => I[name]();
  return art;
})();
