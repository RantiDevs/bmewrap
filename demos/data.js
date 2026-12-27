/* Placeholder content shared by all four style demos. Every name and number is fake. */
window.DEMO = {
  year: "2026",
  // Optional real music track (a file in this folder, e.g. "music.mp3"). Leave empty to use the built-in synthesised score.
  music: "",
  // Optional song clips (files in this folder). Each plays on its own screens and fades into the next. Empty = built-in score.
  clips: { intro: "", awards: ["", "", ""], ballon: "", outro: "" },
  // Photos: put files in ../photos and write e.g. "../photos/ada.jpg". Empty = initials on an orange disc.
  open: { kicker: "Biomedical Engineering", title: "BME Wrapped", sub: "100L to 500L" },
  line: {
    kicker: "The year runs out",
    title: "but we are always watching.",
    sub: "No lab reports. No circuit diagrams. Just pure vibes and the legends who made 2026 unforgettable."
  },
  stats: [
    { n: 480, label: "of us across five levels", note: "That's a lot of heartbeats.", art: "lungs", title: "Headcount", ref: "120 - 200", flag: "VERY HIGH", pct: "88%" },
    { n: 37, label: "8 AM lectures survived", note: "Some of you even arrived on time.", art: "clock", title: "Early lectures survived", ref: "0 - 10", flag: "HIGH", pct: "92%" }
  ],
  moment: {
    title: "Pitch Madness",
    line: "The tackles. The screaming. The unexpected goals.",
    art: ["ball", "legs", "trophy"], photos: ["", "", ""],
    tags: ["GOAL!", "Foul?", "Ref: lost"]
  },
  awards: [
    { name: "Most Active Level", clue: "This class never misses a beat.", winner: "300 Level", photo: "../photos/placeholder/p1.jpg", detail: "Attendance, events, noise. All of it.",
      top: ["300 Level", "200 Level", "400 Level", "100 Level", "500 Level"], topPhotos: ["../photos/placeholder/p4.jpg","../photos/placeholder/p5.jpg","../photos/placeholder/p6.jpg","../photos/placeholder/p7.jpg"],
      art: "heart", organ: "HEART", test: "Activity index", val: "98 / 100", ref: "20 - 60", flag: "HIGH", dx: "Chronic overachievement", rx: "Rest. (They will not.)" },
    { name: "Game Master of the Year", clue: "Game night starts when they arrive.", winner: "Winner Name", photo: "../photos/placeholder/p2.jpg", detail: "The strategist. The plug for fun.",
      top: ["Winner Name", "Runner Up Two", "Runner Up Three", "Runner Up Four", "Runner Up Five"], topPhotos: ["../photos/placeholder/p5.jpg","../photos/placeholder/p6.jpg","../photos/placeholder/p7.jpg","../photos/placeholder/p1.jpg"],
      art: "brain", organ: "BRAIN", test: "Strategy level", val: "MAX", ref: "1 - 10", flag: "OFF THE CHART", dx: "Galaxy brain, confirmed", rx: "One more round." },
    { name: "Face of the Department", clue: "Camera-ready. Always.", winner: "Winner Name", photo: "../photos/placeholder/p3.jpg", detail: "No bad angle on record.",
      top: ["Winner Name", "Runner Up Two", "Runner Up Three", "Runner Up Four", "Runner Up Five"], topPhotos: ["../photos/placeholder/p7.jpg","../photos/placeholder/p1.jpg","../photos/placeholder/p2.jpg","../photos/placeholder/p3.jpg"],
      art: "eyes", organ: "EYES", test: "Camera readiness", val: "100%", ref: "40 - 70%", flag: "HIGH", dx: "Terminally photogenic", rx: "Ring light, daily." }
  ],
  ballon: {
    name: "Ballon d'Or",
    nominees: ["Nominee One", "Nominee Two", "Nominee Three", "Nominee Four"], nomineePhotos: ["../photos/placeholder/p4.jpg", "../photos/placeholder/p5.jpg", "../photos/placeholder/p6.jpg", "../photos/placeholder/p7.jpg"], photo: "../photos/placeholder/p5.jpg",
    winner: "Nominee Two",
    detail: "Carried the department whenever it was game time.",
    art: "legs", organ: "LEGS", dx: "Legs of steel"
  },
  outro: { title: "2026 was a movie", sub: "and every one of you played a part. Thank you for making BME feel like home." }
};
