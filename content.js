/*
  All the words, names, stats and pictures. Edit this file only.
  Everything below is a PLACEHOLDER until winners.js is dropped in.
  Photos: put the file in the photos folder and write e.g. photo: "photos/ada.jpg"
  Leave photo as "" to show initials instead.

  REVEAL SAFETY: real winners live in winners.js (git-ignored, NOT deployed
  until reveal day). Copy winners.example.js -> winners.js, fill it, and the
  names below are replaced by award name. Always test with placeholders first.
*/
window.WRAP = {
  year: "2026",
  department: "Biomedical Engineering",

  // Optional background song, e.g. "music.mp3". Leave "" for heartbeat sounds only.
  music: "",

  intro: [
    { kicker: "100L to 500L", title: "The year runs out", sub: "but we are always watching." },
    { kicker: "No lab reports. No circuit diagrams.", title: "Just pure vibes", sub: "and the legends who made it unforgettable." }
  ],

  stats: [
    { number: 480, label: "of us across five levels", note: "That's a lot of heartbeats." },
    { number: 37, label: "8 AM lectures survived", note: "Some of you even arrived on time." },
    { number: 12, label: "goals scored on the pitch", note: "The sidelines have not recovered." }
  ],

  moments: [
    { title: "Freshers' Orientation", line: "New blood, welcomed to the liveliest department.", photos: ["", "", ""] },
    { title: "The Departmental Hangout", line: "Good food, loud music, elite banter, zero stress.", photos: ["", "", ""] },
    { title: "Pitch Madness", line: "The tackles. The screaming. The unexpected goals.", photos: ["", "", ""] },
    { title: "Project & SIWES Defence", line: "Looking like executives, surviving the hot seat.", photos: ["", "", ""] }
  ],

  // Delete any award that gets cut. colour is the ACCENT only (rule + stamp),
  // muted earth tones in the department family — see DESIGN.md.
  awards: [
    { name: "Most Active Level", clue: "This class never misses a beat.", winner: "300 Level", detail: "Attendance, events, noise. All of it.", photo: "", colour: "#8c4a12" },
    { name: "Swaggalomo of the Department", clue: "8 AM lecture. Dressed for a runway.", winner: "Winner Name", detail: "Diagnosis: chronic drip.", photo: "", colour: "#7c2d1e" },
    { name: "Face of the Department", clue: "Camera-ready. Always.", winner: "Winner Name", detail: "No bad angle on record.", photo: "", colour: "#99702a" },
    { name: "Game Master of the Year", clue: "Game night starts when they arrive.", winner: "Winner Name", detail: "The strategist and the plug for fun.", photo: "", colour: "#4f5d2a" },
    { name: "Business of the Year", clue: "Securing the bag between lectures.", winner: "Business Name", detail: "Keeping the department moving.", photo: "", colour: "#6e3b1f" },
    { name: "Course Rep of the Year", clue: "The real backbone of the class.", winner: "Winner Name", detail: "Answered the same question 100 times.", photo: "", colour: "#31556b" },
    { name: "Content Creator of the Year", clue: "The eyes behind the lens.", winner: "Winner Name", detail: "If it happened, they have the clip.", photo: "", colour: "#6e2b3a" },
    { name: "Biggest Cruise", clue: "The human energy drink.", winner: "Winner Name", detail: "Certified mood lifter of the year.", photo: "", colour: "#86651c" },
    { name: "Silent Assassin", clue: "Barely says a word. Somehow always winning.", winner: "Winner Name", detail: "The lowkey legend.", photo: "", colour: "#4a4238" }
  ],

  ballon: {
    nominees: ["Nominee One", "Nominee Two", "Nominee Three", "Nominee Four"],
    winner: "Nominee Two",
    votes: 146,
    detail: "Carried the department whenever it was game time.",
    photo: ""
  },

  outro: { title: "2026 was a movie", sub: "and every single one of you played a part. Thank you for making BME feel like home." }
};

/* --- reveal-day override: winners.js (git-ignored) replaces placeholders --- */
(function applyWinners() {
  const W = window.WINNERS;
  if (!W) return;
  const byName = W.awards || {};
  for (const a of window.WRAP.awards) {
    const win = byName[a.name];
    if (win) { a.winner = win.winner ?? a.winner; a.detail = win.detail ?? a.detail; a.photo = win.photo ?? a.photo; }
  }
  const B = W.ballon;
  if (B) {
    window.WRAP.ballon.nominees = B.nominees ?? window.WRAP.ballon.nominees;
    window.WRAP.ballon.winner = B.winner ?? window.WRAP.ballon.winner;
    window.WRAP.ballon.votes = B.votes ?? window.WRAP.ballon.votes;
    window.WRAP.ballon.detail = B.detail ?? window.WRAP.ballon.detail;
    window.WRAP.ballon.photo = B.photo ?? window.WRAP.ballon.photo;
  }
})();
