# Gemeinsamer Arbeitsstand – Jakob, Codex und Claude

## Ausgabekorrektur in L1.5 am 1. Dezember 2026

**L15-01 – DONE – Codex:** Dekorative Trennlinien in der
Ausgabeprüfung unabhängig von ihrer Länge bewerten. Dateien:
learning-path.js, index.html, tests/python-content.test.cjs und Arbeitslog.
Vorher reproduziert. 128 versionierte Tests bestanden. Version 1.18.1 als
2c075d3 veröffentlicht (Actions 46601692252). Im Browser 5/5 Kriterien,
35 Punkte und Kapitelabschluss nach Neuladen bestätigt.

## Notizbuch drucken am 21. November 2026

**NOTE-01 – DONE – Codex:** Ausgewählte Notizbuchseite mit Text
und Skizze druckbar machen. Dateien study.js, index.html, design.css,
learning-path.js, README.md und Dokumentation. Lange Notizen und PDF
visuell geprüft. Chrome bei 375 px, kurze und lange Texte, kombinierte
Ausgabe und reine Skizze, 127 Tests und historischer JSON-Rundlauf bestanden.
Version 1.18.0 als b9a98d3 veröffentlicht. Actions 45029023023 erfolgreich.
Druck und historischer JSON-Rundlauf online geprüft. Keine Dateireservierung.

## Mehrere geöffnete Tabs am 21. November 2026

**DATA-02 – DONE – Codex:** Überschreiben neuerer Browserstände aus
einem älteren Tab erkennen. Lokalen Stand weiter als JSON sichern und
aktuellen Browserstand bewusst laden können. Dateien app.js, index.html,
design.css, learning-path.js, tests/browser/storage-tabs.cjs, README.md
und Dokumentation. 127 versionierte Tests, Syntax und Diff bestanden. Chrome bei 1365/375 px: neueren Stand erhalten, beide JSON-Fassungen
exportiert, Abbruch und bestätigtes Laden samt Skizze geprüft. Auch
beschädigte/gelöschte Daten und ausstehendes storage-Ereignis geprüft.
Historischer Datei-Rundlauf bestanden. Version 1.17.0 als e968504
veröffentlicht. Actions 44951848135 erfolgreich. Derselbe Browserlauf
mit zwei Tabs und historischer JSON-Rundlauf online bestanden.
Keine Dateireservierung.

## Aktuelle Python-Prüfungen am 21. November 2026

**RUN-01 – DONE – Codex:** Veraltete Ergebnisse nach Codeänderungen
auch in Lerneinheiten und Übungsklausuren verwerfen. Dateien app.js,
index.html, learning-path.js, README.md und Dokumentation.
127 versionierte Tests, Syntax und Diff bestanden. Chrome bei 1365/320 px
mit echtem Pyodide: Pflicht-/Zusatzaufgaben, Editieren und Zurücksetzen
während einer Prüfung, Erhalt erreichter Punkte und Klausurtests geprüft.
Historischer JSON-Rundlauf mit Entwürfen, Notizen und Skizzen bestanden.
Version 1.16.1 als 641de66 veröffentlicht. Actions 44950997123 erfolgreich.
Dieselben Browserprüfungen bei 1365/320 px sowie historischer
Datei-Rundlauf online bestanden. Keine Dateireservierung.

## Python-Testfälle nachvollziehen am 21. November 2026

**TRACE-02 – DONE – Codex:** Fehlgeschlagene Testfälle direkt im
Schreibtischtest öffnen und die Prüfung an einen Code-Stand binden.
Dateien: app.js, design.css, index.html, learning-path.js, README.md,
TASKS.md, docs/documentation.md und docs/work-log.md.
127 versionierte Tests, Syntax und Diff bestanden. Chrome bei 1365/320 px
mit echtem Pyodide geprüft. Testfalleingabe, Fokus, Stände während laufender
Prüfung, anschließende reguläre Bewertung und freie Werkstatt erfolgreich.
Historischer Datei-Rundlauf samt Notizen/Skizzen erfolgreich.
Lademeldung bei wiederholtem Import korrigiert. Version 1.16.0 als
54e7640 veröffentlicht, Actions 44950300462 erfolgreich. Dieselben
Testfallprüfungen bei 1365/320 px und historischer JSON-Rundlauf online
bestanden. Keine Dateireservierung.

## Schreibtischtest im Python-Editor am 10. November 2026

**TRACE-01 – DONE – Codex:** Ablauftrace für Lernende als Schreibtischtest
zugänglich gemacht und Zeilenzuordnung bei Funktionen sowie Fehlern
abgesichert. Dateien: app.js, design.css, python-worker.js,
index.html, learning-path.js, tests/python-trace.test.cjs, README.md, TASKS.md,
docs/documentation.md und docs/work-log.md. 127 versionierte Tests, Syntax
und Diff bestanden. Edge bei 1365 und 320 px mit echtem Pyodide:
Fehlerzeilen, Funktionsaufrufe, Eingabewechsel, reguläre Prüfung und Stopp
geprüft. Version 1.15.0 als `af46f48` veröffentlicht. Actions-Lauf 42868149575
erfolgreich. Derselbe Browserlauf online bestanden. Keine Dateireservierung.

## Suche nach Lerninhalten am 10. November 2026

**FIND-01 – DONE – Codex:** Gemeinsame, lokal ausgeführte Suche nach
Einheiten, Begriffen, Python- und Struktogramm-Aufgaben sowie Übungsklausuren.
Dateien: app.js, site-search.js, design.css, index.html, assets/icons.svg,
learning-path.js, tests/site-search.test.cjs, .github/workflows/pages.yml,
README.md, TASKS.md, docs/documentation.md und docs/work-log.md. 124
versionierte Tests, Syntax und Diff bestanden. Edge bei 1365 und 320 px:
Fokus, Trefferreihenfolge, Filter, gesperrte und offene Einheiten,
Sonderzeichen, Direktlinks und Rücknavigation geprüft.
Version 1.14.0 als `2012a00` veröffentlicht. Actions-Lauf 42866883882
erfolgreich. Derselbe Browserlauf online bestanden. Keine Dateireservierung.

