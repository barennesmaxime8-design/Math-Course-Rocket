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

Drei Spiele laufen im eingebetteten Player (`#game-player`), bleiben also auf der
Seite. Sie werden dafür über den eigenen Server ausgeliefert:

- `/play/fox/` → Totally Science
- `/play/lion/` → Free Web Games
- `/play/wolf/` → PTA II

Weil die Seiten dadurch von derselben Domain kommen, blockiert Safari auf
iPad/iPhone das Einbetten nicht mehr. Die Proxy-Regeln liegen in `nginx.conf`
(Umgebungs-Konfiguration), inklusive Umschreiben absoluter URLs und
`proxy_hide_header` für `X-Frame-Options`.

Duck Math (`https://duckmath.org/`) ist eine Single-Page-App mit absoluten
Routen und eigener API; sie läuft nicht hinter einem Pfad-Präfix. Die Karte
öffnet sie deshalb in einem neuen Tab.
