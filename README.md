# Zumba in Müllheim mit Nicole Tiede

Quelltext der Seite <https://nicoletiede.github.io/>: Zumba® und Zumba® Kids mit Nicole Tiede beim TV Müllheim.

Die Seite besteht aus einfachem HTML und CSS. Es gibt keinen Build-Schritt und keine Abhängigkeiten.

## Aufbau

```
docs/                  wird von GitHub Pages veröffentlicht
  index.html           Startseite
  impressum.html
  datenschutz.html
  material.html        Aushang, Handzettel, Bild fürs Handy und Foto zum Herunterladen (verlinkt in der Fußzeile)
  404.html             erscheint bei unbekannten Adressen
  robots.txt
  sitemap.xml
  .nojekyll            GitHub Pages liefert die Dateien unverändert aus
  assets/
    css/style.css      Gestaltung; Farben stehen als Variablen am Dateianfang
    js/theme.js        Umschalter hell/dunkel
    js/video.js        lädt das YouTube-Video erst beim Klick; Video und Startsekunde stehen in index.html (data-video, data-start)
    js/teilen.js       zeigt auf material.html je Bild fürs Handy den Button „Teilen“, wenn das Gerät Dateien teilen kann
    img/               Bilder, darunter thumb-*.jpg (Vorschauen in material.html) und die Bilder für geteilte Links:
                       og-zumba-handy-hell.jpg (Startseite, helles Bild fürs Handy) und vorschau-aushang.jpg (Materialseite)
  material/            die PDFs, die Bilder fürs Handy und das Foto, die material.html anbietet
```

Alles außerhalb von `docs/` wird nicht veröffentlicht.

## Veröffentlichung

Die Seite wird mit GitHub Actions veröffentlicht (Settings → Pages → Source: GitHub Actions).
Jede Änderung auf `main` ist nach ein bis zwei Minuten online.

```
.github/
  workflows/seite.yml       baut und veröffentlicht die Seite samt allen Vorschauen, immer auf main
  workflows/vorschau.yml    stößt seite.yml an, wenn sich ein Pull Request ändert
  scripts/seite-bauen.sh    stellt zusammen, was veröffentlicht wird
```

Zurück zum einfachen Weg ohne Vorschauen: Settings → Pages → Source: Deploy from a branch, `main`, `/docs`.

## Vorschau für Pull Requests

Jeder offene Pull Request bekommt eine Vorschau unter `https://nicoletiede.github.io/vorschau/pr-<Nummer>/`.
Den Link hinterlegt GitHub als Kommentar im Pull Request. Eine gelbe Leiste oben kennzeichnet die Vorschau.

- Die Vorschau zeigt den Stand des Zweigs und erneuert sich mit jeder Änderung.
- Sie ist öffentlich erreichbar, aber für Suchmaschinen gesperrt, und verschwindet, wenn der Pull Request geschlossen wird.
- Pull Requests aus Forks bekommen keine Vorschau.
- Bei einem Konflikt mit `main` startet GitHub den Anstoß nicht. Dann den Konflikt lösen oder den Lauf von Hand
  starten: Actions → Seite und Vorschauen → Run workflow.
- Zeigt die Vorschau noch den alten Stand, nach einigen Minuten neu laden.

## Lokal ansehen

```
python3 -m http.server 8000 --directory docs
```

Danach <http://localhost:8000> im Browser öffnen.

## Inhalte ändern

- Kurszeiten und Preise: `docs/index.html`, Abschnitt „Die Kurse“
- Ausbildungen und Zertifikate: `docs/index.html`, Abschnitt „Über Nicole“
- Farben für hell und dunkel: Variablen am Anfang von `docs/assets/css/style.css`
- Bilder: `docs/assets/img/`. Vor dem Hochladen Standortdaten entfernen und auf höchstens 1200 px Breite verkleinern.

## Aushang, Handzettel und Bild fürs Handy

Die PDFs und das Bild fürs Handy (`Zumba-mit-Nicole-Status-9x16-hell.jpg`, 1080 × 1920 Pixel; der Name bleibt, damit geteilte Links gültig bleiben) in `docs/material/`
werden außerhalb dieses Repositorys erzeugt. Eine neue Fassung ersetzt die Datei
mit demselben Namen, damit Links und QR-Codes gültig bleiben. Danach die Vorschaubilder
`docs/assets/img/thumb-*.jpg`, `vorschau-aushang.jpg` und `og-zumba-handy-hell.jpg` (unter 300 KB halten, sonst zeigt WhatsApp kein Vorschaubild) erneuern und in `material.html` Größe und Stand prüfen.

## Version

In der Fußzeile der Startseite steht eine Versionszeile, zum Beispiel „Version 0.6 · Stand 14.11.2026, 19:00 Uhr“.
Daran lässt sich auf einen Blick erkennen, ob eine Änderung schon online ist.

Die Zeile wird von Hand gepflegt, ganz unten in `docs/index.html`. Bei jeder Änderung der Seite:

- Nummer um eins hochzählen (0.6 → 0.7). Bis zum offiziellen Start bleibt die Null vorn, der Start ist Version 1.0.
- Datum und Uhrzeit der Änderung eintragen, sichtbar und im Attribut `datetime`.

## Rechte

Texte und Fotos gehören Nicole Tiede und stehen unter keiner freien Lizenz.

Zumba®, Zumba® Kids und die Zumba-Fitness-Logos sind Marken der Zumba Fitness, LLC und werden unter Lizenz verwendet.
Das Vereinslogo (`docs/assets/img/tvm-logo.svg`) gehört dem Turnverein Müllheim 1863 e.V. Form und Seitenverhältnis
bleiben unverändert; in der dunklen Darstellung kehrt das Stylesheet die Farbe um.
Die Kurse sind ein Angebot des Turnvereins Müllheim 1863 e.V.
