# ROCKET UNBLOCKED — Kurse

Ein digitales Athenäum: vier Kurse, ein Soundtrack, keine Ablenkung.
Reines HTML, CSS und JavaScript — kein Build-Schritt, keine Abhängigkeiten.

## Was die Seite enthält

- **Eingang (Hero):** typografischer Einstieg mit dem KURS-Monolithen, Filter nach
  Ausrichtung (Logik, Theorie, Praxis) und dem Ghost-Menü am oberen Rand.
- **Lehrplan:** vier Kurskarten (Duck Math, Lion Geometry, Fox Science,
  Wolf Algebra) mit architektonischer Fotografie, Suche und Themenfilter.
  „Session beginnen“ öffnet den Lehrplan des Kurses als Dialog — ohne Seitenwechsel.
- **Resonanz:** ein einziges eingebettetes YouTube-Video (UNI PAR PEACE MAN —
  PEACE MAN) in einer 21:9-Kinokonsole, dazu ein Kinomodus, der den Rest der
  Seite dimmt, und eine Sync-Notiz, die lokal im Browser gespeichert und über
  „Als PDF sichern“ als sauberes Blatt gedruckt werden kann.

Bewusst **keine** Spiel-Embeds (Duck Math, CrazyGames), keine Google-Einbettungen
und keine fremden Feeds. Das einzige externe Element ist der Videoplayer.

## Lokal ansehen

`index.html` direkt im Browser öffnen oder im Repository-Ordner einen Server starten:

```bash
python3 -m http.server 8000
```

Dann <http://localhost:8000> besuchen.

## Struktur

- `index.html` — die gesamte Seite (Hero, Lehrplan, Resonanz, Kolophon)
- `styles.css` — Farbprotokoll (Pergament, Tinte, Bernstein), Typografie, Layout
- `script.js` — Ghost-Menü, Filter/Suche, Lehrplan-Dialog, Kinomodus, Notiz
- `assets/` — die fünf generierten Architekturfotografien (Kurse + Kinokonsole)
