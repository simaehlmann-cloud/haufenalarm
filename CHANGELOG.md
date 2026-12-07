## 1.0.0 – Erste App-Store-Version
- Versionsnummer 1.0.0 (im App Store als 1.0), inhaltlich wie 0.9.2.
- TestFlight-Upload über GitHub Actions ohne Mac (testflight.yml, scripts/asc-signing.py), optional mit vorhandenem Verteilungszertifikat.

## 0.9.2 – TestFlight-Vorbereitung
- Erster Zug im normalen Spiel: Startfeld und Nachbarn sind haufenfrei, kein Raten beim zweiten Zug.
- Kompakteres iPhone-Layout: Spielfeld 9 × 9 komplett sichtbar, Feldgröße passt sich schmalen Displays an, Safe Areas (Notch) berücksichtigt.
- Vollbild-Knopf in der nativen App ausgeblendet.
- Bundle-ID de.wisdompeak.haufenalarm, Capacitor 7.4+ mit Swift Package Manager (ohne CocoaPods), package-lock.json eingecheckt.
- App-Icon 1024 px und Startbildschirm in resources/, Skript scripts/ios-setup.sh (Icons, Verschlüsselungsvermerk, Versions- und Buildnummer).
- Datenschutzerklärung um native App und TestFlight ergänzt.

## 0.9.1 – Neustart und Veröffentlichung
- Sichtbare zweisprachige Neustartbeschriftung.
- Versionsprüfung vor Pages-Deployment; Netzwerkprüfung bei Navigation mit konsistentem Offline-Fallback.

## 0.9.0 – Release Candidate

- Konsistente Offline-Cache-Versionen und manuelle Update-Freigabe.
- Monotone Zeitmessung, Spielstandvalidierung, Schutz des Logikstarts und Kontrastkorrektur.
- 21 Logiktests; native und Browser-Praxistests ausstehend.

## 0.6.0
- Kompakte Oberfläche, Restzähler, Neustart-Smiley, einklappbare Einstellungen, Zahlenfarben, Fehlmarkierungen, optionale Ton/Vibration und Vollbild.

# Changelog
## 0.5.0
- Corrected footer translation, record labels, title updates and daily controls.
- Added local session restoration, abandonment confirmation and record deletion confirmation.
- Added flag limit, number-cell chord, long press, cell size slider and dark mode.
- Moved logic generation to a worker with timeout; daily retry uses deterministic attempt seeds.
- Scoped PWA cache; updated privacy notices; removed unused translation file.
- Added four engine regression tests and quality/iOS simulator workflows.

## 0.5.1
- Cloudflare Pages und Direktupload vorbereitet; GitHub Pages nur manuell.
- Zweisprachige Hosting-Datenschutzhinweise und HTTP-Sicherheitsheader.

## 0.5.2
- Normale Zufallsspiele starten mit einem sicheren Zahlenfeld, unabhängig vom Aufdeckmodus.
- Logikmodus und Tagesrätsel behalten die bisherige Generierung, damit lösbare Starts nicht unnötig ausgeschlossen werden.
- Neuer Sitzungsschlüssel und PWA-Cache; Bestzeiten bleiben erhalten.

## 0.5.3
- Sichtbare Rest-/Gesamtzahl, Markierungen und standardmäßig aktive Spielzeit direkt über dem Spielfeld.
- Neue Sitzungsversion; Bestzeiten bleiben erhalten.
