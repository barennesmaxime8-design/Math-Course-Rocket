# ROCKET UNBLOCKED classes

A static unblocked-games hub: a home page with four "classes" and one player page per class that loads the game full-size in the browser.

## Pages

| File | What it is |
| --- | --- |
| `index.html` | Hub with the four class cards and the rickroll easter egg |
| `duck-math.html` | Duck Math player page |
| `lion-geometry.html` | Lion Geometry player page |
| `fox-science.html` | Fox Science player page |
| `wolf-algebra.html` | Wolf Algebra player page |

Each player page loads its game in a full-height iframe and offers **New tab** and **Fullscreen** buttons. `styles.css` holds every style for both the hub and the player pages.

## Fonts

`fonts/` contains self-hosted DM Sans, DM Mono and Space Grotesk (`fonts/fonts.css`). Nothing is requested from Google Fonts or any other CDN.

## Run locally

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>. No build step, no package manager, no dependencies.

## Notes

The games are third-party sites loaded in an iframe — the same URLs the original Google Site embedded. If one of them is unreachable, the player page shows the browser's error inside the frame and the **New tab** button opens the game directly.
