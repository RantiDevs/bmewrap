# BMEWrap

A style-selection site for the proposed BME Wrapped recap of the Biomedical Engineering department, 100L to 500L.
Team members preview seven visual directions, choose a favourite and share feedback before one is developed into the story.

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

## The style gallery and draft player

The home page is a style gallery for team review. Each of the seven demos can be previewed,
then selected; a share action opens the device share sheet or WhatsApp with a vote and space
for improvement suggestions. A selection is saved only in the current browser. There is no
central vote collection yet.

The original draft story player is at `story.html`. It uses department orange, has no
strobing/blinking/white-flash, gentle ≤650ms entrances, `?slide=N&t=S` deep-links, photo
preloading and mute persistence. Real winners are split into git-ignored `winners.js` (see
`winners.example.js`) so names never ship before reveal day. Full motion rules: `DESIGN.md`.
The previews still need a real-device check in WhatsApp's webview before launch.

Plain HTML, CSS and JavaScript. No installs and no build step.

| File | Purpose |
|---|---|
| `index.html` | Style gallery and team feedback |
| `story.html` | Draft story player |
| `content.js` | **All words, names, stats and photos. Edit this one.** |
| `app.js` | Story player, screens, sound, saved cards |
| `style.css` | Look and motion |
| `photos/` | Put pictures here |

Open `index.html` in a browser to compare styles. To try it on a phone on the same Wi-Fi,
run `python -m http.server 8080` in this folder and open `http://<computer's address>:8080`
on the phone.

Every name, number and photo in it now is a **placeholder**.

Controls: tap right = next, tap left = back, hold = pause. Keyboard: arrows, space, M to mute, Esc for the menu.

Not built yet: Ballon d'Or voting page (needs somewhere to store votes).

## Revision — calm rebuild (styles)

All six demos were calmed (bloom halved, shake opt-in, confetti muted & slowed,
white-flash/glitch/blink removed) and two new styles were added:

- **The Annual** (`demos/annual.html`) — printed yearbook on cream paper. Recommended
  if the committee wants prestige/craft feel.
- **Signal Path** (`demos/circuit.html`) — copper PCB traces; awards as component tests.

Recommendation: Annual for ceremony/prestige, `story.html` (calm dark Vital-inspired)
for the shared WhatsApp story. Final pick is still the committee's — compare on phones.

## Team feedback (14 to 15 Dec 2026) and what changed

- Most people picked **Ballon d'Or Night**. Samuel also loved Signal's moving background and asked for it inside another style.
- Shubomi: looks too serious. Oyin: sound is bad, wants background music; wants the design team to give a template (it looks "too AI"). Holytom: design team may not do motion graphics, maybe ask Gold. Photos of winners are wanted, not just names.
- Done in `demos/gala.html`: Signal's flowing contour field is now the backdrop of Ballon d'Or Night (gold), the dark arena is gone, winners and nominees get round portraits (photo, or initials until the photo exists), copy is written like a film trailer with jokes.
- Done in `demos/engine.js` (all demos): new synthesised film score (pads, bell arpeggio, soft pulse, riser and hit on every reveal) and softer effects. Set `DEMO.music = "music.mp3"` in `demos/data.js` to use a real track instead. The synthesised sound was not listened to yet. Check by ear on a phone.
- Photos go in `photos/`; reference them from `demos/data.js` as `"../photos/name.jpg"`.
- Open: music we may legally use; design/motion help from the design team; the Signal particle words still need a real-device check.

## Calm pass on Ballon d'Or Night (18 Dec 2026)

- Rules taken from product-film and motion-design guidance: one hero per shot, slow camera push, plenty of empty space, easing instead of pops, brightness spent in one place, copy that is specific. Removed: eyebrow labels, stamp boxes, gold-gradient accent words, ring, most confetti, beams and dust.
- Placeholder portraits in `photos/placeholder/` (`p1`..`p7`) come from randomuser.me, which provides sample portraits for mock-ups. They are only for demos. Replace with real, consented photos before anything is shared publicly.

## Ballon d'Or Night as one continuous shot (18 Dec 2026)

Rebuilt `demos/gala.html` so nothing cuts: the camera walks a lit gala corridor (three golden envelopes, then the golden ball) and every event hands over to the next.
Each envelope opens and the winner's photo card comes out of it, flies to the camera and is left floating at its station. The Ballon d'Or nominees orbit the ball, three leave, the winner steps forward. The ending pulls back over the whole corridor of winners. Words are subtitles over the shot. The black cut between slides is off for this style (`dip: false`).
Not yet checked on screen: nominees slide, the stats and highlights slides, and the credits slide with the full roll.
