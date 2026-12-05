# HM4mint 3b: Lineare Algebra

[![CI](https://github.com/adel-ozturk/hm4mint-3b/actions/workflows/ci.yml/badge.svg)](https://github.com/adel-ozturk/hm4mint-3b/actions/workflows/ci.yml)

**Live:** https://adel-ozturk.github.io/hm4mint-3b/

> **English summary:** An offline-capable Progressive Web App for the HM4mint.nrw linear algebra course (RWTH / NRW). It tracks progress across 14 interim exams (92 tasks, 269 linked videos) against the 80 % admission threshold, computes a weekly study plan from deadlines, and includes interactive HTML5 Canvas visualizers for 2x2 matrices and eigenvalues, complex roots, Gram-Schmidt, and series. Plain JavaScript with no build step; state lives in `localStorage` with optional cross-device sync via a private GitHub Gist.

![Course overview with task tracking](docs/screenshots/overview.png)

| Math lab: 2x2 matrix & eigenvalues | Study plan & deadlines |
| :---: | :---: |
| ![Interactive matrix and eigenvalue visualizer](docs/screenshots/lab.png) | ![Study plan computed from deadlines](docs/screenshots/plan.png) |

Web-App für den Online-Kurs HM4mint.nrw (Vertiefung 3b: Lineare Algebra). Sie deckt Teil 1, Teil 2 und Teil 3b ab und läuft ohne Build-Schritt direkt im Browser oder als installierbare Offline-App.

## Umfang

Die App bündelt alle 14 Zwischenprüfungen des Kurses (92 Aufgaben und 269 zugeordnete Videos) mit einem 80-%-Zulassungszähler pro Kursteil. Zu jeder Aufgabe lassen sich eigene Notizen speichern und Wiederholungsmarkierungen setzen.

Zusätzlich enthält sie drei Werkzeuge:

- Ein Termin- und Lernplan berechnet aus Anmeldeschluss und Klausurdatum das wöchentliche Pensum bis zur 80-%-Grenze.
- Eine Spickzettel-Übersicht listet alle 16 Formelblöcke für das handschriftliche DIN-A4-Prüfungsblatt zum Abhaken.
- Ein Mathe-Labor zeichnet interaktive Canvas-Plots zu 2x2-Matrizen und Eigenwerten, komplexen Wurzeln, dem Gram-Schmidt-Verfahren im R^2 sowie Reihen und Partialsummen.

## Nutzung und Installation

Für die normale Nutzung reicht der Aufruf der Live-URL im Browser. In Chrome oder Edge auf Windows und Android lässt sich die Seite über das Browser-Menü als App installieren und funktioniert danach über den Service Worker auch offline.

Lokal läuft die App ohne Node.js oder Bundler: entweder `index.html` direkt im Browser öffnen oder im Projektordner einen statischen Server starten, zum Beispiel `python -m http.server 8080`.

## Datenspeicherung und Synchronisierung

Der Lernstand wird standardmäßig nur lokal im Browser (`localStorage`) abgelegt und lässt sich jederzeit als JSON-Datei exportieren oder importieren.

Für den Abgleich zwischen PC und Android gibt es in der Seitenleiste den Bereich "Synchronisierung". Dort kann ein GitHub Personal Access Token mit ausschließlich dem `gist`-Recht hinterlegt werden. Die App legt dann ein privates Gist (`hm4mint_3b_sync.json`) an und führt Änderungen auf beiden Geräten zusammen. Das Token bleibt lokal im jeweiligen Browser und wird weder exportiert noch im Repository gespeichert.

## Projektstruktur

- `index.html`, `manifest.webmanifest`, `sw.js`: Einstiegspunkt, PWA-Manifest und Offline-Cache
- `styles/app.css`: Layout und Hell/Dunkel-Themes
- `data/`: Kursdaten (`part1.js`, `part2.js`, `part3b.js`) und Spickzettel-Blöcke (`cheatsheet.js`)
- `js/`: Zustandsverwaltung (`store.js`), Gist-Sync (`sync.js`), reine Rechenlogik (`math.js`), Canvas-Plots (`visualizers.js`) und Oberfläche (`app.js`)
- `tests/`: Unit-Tests (`node --test tests/*.test.js`, ohne externe Abhängigkeiten)
- `.github/workflows/ci.yml`: automatische Testausführung bei Push/PR auf `main`
- `DESIGN.md`: Farb- und Typografie-Festlegungen
- `docs/screenshots/`: Screenshots für diese README

## Lizenz

[MIT](LICENSE). Kursinhalte und verlinkte Videos gehören HM4mint.nrw und sind nicht Teil der Lizenz.
