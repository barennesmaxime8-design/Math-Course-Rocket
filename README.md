# ROCKET UNBLOCKED classes

A static unblocked-games hub: a home page with four "classes", and one self-contained, touch-friendly game per class. No iframes, no external game sites, no build step.

## Pages

| File | Game |
| --- | --- |
| `index.html` | Hub with the four class cards and the rickroll easter egg |
| `duck-math.html` | Duck Math — 45-second arithmetic sprint |
| `lion-geometry.html` | Lion Geometry — endless jump-over-the-triangles runner |
| `fox-science.html` | Fox Science — 4×4 memory match |
| `wolf-algebra.html` | Wolf Algebra — solve for x with three lives |

`styles.css` holds the hub and player styling; `games.css` holds the shared game shell (top bar, HUD, answer buttons, overlays, memory cards).

## Fonts

`fonts/` contains self-hosted DM Sans, DM Mono and Space Grotesk (`fonts/fonts.css`). Nothing is requested from Google Fonts or any other CDN.

## Run locally

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>. No build step, no package manager, no dependencies.

## Notes

Every game is plain HTML/CSS/JavaScript in the page itself, with keyboard and touch controls, so it works on desktop, iPad and phones — including offline, since nothing is loaded from a third party.
