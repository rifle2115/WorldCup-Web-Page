# FIFA World Cup 26 — Tournament Centre

An interactive front end for the 2026 FIFA World Cup: the full knockout bracket laid out
symmetrically around the trophy, all twelve groups with every match, and all 48 squads
rendered as FIFA-style player cards.

Static site — no build step, no dependencies.

## Running it

```bash
python -m http.server 5177
```

Then open <http://localhost:5177>.

**Serve it over HTTP — do not open `index.html` as a `file://` path.** The trophy and logo
have their white backgrounds removed at load time using a `<canvas>`, and browsers block
reading pixel data from local files. Over `file://` the page silently falls back to a drawn
SVG trophy.

An internet connection is required for images (player portraits and flags are loaded from
third-party hosts, not bundled).

## What's in here

| File | Purpose |
| --- | --- |
| `index.html` | Page shell and the three views |
| `styles.css` | Design system, bracket layout, player-card tiers |
| `app.js` | Standings computation, bracket rendering, card rendering, image keying |
| `data.js` | Teams, all 72 group matches, the knockout bracket, awards |
| `squads1–4.js` | The 48 squads, 26 players each |

Trophy and emblem artwork is **not** included — see *Third-party content* below. The page
falls back to a drawn SVG trophy, so it runs correctly straight after cloning.

---

# Warnings and caveats

Please read this before treating anything here as authoritative.

## What is real, and verified

The following were taken from Wikipedia's *2026 FIFA World Cup* articles and checked
programmatically against the source, with **zero mismatches**:

- All **72 group-stage matches** and all **32 knockout matches**, including the four
  penalty shoot-outs.
- All **12 group tables** — position, played, W/D/L, goals for/against and points.
  These are *computed in the browser from the match results*, not copied, and they
  reproduce the published tables exactly, including all seven tie-break cases.
- The **bracket tree** — every winner feeds the correct following tie, and the 32
  Round-of-32 entrants match the computed qualifiers (group top two plus the eight
  best third-placed teams).
- All **1,248 players** — names, clubs and ages.
- Awards, top scorers, and the 308 goals / 104 matches totals.

## What is *not* fully real

**Player ratings.** Overall ratings, positions and the six attributes come from
**EA SPORTS FC 26** for **845 of the 1,248 players**. The remaining **403 are derived
estimates** — they are marked with an asterisk on the rating and `EST` on the card. Those
players simply have no FC 26 entry because their league is unlicensed (Qatar, Jordan, Iran,
Uzbekistan, Egypt, Liga MX, and Brazil's Série A — which is why, for example, Neymar and
Memphis Depay are absent from the game's data entirely).

**Rating matching is name-based and not provably perfect.** Players were matched to FC 26
records by name within nationality. This was audited — zero goalkeeper/outfield mismatches,
and every match relying on a non-exact name rule was reviewed individually — but a wrong
match between two same-nationality players with near-identical names could still slip
through. One such error was found and fixed during development; the guards added catch that
pattern rather than prove its absence.

**Positions may differ from the squad lists.** EA classifies players by their club role
while the official squad lists use a broad GK/DF/MF/FW category, so wingers often appear as
`LM`/`RM` rather than `FW`. There are 123 such differences. They are not errors.

**The tournament ranking** shown on each team (`FINAL RANK`) is the official end-of-tournament
ranking, not a FIFA world ranking.

## Third-party content and trademarks

This is an unofficial, non-commercial personal project. It is **not affiliated with,
endorsed by, or connected to FIFA or Electronic Arts**.

- **Player portraits** are hotlinked from **Wikimedia Commons** and remain the property of
  their respective photographers under their individual licences. Nothing is bundled.
- **Flags** are served by [flagcdn.com](https://flagcdn.com).
- **Player ratings and attributes** are data published by EA on the official
  FC 26 ratings site. The card layout here is an **original CSS recreation** — no EA card
  artwork, shells or player renders are copied or redistributed.
- **No FIFA artwork is included in this repository.** The FIFA World Cup Trophy and the
  World Cup 26 emblem are protected designs and marks, so they are deliberately not
  published here (see `.gitignore`). The site renders a **drawn SVG trophy** and a simple
  glyph in the header without them, and works perfectly well that way.

  If you want the photographic versions locally, drop your own copies into this folder as
  `trophy.png` and `logo.jpg` (`.jpg` / `.webp` / `.svg` also work). They are picked up
  automatically on reload, and their white backgrounds are removed at load time. You can
  also just drag or paste an image anywhere onto the page to set the trophy.

## Known limitations

- Requires an internet connection; portraits and flags will not load offline.
- Roughly a fifth of cards show a silhouette rather than a photo, where no freely licensed
  portrait exists. This is concentrated in Haiti, South Africa, Iraq and Curaçao.
- Resolved portraits are cached in `localStorage`.
