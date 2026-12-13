# BMEWrap

A "Wrapped" style recap of the Biomedical Engineering department, 100L to 500L, for the past session (2026).
It is a website, but it behaves like a story: people **watch** it, they do not scroll. Afterwards they can do other things.

Separate project. Not part of StudyForge.

## Where the idea came from

WhatsApp group "BMEWrap", created by Shubomi on 10 December 2026.
Like Spotify Wrapped and YouTube Recap, but for the department: moments, milestones, culture and standout people,
with collective department stats and fun student shoutouts. Everything is department-wide, not per level.

## Decided

- Story format: auto-plays, tap to move, hold to pause. No scrolling.
- Ballon d'Or is voted for. Other awards are decided by the committee, no public voting (too stressful).
- Awards and winners stay between a few people until reveal day.

## Visual style: NOT DECIDED

The five ideas on the table. Any scrolling in them has to become auto-playing screens.

| Style | Idea | As a story |
|---|---|---|
| Vital Signs | Live ECG monitor, black with neon green and red. Awards start as a flatline that suddenly beats. | A heartbeat line spikes from one screen into the next. |
| The Lab Report | Each award is a test result with a reference range, red stamp and barcode, on white paper. | Each result prints, then gets stamped. |
| Body Scan | Awards sit on organs: heart = Most Active Level, brain = Game Master, eyes = Face, legs = Ballon d'Or. | The camera glides to each organ, which glows. |
| Ballon d'Or Night | Black and gold gala, spotlight, envelopes, confetti, live vote counts. | Envelopes open by themselves. |
| Patient Charts | Hospital chart per winner with a funny diagnosis, prescription and symptoms. | The chart fills in line by line. |

A suggestion, not a decision: Vital Signs as the thread, collage-style photos around it, black and gold for the Ballon d'Or only.

## What research said (Wrapped-style visuals)

- One idea per screen, very large type; the number or name is the picture.
- Collage: cut-outs, hand-drawn marks, texture, bold imagery, few colours.
- Constant movement: lines that draw themselves, pulsing rings, moving type.
- Story controls people know: bars at the top, auto-advance, tap right to skip, tap left to go back, hold to pause.
- Build suspense: clue, then "who is it?", then the reveal.
- End with something to share.

Sources:
- https://ourcasestudy.byspotify.com/2025wrapped
- https://elements.envato.com/learn/spotify-wrapped-design-aesthetic
- https://uxchrisnguyen.medium.com/inside-spotify-wrapped-2025-data-culture-and-emotional-design-fdd18605c237
- https://levelup.gitconnected.com/building-the-instagram-story-auto-play-ux-in-vue-347670e979ba

## Story order

| Part | What plays | Rough time |
|---|---|---|
| Start | "Tap to start", flatline starts beating | 5s |
| The year | "BME, 100L to 500L. We kept receipts." | 10s |
| Numbers | 3 or 4 department stats, one per screen | 20s |
| Moments | Orientation, hangout, sports, project and SIWES defence | 30s |
| Awards | Each: clue, "who is it?", reveal | 60s |
| Ballon d'Or | Nominees, spotlight, vote result, confetti | 20s |
| End | Thank you | 10s |
| Menu | Replay, jump to an award, save a card for WhatsApp status, photos | - |

## Awards

Shubomi's list: Ballon d'Or, Most Active Level, Swaggalomo of the Department, Face of the Department,
Game Master of the Year, Businesses of the Year, Content Creator of the Year.

Also in Oyin's write-up: Best Course Rep of the Year, Biggest Cruise / Vibe Coordinator, Silent Assassin (Lowkey Legend).

The prototype includes all ten. Delete any that are cut from `content.js`.

## Oyin's opening copy

> The year runs out, but we are always watching. We've had a lot of great memories this year, and it's only proper
> we celebrate them. From the chaos of classes to the excitement on the pitch to even the unmatched vibes at hangouts,
> nothing goes overlooked. No lab reports, no circuit diagrams, just pure vibes and the legends who made 2026
> unforgettable. Welcome to BME Wrapped 2026.

Closing: "2026 was a movie, and every single one of you played a role in making it iconic."

## Still open

- [ ] **Visual style** (decide before building further).
- [ ] Final list of awards.
- [ ] Reveal date.
- [ ] Criteria for nominees, and who judges (asked in the group, not yet answered).
- [ ] Ballon d'Or: nominees, and how voting runs. Voting must close before the story goes out.
- [ ] Department stats: what to count, and a form to collect them.
- [ ] Photos of winners and moments, with each person's permission.
- [ ] Music we are allowed to use.
- [ ] Hosting and web address.

## Things to watch

- Phones block sound until the first tap, so the story starts with "Tap to start".
- Winners' names can be dug out of a website's files. Do not put it online before reveal day.
- Many people will open it inside WhatsApp's browser. Test there before launch.

## The draft player (rebuilt — calm system v2)

Rebuilt after review. Department orange throughout (the old neon-green ECG is gone),
no strobing/blinking/white-flash anywhere, gentle ≤650ms entrances, `?slide=N&t=S`
deep-links, photo preloading, mute persistence, `vw` fallbacks for webviews without
container queries, and winners split into git-ignored `winners.js` (see
`winners.example.js`) so names never ship before reveal day. Full rules: `DESIGN.md`.
Still needs a real-device check in WhatsApp's webview before launch.

Plain HTML, CSS and JavaScript. No installs and no build step.

| File | Purpose |
|---|---|
| `index.html` | Page shell |
| `content.js` | **All words, names, stats and photos. Edit this one.** |
| `app.js` | Story player, screens, sound, saved cards |
| `style.css` | Look and motion |
| `photos/` | Put pictures here |

Open `index.html` in a browser. To try it on a phone on the same Wi-Fi, run `python -m http.server 8080`
in this folder and open `http://<computer's address>:8080` on the phone.

Every name, number and photo in it now is a **placeholder**.

Controls: tap right = next, tap left = back, hold = pause. Keyboard: arrows, space, M to mute, Esc for the menu.

Not built yet: Ballon d'Or voting page (needs somewhere to store votes).

## Revision — calm rebuild (styles)

All six demos were calmed (bloom halved, shake opt-in, confetti muted & slowed,
white-flash/glitch/blink removed) and two new styles were added:

- **The Annual** (`demos/annual.html`) — printed yearbook on cream paper. Recommended
  if the committee wants prestige/craft feel.
- **Signal Path** (`demos/circuit.html`) — copper PCB traces; awards as component tests.

Recommendation: Annual for ceremony/prestige, root player (calm dark Vital-inspired)
for the shared WhatsApp link. Final pick is still the committee's — compare on phones.
