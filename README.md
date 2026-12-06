# MathCourseRocket

Eine responsive, statische Startseite für MathCourseRocket — neu gestaltet als deutschsprachiger Mathe-Lernhub.

## Lokal ansehen

Öffne `index.html` direkt im Browser oder starte einen lokalen HTTP-Server im Repository-Ordner:

```bash
python3 -m http.server 8000
```

Dann besuche <http://localhost:8000>.

## GitHub Pages

Das Projekt benötigt keinen Build-Schritt. In den Repository-Einstellungen unter **Pages** kann `main` als Quelle und `/ (root)` als Ordner gewählt werden. Danach wird `index.html` als Website ausgeliefert.

## Enthalten

- Responsive, barrierebewusste Navigation
- Spielkarten mit Suche
- Spiele laufen in einem eingebetteten Player (iframe) — die Seite wird nie verlassen
- Kleine interaktive Prozentrechnung-Übung
- Reines HTML, CSS und JavaScript; keine Abhängigkeiten oder Build-Tools

## Spiele

Die Karten in `index.html` tragen `data-game` (iframe-URL) und `data-game-title`.
Ein Klick öffnet den Player; `Esc` oder das ✕ schließt ihn wieder.

Alle Spiele liegen als eigenständige Dateien in `games/` und werden von derselben
Domain geladen:

- `games/duck-math.html` — Zahlen-Merge (Wischen oder Pfeiltasten)
- `games/lion-geometry.html` — Formen-Memory
- `games/fox-science.html` — Reaktions-Labor
- `games/wolf-algebra.html` — Gleichungs-Quiz

Weil die Spiele lokal ausgeliefert werden, blockiert kein Browser (auch Safari
auf iPad/iPhone) das Einbetten. Es werden keine externen Portale geladen.