## Gezielt wiederholen am 10. November 2026

**LEARN-02 – DONE – Codex:** Ich-kann-Markierungen mit Lernschritten
und einer gezielten Wiederholungsrunde verbunden. Dateien:
app.js, design.css, index.html, learning-path.js, README.md, TASKS.md,
docs/documentation.md und docs/work-log.md. 121 versionierte Tests,
Syntax- und Diffprüfung bestanden. Edge bei 1365 und 320 px:
Tastaturfokus, Freischaltung, Lernlinks, beide Wiederholungsmodi und
Fragepriorität bestanden. Historischer JSON-Dateirundlauf erfolgreich.
Version 1.13.0 als `1c52479` veröffentlicht. Actions-Lauf 42865883242
erfolgreich. Derselbe Browser- und Datei-Rundlauf online bestanden.
Keine Dateireservierung.

## Python-Fehlersuche am 10. November 2026

**DEBUG-01 – DONE – Codex:** Je eine Fehlersuche für BPE 7.1 bis 7.3
im vorhandenen Programmierbereich umgesetzt. Die Startprogramme zeigen
Indexfehler, einen ausgelassenen Suchtreffer und die falsche Entnahmereihenfolge.
Dateien: practice.js, app.js, design.css, index.html, learning-path.js,
tests/practice.test.cjs, tests/class-overview.test.cjs, README.md, TASKS.md,
docs/documentation.md und docs/work-log.md. 121 versionierte Tests, Syntax
und Diffprüfung bestanden. Edge bei 1365 und 320 px mit echtem Pyodide,
Neuladen und JSON-Download geprüft. Historischer Datei-Rundlauf erfolgreich.
Version 1.12.0 als `df67a16` veröffentlicht. Actions-Lauf 42864716782
erfolgreich. Dieselben Browser- und Dateiprüfungen online bestanden.
Keine Dateireservierung.

## Orientierung und Wiederholung am 10. November 2026

**LEARN-01 – DONE – Codex:** Ziel und Praxisbeispiel pro Lernfortschritt
nach Excel-Lab und eine freiwillige Wiederholungsrunde nach WorkbenchLab.
Dateien: app.js, learning-path.js, design.css, index.html, README.md,
TASKS.md, docs/documentation.md und docs/work-log.md. 121 versionierte
Tests sowie Syntax und Diff bestanden. Edge bei 1365 und 320 px:
Lernpfad, leere, einzelne und volle Runde, verteilte Auswahl, Hinweise,
Erstversuchszähler, Tastaturfokus und unveränderter Lernstand geprüft.
Version 1.11.0 als `78bb964` veröffentlicht. Actions-Lauf 42861654209
erfolgreich. Derselbe Browserlauf online bestanden. Keine Dateireservierung.

## Fotos für alle 19 Einheiten am 10. November 2026

**PHOTO-01 – DONE – Codex:** Vorhandene vier Fotos beibehalten und 15
Lernsituationen mit eigenen fotorealistischen Motiven ergänzt. Jedes Motiv
ist visuell geprüft und hat Alternativtext, Bildunterschrift und WebP-Varianten
in 480 und 960 Pixeln. Dateien: assets, app.js, learning-path.js, index.html,
tests/lesson-images.test.cjs, README.md, TASKS.md, docs/lesson-images.md,
docs/documentation.md und docs/work-log.md. Veröffentlichung über RELEASE-02.

## Veröffentlichung 1.10.0 am 10. November 2026

