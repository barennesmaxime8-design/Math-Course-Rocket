# Calc0309

Eine statische Rechner-App (HTML, CSS, JavaScript — keine Abhängigkeiten, kein Build-Schritt).

## Enthalten

- Rechner mit Tastaturbedienung (Ziffern, `+ − × ÷`, `%`, `C`, `⌫`, `=`; Enter rechnet, Escape löscht)
- Eigenständiger Ausdrucks-Parser statt freiem `eval`
- Easter Egg: `0309` eintippen und `=` drücken — der „geheime Schrank“ öffnet sich und bettet
  das Spiel <https://ptaii-cmra7vlq.manus.game/> und das Video
  <https://www.youtube.com/watch?v=yLyPzaTjnMw> als iframes ein. Die iframes werden erst beim
  Aufdecken geladen und beim Schließen wieder entladen.

## Lokal ansehen

`index.html` direkt im Browser öffnen oder einen statischen Server im Repository-Ordner starten:

```bash
python3 -m http.server 8000
```

Dann <http://localhost:8000> besuchen.

## GitHub Pages

Kein Build nötig: In den Repository-Einstellungen unter **Pages** `main` als Quelle und `/ (root)`
als Ordner wählen.
