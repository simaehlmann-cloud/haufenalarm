# Prüfbericht 0.5.0
Basis: Haufenalarm 0.4.0 ZIP; Drawmory ZIP als Referenz für vorhandene zweisprachige App-Struktur. Capacitor bleibt erhalten.

## Ergebnisse
- 18 Node-Logiktests bestanden (14 vorhandene, 4 neue: Markierungslimit und drei Schnellaufdeckfälle).
- JavaScript-Syntaxprüfung aller Module bestanden.
- Chromium-Browsertest versucht, Navigation durch Umgebung mit ERR_BLOCKED_BY_ADMINISTRATOR blockiert. Keine Aussage über erfolgreiche UI-, Touch-, Offline- oder Worker-Integrationstests.
- npm lockfile-Erzeugung fehlgeschlagen: EAI_AGAIN registry.npmjs.org. Keine Abhängigkeitsprüfung oder reproduzierbaren nativen Builds bestätigt.
- Android und iOS nicht gebaut; iOS-Simulatorworkflow ist ungetestet, keine Signierung.

## Offene Risiken
- Spielstandvalidierung ist strukturell begrenzt; beschädigte oder manipulierte lokale Daten nicht umfassend getestet.
- Tagesrätsel kann weiterhin scheitern, insbesondere bei hoher Schwierigkeit; Wiederholung verwendet nächsten deterministischen Seed. Tagesrätsel der alten Version sind nicht identisch.
- Worker-Timeout 30 Sekunden; auf langsamen Geräten prüfen.
- Schnellaufdecken kann mehrere Felder öffnen, auch im Einzelfeldmodus (bewusste zusätzliche Aktion).
- Lange Berührung, Scrollen, Zoom, Kontraste, Screenreader, Sprachwechsel und Cache-Update auf echten Geräten prüfen.
- Rechtstexte nicht juristisch geprüft. Betreiberangaben vor Veröffentlichung verifizieren.
- Keine vollständige Architektur-Neufassung, kein Security-Audit der Abhängigkeiten, keine Store-Freigabe.
- Eigene Feldgrößen, Vollbild, Sound, Vibration, Statistik, Duellserien und eigene Grafiken verschoben.

## 0.5.2
19 automatisierte Tests, darunter 900 reproduzierbare normale Erstzüge über alle Größen und Aufdeckmodi. Ein experimentelles Limit für Logikstarts wurde verworfen, weil es die Generierung stark beeinträchtigte. Browser- und Gerätetests stehen aus. Alte laufende Spielstände werden nicht übernommen; Bestzeiten bleiben erhalten.

## 0.6.0
- 19 vorhandene Engine-Tests erfolgreich, einschließlich 900 normaler Spielstarts.
- JavaScript-Syntax geprüft. Spielstandschema unverändert.
- Browser-/Gerätetests, native Builds, Audio/Vibration und Vollbild auf realen Geräten noch offen.
- Keine neue Icon-Grafik; bestehende Assets bleiben erhalten.
