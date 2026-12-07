# Haufenalarm in TestFlight bringen

Stand: Version 0.9.2, Dezember 2026. Seit April 2026 nimmt Apple nur Builds an, die mit Xcode 26 (iOS-26-SDK) oder neuer erstellt wurden.

## 0. Voraussetzungen
- Mac mit Xcode 26 oder neuer, einmal geöffnet (Lizenz bestätigt, iOS-Plattform installiert).
- Node.js 22 (`node -v`). CocoaPods wird nicht gebraucht.
- In Xcode unter Einstellungen > Accounts mit der Apple-ID angemeldet, die zu deinem Developer-Team gehört.

## 1. Projekt auf den Mac holen
Den Inhalt des ZIP in deinen Repository-Ordner kopieren (vorhandene Dateien ersetzen), dann im Terminal im Ordner:

```sh
git add -A && git commit -m "0.9.2: TestFlight-Vorbereitung" && git push
```

## 2. App in App Store Connect anlegen
1. https://appstoreconnect.apple.com > Apps > „+" > Neue App.
2. Plattform iOS, Name „Haufenalarm" (falls vergeben: „Haufenalarm – Parkdetektive"), Primärsprache Deutsch, SKU `haufenalarm`.
3. Bundle-ID: `de.wisdompeak.haufenalarm`. Erscheint sie nicht in der Liste, zuerst Schritt 3 und 4 ausführen. Xcode registriert sie beim automatischen Signieren, danach ist sie hier auswählbar.

## 3. iOS-Projekt erzeugen
```sh
sh scripts/ios-setup.sh
npx cap open ios
```
Das Skript installiert die Pakete, führt die Tests aus, erzeugt das Xcode-Projekt (Swift Package Manager), App-Icon und Startbildschirm, setzt „keine Verschlüsselung" und eine neue Buildnummer (Datum und Uhrzeit). Bei jedem weiteren Upload das Skript erneut ausführen.

## 4. Xcode einstellen und testen
1. Links das Projekt „App" > Target „App" > Signing & Capabilities: „Automatically manage signing" an, Team auswählen. Bundle Identifier muss `de.wisdompeak.haufenalarm` sein.
2. Optional unter General > Deployment Info nur „Portrait" für iPhone anhaken.
3. Oben ein iPhone-Simulator oder dein angeschlossenes iPhone wählen und ▶ drücken. Prüfen: Spielstart, Markieren per langem Drücken, Sprache, Dunkelmodus, Datenschutz/Impressum und zurück.

## 5. Archivieren und hochladen
1. Oben als Ziel „Any iOS Device (arm64)" wählen.
2. Menü Product > Archive. Danach öffnet sich der Organizer.
3. Distribute App > App Store Connect > Upload (Standardoptionen übernehmen).

## 6. TestFlight
1. App Store Connect > deine App > TestFlight. Der Build erscheint nach 5–30 Minuten „In Bearbeitung", danach „Bereit zum Testen". Die Exportfrage ist durch das Skript schon beantwortet.
2. **Interne Tester** (bis 100 Personen aus deinem Team, ohne Prüfung): Interne Gruppe anlegen, Tester hinzufügen, Build zuweisen. Die Einladung kommt per E-Mail, installiert wird über die TestFlight-App.
3. **Externe Tester** (bis 10.000, per E-Mail oder öffentlichem Link, mit kurzer Beta-Prüfung durch Apple):
   - Testinformationen ausfüllen: Beta-Beschreibung, Feedback-E-Mail, Datenschutz-URL (öffentliche Adresse von `datenschutz.html`, z. B. über Cloudflare Pages laut HOSTING.md oder deine vorhandene Website).
   - Externe Gruppe anlegen, Build hinzufügen, zur Prüfung einreichen. Danach kann ein öffentlicher Link aktiviert werden.

Vorschlag Beta-Beschreibung: „Haufenalarm ist ein kostenloses Logikspiel: Finde alle sicheren Felder im Park, ohne in einen Haufen zu treten. Mit fünf Themenwelten, Tagesrätsel, Duell und Teamspiel. Keine Werbung, kein Tracking, offline spielbar. Bitte meldet Fehler und Ideen über die TestFlight-App."

## 7. Updates
1. Änderungen in `www/` machen.
2. Version erhöhen: `package.json`, Fußzeile in `www/index.html` und beide Versionen in `www/sw.js` (prüft `node scripts/check-version.mjs`).
3. `sh scripts/ios-setup.sh`, dann in Xcode erneut Archive und Upload.
