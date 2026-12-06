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
- Spielkarten öffnen das Spiel in einem neuen Tab — die Seite wird nie verlassen
- Kleine interaktive Prozentrechnung-Übung
- Reines HTML, CSS und JavaScript; keine Abhängigkeiten oder Build-Tools

## Spiele

Jede Karte in `index.html` verlinkt direkt auf ihr Spiel (`.card-link` mit
`target="_blank"`). Ein Klick öffnet das Spiel in einem neuen Tab — die Seite
selbst wird nie verlassen.

Die Spiele werden bewusst **nicht** eingebettet: Safari auf iPad/iPhone blockiert
Fremdinhalte in iframes, deshalb liefen sie dort nicht. Als normaler Tab laden
die Original-Seiten zuverlässig.
