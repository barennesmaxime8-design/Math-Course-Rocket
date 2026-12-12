# ROCKET UNBLOCKED — Kurse

Ein digitales Athenäum: vier Kurse, ein Soundtrack, keine Ablenkung.
Reines HTML, CSS und JavaScript — kein Build-Schritt, keine Abhängigkeiten.

## Was die Seite enthält

- **Eingang (Hero):** typografischer Einstieg mit dem KURS-Monolithen, Filter nach
  Ausrichtung (Logik, Theorie, Praxis) und dem Ghost-Menü am oberen Rand.
- **Lehrplan:** vier Kurskarten (Duck Math, Lion Geometry, Fox Science,
  Wolf Algebra) mit architektonischer Fotografie, Suche und Themenfilter.
  „Session beginnen“ öffnet den Kurs im Embed (eigene Seite mit dem Lernspiel).
- **Resonanz:** ein einziges eingebettetes YouTube-Video (UNI PAR PEACE MAN —
  PEACE MAN) in einer 21:9-Kinokonsole, dazu ein Kinomodus, der den Rest der
  Seite dimmt, und eine Sync-Notiz, die lokal im Browser gespeichert und über
  „Als PDF sichern“ als sauberes Blatt gedruckt werden kann.

Jede Karte führt zu einer Embed-Seite (`kurs.html?kurs=…`) mit dem zugehörigen
Lernspiel: Duck Math → playhop.com, Lion Geometry → freewebgames.io, Fox Science →
d11jzht7mj96rr.cloudfront.net, Wolf Algebra → ptaii-cmra7vlq.manus.game. Playhop
verbietet iframes (X-Frame-Options: DENY), dort erscheint ein Hinweis mit
Direktlink. Dazu kommt der eine Videoplayer in der Resonanz.

## Lokal ansehen

`index.html` direkt im Browser öffnen oder im Repository-Ordner einen Server starten:

```bash
python3 -m http.server 8000
```

Dann <http://localhost:8000> besuchen.

## Struktur

- `index.html` — die gesamte Seite (Hero, Lehrplan, Resonanz, Kolophon)
- `kurs.html` — Embed-Seite eines Kurses (iframe, Kopfzeile, Fallback)
- `embed.js` — Zuordnung Kurs → eingebettete Seite
- `styles.css` — Farbprotokoll (Pergament, Tinte, Bernstein), Typografie, Layout
- `script.js` — Ghost-Menü, Filter/Suche, Kinomodus, Notiz
- `assets/` — die fünf generierten Architekturfotografien (Kurse + Kinokonsole)
