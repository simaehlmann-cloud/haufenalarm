# Haufenalarm – Die Parkdetektive
**TestFlight:** Schritt-für-Schritt-Anleitung in [TESTFLIGHT.md](TESTFLIGHT.md), Einrichtung per `sh scripts/ios-setup.sh`.

Gewaltfreies Gelegenheitsspiel. Version 1.0.0, zweisprachiger Prototyp ohne Werbung, Tracking oder Server. Einzelspiel und lokales Duell, drei Schwierigkeitsgrade, sichere erste Öffnung, Markierungen, Timer und Offline-PWA.

## Lokal starten
Node.js 22 für Tests und native Builds. Für die Webversion genügt Python 3:

```sh
python -m http.server 8000 --directory www
```
Browser: http://localhost:8000. Nicht per file:// öffnen. Tests: `npm test` (keine Installation nötig).

## GitHub und PWA
Cloudflare Pages empfohlen; siehe [HOSTING.md](HOSTING.md). GitHub Pages ist optional und nur manuell auslösbar. Installation über Browsermenü bzw. iOS Safari > Teilen > Zum Home-Bildschirm. Offline nach erfolgreichem ersten Online-Aufruf. Bei Änderungen an Webdateien Cache-Version in sw.js erhöhen.

## Android
Unter Actions den Workflow „Android Debug APK“ manuell starten, danach das Artifact herunterladen und entpacken. Debug-APK ist zum Testen, nicht zur Veröffentlichung. Alternativ lokal mit Android Studio, Android SDK 35, JDK 21 und Node 22:

```sh
npm install
npx cap add android
npx cap sync android
npx cap open android
```
Für Google Play signiertes Release-AAB in Android Studio erzeugen; aktuelle Store-Anforderungen prüfen. Native Projekte werden generiert, nicht mitgeliefert. Für dauerhafte native Anpassungen android/ und ios/ aus .gitignore entfernen und einchecken. package-lock.json nach npm install einchecken und für reproduzierbare Builds npm ci nutzen; Workflow entsprechend anpassen.

## iOS / App Store
Mac mit kompatiblem Xcode und Node 22, Apple-Developer-Mitgliedschaft für Veröffentlichung. `npm install`, `npx cap add ios`, `npx cap sync ios`, `npx cap open ios`. In Xcode Team, eindeutige Bundle-ID, Signing, App-Icons und Launch Screen konfigurieren, auf Geräten testen, Archive erstellen und über App Store Connect einreichen. Store-Freigabe nicht garantiert. Die enthaltenen PNGs sind PWA-Icons, keine vollständigen nativen Icon-Sets. App-ID vor Veröffentlichung anpassen. Für native Projekte aktuelle SDK- und Store-Vorgaben prüfen.

## Neuerungen und Regeln
Fünf Themenwelten, Einzelspiel, lokales Duell, kooperatives Teamspiel und Tagesrätsel (UTC, je Schwierigkeit identisch, Start in der Mitte). Zahlen zählen versteckte Objekte in acht Nachbarfeldern. Alle sicheren Felder öffnen. Markieren kostet keinen Zug. Im Duell ist die erste Öffnung punktneutral; Startspieler wechseln bei neuen Runden innerhalb einer Sitzung. Danach zählt jedes sichere Feld +1, ein Fehler -5. Im Team zählen gemeinsame Fehler. Tipps sind im Duell deaktiviert und setzen richtige Markierungen voraus. Ohne-Raten-Modus prüft jedes erzeugte Feld mit einem Solver (Einzelhinweise, Teilmengen und Gesamtzahl); nach 250 erfolglosen Versuchen wird kein ungeprüftes Feld gestartet. Zeit optional, lokale Solo-Bestzeiten ohne Tipps, hoher Kontrast. Große Felder sind scrollbar. Laufende Partien werden lokal gespeichert; kein Turniermodus.

## Struktur
www/ statische App und Spielengine; tests/ Logiktests; .github/workflows/ Pages und Android; capacitor.config.json native Konfiguration.

## Status
Prototyp; native Builds, Store-Einreichung und Browser-/Gerätetests müssen noch durchgeführt werden. Keine Lizenz vorgegeben; vor öffentlicher Weitergabe gewünschte Lizenz ergänzen.

## Version 0.3
Klassische Größen: 9 × 9 / 10, 16 × 16 / 40, 30 × 16 / 99. Normales Spiel: Das erste Feld und seine Nachbarn sind haufenfrei (seit 0.9.2), der erste Zug öffnet also einen Bereich. Logikfelder prüfen zusätzlich die Lösbarkeit. Aufdeckmodi Klassisch, Begrenzt und Einzelfeld; Ohne-Raten optional, Tagesrätsel weiterhin logisch geprüft und klassisch. Bestzeiten nach Aufdeckmodus getrennt.

## Version 0.5.0
Deutsch/Englisch per Flagge, lokal gespeicherte Sprache, vier offline verfügbare Rechtstexte nach Drawmory-Vorlage. Betreiberangaben und Rechtstexte vor Veröffentlichung prüfen. Capacitor bleibt unverändert.

## Quality Update 0.5.0
Siehe [CHANGELOG](CHANGELOG.md) und [Prüfbericht](QUALITY-REPORT.md). Die Partie und Einstellungen werden lokal gespeichert. Zahlenfelder können zum Schnellaufdecken erneut angetippt werden. Langes Drücken markiert; Feldgröße und Dunkelmodus sind einstellbar. Der iOS-Simulatorworkflow ist vorbereitet, aber nicht verifiziert. Native Builds und Gerätetests bleiben erforderlich.
