# Les déterminants – Parler français
Version 1.0 · 3. Dezember 2026

Installierbarer Französisch-Nomenbegleitertrainer, statische PWA (HTML, CSS, JS).
591 Aufgaben in sieben Themenkapiteln und einem gemischten Level.
Keine Anmeldung, keine Server-Datenbank, keine externen Bibliotheken.
Der Lernstand wird nach jeder Antwort lokal gespeichert. Die Textübungen funktionieren nach erfolgreicher Offline-Installation auch ohne Internet. Die französische Sprachausgabe nutzt die Stimmen des Endgeräts; Offline-Audio ist daher geräteabhängig.

## Einmalige Installation wie beim Zahlentrainer

1. ZIP entpacken. In GitHub ein neues Repository erstellen, z. B. `franzoesisch-determinanten`.
2. Im Repository **Add file → Upload files** öffnen und alle entpackten Dateien einzeln gemeinsam hochladen; die ZIP selbst NICHT hochladen. `index.html` muss direkt auf der obersten Repository-Ebene liegen.
3. **Commit changes** wählen.
4. **Settings → Pages → Build and deployment**: Deploy from a branch, Branch `main`, Ordner `/(root)`; speichern.
5. Die in Pages angezeigte HTTPS-Adresse auf dem iPhone in Safari öffnen. Warten, bis die App vollständig geladen ist.
6. Safari: **Teilen → Zum Home-Bildschirm hinzufügen**. Das App-Icon wird übernommen.
7. App über das Icon einmal online starten. Einstellungen öffnen und prüfen, ob der Offline-Cache aktiv ist.
8. App schließen, Flugmodus aktivieren und vom Home-Bildschirm erneut öffnen. Teste eine komplette Runde und speichere eine Antwort.

Wichtig: Ein neuer GitHub-Upload enthält ausschließlich Programmdateien. Exportierte JSON-Dateien mit dem persönlichen Lernstand gehören nicht ins öffentliche Repository.

## Bedienung
- Übersicht: Tagesziel, Lernpfade, fällige Wiederholungen und Fehlertraining.
- Lernstoff: Regeln, Beispiele, jeweils mit Quellenlink.
- Pro Runde: 5, 10, 15, 20 oder 30 Aufgaben; Multiple Choice, freie Eingabe, Hörtraining oder gemischte Aufgaben.
- Bei freier Eingabe genügt der fehlende Begleiter. Groß-/Kleinschreibung und gerade/typografische Apostrophe werden toleriert; Akzente müssen korrekt sein.
- Bei Hörtraining Satz abspielen, dann Begleiter wählen; der Satzkontext bleibt sichtbar, um gleich klingende Formen zu unterscheiden.
- Fehler werden einmal in derselben Runde erneut vorgelegt; weitere Fehler werden als fällig markiert. Neue Fragen und fällige Wiederholungen werden priorisiert.
- Erfolgreiche Abrufe werden mit 1, 3, 7, 14, 30, 60 Tagen Abstand terminiert. Bei Fehlern wird die Lernstufe zurückgesetzt. Mehrfaches korrektes Antworten am selben Tag erhöht die Stufe nicht.
- „Gefestigt“ bedeutet mindestens Stufe 4 (vier erfolgreiche Abrufe an ausreichend weit auseinanderliegenden Tagen seit dem letzten Fehler).
- Einstellungen: Tagesziel, Aufgabenzahl, Modus, Sprechtempo und Hinweise.
- Lerndaten per JSON regelmäßig exportieren. Beim Import wird der bisherige Lernstand nach Bestätigung ersetzt. Safari-Datenlöschung oder Gerätewechsel können lokale Daten entfernen.

## Fachlicher Umfang
Grundlagen: bestimmte/unbestimmte Artikel (einschließlich Verschmelzungen), Teilungsartikel und Verneinung; Demonstrativ-, Possessiv-, Frage-/Ausrufe-, unbestimmte und Zahlbegleiter. Keine seltenen juristischen relativen Begleiter. Wortgruppenübungen und Satzkontexte. Der gemischte Modus ist kein zusätzlicher Aufgabenpool, sondern kombiniert die sieben Kapitel.

## Aktualisierungen
Dateien im selben Repository ersetzen. Bei einer neuen Version in `sw.js` den Cache-Namen erhöhen, damit alte App-Dateien ersetzt werden. Persönliche Lernstände bleiben bei gleichbleibendem Speicher-Schlüssel und derselben Origin grundsätzlich erhalten; vor einem Update Sicherung exportieren.

## Quellen
- Ministère de l’Éducation nationale, *La grammaire du français – Terminologie grammaticale*, S. 30–32 und 107–114: https://eduscol.education.gouv.fr/sites/default/files/document/guide-la-grammaire-du-francais-terminologie-grammaticale-67998.pdf
- Office québécois de la langue française, *Mon, ton et son devant des mots féminins*: https://vitrinelinguistique.oqlf.gouv.qc.ca/24157/la-grammaire/les-determinants/determinants-possessifs/mon-ton-et-son-devant-des-mots-feminins
- Roediger & Karpicke (2006), *Test-Enhanced Learning*: https://doi.org/10.1111/j.1467-9280.2006.01693.x
- Cepeda et al. (2006), *Distributed practice in verbal recall tasks*: https://doi.org/10.1037/0033-2909.132.3.354
Die genauen Lernintervalle und Schwelle „gefestigt“ sind praktische Implementierungsentscheidungen, keine eigens für diese App wissenschaftlich validierten Parameter.
