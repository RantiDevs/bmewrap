# BMEWrap — design system ("calm rebuild")

Written so any style in this repo reads as one family, made by one team, over years.

## Department colour (the only palette that matters)

From the NABES identity, used everywhere — heroes, accents, stamps:

| Token | Hex | Use |
|---|---|---|
| `--o1` Ember | `#ff9a1f` | Primary accent, rules, stamps, Ballon d'Or |
| `--o2` Forge | `#f2610a` | Deep accent, small highlights |
| `--amber` | `#ffb65c` | Numbers on dark (calmer than pure orange) |
| `--cream` | `#fff3e0` | Text on dark |
| `--ink` | `#1d0f06` | Text on paper |
| `--paper` | `#f7ecd9` | The Annual / lab slips |
| `--board` | `#170c05` | Dark background (warm near-black, never pure black) |

Award colours are **accents only** (top rule + stamp), desaturated, never full-bright
background washes. The old rainbow screens (violet/pink/blue at full saturation) are gone.

## Calm rules (eye comfort is a feature)

- **Never** flash white. No strobing, blinking, or flicker animations anywhere.
- Maximum one luminance step per transition; fades are 300–600 ms, eased.
- Motion is `transform`/`opacity` only, ≤ 650 ms entrances, no screen-shake
  (`quake` off by default), no rotation beyond 2°, no scale beyond 1.08.
- Confetti/rain: muted department colours, slow fall (≥ 4 s), low opacity.
- Glow (`drop-shadow`, `shadowBlur`, bloom) is a whisper, not a halo. Bloom ≤ 0.15.
- ECG/spotlight/rings move *slowly* (4–6 s cycles). Nothing pulses faster than ~1 Hz.
- `prefers-reduced-motion` disables ambient loops entirely.

## Type

- Display: Archivo Black (headlines) / Bebas Neue (monitor & gala numerals)
- Voice: Cormorant Garamond italic (the human line under every number)
- Labels: Space Grotesk bold caps, letterspaced; IBM Plex Mono for refs/folios

## The seven styles

1. **Vital Signs** (`demos/vital.html`) — living monitor, calmed: amber traces, no alarms.
2. **The Lab Report** (`demos/lab.html`) — printed slips & stamps, no ink explosions.
3. **Body Scan** (`demos/scan.html`) — 3D journey, dimmed & slowed.
4. **Ballon d'Or Night** (`demos/gala.html`) — golden ball arena, exposure lowered.
5. **The Annual** (`demos/annual.html`) — *new*: printed department yearbook on cream paper.
6. **Signal Path** (`demos/circuit.html`) — *new*: copper PCB traces on a dark board.
7. **Signal** (`demos/signal.html`) — particle shader field, bloom/exposure pulled down.

The root player (`index.html`) is the calm dark system (Vital-inspired) for WhatsApp.
**Recommendation:** Annual for prestige/print feel, root player for link sharing.