**RELEASE-02 – DONE – Codex:** START-01 bis START-03 und PHOTO-01 als
Version 1.10.0 auf GitHub Pages veröffentlicht. Commit `7826661`,
[Actions-Lauf 42860267654](https://github.com/JakobSawazki/AlgoLab/actions/runs/42860267654)
mit 121 bestandenen Tests und erfolgreichem Deployment.
Online geprüft bei 1365 und 320 px: alle 19 Einheiten samt Bildvariante,
Einstieg und Wiederaufnahme, Vorhersageübungen, echter Python-Lauf und
Übergang zu L1.2. Import und erneuter Export alter und aktueller JSON-Dateien
ebenfalls online bestanden. Lokal 124/127 im Gesamtglob mit den drei
bekannten Fehlern der separaten ungetrackten NSD-Erprobung. Unterrichtserprobung
steht unter CLASS-01 aus. Keine Dateireservierung.

## Übergänge zu L2 und L3 am 10. November 2026

**START-03 – DONE – Codex:** L2.1 nutzt zwei Sortierdurchläufe mit drei
Werten als Einstieg in Bubble Sort. L3.1 zeigt mit einer Knotentabelle,
wie Anker und Nachfolger die Abspielreihenfolge festlegen. Beide Einheiten
verlinken den passenden Rückblick auf Arrays. L1.1 nutzt denselben Aufbau.
Dateien: app.js, learning-path.js, design.css, index.html, TASKS.md,
docs/documentation.md und docs/work-log.md. 120 versionierte Tests,
Syntax- und Diffprüfung bestanden. Edge bei 1365 und 320 px: alle drei
Vorhersageübungen samt Tastaturfokus, Hinweisen, Rückblicken und
Freischaltung geprüft. Veröffentlichung und Onlineabnahme siehe RELEASE-02.
Keine Dateireservierung.

## Erste Python-Ausführung in L1.2 am 10. November 2026

**START-02 – DONE – Codex:** Ausführbare Vorübung zu Indexzugriff und
Ausgabe in L1.2. Vorhersage, Indexänderung, Fehlermeldung und Rückkehr zum
Startcode führen zur ersten Python-Pflichtaufgabe. Der wiederverwendete
Worker meldet seinen Status an den jeweils ausführenden Editor.
Dateien: app.js, learning-path.js, python-runner.js, index.html,
tests/python-runner.test.cjs, TASKS.md, docs/documentation.md und docs/work-log.md.
120 versionierte Tests und Syntax-/Diffprüfung bestanden. Echter Pyodide-Lauf
mit Vorübung und anschließender Pflichtaufgabe bei 1365 und 320 px in Edge
bestanden. Vollständiger lokaler Glob: 123/126, die drei bekannten Fehler
der separaten ungetrackten NSD-Erprobung. Veröffentlichung und
Onlineabnahme siehe RELEASE-02. Keine Dateireservierung.

## Geführter Einstieg in BPE 7 am 10. November 2026

**START-01 – DONE – Codex:** Startseite und gesperrte Direktlinks zeigen
den nächsten Lernschritt. L1.1 hat eine Vorhersageübung zu Warteschlange
und Stapel ohne Lernpunkte. Der Abschluss folgt direkt auf die Pflichtaufgaben.
Dateien: app.js, learning-path.js, design.css, index.html, TASKS.md,
docs/documentation.md und docs/work-log.md.
119 versionierte Tests, Syntax- und Diffprüfung bestanden. Vollständiger
Lernweg bis L1.2 in Edge bei 1365 px (dunkel) und 320 px (hell) bestanden.
Der lokale Testlauf einschließlich ungetrackter NSD-Erprobung hat weiterhin
die drei bekannten Fehler (122/125 bestanden). Veröffentlichung und
Onlineabnahme siehe RELEASE-02. Keine Dateireservierung.


## Kompatible Sicherungen am 10. November 2026

**DATA-01 – DONE – Codex:** Veröffentlichungsstand prüfen, historische
Sicherungen gegen den aktuellen Leser testen und Regeln für künftige
Migrationen festhalten. Dateien progress.js, index.html, Tests, README
und Dokumentation. Format 1 bleibt aktuell. Test mit historischem 0.2.0-
Aufbau, Datei- und Browserstand, moderner Sicherung und Ablehnung eines
neueren Formats erfolgreich. 119 Tests bestanden. Commit 1056674
veröffentlicht. Actions 42780741004 erfolgreich. Derselbe Datei- und
Browser-Rundlauf online bestanden. Keine Dateireservierung.

## Tastenkürzel am 10. November 2026

**UI-08 – DONE – Codex:** Alt+S und Alt+O an die vorhandenen
Dateiaktionen anbinden. Dateien app.js, index.html und Dokumentation.
119 Tests und Browser-Dateirundlauf mit echten Tastendrücken, Wiederholung
und AltGr geprüft. Commit cd74927 veröffentlicht. Actions 42780031235
erfolgreich. Derselbe Browserlauf online bestanden. Keine Dateireservierung.

## Datei-Icons im Profil am 10. November 2026

**UI-07 – DONE – Codex:** Doppelte Datei-Icons im Profil entfernen.
Dateien index.html, app.js, design.css und Dokumentation. 119 Tests und
Browser-Dateirundlauf über die Kopfzeile bestanden. Commit 1066d05
veröffentlicht und online geprüft. Actions 42779188447 erfolgreich.
Keine Dateireservierung.

## Lernwerkzeuge am 10. November 2026

**UI-06 – DONE – Codex:** Kürzel vor Validierung kleinschreiben,
Textmarker für Lerninhalte und Notizbuch mit Text/Skizzen pro Einheit.
Dateien: index.html, app.js, study.js, progress.js, design.css,
Veröffentlichungsworkflow und Dokumentation. 119 Tests sowie Desktop- und
Mobilbrowser mit Kürzel, absatzübergreifenden Markern, Touch-Zeichnung und
echtem JSON-Dateirundlauf bestanden. Commit f82f58f veröffentlicht.
Actions 42778883185 erfolgreich. Derselbe Browserlauf online bestanden.
Keine Dateireservierung.

## Einstiegsbuttons am 3. November 2026

**UI-05 – DONE – Codex:** Drei Hero-Aktionen als gemeinsame,
linksbündige Gruppe mit gleicher Breite/Höhe und gleichmäßigen Abständen.
Dateien: app.js, design.css, index.html (Cache), TASKS.md, docs/work-log.md.
Gemeinsame Gruppe, gleiche Breite und 48px Höhe, 10px Abstand; Hauptaktion
farblich hervorgehoben. Browser 320/375/768/1024/1365/1920 px: gleiche
Kanten/Abmessungen, keine Überläufe, alle drei Zielseiten erreichbar.
117/117 Tests, Syntax/Diff erfolgreich. Commit d113700 veröffentlicht;
Actions 41597676698 erfolgreich. Dieselben sechs Fensterbreiten und
Zielseiten online geprüft. Keine Dateireservierung.

## Kompaktes Profil am 3. November 2026

**UI-04 – DONE – Codex:** Profilfenster vereinfachen, Text kürzen,
Kürzel/Klasse nebeneinander, kompakte EP-Karte und Datei-Icons.
Dateien: index.html, design.css, app.js (Cachekennung) und Dokumentation.
Ziel: alles auf üblichen Displays sichtbar, keine sichtbare Scrollleiste;
bei kleinen Höhen weiter per Tastatur/Touch erreichbar. Browser 1365×768,
1024×600, 375×667, 320×568 und 640×360 geprüft: reguläre Höhen ohne
Scrollbedarf (auch nach Speichern), kleine Höhe scrollbar ohne sichtbare
Leiste. Profil speichern, EP-Tabelle, echter JSON-Rundlauf, Fehler, Reload
und Schließen erfolgreich. 117/117 Tests. Commit 8426424 veröffentlicht;
Actions 41597362704 erfolgreich. Derselbe Browser-Dateirundlauf mit allen
fünf Fenstergrößen online bestanden. Keine Dateireservierung.

## Direkt speichern und laden am 3. November 2026

**UI-03 – DONE – Codex:** Diskette lädt direkt die JSON-Sicherung
herunter; separates metallisches Ordnersymbol öffnet die Dateiauswahl.
Sicherungsdialog ebenfalls mit Icon-Aktionen statt sichtbarem Dateiinput.
Dateien: app.js, index.html, design.css, neues Ordnerasset und Dokumentation.
117/117 Tests sowie Syntax/Diff erfolgreich. Echter JSON-Download und
Dateiauswahl bei 1365/375/320 px geprüft: EP, Fortschritt, Entwürfe, Reload,
ungültiger und abgebrochener Import erhalten den erwarteten Stand.
Ordner-WebP 2758 Bytes. Commit d99d332 veröffentlicht, Actions 41596699861
erfolgreich. Derselbe vollständige Browser-Dateirundlauf online bei allen
drei Breiten bestanden. Keine Dateireservierung.

## Metallische Toolbar-Icons am 3. November 2026

**UI-02 – DONE – Codex:** Fotorealistische metallische Icons für
Profil, Hell-/Dunkelmodus und Speichern. Dateien: neue assets/toolbar-*.webp,
app.js, index.html, design.css und Dokumentation. Kleine transparente Assets;
Beschriftungen und Bedienung erhalten. 117/117 Tests, Syntax/Diff sowie
Browserprüfung 1365/375 px in Hell/Dunkel bestanden: Profil-/Sicherungsdialog
und Theme-Speicherung funktionieren. Vier transparente 96px-WebP zusammen
15.258 Bytes; Originale lokal erhalten. Commit 803cd3b veröffentlicht,
Actions 41596231223 erfolgreich. Dieselbe Desktop-/Mobil-Browserprüfung
online bestanden. Keine Dateireservierung.

## Bildunterschrift am 3. November 2026

**UI-01 – DONE – Codex:** Auf Jakobs Wunsch das Sternsymbol vor
„Verstehen. Ausprobieren. Weiterdenken.“ entfernen. Dateien: app.js,
index.html (Cachekennung), TASKS.md und docs/work-log.md.
Browserprüfung: Text erhalten, kein SVG in der Bildunterschrift. 117/117
Tests, Syntax und Diff geprüft. Mit Commit 93ccbce veröffentlicht,
Actions 41595381866 erfolgreich. Live-Bildunterschrift ohne Stern bestätigt.
Keine Dateireservierung.

## Ladezeit am 3. November 2026

**PERF-01 – DONE – Codex:** Live-Seite gemessen, zu großes Logo/Favicon und
Bildgrößen optimiert. Version **1.9.1 einschließlich EP veröffentlicht**:
Commit `0f7a9bf`, Actions-Lauf `41594789176` erfolgreich. Online drei neue
Kontexte geprüft: LCP 188–716 ms, richtige responsive Bilder, keine
Seitenfehler/fehlgeschlagenen Requests. Simuliert langsam: Ressourcen
4,139 → 0,982 MB, Median load 14,340 → 5,639 s. 117 Tests und EP-Dateirundlauf
bestanden. Fremde NSD-Erprobung nicht mitveröffentlicht oder geändert.
Keine Dateireservierung. Details in Dokumentation und Arbeitslog.

## EP in AlgoLab am 3. November 2026

**EP-ALG-01 – DONE – Codex.** Auf Jakobs ausdrücklichen Auftrag:
NAGOLD in AlgoLab wie im aktuellen Excel-Lab als **EP (Erfahrungspunkte)**
anzeigen. Excel-Lab behält das interne Feld `nagoldEntries` ohne Umrechnung;
dieser Ansatz ist in lokaler 1.9.0 für bestehende AlgoLab-Dateien übernommen.
EP ohne Notenwirkung und getrennt von Freischaltpunkten. Profil/Tabelle,
Meldungen, Klassenübersicht/CSV und Dokumentation umgestellt. 117 Tests des
getrackten Bestands samt neuer EP-Tests grün; vollständiger lokaler Glob:
120/123 grün, drei Fehler in vorhandener ungetrackter Struktogramm-Erprobung.
Echter JSON-Dateirundlauf, lokale Altprofil-Kompatibilität, EP-Eintrag und
Klassen-CSV im Browser geprüft, Desktop/Mobil visuell abgenommen. Keine
Bearbeitung fremder Struktogrammdateien oder Änderungen an Excel-Lab/StartLab.
Keine Dateireservierung nach Abschluss. EP ist inzwischen mit 1.9.1 veröffentlicht
und online im Profil und Tabellenfenster geprüft (siehe PERF-01).
Der frühere Status „EP-Migration in AlgoLab offen“ weiter unten ist für diese
explizit gewünschte kompatible Bezeichnungsumstellung überholt. Andere
Vergaberegeln und projektübergreifende Konten bleiben eigene Themen.

## Aktive Arbeit am 3. November 2026

**START-BEW-02 – DONE – Codex:** Autarke Fortsetzung auf Jakobs Auftrag
im primären StartLab-Projekt: lokale Version 0.3.0 mit konsistenten Website-
Inhalten auf Grundlage der Klassenfassung 2.2 und EP ohne Notenwirkung.
77 Tests, Syntax-/Buildprüfung, bestehender Browserlauf und gezielter Test
Desktop/375/320 px, Suche sowie zwei A4-Druckseiten bestanden. Keine
Bearbeitung der fremden Struktogramm-Arbeiten in AlgoLab, keine Änderung von
NEO, Klassen-DOCX, Backend oder Registrierung. Führender Status: StartLab
`Docs/tasks.md`. Kein Commit/Push/Deployment. Keine Dateireservierung nach
Abschluss. EP-Migrationen und Vergaberegeln bleiben offen. Ältere Aussagen,
START-BEW-02 sei noch offen oder aktive StartLab-Inhalte noch unverändert,
sind historisch; die Live-Seite wurde in dieser Runde nicht geändert.

## Projektübergreifende Übernahme am 22. Oktober 2026

**START-BEW-01 – DONE – Codex:** StartLab-Übergabe aus „Leistungsbewertung“
gegen tatsächliche Version 2.1 und Claude-Feedback geprüft; Aufgaben priorisiert.
Primäres Projekt: `G:\Meine Ablage\Codex\StartLab`. In AlgoLab wird nur dieser
Koordinationsabschnitt bearbeitet; `nsd-library.js`, `nsd-run.js`,
`tests/nsd-run.test.cjs` und `tools/` bleiben vorhandene fremde Arbeit.
EP sollen künftig ausschließlich motivieren, ohne Notenumrechnung, Notenbonus oder
Notenabzug. Die technische Migration ist offen; Lernpunkte zur Freischaltung und
vorhandene Profile bleiben getrennt und erhalten. NEO bleibt das führende
Notenbuch als gewöhnliche Exceldatei, später in EduCloud.

Jakobs Präzisierung vom 22.10.: Die motivierende Sammelpunkteidee soll
ausdrücklich erhalten bleiben, auch in anderen Klassen und insbesondere in
Excel-Lab, künftig unter dem Namen Engagement-Punkte (EP). Ihre Beibehaltung
ist entschieden; offen sind konkrete Regeln und technische Migration.
Vorhandene Profile und Sicherungsdateien erhalten. Die Ablösung der
NAGOLD-Notenwirkung bedeutet keine Abschaffung der Motivation durch Punkte.

Die ältere Übergabe 0.7.0 und die frühen Freigabeangaben unten sind historisch;
die jüngeren Claude-Einträge bis 1.8.0 und der tatsächliche Dateistand gehen vor.

Aktueller Abgleich: `G:\Meine Ablage\Codex\StartLab\private\2026-10-22 Abgleich Version 2.1 und nächster Arbeitsstand.md`.
Führende Aufgabenliste für diese Fortsetzung: StartLab `Docs/tasks.md`.
Als Nächstes START-BEW-02: aktive StartLab-Notenbehauptungen konsistent ablösen.
Parallel bei Jakob: Übergang/Zusagen und IV-Zuordnung klären. Die
Klassenarbeitsplanung ist inzwischen in Version 2.2 festgelegt (siehe Nachtrag).
Danach EP-PLAN-01 (Regeln/Altkonten) und erst dann EP-MIG-01 mit einem
Lab und fiktiven Dateien. Die EP-Migration in AlgoLab ist **OPEN**, keine
Umbenennung oder technische Umstellung in diesem Übernahmeschritt erfolgt.
NEO/DOCX unverändert; keine neuen Anwendungstests oder Onlineabnahme behauptet.
Nach Abschluss dieser Dokumentationsrunde keine Dateireservierung.
Nachtrag zur Claude-Registrierungshistorie berücksichtigt: REG-STATE-01 bleibt
ein separater offener StartLab-Arbeitsstrang. Historische 503-Meldungen sind
keine aktuelle Messung oder Freischaltungsfreigabe und blockieren das EP-Konzept nicht.

**BS-Schlüssel, Aktualisierung 22.10.:** Jakob hat den Fehler bei 17 % bestätigt
und die Korrektur freigegeben. Im Quellprojekt wurde ausschließlich
`StartLab/resources/2. Leistungsbewertung/BS.xlsx`, `KBS_IHK!E19`, auf **5,1**
korrigiert. Wert und SHA-256 hier erneut lesend bestätigt:
`438c8e7bdf40e9666508c3016868f3aa67f83caece3daf3242526bd4188a263c`.
Die Klärfrage zum Quellwert ist damit **DONE**. Die Prüfung aller 101 Stufen
sowie unveränderter übriger XLSX-Teile stammt aus dem korrigierenden Arbeitsstrang.
Offen bei weiterer Verwendung der alten Leistungsbuch-Erprobung:
`StartLab/tools/leistungsbuch/bs-key.mjs` enthält weiterhin 5,5 bei 17 %;
Schlüsselhash, Altdatenimport und alter Klärfall-Hilfetext müssen dann gemeinsam
geprüft werden. Keine blinde Migration und kein neues führendes Notenregister.
NEO, Klassen-DOCX und Anwendungscode wurden durch diesen Nachtrag nicht geändert.

**Führende Klassenfassung, Aktualisierung 22.10.: Version 2.2.**
DOCX-Text, echte Übergangsfußnote, Versionsfeld und SHA-256 hier erneut lesend
bestätigt: `686c050b68935b361d0f4230b7d644b59dcf16ded0b525ce0fa8d898ca63c56d`.
Jakobs Planung: eine Klassenarbeit je Schulhalbjahr, bei fachlichem Bedarf
höchstens zwei je Schulhalbjahr. Eine zweite Arbeit prüft weitere behandelte
Kompetenzen und wird rechtzeitig mit Inhalt und Termin angekündigt. Arbeiten
gehen grundsätzlich gleich gewichtet in die schriftliche Note ein.
Schulische Vorgaben bleiben maßgeblich; keine erfolgte schulische Abstimmung
behaupten. IV-Zeugniseinordnung weiterhin offen. 50/50 und Matrix unverändert.
Übergangsfußnote auf Jakobs Wunsch abstrakt ohne NAGOLD-Bezeichnung; konkrete
individuelle Zusagen gesondert klären, keine rückwirkenden neuen Anforderungen.
EP bleiben Motivationspunkte ohne Notenumrechnung, Notenbonus oder Notenabzug.
Die zwei Word-Renderseiten sind im aktualisierenden Arbeitsstrang geprüft;
hier keine erneute Layoutabnahme. Der frühere Abgleich 2.1 bleibt historisch,
aktuelle Nachträge in StartLab gehen vor. Keine DOCX-/NEO- oder Codeänderung
durch diese Koordinationsaktualisierung.

Stand: 20. Oktober 2026. Bearbeiter dieses Updates: Claude.

| ID | Status | Bearbeiter | Aufgabe / Ergebnis |
| --- | --- | --- | --- |
| SETUP-01 | DONE | Codex | Lenovo: Projekt und Dokumentation gesichtet, main auf 76c8b98 mit GitHub verglichen, 30 Tests bestanden. Anleitung in docs/lenovo-setup.md. |
| TEAM-01 | DONE | Codex | Gemeinsame TASKS.md, AGENTS.md und CLAUDE.md angelegt. |
| HANDOFF-01 | DONE | Codex | 19.10.2026: Übergabe in docs/claude-handoff.md erstellt und in CLAUDE.md verlinkt. Enthält Git-/Dateistand, Profilfunktionen, Prüfungen und nächste Aufgaben. Keine Claude-Sitzung gestartet. |
| PROFILE-01 | DONE | Codex | 0.7.0: Profil mit Kürzel/Klasse, NAGOLD-Tabelle nach Excel-Lab, vollständiges JSON sichern/laden, Altdatei-Migration. 35 Tests und Syntaxprüfung bestanden; echter Browser-Download und Laden in frischem Kontext sowie mobile Darstellung geprüft. |
| GIT-01 | DONE | Claude | 19.10.2026: Von Google Drive erzeugte `desktop.ini` in `.git/` (155 Stück, nur Ordnersymbol-Metadaten) brachen `git fetch` (`bad object refs/desktop.ini`). Nur innerhalb `.git/` entfernt; Fetch funktioniert, main = origin/main = 76c8b98. Kann nach Drive-Synchronisation wiederkehren: dann erneut `find .git -name desktop.ini -delete`. |
| RELEASE-01 | DONE | Claude | 19.10.2026: 0.7.0 geprüft (35/35 Tests, Syntax, Diff), Commit 349053b gepusht, Actions Build/Deploy erfolgreich. Online abgenommen: Version 0.7.0, neue Skripte Status 200, Profil und NAGOLD-Tabelle ohne Konsolenfehler. |
| RESULTS-01 | DONE | Claude | 19.10.2026: 0.7.1 mit zwei Klassen-Dokumenten (J2 INF1/INF2, OneDrive) als 22a1416 gepusht; Auswahl über Profilklasse. 39/39 Tests, Browser Desktop/Mobil. Onlineabnahme mit 0.8.0 (Actions-Lauf für 22a1416 hing in der GitHub-Warteschlange). Offen bei Jakob: Bearbeitungsrecht der Links, Abschnittsnamen. |
| CONTENT-05 | DONE | Claude | 19.10.2026: L1.5 Elemente vertauschen (L1_3.4): Hilfsvariable, fehlerhaftes Überschreiben, Positionen→Index, Transfer Umdrehen; zwei Python-Aufgaben. Neues Schrittmodell `array-ops-model.js` (Tauschen, Einfügen, Entfernen, Umdrehen, Bubble/Selection Sort, lineare/binäre Suche) mit generischem Renderer `stepLab`. Kein Fotomotiv (kein Bildgenerator verfügbar). |
| CONTENT-06 | DONE | Claude | 19.10.2026: L1.6 Einfügen (L1_3.5, append + Tauschschleife) und L1.7 Entfernen mit Schreibtischtests (L1_3.6, L1_4.1). Python-Prüfungen schließen insert/del/remove/pop(index)/Slicing aus. 48/48 Tests, Pyodide-Prüfung im Browser. |
| DESIGN-01 | DONE | Claude | 19.10.2026: 0.9.1 – Lektionskopf mit Kennzahlen und Banner, nummerierte Arbeitsschritte mit Kapitelleiste, Code-Editor-Komfort. Hell/dunkel, Desktop/375 px geprüft. |
| CONTENT-L2 | DONE | Claude | 19.10.2026: 0.9.0 – alle acht L2-Einheiten (L2_1 bis L2_4.x): Algorithmus-Eigenschaften + Kfz-Steuer, Bubble Sort (inkl. Optimierung), Selection Sort (auf-/absteigend), Fehleranalyse, lineare Suche + Verschlüsselung, binäre Suche (Zugriffszählung prüft echtes Halbieren), Vergleich der Suchen + Modulo-Filter, Anwenden nach Namen + Häufigkeiten. Schrittmodelle an Bezeichner des Materials angepasst. 57/57 Tests, Pyodide geprüft. |
| CONTENT-L3 | DONE | Claude | 19.10.2026: 1.0.0 – L3.1 verkettete Liste, L3.2 Stapel, L3.3 Warteschlange, L3.4 Baum (Material L3_1 bis L3_4.2). Modelle in `ds-model.js`, Baum-Prüfstand. Python modelliert Zeiger/Bäume als Tabellen (Bildungsplan: Beschreiben und Modellieren). 64/64 Tests, Pyodide geprüft. |
| REVIEW-01 | DONE | Claude | 19.10.2026: Bildungsplan (LPH 2/2020, S. 17/18) per eigenem PDF-Textauszug gelesen und Punkt für Punkt abgeglichen: BPE 7.1–7.3 vollständig abgedeckt, siehe docs/bildungsplan-abgleich.md. Materialmatrix für alle 19 Einheiten. |
| RESULTS-02 | DONE | Claude | 19.10.2026: Beide OneDrive-Dokumente gegliedert: Überschrift 1 je Lernfortschritt, Überschrift 2 je Materialaufgabe (40 Aufgaben, Seitenumbrüche wie im Original; Jakobs Überschriften „Aufgabe 1/2“ erhalten). Kopfzeile INF2 korrigiert (stand auf INF1). Website-Hinweis jetzt eindeutig „Lernfortschritt n → Aufgabe x“. In Word geöffnet und geprüft; Originale in .tmp/docx-backup-2026-10-19. |
| DESIGN-02 | DONE | Claude | 19.10.2026: 1.0.1 – Themenbanner statt fehlender Fotos (Balken für Sortieren, markiertes Feld für Suchen, Knotenkette, Stapel, Warteschlange, Baum, Ablauf für L2.1). |
| CLASS-01 | OPEN | Jakob | Erprobung im Unterricht (J2 INF1/INF2): Zeitbedarf je Einheit gegenüber 30 h Richtwert, Schwierigkeit der Codeaufgaben, Freigabe „Bearbeiten“ der OneDrive-Links prüfen. |
| NSD-01 | DONE | Claude | 19.10.2026: 1.1.0 – Struktogramme nach Operatorenliste BW v2.2 für alle 13 Arraymodelle (Umschalter Python/Struktogramm, aktueller Block markiert, Auswahl gemerkt) und als Beispiele in L1.3, L1.4, L2.1. Tests sichern Notation und Abdeckung aller Modellschritte. |
| SELF-01 | DONE | Claude | 19.10.2026: 1.1.0 – Ich-kann-Listen L1–L3 (45 Aussagen aus dem Material) als Seite „Ich-kann-Listen“ und als Ich-kann-Check je Einheit; ☐/✓/✓✓, im Lernstand und in der JSON-Sicherung, ohne Einfluss auf Punkte. |
| EXTRA-01 | DONE | Claude | 19.10.2026: 1.1.0 – sieben freiwillige, geprüfte Aufgaben ohne Punkte: Kapitalrechner (L1_4.3), Wetterstation (L1_4.2), Gewinnziehung ohne Doppelte (L1_5), Wortverschlüsselung (L2_4.4), Mitglieder je Jahrgang (L2_4.3), Klammerprüfung mit Stapel und Baumhöhe mit Warteschlange (Transfer). |
| GLOSSAR-01 | DONE | Claude | 19.10.2026: 1.2.0 – Glossar mit 56 Fachbegriffen in 7 Themen (#glossar), Suche inkl. Synonymen, Themenfilter, Verknüpfung zu den Einheiten; Seitenleiste mit Buch-Symbol. Tests: eindeutig, erklärt, BPE-7.3-Begriffe vorhanden. |
| PRACTICE-01 | DONE | Claude | 19.10.2026: 1.3.0 – Bereich „Programmieren“ (#programmieren) nach Vorbild PythonLab: 17 Aufgaben aus dem BPE-7-Material mit input() (Arrays, Algorithmen, Sortieren, Suchen, Datenstrukturen; Grundlagen/Vertiefung/Anwendung), Editor main.py, Reiter Ausgabe/Eingabe, Code starten/prüfen, je Aufgabe 2–5 Testfälle, tolerante Ausgabeprüfung und Syntaxbaum-Regeln, lokaler Lerncoach, freie Python-Werkstatt mit 6 Vorlagen; Fortschritt und Entwürfe im JSON, unabhängig von der Freischaltung. Worker: input() aus Eingabezeilen, assert-Testcode, versionierte Adressen. 85/85 Tests, Browser Desktop/375 px. |
| AI-01 | DONE | Claude | 19.10.2026: 1.4.0 – KI-Lerncoach nach PythonLab-Konzept: Zustimmungsdialog (nur Sitzung), KI-Modus mit automatischem Denkimpuls nach Fehlversuchen, „KI jetzt um Hilfe bitten“, „Vertiefende Hilfe“, Zustimmung zurückziehen; in Programmieraufgaben, Werkstatt und Lektions-Codeaufgaben. Datensparsam (ai-coach.js, ohne Profil/Lernstand), Zwischenspeicher je Code, verständliche Fehler. config.js nutzt den PythonLab-Worker; eigener BPE-7-Worker in services/ai-coach-worker/ mit Anleitung. 92/92 Tests, Browser mit simulierter KI. |
| AI-02 | OPEN | Jakob | Gemini-Verbindung reparieren: Worker pythonlab-ai-feedback liefert für jede Anfrage 502 (Gemini-Fehler). In Cloudflare-Logs und Google AI Studio Schlüssel, Kontingent und Modell prüfen (betrifft auch PythonLab). Optional eigenen Worker aus services/ai-coach-worker/ einrichten. Vor Schülereinsatz Datenschutzfreigabe und Tarif klären. |
| NSD-02 | DONE | Claude | 20.10.2026: 1.5.0 – Struktogramm-Training (#struktogramme) nach Vorbild PythonLab-Struktogramm-Labor: 8 Lückenaufgaben (Tauschen, Maximum, Einfügen, Entfernen, Bubble Sort, Selection Sort, lineare und binäre Suche) und 1 Ordnungsaufgabe (Kfz-Steuer, Eingaben in beliebiger Reihenfolge). Rückmeldung je Baustein mit Hinweis, Entwürfe und Lösungen im Lernstand. |
| TEACH-01 | DONE | Claude | 20.10.2026: 1.5.0 – Klassenübersicht (#klassenuebersicht, Link in der Fußzeile): JSON-Sicherungen lokal zusammenführen (gleiche Validierung wie beim Laden, Punkte neu berechnet), Tabelle sortier- und filterbar, Fortschritt je Einheit, häufigste Ich-kann-Unsicherheiten, CSV-Export (Excel). Keine Übertragung, keine Speicherung. |
| AI-03 | DONE | Claude | 20.10.2026: 1.6.0 – Lokale KI im Browser als zweite Quelle (ai-local.js, WebLLM 0.2.85 über WebGPU, keine Datenübertragung, kein Schlüssel; Quelle wählbar, Laden auf Knopfdruck). 1.7.0 nach echtem Test: json_object braucht in WebLLM 0.2.85 ein Schema als String (sonst Abbruch); Qwen2.5 1.5B und Qwen3.5 2B fanden typische Fehler nicht und gaben irreführende Hinweise, daher nur noch Qwen3.5 4B (2,3 GB, etwa 4 GB Grafikspeicher). Neu: Ablaufprotokoll (Schreibtischtest per sys.settrace im Python-Worker, Text als „(Text)“ markiert) und Eingabe des fehlgeschlagenen Testfalls gehen an beide KI-Quellen; mit Protokoll erkennt Qwen3.5 4B else-Reset, IndexError und fehlendes int() (15–25 s auf NVIDIA). „Vertiefende Hilfe“ nennt zusätzlich „Wo es hakt“. Integrierte AMD-Grafik (Vega) bricht mit DEVICE_HUNG ab → verständliche Meldung, Hinweis auf Server-KI bzw. Windows-Grafikeinstellung „Hohe Leistung“. 106/106 Tests, Ende-zu-Ende mit echtem Modell in Edge. Als 0c07ced veröffentlicht und online abgenommen. |
| EXAM-01 | DONE | Claude | 20.10.2026: 1.8.0 – Bereich „Klausurvorbereitung“ (#klausur, Seitenleiste), abgeleitet aus den Abiturprüfungen 2021–2026 und der Musterprüfung (Analyse: docs/abitur-bpe7-analyse.md). Inhalt: Prüfungsrahmen; Strategie; Struktogramm-Bausteine v2.2; Operatorenliste mit AFB und Operatoren-Training (10 Fragen); drei eigene Übungsklausuren zu je 30 BE (Arrays/Struktogramme, Sortieren/Suchen, Datenstrukturen). Die Aufgaben haben Operator, AFB und BE. Eindeutige Antworten werden automatisch ausgewertet: Tabellen, Phasen, Belegung entwerfen per Simulation, Stapelbefehle. Offene Aufgaben werden selbst mit dem Erwartungshorizont abgeglichen; zu Struktogramm-Aufgaben gibt es einen Python-Test. Prüfungsmodus mit Countdown, Abgabe, Bilanz und Notenpunkten (linearer Schlüssel). Ergebnisse stehen in der Lernstand-Datei (state.exam) und in der Klassenübersicht (Spalte und CSV). Optimierung: Hinweis „So kommt das im Abitur vor“ in den Einheiten, 4 Glossarbegriffe, Struktogramm-Renderer erkennt „Deklaration und Einlesen“, lange Seitentitel brechen mobil sauber um. 114/114 Tests (Lösungen per Simulation geprüft), Browser Desktop, 375 px, hell und dunkel, echte Pyodide-Tests. Als 728db1c veröffentlicht und online abgenommen. |
| RES-01 | DONE | Claude | 20.10.2026: Material aus OneNote „Lernfelder“ nach resources/onenote-lernfelder/ übernommen (lokal, per .gitignore nicht veröffentlicht; Übersicht in dessen README.md). 9. Prüfungen › Abitur: schriftliche Abiturprüfungen Informatik 2020-2021 bis 2025-2026 mit Lösungen (Haupt- und Nachprüfungen, Musterprüfung 2024, Hinweise 2022-23), Anlage 3 Stoffgebiete Abitur 2027 und 2028, Bewertungshinweise, Operatorenliste AFB, Anlagen 2/4/11. Kapitel 7: Teil 1 und 2 entsprechen dem vorhandenen BPE-7-Paket; neu als Text die Projektarbeit Python-App (J2, Klassenarbeitsersatz), das Projekt Algorithmen und Gesellschaft und die Skizze KI-Agenten-Unternehmen. Bewusst ausgelassen: Korrekturen, Notenlisten, Prüflingslisten (personenbezogen), Passwortdatei. Befund: Im 2-stündigen Fach Informatik sind BPE 5–8 prüfungsrelevant (210 min, PC ohne KI, Operatorenliste Struktogramme ab v2.2); alle Prüfungen ab 2021-22 enthalten Aufgaben zu Arrays, Sortieren und Struktogrammen. |

## Übergabe

Konkreter Einstieg für Claude: [docs/claude-handoff.md](docs/claude-handoff.md).
Die Datei ist eine Momentaufnahme; diese Aufgabenliste bleibt der aktuelle Stand.

Jakob hat Claude am 19.10.2026 beauftragt, autark weiterzuarbeiten und geeignete Stände selbst zu veröffentlichen.
Aktueller Stand: **1.0.1** – alle 19 Einheiten ausgearbeitet, als 944f7f1 veröffentlicht und online abgenommen. Aktuell **1.8.0** (Klausurvorbereitung mit Übungsklausuren; 1.7.0 lokale Browser-KI mit Ablaufprotokoll, Qwen3.5 4B; 1.6.0 lokale KI als zweite Quelle; davor 1.5.0 mit Struktogramm-Training, Klassenübersicht, KI-Lerncoach, Programmieren, Ich-kann-Listen, Glossar). Offen bei Jakob: AI-02 (Gemini-Verbindung), CLASS-01. Offen: CLASS-01 (Erprobung, Jakob).
Derzeit keine Dateireservierung.
Prüfungen: `node --test tests/*.test.cjs` (114/114), Syntax aller JS-Dateien,
`git diff --check`; Browser-Dateirundlauf in `.tmp/check-profile.cjs` und
Screenshots `.tmp/profile-desktop.png`, `.tmp/profile-mobile.png`,
`.tmp/nagold-mobile.png`. Das Skript nutzt die gebündelte lokale
Playwright-Installation und Edge in isolierten Kontexten; `.tmp/` ist ignoriert.
Anwendung unter http://127.0.0.1:4175/ erreichbar, solange der lokale Server läuft.

Änderungsbereich dieses Schritts: app.js, progress.js, nagold.js,
nagold-table.js, index.html, design.css, learning-path.js,
tests/profile.test.cjs, .github/workflows/pages.yml und Projekt-Dokumentation.
Keine Änderungen an den Unterrichtsmaterialien oder Lektionsinhalten.

Inhaltsbasis ist 0.6.0, vier von 19 Einheiten fertig. Vor diesem Auftrag waren
README.md und docs/lenovo-setup.md bereits durch Codex geändert/neu und noch
nicht committed. Diese Änderungen gehören zur Lenovo-Übernahme.
Claude wurde nicht als laufende Sitzung kontaktiert. Der gemeinsame Stand
wird über diese Dateien im Projekt und nach Push über GitHub geteilt.
