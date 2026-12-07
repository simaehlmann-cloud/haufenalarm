# Haufenalarm in TestFlight bringen (ohne Mac)

Stand: Version 0.9.2, Dezember 2026. Gebaut wird auf einem macOS-Rechner von GitHub (Workflow „iOS TestFlight Upload“, Xcode 26). Für öffentliche Repositories kostet das nichts.

## 1. Bundle-ID registrieren (developer.apple.com)
1. https://developer.apple.com/account > Certificates, IDs & Profiles > Identifiers > „+“.
2. App IDs > App > Weiter.
3. Description: `Haufenalarm`, Bundle ID: **Explicit** `de.wisdompeak.haufenalarm`. Keine Capabilities anhaken. Continue > Register.
4. Notiere dir unter Account > Membership details deine **Team ID** (10 Zeichen).

## 2. App in App Store Connect anlegen
1. https://appstoreconnect.apple.com > Apps > „+“ > Neue App.
2. Plattform iOS, Name „Haufenalarm“ (falls vergeben: „Haufenalarm – Parkdetektive“), Primärsprache Deutsch, Bundle-ID `de.wisdompeak.haufenalarm` auswählen, SKU `haufenalarm`, Benutzerzugriff „Vollständiger Zugriff“.

## 3. API-Schlüssel erstellen (App Store Connect)
1. Benutzer und Zugriff > Integrationen > App Store Connect API > Team-Schlüssel > „+“.
2. Name `GitHub Haufenalarm`, Zugriff **Admin** (nötig, damit das Verteilungszertifikat automatisch in der Cloud erzeugt wird).
3. **API-Schlüssel laden** (.p8-Datei, nur einmal möglich, sicher aufbewahren).
4. Notiere dir **Key ID** (Spalte in der Liste) und **Issuer ID** (über der Liste).

## 4. Secrets im GitHub-Repository
GitHub > Repository > Settings > Secrets and variables > Actions > „New repository secret“. Vier Einträge, Name exakt so:

| Name | Inhalt |
|---|---|
| `APPLE_TEAM_ID` | Team ID aus Schritt 1 |
| `ASC_KEY_ID` | Key ID aus Schritt 3 |
| `ASC_ISSUER_ID` | Issuer ID aus Schritt 3 |
| `ASC_KEY_P8` | .p8-Datei mit dem Editor öffnen und den **kompletten** Text einfügen, inklusive `-----BEGIN PRIVATE KEY-----` und `-----END PRIVATE KEY-----` |

Secrets sind auch bei einem öffentlichen Repository nicht sichtbar.

## 5. Build hochladen
GitHub > Actions > „iOS TestFlight Upload“ > Run workflow. Dauer etwa 10–20 Minuten. Der Workflow legt für jeden Lauf über den API-Schlüssel ein vorübergehendes Verteilungszertifikat „Haufenalarm CI“ und ein Profil an und entfernt beide am Ende wieder. Apple schickt dazu evtl. eine Info-Mail; bereits hochgeladene Builds bleiben gültig. Bei Rot: auf den fehlgeschlagenen Schritt klicken und die letzten Zeilen kopieren.

## 6. TestFlight
1. App Store Connect > Haufenalarm > TestFlight. Der Build erscheint nach 5–30 Minuten. Die Verschlüsselungsfrage ist schon beantwortet.
2. **Interne Tester** (bis 100 Personen aus deinem Team, ohne Prüfung): Interne Gruppe anlegen, Tester hinzufügen. Installation über die TestFlight-App.
3. **Externe Tester** (bis 10.000, mit kurzer Beta-Prüfung durch Apple): Testinformationen ausfüllen (Beta-Beschreibung, Feedback-E-Mail, Datenschutz-URL, z. B. Cloudflare Pages laut HOSTING.md), externe Gruppe anlegen, Build hinzufügen, zur Prüfung einreichen. Danach ist ein öffentlicher Link möglich.

Vorschlag Beta-Beschreibung: „Haufenalarm ist ein kostenloses Logikspiel: Finde alle sicheren Felder im Park, ohne in einen Haufen zu treten. Mit fünf Themenwelten, Tagesrätsel, Duell und Teamspiel. Keine Werbung, kein Tracking, offline spielbar. Bitte meldet Fehler und Ideen über die TestFlight-App.“

## 7. Updates
1. Änderungen in `www/`, Version erhöhen in `package.json`, der Fußzeile von `www/index.html` und an beiden Stellen in `www/sw.js` (prüft `node scripts/check-version.mjs`).
2. Hochladen, dann Workflow erneut starten. Die Buildnummer steigt automatisch.

## Mit Mac (optional)
`sh scripts/ios-setup.sh`, dann `npx cap open ios`, in Xcode Team wählen, Product > Archive > Distribute App.
