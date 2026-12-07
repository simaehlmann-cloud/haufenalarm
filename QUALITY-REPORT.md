# Qualitätsprüfung 0.9.0

Basis: Repository 0.6.0.

## Änderungen
- Service Worker lädt neue Dateien ohne HTTP-Cache in einen eigenen Versionscache; neue Version wird nach Zustimmung aktiviert. Beim Übergang von 0.6.0 kann ein Schließen aller Tabs nötig sein, da der alte Client keinen Update-Button besitzt.
- Zeitmessung mit performance.now statt Systemuhr; gespeicherte Sekunden bleiben erhalten.
- Spielstandprüfung für Dimensionen, Zelltypen, Nachbarzahlen, Minenzahl und Status.
- Vorabmarkierungen im Ohne-Raten-Modus gesperrt.
- Niederlage hat Vorrang vor Sieg; Vibrationsfehler werden abgefangen.
- Kontrast und Tastaturfokus verbessert.

## Nachweise
- 21 Node-Tests bestanden, darunter 900 normale Startsimulationen.
- JavaScript-Syntax geprüft.
- Browser-Testversuch mit Chromium durch ERR_BLOCKED_BY_ADMINISTRATOR beim lokalen HTTP-Aufruf blockiert. Keine Aussage über erfolgreiche Browser-/Offline-/Update-Tests.
- npm-Lockfile nicht erzeugbar: Capacitor-Pakete nicht im lokalen Cache. Keine Abhängigkeits-Sicherheitsprüfung.
- Android-Debug- und iOS-Simulator-Workflows vorhanden, nicht ausgeführt. Signierte AAB/iOS-Archive, Store-Metadaten, native Icons und Geräteprüfungen fehlen.
- Rechtstexte vorhanden, keine juristische Freigabe.

## Veröffentlichung
Klassisch bleibt Standard, keine automatische Pages-Veröffentlichung. Vor 1.0.0 Gerätetests und native Builds durchführen.
