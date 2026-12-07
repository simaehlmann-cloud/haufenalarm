# Veröffentlichung 0.6.0

## Privates GitHub-Repository
Unter https://github.com/new ein Repository `haufenalarm` als **Private** erstellen. Inhalt des Ordners haufenalarm inklusive .github hochladen, Branch main. Keine öffentliche GitHub-Pages-Veröffentlichung aktivieren. Alternativ lokal nach Anmeldung mit GitHub CLI: `gh repo create haufenalarm --private --source=. --push` (vorher git init -b main, git add ., git commit). 

## Cloudflare Pages – automatische Updates
Im Cloudflare-Dashboard Workers & Pages > Create > Pages > Connect to Git. GitHub verbinden und nur dieses Repository freigeben. Projektname haufenalarm (falls frei), Production branch main, Framework preset None, Build command leer, Build output directory www, Root directory Repository-Wurzel. Deploy. Die tatsächlich angezeigte pages.dev-Adresse teilen. Keine API-Schlüssel erforderlich. Git-Integration von Anfang an wählen, wenn automatische Updates gewünscht sind.

## Cloudflare Pages – Direktupload
Alternativ neues Pages-Projekt mit Direct Upload anlegen und die separate Web-ZIP hochladen. index.html muss an der ZIP-Wurzel liegen. Bei Updates neue ZIP hochladen. Direct Upload und Git-Integration sind unterschiedliche Projektarten; ggf. neues Projekt nötig.

## Android / iOS
Android Debug APK und iOS-Simulator-Workflow bleiben manuell verfügbar. Für signiertes Release-AAB Android Studio > Generate Signed Bundle / APK; für iOS Xcode Archive und App Store Connect. Keine Signierschlüssel ins Repository legen. Siehe README. Builds nicht verifiziert.

## Vor Freigabe
Datenschutztexte auf tatsächlichen Host, Auftragsverarbeitung, Drittlandtransfer und Aufbewahrung prüfen; Betreiberangaben prüfen. Keine öffentliche GitHub-Adresse in den Webdateien verlinken (GitHub-Datenschutzlink ist generisch). Browsercode bleibt einsehbar. Impressum bleibt öffentlich. Nach Deployment HTTPS, Offline, Sprache, Spielstand und Updates auf realen Geräten prüfen. Cloudflare-Tarifgrenzen und Bedingungen beachten. Bei Hostwechsel werden lokale Spielstände nicht übertragen.
