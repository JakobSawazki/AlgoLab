# AlgoLab Arbeitsprotokoll

## 7. Oktober 2026 – Schritt 1: Bestands- und Materialprüfung

Abgeschlossen: Git-Arbeitsstand geprüft (sauber, Version 0.3.2). L1.1 ist ein
erster Check; L1.2 bis L3.4 sind noch in Vorbereitung. Informationsblätter,
Arbeitsaufträge und Lösungen für L1_1 und L1_2 sowie die Ich-kann-Liste von L1
ausgelesen. Unterrichtsanweisungen werden als fachliche Referenz behandelt.
Der Arbeitsauftrag L1_2 umfasst Initialisierung, append, len, Ausgabe und einen
Schreibtischtest. Die App muss Modell und Python-Liste deutlich unterscheiden.

Nächster Arbeitsschritt: L1.1 um gespeicherte eigene Erklärungen ergänzen;
L1.2 mit Arraymodell, Beispiel, Schreibtischtest und einer selbst zu lösenden
Python-Aufgabe umsetzen. Python läuft wie in PythonLab im Web Worker mit
Zeitlimit und Stopptaste. Die Pyodide-Dokumentation zu Version 0.29.4 wurde
mit dem bestehenden PythonLab-Worker abgeglichen:
<https://pyodide.org/en/0.29.4/usage/webworker.html>.

Offen: übrige Materialmatrix, L1.3–L1.7, L2 und L3, vollständige Bildungsplan-
und Aufgabenabdeckung, Browserabnahme der neuen Funktionen und Veröffentlichung.

## Schritt 2: Lerninhalte und Python-Grundlage

Abgeschlossen: L1.1 um drei lokal gespeicherte eigene Erklärungen mit
Selbstkontrollkriterien ergänzt (ohne automatische Freitextbewertung).
L1.2 mit Erklärungen, Arraymodell, fünf Schreibtischtestzuständen, drei Checks
und einer Python-Aufgabe ausgearbeitet. Rendering und Abschlussmeldungen sind
jetzt je Einheit dynamisch. Codeentwürfe und Erklärungen gehören zur Sicherung.
Python-Worker und Runner mit Abbruch, 5-Sekunden-Ausführungslimit,
60-Sekunden-Ladelimit, begrenzter Ausgabe und getrennten Prüfergebnissen ergänzt.
Der Deployment-Workflow berücksichtigt beide Laufzeitdateien.

Geprüft: elf automatisierte Tests bestanden, einschließlich erforderlicher
Codeprüfung für L1.2, gespeicherter Entwürfe, Worker-Abbruch und Neustart.

Offen im laufenden Schritt: Prüfungskriterien auf die geforderten Operationen
schärfen, reale Pyodide-Ausführung und Fehlerfälle im Browser prüfen, Fotomotive
für L1.1 und L1.2 erzeugen und einbinden. Die Fotomotive der übrigen 17 Einheiten
sind ausdrücklich noch offen. Motivierende Situationen und eigene passende
Übungen werden beim weiteren Inhaltsausbau jeweils ergänzt.

## Schritt 3: Fotomotive und reale Python-Prüfung

Abgeschlossen: eigene Fotomotive für L1.1 und L1.2 mit Imagegen erzeugt,
visuell geprüft und als lokale WebP-Assets eingebunden. Prompts, Originalpfade
und Status aller noch offenen Motive stehen in `docs/lesson-images.md`.
Beide Einheiten besitzen eine Schulfest-/Turniersituation. Prüfkriterien
prüfen Ergebnisse, Ausgabe sowie verwendete Index-, append- und len-Operationen.

Geprüft: 14 automatisierte Tests bestanden. Im Browser wurde echtes Pyodide
0.29.4 geladen. Ungültiger Index: verständlicher IndexError-Hinweis.
Korrektes Programm: sieben Prüfungen bestanden, 40 Punkte; Abschluss bei
40/100 noch deaktiviert. Arrayänderung behält Länge 4, append erzeugt Länge 5.
Schreibtischtest kopiert den richtigen Feldwert. Eine echte Endlosschleife
wurde nach fünf Sekunden beendet; manueller Abbruch meldete den Stopp.

Noch laufend: Neustart nach Abbruch, drei Checks plus expliziter Abschluss,
Lernstand nach Neuladen, Entwurfs-/Notizsicherung, mobile Darstellung,
abschließende Versionsdokumentation und Deployment-Abnahme.

## Schritt 4: Abnahme des Inhaltsmeilensteins 0.4.0

Abgeschlossen: Python-Neustart nach Abbruch geprüft, ohne doppelte Punkte.
Alle drei Checks bestanden; bei 100/100 ist Abschluss aktiv. Im regulären
Modus L1.2 abgeschlossen, nach Neuladen 200 Gesamtpunkte und zwei Abschlüsse.
Eigene Definition und Codeentwurf bleiben erhalten. Dateiimport einer gültigen
Testdatei über den Dateidialog, Bestätigung und Erfolgsmeldung geprüft; Code
und 200 Punkte erhalten. Exportklick ohne JS-Fehler, aber Download-Ereignis
im In-App-Browser ohne Ergebnis; kompletter Export-Rundlauf bleibt offen.

L1.1 und L1.2 bei 390 Pixeln geprüft, ohne horizontalen Überlauf. Fotomotive
und Desktopdarstellung geprüft. Die PythonLab-Listenlektion online geprüft
und verlinkt. Materialmatrix, Bildprompts, README und zentrale Dokumentation
aktualisiert. Fortschrittsbalken passen nun ebenfalls zur blauen Gestaltung.
15 Tests und Syntaxprüfungen bestanden; zusätzlich ist geprüft, dass verspätete
Meldungen eines beendeten Workers den neuen Lauf nicht beeinflussen.

Nächster Schritt: Änderungen versionieren, pushen, GitHub-Pages-Workflow und
öffentliche L1.1/L1.2 einschließlich Python-Codeausführung abnehmen.
Offen für folgende Inhaltsarbeit: L1.3 (Schleifen, eigene Aufgabe, Fotomotiv),
L1.4–L1.7, L2 und L3, ihre jeweiligen Situationen und Bilder, vollständiger
Material-/Bildungsplanabgleich und echter Datei-Export/-Import-Rundlauf.

## Schritt 5: Veröffentlichung und Prüfung der Entwicklervorschau

Abgeschlossen: 0.4.0 als Commit aa0c2dc gepusht. Workflow 37664851580 war
vollständig erfolgreich. Öffentliche L1.1: Fotomotiv und drei Schreibfelder.
Öffentliche L1.2: echte Python-Ausführung bestanden mit sieben Kriterien;
bei vorgezogenem Entwicklerzugang blieben die Punkte korrekt bei 0.
Testcode wurde anschließend wieder durch den Starter ersetzt.

Nachbesserung 0.4.1: Auch Multiple-Choice-Fragen sind in der vorgezogenen
Entwicklervorschau bedienbar. Richtige/falsche Antworten erzeugen Rückmeldung,
werden aber nicht als Schülerleistung gespeichert und geben keine Punkte.
Damit bleibt der Entwicklermodus zum vollständigen Testen einer Einheit nutzbar.
Die Schülerreihenfolge und ihre Bewertungsregeln sind unverändert.

Offen im Veröffentlichungsschritt: Vorschau-Rückmeldung online prüfen,
Nachbesserung veröffentlichen und Prüfergebnis ergänzen. Inhaltsarbeit danach:
L1.3 und weitere Einheiten einschließlich ihrer jeweiligen Fotomotive.

## Schritt 6: Online-Abnahme abgeschlossen

Abgeschlossen: 0.4.1 mit Commit 548c6c1 veröffentlicht. Workflow 37665608749
bestand alle 15 Tests und das Deployment. Online im Entwicklerzugang richtige
und falsche Verständnisantwort geprüft: Rückmeldung passend, Punkte bleiben 0.
Nach Neuladen keine Vorschauantwort gespeichert. Die Online-Python-Ausführung
wurde bereits im Inhaltsmeilenstein 0.4.0 erfolgreich geprüft. Screenshot
`.tmp/algolab-0-4-array-lesson.png` zeigt die veröffentlichte Array-Einheit.
Testcode wurde auf den Starter zurückgesetzt; der echte Lernstand bleibt
unverändert. Die Veröffentlichung ist in der zentralen Dokumentation vermerkt.

Als Nächstes: L1.3 anhand Vereinsmeisterschaft/Volleyball-Material abgleichen,
Schleifenzugriff erklären und visualisieren, eigene Programmieraufgabe prüfen,
motivierende Situation und eigenes Fotomotiv ergänzen. Danach L1.4–L1.7 und
L2/L3 systematisch ausarbeiten. Noch offen: 17 Einheiten/Fotomotive,
vollständige Bildungsplanabnahme und Export/Import-Rundlauf auf einem Client,
der die erzeugte Sicherungsdatei als Download bereitstellt. Das Gesamtziel
ist weiterhin aktiv und durch diesen Teilmeilenstein noch nicht abgeschlossen.

## Schritt 7: L1.3 aus Quellen aufgebaut

Abgeschlossen: Aufgaben und Lösungen L1_3.1.1 Vereinsmeisterschaften und
L1_3.1.2 Volleyball Spieler anzeigen fachlich gelesen. Eigenständig formulierte
Schulturnier-Situation, Erklärungen zu range/len, Einrückung, Platz minus 1,
Funktionsparametern, Listenkombination und direktem Wertzugriff ergänzt.
Zwei Verständnisfragen (je 20 Punkte), Platzfunktion (20 Punkte) und
Ausgabefunktion (40 Punkte) bilden alle 100 Pflichtpunkte. Gespeicherter
Schreibtischtest und Erweiterung zu drei Ansichten unterstützen den Transfer.
Funktionsparameter ersetzen in den Browseraufgaben die interaktive Eingabe;
eine Menüauswahl wird als eigene Erweiterung beschrieben. Eigenes
fotorealistisches Volleyballmotiv mit dem eingebauten Imagegen erzeugt und
als WebP eingebunden.

Offen: lokale Browserabnahme, Veröffentlichung und Onlineprüfung. Weitere
16 Einheiten einschließlich Motiven und vollständiger Materialabnahme offen.

## Schritt 8: Schleifenmodell und variable Testdaten geprüft

Abgeschlossen: interaktiver Durchlauf mit drei, einem und keinem Namen.
Funktionsprüfungen laufen mit zusätzlichen Daten; ihre Ausgabe wird getrennt
aufgefangen und verändert die sichtbare Schülerausgabe nicht. 21 lokale
Tests bestehen: u. a. Schleifengrenzen, leere Listen, neue Namen, falscher
Index, fest eingetragene Ausgaben und Freischaltung erst nach beiden
Codeaufgaben plus beiden Verständnisfragen und explizitem Abschluss.
Syntax und Git-Diff geprüft.

Offen: Browserprüfung mit tatsächlichem Pyodide, mobile Darstellung,
Lernstands-Erhalt und Onlinebereitstellung.


## Schritt 9: Lokale Browserabnahme L1.3

Abgeschlossen: Beide Programme mit echtem Pyodide ausgeführt, alle neun
Kriterien bestanden. Prüfausgaben gelangen nicht in die Schülerausgabe.
60 Punkte nach den Codeaufgaben, 100 erst nach beiden Verständnisfragen.
Expliziter Abschluss öffnet L1.4; Neuladen erhält 300 Gesamtpunkte, Code
und Schreibtischtest-Notizen im lokalen Testlernstand. Schleifenmodell mit
drei, einem und keinem Namen geprüft; fertiger Durchlauf stoppt. Bei
390 Pixeln kein horizontaler Überlauf, Bedienelemente visuell geprüft.
Fotomotiv korrekt geladen.

Offen: Veröffentlichung und Onlineabnahme; weitere 16 Einheiten mit Motiven,
vollständige Quellenabnahme und Datei-Export-Rundlauf.


## Schritt 10: Grundlagenhilfe und Veröffentlichung vorbereitet

Abgeschlossen: PythonLab-Hilfe für for/range, Funktionsparameter und return
eingebunden. Alle drei Sprungziele online anhand der tatsächlichen Lektion
geprüft. Array-Informationsblatt und Ich-kann-Liste 2.6/2.9 zusätzlich
abgeglichen. Lokale Seite nach Hilfeänderung neu geladen; keine JS-Fehler.
Dokumentation, README, Bildherkunft, Version und Veröffentlichungspaket
auf 0.5.0 aktualisiert.

Offen: GitHub-Push, Actions-Deployment und Onlineprüfung; danach L1.4.


## Schritt 11: L1.3 veröffentlicht und online geprüft

Abgeschlossen: 0.5.0 mit Commit 149ef9e gepusht. Actions-Workflow 37668519947
bestand alle 21 Tests und das Pages-Deployment. Beide Python-Aufgaben online
im Entwicklerzugang ausgeführt: alle neun Kriterien erfüllt, keine Punkte
vergeben; echter Lernstand bleibt bei 0. Foto vollständig geladen. Testcode
auf Starter zurückgesetzt. Screenshot `.tmp/algolab-0-5-loop-lesson.png`
zeigt die veröffentlichte Lerneinheit. Dokumentation und Materialmatrix
halten Inhalte, Quellen und Prüfumfang fest.

Als Nächstes: L1.4 anhand Gewinnziehung und Trainingsanalyse ausarbeiten,
Minimum/Maximum/Durchschnitt mit Zwischenergebnissen modellieren, eigene
Python-Aufgaben und Fotomotiv erstellen. Weitere 16 Einheiten sind offen.
Vollständige BPE7-Abnahme und Datei-Export-Rundlauf bleiben ebenfalls offen.
Das Gesamtziel bleibt aktiv.


## Schritt 12: Materialabgleich für L1.4

Abgeschlossen: Arbeitsaufträge und Lösungen Gewinnziehung (L1_3.2) sowie
Trainingsanalyse (L1_3.3) gelesen. Gewinnziehung: fünf Werte mit append
sammeln und ausgeben. Trainingsanalyse: sechs Würfe, Minimum/Maximum
aus dem ersten Wert initialisieren, Summe bilden und durch die Anzahl teilen.
Die Vorlage nennt den Durchschnitt einmal Ganzzahl; tatsächlich liefert
Python bei / einen Gleitkommawert. AlgoLab erklärt dies ausdrücklich.
Eigenes Turniertraining als Situation vorgesehen; verschiedene Daten und
Randfälle werden geprüft.

Offen: Inhalte, Simulation, Codeaufgaben, Motiv, Tests, Browserabnahme und
Veröffentlichung L1.4. Weitere 15 Einheiten danach noch auszuarbeiten.


## Schritt 13: L1.4 Inhalte und Modell umgesetzt

Abgeschlossen: Trainingssituation, eigenes fotorealistisches Motiv, sechs
Erklärabschnitte, Grundlagenlinks, Schreibtischtest und Optimierungsaufgabe
ergänzt. Auswertungsmodell zeigt Startwerte, jeden Vergleich und laufende
Summe; Durchschnitt erst nach allen Werten. Sieben Testreihen einschließlich
positiver/negativer Messwerte, gleicher Werte, Singleton, Nullen und leerer
Liste. Drei Verständnisfragen (30 Punkte), Sammelfunktion (20 Punkte) und
Auswertungsfunktion (50 Punkte) bilden 100 Pflichtpunkte. Funktionsprüfungen
verwenden neue Daten, prüfen unveränderte Eingaben und erfassen ihre Ausgabe
getrennt. Leere Auswertung liefert ausdrücklich None.

Offen: automatisierte Tests, tatsächlicher Browserlauf, mobile Abnahme,
Grundlagenlinks prüfen und Veröffentlichung. Weitere 15 Einheiten offen.


## Schritt 14: Algorithmen und Freischaltung geprüft

Abgeschlossen: 30 lokale Tests bestanden. Neue Prüfungen umfassen sämtliche
Zwischensummen, Minimum/Maximum, leere Listen, unveränderte Eingaben,
wiederholte Werte und optimierten Summenstart bei Index 1. Falsche
Nullinitialisierung, doppelte Zählung, Ganzzahldivision, bloße Alias-Rückgabe
und fertige Auswertungsfunktionen werden erkannt. L1.5 öffnet erst nach
allen fünf Pflichtaufgaben mit 100 Punkten und explizitem Abschluss.
Notizen und Codeentwürfe bleiben in der Lernstandnormalisierung erhalten.
Syntax- und Diff-Prüfung bestanden.

Offen: Browserabnahme inklusive tatsächlichem Pyodide und Mobilansicht,
Grundlagenlinks, Veröffentlichung. Danach weitere 15 Einheiten.


## Schritt 15: Browserabnahme L1.4

Abgeschlossen: sieben Modellreihen bis zum Ende im Browser geprüft.
Pyodide-Sammelfunktion bestand vier Kriterien. Falsche Ganzzahldivision
in der Auswertungsfunktion wurde erkannt und vergab keine Analysepunkte;
korrekte Lösung bestand alle sechs Kriterien. Testausgaben sind nicht in
der Schülerausgabe sichtbar. Nach beiden Codeaufgaben 70 Punkte, nach
allen Fragen 100; erst Abschluss öffnet L1.5. Neuladen erhält lokal
400 Gesamtpunkte, Code und Schreibtischtest. Mobil bei 390 Pixeln kein
Seitenüberlauf; Tabelle ist innerhalb ihres Bereichs scrollbar. Desktop
1440 Pixel visuell geprüft. Neue PythonLab-Hilfe zu Vergleichen/if anhand
der tatsächlichen Lektion online geprüft; for/return waren bereits geprüft.
Kleine Textkorrekturen: Singular für eine Messung und klarer Endzustand
des Modellbuttons.

Offen: Version 0.6.0 dokumentieren, letzte Prüfung nach Textänderung,
GitHub-Push und Onlineabnahme. Danach L1.5, weitere 15 Einheiten offen.


## Schritt 16: Version 0.6.0 vorbereitet

Abgeschlossen: README, zentrale Dokumentation, Aufgabenliste, Materialmatrix
und Bildquelle aktualisiert. Veröffentlichungsworkflow nimmt analysis-model.js
mit auf. Letzte Textänderungen im Browser neu geladen und geprüft: Singular
bei einem Wert, eindeutiger Abschlussbutton, Bild geladen, keine JS-Fehler.

Offen: finaler Syntax-/Diff-Lauf, GitHub-Push, Deployment und Onlineprüfung.
Weitere Inhalte und Bilder für 15 Einheiten bleiben offen.


## Schritt 17: Version 0.6.0 veröffentlicht und online geprüft

Abgeschlossen: 7ef7e93 gepusht, Workflow 37671271355 erfolgreich mit
30 Tests und Pages-Deployment. Beide Python-Aufgaben auf GitHub Pages
ausgeführt: vier und sechs Kriterien erfüllt. Entwicklerzugang verändert
den echten Lernstand nicht (weiter 0 Punkte). Online-Modell für Training
und leere Eingabe geprüft, Ergebnis 0 / 42 / 126 / 21 korrekt. Keine
JS-Fehler, Foto vollständig geladen. Testcode auf Starter zurückgesetzt.
Screenshot `.tmp/algolab-0-6-analysis-lesson.png` zeigt die neue Einheit.
Dokumentation hält Quellen, Aufgaben, Testumfang und Veröffentlichung fest.

Als Nächstes: L1.5 anhand Volleyball Positionen tauschen ausarbeiten.
Hilfsvariable, fehlerhaftes Überschreiben und korrektes Vertauschen
interaktiv zeigen; passende Codeaufgabe und eigenes Fotomotiv ergänzen.
Weitere 15 Einheiten mit Motiven und vollständige BPE7-Abnahme sowie
Datei-Export-Rundlauf bleiben offen. Gesamtziel weiterhin aktiv.

## 19. Oktober 2026 – Profil, NAGOLD und gemeinsame Agentenübergabe

Bearbeiter: Codex. Auftrag von Jakob: Claude über denselben Arbeitsstand
beteiligen und Profil/NAGOLD wie Excel-Lab mit JSON-Sicherung ermöglichen.

Abgeschlossen: AGENTS.md, CLAUDE.md und TASKS.md als gemeinsame Übergabe
angelegt. Excel-Lab unter Codex/Tabellenkalkulation/Excel-Lab gesichtet;
NAGOLD-Regeln und Tabellenmodul für AlgoLab angepasst. Profil mit Kürzel und
Klasse, NAGOLD-Jahresziel, automatische 5 NAGOLD pro Abschluss, Anwesenheit,
Startkapital und editierbare Tabelle mit sofortiger Speicherung ergänzt.
JSON enthält alle Profildaten, NAGOLD, Antworten, Abschlüsse, Notizen und
Codeentwürfe. Alte AlgoLab-Dateien bleiben lesbar; ungültige NAGOLD-Dateien
werden vor dem Ersetzen vollständig zurückgewiesen. Version 0.7.0 und
Veröffentlichungsworkflow angepasst.

Prüfstand: 35/35 Tests, Syntax aller JavaScript-Dateien, Diff-Prüfung.
Browser: echter Download, Wiederherstellung in frischem Browserkontext,
Neuladen, automatische Speicherung, negative NAGOLD, letzte gültige Zeile
bei ungültiger Korrektur, Löschen und ungültiger Import ohne Datenverlust.
Desktop 1440 und Mobil 390 Pixel visuell geprüft, mobile Tabelle ohne
horizontalen Überlauf, keine JavaScript-Fehler. Prüfdateien lokal in .tmp/.

Offen: Commit, Push, Pages-Veröffentlichung und Onlineabnahme. Claude wurde
nicht direkt gestartet/kontaktiert; beide Agenten sollen beim Einstieg die
gemeinsamen Dateien lesen und aktualisieren. Danach L1.5 wie zuvor geplant.

## 19. Oktober 2026 – Konkrete Übergabe an Claude

Bearbeiter: Codex. Auf Jakobs Auftrag docs/claude-handoff.md erstellt und in
CLAUDE.md sowie TASKS.md verlinkt. Übergabe umfasst Projektpfade, lokale
Version 0.7.0, nicht committete Änderungen, Architektur, Profil-/NAGOLD-Regeln,
Altdatei-Migration, bisherigen Prüfstand und konkrete nächste Schritte für
RELEASE-01 und CONTENT-05. Lokalen Git- und Dokumentationsstand erneut gelesen;
keine Codeänderung, kein Commit/Push und keine neue Browserabnahme in diesem
Dokumentationsschritt. Diff-Prüfung durchgeführt. Claude wurde nicht direkt
gestartet oder kontaktiert; die Datei ist für seinen nächsten Projekteinstieg.

## 19. Oktober 2026 – Version 0.7.0 veröffentlicht und online geprüft

Bearbeiter: Claude. Übergabe gelesen und Stand abgeglichen. `git fetch`
scheiterte an 155 von Google Drive erzeugten `desktop.ini` in `.git/`
(`bad object refs/desktop.ini`); diese reinen Ordnersymbol-Dateien nur in
`.git/` entfernt. Danach main = origin/main = 76c8b98. Vor dem Commit erneut
35/35 Tests, Syntax aller JS-Dateien und `git diff --check` bestanden.
Auf Jakobs Freigabe Commit 349053b gepusht; GitHub Actions Build und Deploy
erfolgreich. Online geprüft: Fußzeile 0.7.0, nagold.js/nagold-table.js/
progress.js mit Status 200, Profil und NAGOLD-Tabelle öffnen, keine
Konsolenfehler. Kein erneuter Datei-Rundlauf online (Codeänderung gegenüber
dem lokal geprüften Stand: keine).

Neue Anforderung von Jakob: gemeinsame Ergebnissicherung, in der Lehrkraft
und Schüler besprochene Ergebnisse festhalten und einsehen (bisher geteilte
Word-Datei). Als RESULTS-01 in TASKS.md aufgenommen; Plattformentscheidung
offen.

## 19. Oktober 2026 – Gemeinsame Ergebnissicherung (0.7.1 lokal)

Bearbeiter: Claude. Jakob nutzt ein einziges geteiltes Word-Dokument mit
Überschriften je Aufgabe (Aufgabe 1, 2, 3 → 3.1.1 usw.). Umsetzung als Link,
nicht als eigener Speicher: Eine Website ohne Server könnte gemeinsame
Schülereinträge nur über einen externen Dienst speichern, was eine
Datenschutzfreigabe der Schule erfordern würde. Zentrale Einstellung
`results.url` in learning-path.js; Seitenleisteneintrag mit neuem Symbol
`notes` und Abschnitt „Ergebnisse sichern“ je fertiger Einheit mit
Abschnittshinweis aus den Materialnummern. Version 0.7.1, neue Tests in
tests/results.test.cjs. 37/37 Tests, Syntax, Diff und Edge-Prüfung
(Desktop/Mobil, mit und ohne Link) bestanden. Freigabelink von Jakob und
Bestätigung der Abschnittszuordnung stehen aus; danach Link eintragen,
veröffentlichen und online prüfen.

## 19. Oktober 2026 – Ergebnissicherung je Klasse (0.7.1 lokal)

Bearbeiter: Claude, Gaming-Laptop. Beim Einstieg hatte Google Drive erneut
164 `desktop.ini` in `.git/` angelegt (`git fetch` scheiterte); nur diese
entfernt, main = origin/main = b1ac3c7. Ein Git-Objekt war kurzzeitig nicht
lesbar (Drive-Synchronisation), danach `git fsck` ohne Fehler.

Jakob hat zwei inhaltsgleiche Word-Dokumente für J2 INF1 und J2 INF2 in
seinem persönlichen OneDrive (`Dokumente\Codex\AlgoLab`) angelegt und
freigegeben; nur fachliche Inhalte. `results.url` durch `results.documents`
(Bezeichnung, Suchbegriff, Link) ersetzt; `resultDocuments(className)` liefert
das passende Dokument oder alle zur Auswahl. Zwei Seitenleisteneinträge, die
Lektion zeigt je Dokument eine Schaltfläche und aktualisiert sich nach einer
Profiländerung sofort. Platzhalter der Profilklasse jetzt „z. B. J2 INF1“.
39/39 Tests, Syntax, Diff, Browserprüfung Desktop und Mobil 375 bestanden.
Offen: Abschnittsnamen (Dokumente beginnen mit „Aufgabe 1/2“), Bearbeitungs-
recht der Freigabelinks, dann Commit/Push und Onlineabnahme.

## 19. Oktober 2026 – Lernfortschritt 1 vollständig (0.8.0)

Bearbeiter: Claude, Gaming-Laptop, auf Jakobs Auftrag autark. Material
L1_3.4 (Tauschen), L1_3.5/3.6 (Einfügen/Entfernen inkl. Informationsblätter)
und L1_4.1 (Schreibtischtest) ausgewertet, ebenso Ich-kann-Liste L1
(2.9–2.12) und Aktualisierungsliste.

- Neues Modul `array-ops-model.js`: Schrittspuren für Tauschen (mit und ohne
  Hilfsvariable), Einfügen (append + Tauschschleife wie im Material), Entfernen
  (Nachrücken + pop), Umdrehen sowie bereits Bubble Sort, Selection Sort,
  lineare und binäre Suche für L2. Generischer Renderer `unit.stepLab` in
  app.js mit Codezeilen-Markierung, Feldzuständen, Variablen und Zurück-Taste.
- L1.5, L1.6, L1.7 mit Lernsituation, Beispielen, Schritt-Modell,
  Reflexionen (Schreibtischtests aus L1_4.1) und je 100 Punkten.
  Python-Aufgaben arbeiten mit Parametern statt input; Prüfungen testen
  Randfälle und schließen fertige Hilfen (insert, del, remove, pop(index),
  reverse, Slicing) aus. Neue Prüfhelfer in python-checks.js.
- Startseiten-Hinweis zählt fertige Einheiten automatisch.

Prüfstand: 48/48 Tests (neu: tests/array-ops-model.test.cjs, Aufgaben-
prüfungen mit Richtig- und Falschlösungen, Punktsumme je Einheit), Syntax,
Diff. Browser: L1.5–L1.7 im Entwicklermodus, alle Modellfälle bis zum Ende
durchgeklickt, Tauschaufgabe in Pyodide bestanden, keine Konsolenfehler.
Kein Fotomotiv für L1.5–L1.7 (kein Bildgenerator in dieser Umgebung).

## 19. Oktober 2026 – Lernfortschritt 2 vollständig (0.9.0)

Bearbeiter: Claude. Material L2_1 bis L2_4.4 (Informationsblätter,
Arbeitsaufträge, Lösungen, Python-Lösungen) und Ich-kann-Liste L2
ausgewertet; Aktualisierungen 2022–2025 berücksichtigt (z. B. Struktogramme
Selection Sort absteigend, lineare Suche). Alle acht L2-Einheiten mit
Lernsituation, Beispielen, Schrittmodell, Reflexionen und 100 Punkten.
Python-Aufgaben statt input mit Parametern; Prüfungen mit Randfällen und
Ausschluss fertiger Hilfen (sort, sorted, min, max, index, in, count,
bisect, remove, del). Binäre Suche: Prüfliste zählt Zugriffe (≤ 40 bei
1024 Elementen), damit eine lineare Suche nicht als binäre durchgeht.
Neue Prüfhelfer __algolab_returns__, __algolab_compares__; Zählmodell.
Prüfstand: 57/57 Tests, Syntax, Diff; im Browser alle 34 Modellfälle von
L2 bis zum Ende durchgeklickt, binäre Suche in Pyodide bestanden.

## 19. Oktober 2026 – Gestaltung der Lerneinheiten (0.9.1)

Bearbeiter: Claude. Ziel: professioneller, für die Oberstufe angemessener
und leichter zu überblickender Aufbau der Lektionsseiten.

- Kopf: Kennzahlen-Chips (Pflichtaufgaben, Python-Aufgaben, Materialbezug).
  Einheiten ohne Foto erhalten ein grafisches Banner im Stil der Seite
  (Einheitenkürzel als Konturschrift, Arrayfelder aus dem ersten
  Modellbeispiel, Rasterhintergrund, Bewegung abschaltbar über
  prefers-reduced-motion).
- Mission und Lernziele stehen nebeneinander (mobil untereinander).
- Arbeitsschritte werden automatisch fortlaufend nummeriert (vorher
  doppelte „2 ·“). Eine klebende Kapitelleiste springt zu Verstehen,
  Ausprobieren, Erklären, Überprüfen (mit Zähler bestandener Aufgaben),
  Sichern und Abschließen und markiert den aktuellen Abschnitt.
- Code-Editor: Tab/Umschalt+Tab rücken (auch mehrere Zeilen) ein und aus,
  Enter übernimmt die Einrückung (nach Doppelpunkt +4), Strg+Enter führt
  aus, Esc und dann Tab verlässt den Editor (Tastaturbedienbarkeit),
  „Startcode wiederherstellen“ mit Rückfrage.
Geprüft: 57/57 Tests; Browser Desktop und 375 px ohne Überlauf, hell und
dunkel, Tastatureingaben im Editor mit echten Tastendrücken.

## 19. Oktober 2026 – Alle 19 Einheiten (1.0.0)

Bearbeiter: Claude. Material L3_1 bis L3_4.2 (Informationsblätter,
Arbeitsaufträge, Lösungen) und Ich-kann-Liste L3 ausgewertet. Neues Modul
ds-model.js mit Schrittspuren für verkettete Liste, Stapel und Warteschlange
sowie Baumanalyse; Darstellung im bestehenden Schrittmodell (Daten | Zeiger
mit Anker/NULL, Stapelkiste, Warteschlange mit vorne/hinten) und neuer
Baum-Prüfstand (SVG, Tabelle, Vorhersagequiz mit Begründung). L3.1–L3.4 mit
Lernsituation, Beispielen, Reflexionen und je 100 Punkten. Materialmatrix
für L1.5–L3.4 ergänzt. Startseitenhinweis passt sich an.
Prüfstand: 64/64 Tests (neu: tests/ds-model.test.cjs, tests/l3-content.test.cjs),
Syntax, Diff; Browser: alle Modellfälle von L3 durchgeklickt, Baum-Prüfstand
für sechs Bäume, Backspace-Aufgabe in Pyodide bestanden, keine Konsolenfehler.

## 19. Oktober 2026 – Offene Punkte abgearbeitet (1.0.1)

Bearbeiter: Claude, auf Jakobs Auftrag autark.
- Veröffentlichung: GitHub Actions/Pages waren über eine Stunde gestört
  („degraded performance“). Nach Normalisierung lief e312881 erfolgreich;
  1.0.0 online abgenommen (alle Dateien 200, Modelle L1.5/L2.6/L3.1,
  Baum-Prüfstand, Python-Aufgabe L3.3 in Pyodide, keine Konsolenfehler).
- Ergebnissicherung: Die beiden Word-Dokumente waren byte-identisch, die
  INF2-Kopfzeile nannte INF1. Beide gegliedert (Lernfortschritt als
  Überschrift 1, 40 Materialaufgaben als Überschrift 2 mit Seitenumbrüchen),
  Jakobs Überschriften „Aufgabe 1/2“ erhalten, Kopfzeile INF2 korrigiert.
  Nur ersetzt, nachdem die Originale unverändert waren; in Word geprüft;
  Sicherung in .tmp/docx-backup-2026-10-19 und OneDrive-Versionen.
  Website-Hinweise eindeutig „Lernfortschritt n → Aufgabe x“ (neuer Test).
- Bildungsplan: PDF ohne Zusatzsoftware mit eigenem Textauszug gelesen;
  Abgleich in docs/bildungsplan-abgleich.md, REVIEW-01 erledigt.
- Themenbanner für die 15 Einheiten ohne Foto.
- Übergabe von Codex als überholt gekennzeichnet.
Prüfstand: 65/65 Tests, Syntax, Diff; Banner aller 15 Einheiten im Browser
geprüft (hell/dunkel).
Online-Abnahme 1.0.1 (944f7f1): Fußzeile und Inhaltsversion 1.0.1, Banner
L1.5/L2.3/L2.6/L3.2/L3.4, neue Abschnittshinweise, keine Konsolenfehler.

## 19. Oktober 2026 – Struktogramme, Ich-kann-Listen, Vertiefung (1.1.0)

Bearbeiter: Claude, autarker Ausbau. Operatorenliste für Struktogramme (BW,
v2.2, 01.09.2024) mit eigenem PDF-Textauszug gelesen; Ich-kann-Listen L1–L3
und die bisher ungenutzten Vertiefungs-/Zusatzaufgaben (L1_4.2, L1_4.3, L1_5,
L2_4.3, L2_4.4) samt Musterlösungen ausgewertet.
- Struktogramme: Datenmodell (Anweisung, Schleife, Verzweigung) mit Bezug auf
  die Python-Zeilen jedes Modells; Darstellung als Nassi-Shneiderman-Diagramm
  mit Bedingungsdreieck und J/N; Umschalter im Schrittmodell.
- Ich-kann-Listen: Inhalte, Bewertungen (☐/✓/✓✓), neue Seite und
  Ich-kann-Check je Einheit; Validierung beim Import.
- Vertiefung: sieben freiwillige Codeaufgaben, Referenzwerte mit den
  Musterlösungen berechnet (Kapitalrechner 60723,37 €, Jahrgänge 2000–2010).
- Fehler behoben: Editor-Werkzeugzeile wurde beim Tippen überschrieben;
  falscher Zeilenbezug der linearen Suche ohne Abbruch.
Prüfstand: 75/75 Tests (neu: Struktogramm-Abdeckung und -Notation,
Selbsteinschätzung, Zusatzaufgaben mit Referenz- und Falschlösungen),
Syntax, Diff; Browser: Struktogramm-Ansicht, Ich-kann-Liste und
Zusatzaufgabe mit random in Pyodide.
Online-Abnahme 1.1.0 (a3b079c): Version 1.1.0, 45 Ich-kann-Aussagen, Struktogramm-Umschalter mit markiertem Block, Zusatzaufgaben, keine Konsolenfehler.

## 19. Oktober 2026 – Glossar (1.2.0)

Bearbeiter: Claude. Glossar mit 56 eigenständig formulierten Begriffen
(Grundlage: Informationsblätter L1–L3, Operatorenliste BW v2.2), Seite
#glossar mit Suche und Themenfilter, Symbol „book“ in assets/icons.svg.
Prüfstand: 77/77 Tests, Syntax, Diff; Browser Desktop und 375 px ohne
Überlauf, Suche („lifo“ → Stapelspeicher, LIFO), Filter „Bäume“ (11).
Online-Abnahme 1.2.0 (9bb02bb): Version 1.2.0, Glossar-Suche („zeiger“ → 3 Treffer), Symbol geladen, keine Konsolenfehler.

## 19. Oktober 2026 – Bereich „Programmieren“ (1.3.0)

Bearbeiter: Claude, auf Jakobs Auftrag („Bereich für das Programmieren mit
Python wie in PythonLab“). PythonLab (0.21.0, D:\Google Drive\Codex\PythonLab)
untersucht: Reiter „Üben“ mit Aufgabenkatalog und Filtern, Aufgabenseite mit
Editor, Ausgabe-/Eingabereiter, Starten/Prüfen, Prüftypen tests/output/
outputNumber, tolerante Ausgabeprüfung, lokaler Lerncoach, optionaler
Gemini-Coach. Für AlgoLab übernommen und an BPE 7 angepasst: neue Dateien
practice.js (17 Aufgaben, 6 Werkstattvorlagen) und practice-check.js
(Ausgabeprüfung, Diagnosen, gestufte Hinweise); Testfälle statt einzelner
Prüfeingabe; Syntaxbaum-Regeln statt Textsuche. Ohne KI-Coach.
Python-Worker um input() mit Eingabezeilen und assert-Testcode erweitert,
versionierte Worker-/Helfer-Adressen. Lernstand practice.solved/drafts.
Prüfstand: 85/85 Tests, Syntax, Diff. Browser: Katalog und Filter, Starten
mit Eingabe-Echo, Fehlversuch (in mnr) mit Meldung, Lösung bestanden und
gespeichert, Tupeltausch abgelehnt, Werkstatt (Vorlage binäre Suche,
IndexError-Erklärung, Endlosschleife nach 5 s gestoppt), Lektionsaufgabe
L2.6 weiterhin bestanden, 375 px ohne Überlauf.
Online-Abnahme 1.3.0 (4f369a5): Version 1.3.0, practice.js/practice-check.js/python-worker.js/python-checks.js Status 200, Aufgabe „Habe ich gewonnen?“ mit Eingabe gestartet und alle 5 Testfälle live bestanden, keine Konsolenfehler.

## 19. Oktober 2026 – KI-Lerncoach (1.4.0)

Bearbeiter: Claude, auf Jakobs Auftrag („KI-Unterstützung für das
Programmieren“, „dasselbe Konzept wie bei PythonLab“). PythonLab-Konzept
(docs/KI_CODEPRUEFUNG_KONZEPT.md), config.js und Worker gelesen.
Erreichbarkeit des Workers pythonlab-ai-feedback geprüft: CORS für
https://jakobsawazki.github.io 204, lokale Adressen 403. Zwei Testanfragen mit
neutralem Beispielcode: beide 502 „Der KI-Dienst konnte gerade keine
Rückmeldung erzeugen“ (< 1 s, also Fehler von Gemini selbst – Schlüssel,
Kontingent oder Modell). Als AI-02 für Jakob eingetragen.
Umgesetzt: config.js, ai-coach.js (Zustimmung/Modus nur sessionStorage,
Sitzungs-ID, Feldfilter, Kürzung, Cache, Fehlertexte), Zustimmungsdialog,
KI-Bereich in Programmieraufgaben, Werkstatt und Lektions-Codeaufgaben,
automatische Anfrage nach Fehlversuch im KI-Modus, eigener Worker
services/ai-coach-worker/ (BPE-7-Prompt, upstreamStatus, Logs) mit Anleitung.
Prüfstand: 92/92 Tests, Syntax, Diff; Browser mit simulierten Antworten:
Dialog, Modus, automatische Anfrage (nur erlaubte Felder), Antwortkarte,
vertiefende Hilfe, 502-Meldung, Zurückziehen, Lektionsknopf.
Online-Abnahme 1.4.0 (27e995d): Version 1.4.0, config.js mit Worker-Adresse geladen, KI-Bereich sichtbar, Zustimmungsdialog öffnet; nach „Abbrechen“ keine Anfrage an den Worker (Resource-Timing 0), keine Konsolenfehler. Zustimmung auf der Live-Seite bewusst nicht erteilt (Freigabe durch Jakob); echte Gemini-Antwort erst nach Behebung von AI-02 prüfbar.

## 20. Oktober 2026 – Struktogramm-Training und Klassenübersicht (1.5.0)

Bearbeiter: Claude, autark. KI-Worker erneut geprüft: weiterhin 502 von
Gemini (20 Versuche über mehrere Stunden), AI-02 bleibt bei Jakob.
- Struktogramm-Labor von PythonLab untersucht (Typen „order“ und Lücken mit
  Auswahl). Für AlgoLab: 9 Aufgaben in practice.js mit Prüffunktion
  checkStructogram (Rückmeldung je Lücke) und orderCorrect (Gruppen in
  beliebiger Reihenfolge); Renderer renderNsd um Lücken erweitert.
- Klassenübersicht: class-overview.js (readFile über engine.readPayload,
  merge, aggregate, toCsv) und Seite #klassenuebersicht.
Prüfstand: 100/100 Tests (neu: tests/structogram-training.test.cjs,
tests/class-overview.test.cjs inkl. manipulierter Datei), Syntax, Diff.
Browser: Lückenaufgabe mit falschem und richtigem Baustein, Ordnen per
Pfeiltasten, Klassenübersicht mit zwei Testdateien und einer fremden Datei,
375 px ohne Überlauf.
Online-Abnahme 1.5.0 (63c59e2): Version 1.5.0, Struktogramm-Training (Tauschen) live gelöst, class-overview.js Status 200, Klassenübersicht und Fußzeilenlink vorhanden, keine Konsolenfehler. KI-Worker am 20.10. erneut HTTP 502.

## 20. Oktober 2026 – Lokale KI im Browser (1.6.0)

Bearbeiter: Claude, autark. Anlass: Die KI-Hilfe war wegen AI-02 (Gemini
502) nicht nutzbar. Lösung ohne Jakobs Zutun: zweite KI-Quelle, die ganz im
Browser läuft.
- ai-local.js: createLocalAi (WebLLM 0.2.85 per dynamischem Import, Modelle
  Qwen2.5 1.5B/0.5B q4f16_1, Fortschritt, Single-Flight-Laden, Fehlertexte für
  fehlendes WebGPU und zu wenig Grafikspeicher, Systemprompt mit den Regeln des
  Workers, JSON-Ausgabe erzwungen, parseAnswer/cleanFeedback, Cache).
- app.js: Quellenwahl (localStorage algolab-ai-source-v1/-model-v1),
  KI-Modus je Sitzung (algolab-ai-auto-v1) für beide Quellen, Laden nur auf
  Knopfdruck, Antwortkarte nennt die Quelle; Lektionsfelder mit eingeklappten
  KI-Einstellungen, die für alle Felder der Seite gemeinsam gelten.
Prüfstand: 103/103 Tests, Syntax, Diff. Browser mit temporärer Testseite und
simulierter WebLLM: Hinweis ohne geladenes Modell, Laden mit Fortschritt über
den KI-Modus, Anfrage (nur Aufgabe, Code, Versuch, Prüfung), vertiefende Hilfe
(700 Token), automatische Anfrage nach fehlgeschlagener Prüfung, Wechsel auf
Gemini mit Zustimmungsdialog, Lektionsfelder (Modellwahl synchron, Laden,
Hinweis, Quellenwechsel). Echte Bibliothek geladen: CreateMLCEngine vorhanden,
beide Modell-IDs im Katalog (1630/945 MB Grafikspeicher). Keine
Konsolenfehler. Testseite wieder entfernt.
Online-Abnahme 1.6.0 (0305995, Actions Build/Deploy erfolgreich): Version 1.6.0, ai-local.js/app.js/design.css Status 200, KI-Bereich mit Quellenwahl, „Lokal im Browser“ als Standard (WebGPU vorhanden), keine Konsolenfehler. Gemini-Worker am 20.10. erneut HTTP 502. Echter Modelltest wartet auf Jakobs Freigabe des Modell-Downloads.

## 20. Oktober 2026 – Lokale KI nach echtem Test (1.7.0)

Bearbeiter: Claude (Seitensitzung, autark). Jakob gab die Modell-Downloads für
den Test frei (Qwen2.5 1.5B, Qwen3.5 2B und 4B in einem Edge-Testprofil im
Scratchpad, danach gelöscht).
- Echter Test 1.6.0 im Browser-Pane: Modell lud (880 MB, 6 min), Anfrage
  scheiterte an json_object ohne Schema; danach DXGI_ERROR_DEVICE_HUNG auf
  der integrierten AMD-Grafik (gcn-5), WebGPU im Pane bis zum App-Neustart
  unbrauchbar. Weitere Tests mit Edge über Playwright, NVIDIA per
  `--force_high_performance_gpu`.
- Prompt-Labor (3 typische Fehler, je Modell mehrere Varianten): kleine
  Modelle unbrauchbar, Qwen3.5 4B mit Ablaufprotokoll und Schema
  ursache→…→strengths 3/3 richtig.
- Umgesetzt: ai-local.js (ein Modell, buildPrompt, Schema, enable_thinking
  false, <think> entfernen, Ursache nur vertiefend, Fehlertexte),
  python-worker.js/python-runner.js (trace), ai-coach.js (formatTrace,
  localReview.trace), app.js (Protokoll bei Bedarf, Eingabe und Bestanden-
  Zähler im Prüfergebnis, Größen- und Grafikhinweis, „Wo es hakt“),
  Worker-Feldfilter.
Prüfstand: 106/106 Tests, Syntax. Edge mit simulierter WebLLM-Bibliothek:
Protokoll mit „Z.9: gefunden = True / Z.11: gefunden = False“ und „(Text)“
bei fehlendem int() im Prompt, „Wo es hakt“ nur vertiefend, keine
Konsolenfehler. Echter Ende-zu-Ende-Test (localhost, Qwen3.5 4B, NVIDIA):
Laden aus Cache 10 s, Hinweis 17 s, vertiefende Hilfe 18 s, Ursache (Zeile 11
überschreibt gefunden) richtig erkannt, keine fertige Lösung.
Online-Abnahme 1.7.0 (0c07ced, Actions Build/Deploy erfolgreich): Version 1.7.0, alle 18 Skripte Status 200, KI-Bereich zeigt „Modell: Qwen3.5 4B · 2,3 GB“, Ablaufprotokoll live mit Pyodide („Z.1: nummer = '1018' (Text)“), keine Konsolenfehler. Der Modelltest lief mit identischem Code auf localhost (Modell-Cache ist je Ursprung getrennt; kein zweiter Download). Edge-Testprofil mit den Modellen danach gelöscht.

## 20. Oktober 2026 – Material aus OneNote „Lernfelder“ (RES-01)

Bearbeiter: Claude, im Auftrag von Jakob (OneNote im internen Browser angemeldet).
Inventur in Jakobs Chrome (nur lesend), Download im internen Browser im
Lesemodus (action=view, Kontextmenü „Speichern unter“; landet als .tmp in
D:\Downloads und wurde sofort mit sprechendem Namen nach
resources/onenote-lernfelder/ verschoben; Dateiart je Download geprüft).
Ergebnis: 31 Dateien, 66 MB, Übersicht in resources/onenote-lernfelder/README.md.
Doppelte Anhänge (Anlage 3 = Prüfungsanforderungen, Operatorenliste v2.2 schon
vorhanden) nur einmal abgelegt. Ausgelassen: Korrekturen, Notenlisten,
Prüflingslisten, Passwortdatei, mündliches Abitur, SQL-Dateien. Projektseiten
aus Kapitel 7 als Markdown abgeschrieben (Themenwahl-Tabelle mit Namen
ausgelassen). Am Notizbuch wurde nichts geändert; ein Fehlklick auf „Kopieren“
legte nur einen Anhang in die Zwischenablage.

## 20. Oktober 2026 – Klausurvorbereitung (1.8.0, EXAM-01)

Bearbeiter: Claude, im Auftrag von Jakob („Optimiere alles entsprechend … Klausurvorbereitung als eigenen Abschnitt“).

**Auswertung:**

- BPE-7-Anteile der Prüfungen 2021–2026 und der Musterprüfung mit kommentiertem Erwartungshorizont, per PDF-Textauszug bzw. gerenderten Seiten. 2025-26 und die Operatorenliste AFB liegen nur als Bild vor; gerendert über eine temporäre pdf.js-Seite und Edge, danach entfernt.
- Kernbefund: Im schriftlichen Abitur wird Programmierung nicht quellcodeorientiert geprüft – Struktogramme, Handsimulation und Datenstrukturen stehen im Zentrum.
- Ergebnis in docs/abitur-bpe7-analyse.md.

**Umsetzung:**

- `exam.js`: Daten, Prüflogik, Simulationen, Notenschlüssel.
- `app.js`: Seiten `#klausur`, `#klausur/<id>`, `#klausur/operatoren`, Prüfungsmodus mit Countdown, Python-Test über den vorhandenen Runner.
- `progress.js`: `state.exam` mit Validierung; `class-overview.js`: Spalte und CSV; Glossar, Einheitenhinweise, CSS.

**Prüfstand:**

- 114/114 Tests.
- Browser über einen Desktop-Tab und Edge-Vollbildschirmfotos (1280 px hell und dunkel, 375 px), ohne Konsolenfehler und ohne horizontales Überlaufen.
- Funktion geprüft: Teilpunkte, Markierungen, Erwartungshorizont mit Selbsteinschätzung, Neuladen, echter Pyodide-Test (findet > statt >= 30), Prüfungsmodus von Start bis Abgabe mit Bilanz, Operatoren-Training, Lernstand, Klassenübersicht mit Testdatei.
Online-Abnahme 1.8.0 (728db1c, Actions Build/Deploy erfolgreich): Version 1.8.0, exam.js/app.js/design.css/progress.js/class-overview.js/icons Status 200, Navigation „Klausurvorbereitung“, vier Karten, Übungsklausur A mit 9 Teilaufgaben, Auswertung live (1.3: 2/2 BE), keine Konsolenfehler.

## 3. November 2026 – StartLab-Inhalte autark fortgesetzt

Codex auf Jakobs Auftrag: START-BEW-02 im primären StartLab-Projekt lokal
abgeschlossen (0.3.0). EP ohne Notenwirkung, aktive Zusammenarbeit/Regeln und
W1EC1-Klassenfassung 2.2 samt Matrix und Übergang konsistent dargestellt;
BS-Schlüssel 17 % = 5,1 ergänzt. 77 Tests, Syntax-/Buildprüfung, bestehender
Browserlauf und neuer gezielter Prüfstand für Desktop/375/320 px, Suche und
Druck bestanden. Zwei A4-Druckseiten gerendert und visuell geprüft.

StartLab Docs/tasks.md, VERIFICATION.md und codex2claude.md halten Stand und
Prüfgrenzen fest. Kein Commit/Push/Deployment. AlgoLab-Anwendung, fremde
Struktogrammdateien, Schülerprofile, Freischaltpunkte und Sicherungsdateien
nicht geändert; technische EP-Migration weiter offen. Kein Kontakt zu Claude
oder Schule. Diese Notiz ersetzt ältere Angaben zur noch offenen Inhaltsarbeit.

## 3. November 2026 – EP statt NAGOLD wie in Excel-Lab (lokal 1.9.0)

Codex auf Jakobs ausdrücklichen Auftrag: aktuelles Excel-Lab gesichtet.
Dort heißt die Tabelle „EP · Erfahrungspunkte“, während Feld nagoldEntries
und Format 1 unverändert bleiben. Diesen kompatiblen Ansatz in AlgoLab
übernommen: Profil, Tabelle, Status-/Importtexte, Beschriftungen, Klassenübersicht,
CSV und KI-Datenschutzhinweis heißen EP. Explizit keine Notenwirkung und keine
Vermischung mit Lernpunkten/Freischaltung. Alte Einträge werden nicht umgerechnet,
Vergaberegeln in diesem Schritt nicht neu gestaltet. Bestehende negative
Korrekturen und historische Einträge bleiben lesbar.

Prüfstand: getrackter Testbestand plus neue EP-Tests 117/117 bestanden.
Vollständiger lokaler Testglob 123 Tests, 120 bestanden, drei Fehler in der
bereits vorhandenen ungetrackten Struktogramm-Arbeit: Arraydeklaration nicht
übersetzt, CPython-Zeilenende CRLF statt LF und leere Ausgabe. Betroffene
Dateien nsd-run.js, nsd-library.js, tests/nsd-run.test.cjs und fremde tools/
nicht geändert. Keine pauschale Aussage eines grünen Gesamt-Testlaufs.

Browser mit fiktiver Altdatei: Profil und Daten unverändert übernommen,
100 Lernpunkte und L1.2-Freischaltung erhalten; neuer EP-Eintrag gespeichert,
JSON tatsächlich heruntergeladen und im neuen Kontext wieder geladen,
Neuladen, Notizen und Codeentwürfe, Klassenübersicht und CSV geprüft.
Ungültige Datei überschreibt den Stand nicht. Desktop 1440 und Mobil 375
visuell geprüft, kein Tabellenüberlauf, keine Seitenfehler oder externen
Requests. Prüfskript/Bilder .tmp/2026-11-03 EP … (ignoriert).

Aufgabenstand und README/Dokumentation aktualisiert. Kein Commit/Push oder
Deployment. Kein Eingriff in Excel-Lab, StartLab oder reale Schülerprofile.

## 3. November 2026 – Ladezeit optimiert (1.9.1, Veröffentlichung vorbereitet)

Codex auf Jakobs Auftrag: Live-Seite in drei frischen Edge-Kontexten geprüft.
Serverantwort 41–59 ms, LCP 388–764 ms; keine dauerhafte GitHub-Latenz in
unseren Messungen. Großes Logo (1.375.568 Bytes trotz 48-Pixel-Anzeige) und
identisches Favicon waren ein unnötiger Download. Neue transparente PNG-
Auslieferungsdateien mit 96/32 Pixeln, responsive WebP-Varianten für Startfoto
und Lernkarte, feste Abmessungen, asynchrone Decodierung und Prioritäten.
Originalbilder unverändert, kleines Logo 13.185 Bytes, Favicon 2.067 Bytes.

Kontrollierter Vergleich auf localhost, je drei frische Kontexte, Cache aus,
150 ms Latenz, 200 kB/s, CPU-Faktor 4: Ressourcen 4,139 → 0,982 MB;
Median load 14,340 → 5,639 s, Median LCP 8,088 → 4,780 s. Simulation,
keine Garantie für reale Netze oder direkte GitHub-Nachhermessung.
117/117 Tests des veröffentlichten Bestands samt EP-Tests bestanden,
Syntax/Diff geprüft. Desktop/Mobil: neue Bilder korrekt gewählt/dekodiert,
Original-Logo nicht geladen, kein Python-/KI-Modell beim Start. Lektions-
Direktlink und EP-Dateirundlauf erneut bestanden. Keine Seitenfehler.

Releasestand umfasst die vorher lokal vorbereiteten EP (Erfahrungspunkte).
Fremde NSD-Dateien, deren Tests und tools/ bleiben ungetrackt und unangetastet;
die drei dortigen Fehler gehören nicht zum veröffentlichten Testbestand.
Nächster Schritt: gezielter Versionscommit, Push und tatsächliche Onlineabnahme.

## 3. November 2026 – 1.9.1 veröffentlicht und online abgenommen

Commit 0f7a9bf gezielt mit EP-Umstellung, kleineren Startbildern und
Kompatibilitätstests gepusht; fremde ungetrackte NSD-/tools-Arbeiten erhalten.
GitHub Actions 41594789176: Build und Pages-Deployment erfolgreich.
Drei frische Edge-Kontexte auf der Live-Seite: erste Antwort 43–167 ms,
LCP 188–716 ms (Median 204 ms), load 147–526 ms, richtige kleinen Bilddateien,
keine Seitenfehler oder fehlgeschlagenen Requests. Profil und Tabelle zeigen
EP · Erfahrungspunkte. Die vorher lokal geprüfte EP-Kompatibilität ist im
veröffentlichten Code enthalten. Keine realen Schülerdaten zum Testen verwendet.

TASKS.md und Dokumentation halten den aktuellen Online-Stand fest. Ältere
Einträge „noch nicht veröffentlicht“ beschreiben den Vorzustand. Keine
Änderungen an StartLab oder Excel-Lab in dieser Veröffentlichungsrunde.

## 3. November 2026 – Stern aus der Bildunterschrift entfernt

Codex auf Jakobs Wunsch: ausschließlich das dekorative Sternsymbol vor
„Verstehen. Ausprobieren. Weiterdenken.“ entfernt. Text bleibt erhalten.
Cachekennung von app.js erneuert. Browserprüfung ohne SVG in der
Bildunterschrift, 117/117 getrackte Tests, Syntax und Diff erfolgreich.
Fremde ungetrackte Arbeiten unverändert. Commit 93ccbce veröffentlicht;
Actions 41595381866 erfolgreich. Anschließend Live-Bildunterschrift im
Browser ohne Stern bestätigt.

## 3. November 2026 – Metallische Toolbar-Icons

UI-02: Auf Jakobs Wunsch vier neue fotorealistische Silber/Titan-Icons mit
blauen Reflexen für Profil, Sonne, Mond und Diskette mit dem eingebauten
Imagegen-Werkzeug erzeugt. Transparente WebP-Auslieferung 96 × 96 px,
Anzeige 28 px (mobil 26), zusammen 15.258 Bytes. Beschriftungen,
Tastaturbedienung und Dialoglogik erhalten. Cachekennungen erneuert.
117/117 Tests sowie Syntax/Diff erfolgreich. Browser 1365/375 px, Hell/Dunkel,
Profil-/Sicherungsdialog und persistenter Darstellungswechsel geprüft; keine
Seitenfehler oder horizontales Überlaufen. Generierungsprompts und Pfade:
docs/toolbar-icons.md. Fremde Arbeiten unverändert. Mit Commit 803cd3b
veröffentlicht; Actions 41596231223 erfolgreich. Anschließend dieselbe
Browserprüfung auf der Live-Seite bei 1365 und 375 px bestanden,
einschließlich Dialogen, Bilddecodierung und gespeichertem Theme.

## 3. November 2026 – Direkte Dateiaktionen

UI-03: Toolbar-Diskette exportiert ohne vorgeschalteten Dialog direkt JSON.
Neuer metallischer Ordner öffnet die Dateiauswahl. Der Sicherungsdialog hat
ebenfalls zwei Icon-Aktionen; der native Dateiinput ist dort verborgen.
Browser bestimmt das Downloadziel, normalerweise Downloads. Importprüfung,
Ersetzungsbestätigung, Fehleranzeige und Kompatibilität bleiben erhalten.
Ordner mit eingebautem Imagegen erzeugt, transparentes 96px-WebP 2758 Bytes.
117/117 Tests, Syntax/Diff und echter Browser-Dateirundlauf auf 1365/375/320px
bestanden: JSON-Download, Dateiauswahl, EP, Fortschritt, Entwürfe, Reload,
ungültiger Import und Abbruch. Keine realen Schülerdaten verwendet.
Keine Änderung fremder ungetrackter Arbeiten. Commit d99d332 veröffentlicht,
Actions 41596699861 erfolgreich. Anschließend derselbe vollständige
Browser-Dateirundlauf online bei 1365/375/320 px bestanden.

## 3. November 2026 – Kompaktes Profilfenster

UI-04: Auf Jakobs Wunsch Profil auf 500px Fensterbreite begrenzt, Kürzel
und Klasse nebeneinander, kürzere Texte, kompakte EP-Karte und Jahresziel.
Dateiaktionen als bestehende Metall-Icons, nativer Dateiinput verborgen.
Scrollleiste verborgen, Overflow bei kleinen Höhen weiterhin per Touch/
Tastatur erreichbar. Keine abgeschnittenen Inhalte durch overflow:hidden.
Profil-/Importlogik und Dateiformat erhalten, Cachekennungen erneuert.
117/117 Tests, Syntax/Diff erfolgreich. Browser 1365×768, 1024×600,
375×667, 320×568 ohne Scrollbedarf auch nach Übernehmen; 640×360 mit
benutzbarem internem Scrollen. Dunkel/Hell visuell geprüft. Profilübernahme,
EP-Tabelle, echter JSON-Download und -Import mit EP/Entwürfen, ungültiger
Import, Schließen und Reload erfolgreich. Fremde ungetrackte Arbeiten
unverändert. Commit 8426424 veröffentlicht; Actions 41597362704 erfolgreich.
Anschließend denselben Browser-Dateirundlauf auf der Live-Seite mit allen
fünf Fenstergrößen bestanden.

## 3. November 2026 – Einstiegsbuttons geordnet

UI-05: Drei Startaktionen in eigene beschriftete Gruppe gefasst. Alle
untereinander mit gleicher Breite (maximal 380px), gleicher Höhe 48px und
10px Abstand; individuelle linke Margins überschrieben. Primäre Lernaktion
bleibt blau hervorgehoben. Cachekennungen erneuert. Browser bei
320/375/768/1024/1365/1920 px: gleiche Kanten und Abmessungen, keine
Überläufe, alle drei Zielseiten erreichbar, keine Seitenfehler. Desktop-/
Mobilansicht visuell geprüft. 117/117 Tests, Syntax/Diff erfolgreich.
Keine Änderungen fremder ungetrackter Arbeiten. Commit d113700 veröffentlicht;
Actions 41597676698 erfolgreich. Anschließend gleiche Abmessungen/Abstände
und alle drei Zielseiten bei denselben sechs Breiten online bestätigt.

## 10. November 2026 – Lernwerkzeuge und Kürzel

UI-06 übernimmt das Prinzip der Textmarker aus Excel-Lab und der Seiten
mit Text und Skizze aus WorkbenchLab. Kürzel werden vor der Formularprüfung
kleingeschrieben. Markierungen für Lerninhalte sind pro Ansicht gespeichert,
mit Textprüfung beim Wiederanzeigen. Das Notizbuch bietet allgemeine und
einheitsspezifische Seiten, Stift und Radierer sowie Rückgängig/Wiederholen.

JSON-Format 1 um optionale Lernwerkzeuge ergänzt, mit geprüftem Import von
Markierungen und Vektorstrichen. Importgrenze wegen zusätzlicher Inhalte auf
8 MB angepasst. Ältere Sicherungen behalten ihre bisherige Struktur. Die
öffentliche Dateiliste enthält das neue Skript.

119 Tests bestanden. Edge-Desktop und emuliertes Mobilgerät mit Großschreibung,
Auswahl vor Öffnen der Palette, Markierung über Absätze, Teilentfernung,
Seitenwechsel, Maus-/Touch-Zeichnung, Radierer, Undo/Redo und echtem
Dateirundlauf in einen frischen Browserkontext geprüft. Commit f82f58f
veröffentlicht, Actions 42778883185 erfolgreich. Derselbe Ablauf danach
auf der öffentlichen Seite mit Desktop und emuliertem Mobilgerät bestanden.

## 10. November 2026 – Datei-Icons aus dem Profil entfernt

UI-07 vereinfacht das Profilfenster. Speichern und Laden sind über Diskette
und Ordner in der Kopfzeile erreichbar. Im Profil schließt der Button unten
rechts den Dialog. 119 Tests und Browser-Dateirundlauf mit Notizbuch und
Textmarkern bestanden. Commit 1066d05 veröffentlicht. Actions 42779188447
erfolgreich. Profil ohne Datei-Icons und Dateirundlauf online bestätigt.

## 10. November 2026 – Tastenkürzel für die Dateisicherung

UI-08 verbindet Alt+S mit dem JSON-Download und Alt+O mit der Dateiauswahl.
Die Kürzel verwenden dieselben Aktionen wie die Icons. Bei einem anderen
offenen Dialog bleiben dessen Tastaturaktionen im Vordergrund. Halten der
Taste löst keine wiederholten Dateiaktionen aus. Tooltips und zugängliche
Tastenkürzel ergänzt. 119 Tests bestanden. Echter Browser-Dateirundlauf,
AltGr im Profil und Wiederholung geprüft. Commit cd74927 veröffentlicht.
Actions 42780031235 erfolgreich. Datei-Rundlauf per Tastatur online bestätigt.

## 10. November 2026 – Sicherungen und künftige Migrationen

DATA-01 prüft die veröffentlichte Historie. Bereits 0.2.0 exportierte
Format 1. Historische 0.2.0-Fixture sichert Fortschritt und EP-Ergänzung
gegen Regressionen ab. Der Dateileser unterscheidet ein neueres Format
von einer ungültigen Datei. Die Formatnummer bleibt bei 1. Der
Migrationsablauf für inkompatible Updates steht in der Dokumentation.

Browser-Dateirundlauf mit synthetischen Daten bestanden. Vorhandenen
Browserstand und JSON aus 0.2.0 übernommen, modernere Datei mit EP,
Fortschritt, Entwürfen, Markern, Notizen und Skizzen erneut exportiert.
Neueres Format vor Bestätigung abgelehnt und unveränderten Stand nach
Reload geprüft. 119 Tests bestanden. Commit 1056674 veröffentlicht.
Actions 42780741004 erfolgreich. Derselbe Rundlauf auf der Live-Seite
bestanden. Die ungetrackte Struktogramm-Erprobung bleibt separat.

## 10. November 2026 – Geführter Einstieg in BPE 7

START-01 zeigt auf der Startseite die nächste Einheit mit Titel und bei der
Wiederaufnahme mit Lernpunkten. Ein gesperrter Direktlink verweist auf die
erste offene Einheit. L1.1 nutzt drei Namenskarten aus der Schulfest-Situation
für zwei Vorhersagen zu FIFO und LIFO. Ein Fehlversuch gibt einen Tipp.
Die Pflichtaufgaben und der manuelle Abschluss stehen direkt hintereinander.

Browserprüfung in Edge bei 1365 px im dunklen und 320 px im hellen Design:
Erstbesuch, gesperrter Direktlink, Tastaturfokus für die Vorübung, falsche
und richtige Vorhersagen, Wiederaufnahme bei 25 Punkten, Abschluss bei
100 Punkten, Wechsel zu L1.2 und Wiederaufnahme nach Neuladen bestanden.
119 versionierte Tests und Syntax-/Diffprüfung bestanden. Im gesamten
lokalen Testlauf traten die drei bekannten Fehler der separaten ungetrackten
NSD-Erprobung erneut auf. Umsetzung und Abnahme erfolgten lokal.

## 10. November 2026 – Erste Python-Ausführung in L1.2

START-02 ergänzt nach dem Arraymodell ein kurzes, veränderbares Programm
mit einer Temperaturliste. Die Lernenden sagen die Ausgabe voraus, ändern
den Index und erklären einen absichtlich ausgelösten Indexfehler. Der
Beispielcode kann wiederhergestellt werden. Übung und Pflichtaufgabe nutzen
denselben Worker mit getrennten Statusmeldungen. Punkte und Entwürfe werden
nur in der Pflichtaufgabe verarbeitet.

Edge mit echtem Pyodide bei 1365 und 320 px geprüft: Tastaturfokus,
Ausgaben 18 und 24, IndexError mit Hinweis, Wiederherstellung, erneute
Ausführung, getrennte Statusmeldungen und 40 Lernpunkte ausschließlich
für die bestandene Pflichtaufgabe. 120 versionierte Tests sowie Syntax
und Diff erfolgreich. Die drei bekannten Fehler der ungetrackten
NSD-Erprobung bleiben separat. Kein Deployment in diesem Schritt.

## 10. November 2026 – Übergänge zu Sortieren und dynamischen Datenstrukturen

START-03 verwendet die Vorhersageübung aus L1.1 als gemeinsamen Aufbau.
L2.1 leitet aus dem bekannten Vertauschen den ersten und zweiten
Sortierdurchlauf ab. L3.1 trennt anhand einer Knotentabelle die
Zeilenreihenfolge von der Reihenfolge der Nachfolger. Ein neuer Anker
ändert, welche Songs erreichbar sind. Die Einführung zum Einfügen und
Löschen nennt das Finden des Vorgängers als Voraussetzung.

Edge bei 1365 und 320 px geprüft: Tastaturfokus, falsche und richtige
Vorhersagen in L1.1, L2.1 und L3.1, Rückblick-Links, gleichbleibender
Lernstand, gesperrte Folgeeinheiten und kein horizontaler Überlauf in
den Übungen. 120 versionierte Tests, Syntaxprüfung und Diffprüfung
bestanden. Kein Deployment in diesem Schritt.

## 10. November 2026 – Fotomotive für alle Lerneinheiten

PHOTO-01 ergänzt 15 mit dem eingebauten ImageGen-Werkzeug erzeugte Motive
zu den bestehenden Lernsituationen. Die vier vorhandenen Motive und
ihre Originaldateien bleiben erhalten. Alle 19 Bilder wurden visuell
gesichtet und erhalten beschreibenden Alternativtext, eine Bildunterschrift
und WebP-Dateien mit 480 und 960 Pixeln Breite. Die größte kleine Variante
hat 30.882 Bytes, die größte große Variante 95.452 Bytes. Die ausgewählten
Originale und Prompts sind in `docs/lesson-images.md` dokumentiert.

Die Browserabnahme öffnet alle 19 Einheiten bei 1365 und 320 Pixeln
und prüft die jeweilige Bilddatei, Beschriftung und Seitendarstellung.
Ein neuer Test sichert die Zuordnung und Verfügbarkeit beider Varianten
für jede ausgearbeitete Einheit. Die Änderungen gehen in Version 1.10.0 ein.

## 10. November 2026 – Version 1.10.0 veröffentlicht und online abgenommen

RELEASE-02 bündelt START-01 bis START-03 und PHOTO-01. Commit `7826661`
auf main gepusht. GitHub Actions 42860267654 hat alle 121 Tests bestanden
und das Pages-Paket veröffentlicht. Edge online bei 1365 und 320 Pixeln:
Erstbesuch und Wiederaufnahme bis L1.2, drei Vorhersageübungen, echte
Python-Vorübung mit anschließend bestandener Pflichtaufgabe, Fotos und
Varianten aller 19 Einheiten sowie zehn weitere Ansichten geprüft.
Der Online-Dateirundlauf hat historische und aktuelle Lernstände
übernommen, unverändert erneut exportiert und neueres Format abgelehnt.
Die Unterrichtserprobung mit J2 INF1 und J2 INF2 bleibt CLASS-01.

## 10. November 2026 – Orientierung und Wiederholung in 1.11.0

LEARN-01 überträgt das Prinzip des Excel-Lab-Organizers auf den Lernpfad.
Jeder Lernfortschritt hat ein greifbares Ziel und ein Praxisbeispiel.
Das Beispiel führt zur Einheit, sobald sie zugänglich ist.
Nach WorkbenchLab ergänzt eine Wiederholungsrunde die Übersicht und den
Lernstand. Sie zieht bis zu fünf bereits richtig beantwortete Fragen,
bevorzugt aus unterschiedlichen Einheiten. Hinweise und Erstversuchszähler
geben Rückmeldung. Lernpunkte und Dateiformat bleiben unverändert.

Lokal bei 1365 und 320 Pixeln in Edge geprüft. 121 versionierte Tests,
JavaScript-Syntax und Diffprüfung bestanden. Der gesamte lokale Glob
enthält weiterhin die drei bekannten Fehler der ungetrackten NSD-Erprobung.
Version 1.11.0 als `78bb964` veröffentlicht. Actions-Lauf 42861654209
mit 121 bestandenen Tests und erfolgreichem Deployment. Der gleiche
Browserlauf bei 1365 und 320 Pixeln ist online bestanden.

## 10. November 2026 – Python-Fehlersuche in 1.12.0

DEBUG-01 ergänzt drei freiwillige Programmieraufgaben für BPE 7.1 bis 7.3.
Die Lernenden reproduzieren einen Indexfehler, verfolgen die Grenzen einer
binären Suche oder prüfen das falsche Ende eines Stapels. Die Aufgaben sind
vom Katalog und von der jeweiligen Einheit erreichbar. Die Prüfung nutzt
den vorhandenen Python-Worker. Entwürfe und gelöste Aufgaben erscheinen
im Programmierstand und in der Sicherung.

121 versionierte Tests, Syntaxprüfung und Diffprüfung bestanden. Der lokale
Gesamtlauf hat die drei bekannten Fehler der ungetrackten NSD-Erprobung
(124/127). Edge bei 1365 und 320 px mit echtem Pyodide geprüft: Fehler
reproduziert, Startcode korrigiert, alle Testfälle bestanden, Entwurf nach
Neuladen erhalten und Format-1-JSON mit gelösten Übungen heruntergeladen.
Der historische JSON-Dateirundlauf war ebenfalls erfolgreich.
Version 1.12.0 als `df67a16` veröffentlicht. Actions-Lauf 42864716782
mit 121 bestandenen Tests und erfolgreichem Deployment. Der gleiche
Browserlauf und der historische Datei-Rundlauf sind online bestanden.

## 10. November 2026 – Gezielt wiederholen in 1.13.0

LEARN-02 bündelt in der Ich-kann-Liste freigeschaltete Einheiten zu
„Noch nicht“ und schlägt passende Übungen vor. Die gezielte Runde zieht
bis zu fünf Fragen aus diesen Einheiten. Sie verteilt die Fragen möglichst
auf mehrere Einheiten und bevorzugt falsche sowie offene Antworten.
Die gemischte Runde verwendet weiterhin bereits gelöste Fragen.

Edge bei 1365 und 320 px lokal geprüft: leere Liste, nur gesperrte
Einheit, zwei Markierungen derselben Einheit, passende Übung,
Fragepriorität und Verteilung, gemischte Runde, Tastaturfokus und
unveränderter Lernstand. Überschrift bricht auf schmalen Bildschirmen um.
121 versionierte Tests und historischer JSON-Dateirundlauf bestanden.
Gesamtlauf lokal 124/127 mit den drei bekannten Fehlern der ungetrackten
NSD-Erprobung.
Version 1.13.0 als `1c52479` veröffentlicht. Actions-Lauf 42865883242
mit 121 bestandenen Tests und erfolgreichem Deployment. Browserlauf bei
1365 und 320 Pixeln und historischer JSON-Dateirundlauf online bestanden.

## 10. November 2026 – Lerninhalte suchen in 1.14.0

FIND-01 verbindet 111 öffentliche Einträge aus Einheiten, Glossar,
Python-Aufgaben, Struktogrammen und Übungsklausuren. Das Ranking bevorzugt
Kürzel, Titel und Synonyme. Suchbegriffe mit Umlauten oder Ersatzschreibweisen
funktionieren. Die Treffer sind nach Art filterbar. Das URL-Fragment erhält
das Stichwort für geteilte Links und die Zurück-Navigation.

Edge bei 1365 und 320 px lokal geprüft: Suchfokus, Kürzelrang, Themen- und
Sonderzeichentreffer, Eingabefehler, Freischaltung und passende Zielseiten.
124 versionierte Tests sowie Syntax und Diff bestanden. Der gesamte lokale
Testlauf meldet 127/130 mit den drei bekannten Fehlern der ungetrackten
NSD-Erprobung.
Version 1.14.0 als `2012a00` veröffentlicht. Actions-Lauf 42866883882
mit 124 bestandenen Tests und erfolgreichem Deployment. Derselbe
Browserlauf bei 1365 und 320 Pixeln ist online bestanden.

## 10. November 2026 – Schreibtischtest im Python-Editor in 1.15.0

TRACE-01 macht den vorhandenen Ablauftrace in Programmieraufgaben und
Python-Werkstatt sichtbar. Das Protokoll zeigt Python-Zeile, Code,
Variablenänderung und gegebenenfalls den Fehler. Es verwendet die
aktuelle Eingabe und wird beim Bearbeiten verworfen. Die Trace-Erfassung
hält Werte je Aufruf getrennt und meldet die innere Fehlerzeile.
Für die KI-Hilfe bleibt das Format aus Zeile und Änderung erhalten.

127 versionierte Tests und Syntax-/Diffprüfung bestanden. Edge bei
1365 und 320 px mit echtem Pyodide geprüft: Indexfehler, rekursive
Aufrufe, Eingabeänderung, reguläre Prüfung, leerer Trace und Stopp.
Der Gesamtlauf lokal meldet 130/133 mit den drei bekannten Fehlern
der ungetrackten NSD-Erprobung.
Version 1.15.0 als `af46f48` veröffentlicht. Actions-Lauf 42868149575
mit 127 bestandenen Tests und erfolgreichem Deployment. Derselbe
Browserlauf mit echtem Pyodide ist online bestanden.

## 21. November 2026 – Fehlgeschlagene Testfälle untersuchen in 1.16.0

TRACE-02 führt die bereits begonnene Arbeit weiter. Jeder fehlgeschlagene
Testfall erhält einen direkten Schreibtischtest mit seiner eigenen Eingabe.
Das Protokoll nennt die Quelle der Eingabe und erhält Tastaturfokus.
Die Codeprüfung arbeitet mit einem Snapshot. Ein Änderungszähler verhindert
die Übernahme eines Ergebnisses nach zwischenzeitlichen Änderungen, auch bei
Rückkehr zum ursprünglichen Text. Codeänderungen entfernen veraltete
Fallbuttons und Feedback. Der KI-Kontext erfasst denselben Code wie sein Trace.

127 versionierte Tests sowie Syntax und Diff bestanden. Chrome bei 1365 und
320 Pixeln mit echtem Pyodide geprüft. Fehlgeschlagenen Testfall geöffnet,
Testeingabe und Fokus geprüft, eigenen Eingabeentwurf erhalten. Auslieferung
eines echten Prüfungsergebnisses verzögert, Code geändert und zurückgesetzt,
Ablehnung des alten Ergebnisses bestätigt. Danach aktuelle Lösung regulär
bestanden. Freie Werkstatt und unveränderter Lernstand durch reine Analyse
geprüft. Veröffentlichung vorbereitet.

Zusätzlich die Rückmeldung beim wiederholten Import korrigiert. Sofort nach
der Dateiauswahl erscheint „Sicherung wird geladen …“, damit eine frühere
Erfolgsmeldung den neuen Import nicht vorzeitig bestätigt. Datei-Rundlauf
mit 0.2.0 sowie Profil, EP, Fortschritt, Entwürfen, Markierungen, Notizen
und Skizzen bestanden. Neuere unbekannte Formate werden weiter vor dem
Ersetzen abgewiesen.

Version 1.16.0 als 54e7640 veröffentlicht. Actions-Lauf 44950300462 mit
erfolgreichen Tests und Deployment. Testfallprüfung bei 1365/320 px mit
echtem Pyodide sowie historischer JSON-Rundlauf online bestanden.
Keine Dateireservierung nach Abschluss.

## 21. November 2026 – Aktuelle Python-Prüfergebnisse in 1.16.1

RUN-01 behebt die Übernahme veralteter Ergebnisse in Python-Aufgaben der
Lerneinheiten und den Tests der Übungsklausuren. Im Browser vor der Korrektur
reproduziert: Ein erfolgreiches Ergebnis für den alten Code vergab Punkte,
obwohl im Editor anderer Code stand. Jeder Editor erhält nun einen
Änderungszähler. Das Ergebnis wird nur beim unveränderten Bearbeitungsstand
übernommen. Das gilt auch bei Rückkehr zum ursprünglichen Text.
Codeänderungen entfernen die bisherigen Prüfkriterien aus der Anzeige.

127 versionierte Tests sowie Syntax und Diff bestanden. Chrome mit echtem
Pyodide bei 1365 und 320 px: Erfolgreiches Ergebnis verzögert, Code geändert,
Abweisung des alten Ergebnisses für Pflicht- und Zusatzaufgabe bestätigt.
Zurückwechseln auf den ursprünglichen Text während einer Prüfung ebenfalls
abgewiesen. Aktuellen Code danach erfolgreich geprüft. Frühere Punkte
bleiben beim weiteren Editieren erhalten, erneutes Prüfen vergibt dieselben
Punkte nicht nochmals. Klausurtests verwerfen veraltete und akzeptieren
aktuelle Ergebnisse. Veröffentlichung vorbereitet.

Historischer JSON-Rundlauf erneut bestanden. Profil, EP, Fortschritt,
Entwürfe, Marker, Notizen und Skizzen sowie Browserstand nach Reload
erhalten. Unbekanntes neueres Dateiformat weiter vor Ersetzen abgewiesen.

Version 1.16.1 als 641de66 veröffentlicht. Actions 44950997123 mit
erfolgreichen Tests und Deployment. Dieselben Browserprüfungen bei
1365/320 px mit echtem Pyodide sowie historischer Datei-Rundlauf online
bestanden. Keine Dateireservierung nach Abschluss.

## 21. November 2026 – Konflikte zwischen Tabs erkennen in 1.17.0

DATA-02 reproduziert den bisherigen Datenverlust mit zwei echten Tabs.
Eine neuere Notiz wurde durch den älteren Tab überschrieben. Vor dem
Speichern wird nun die zuletzt bekannte Browserfassung verglichen.
Abweichungen und externe storage-Ereignisse aktivieren einen Hinweis und
pausieren weitere automatische Schreibvorgänge dieses Tabs. Seine lokale
Fassung bleibt als JSON exportierbar. Der aktuelle Browserstand lässt sich
nach Bestätigung laden. Beschädigte oder entfernte Daten ersetzen den Stand
im Tab nicht. Das Sicherungsformat bleibt bei 1.

Chrome bei 1365/375 px mit zwei Tabs: getrennte Fassungen als echte Downloads,
Abbruch und bestätigtes Laden, Erhalt der Skizze, wieder funktionierende
Speicherung sowie erneuter Konflikt im anderen Tab geprüft. Beschädigte und
entfernte Browserdaten erhalten die lokale Fassung. Unterdrücktes
storage-Ereignis geprüft, der Vergleich vor dem Schreiben greift trotzdem.
Änderungen anderer Speicherschlüssel lösen keinen Lernstandkonflikt aus.
Historischer JSON-Rundlauf mit allen gespeicherten Lerninhalten bestanden.
Veröffentlichung vorbereitet.

127 versionierte Tests sowie Syntax und Diff bestanden. Der zusätzliche
Browserlauf ist unter tests/browser/storage-tabs.cjs mit konfigurierbarem
Playwright-Modul und Browser abgelegt und mit dem vorhandenen Chrome
ausgeführt. Er verwendet eigene Browserkontexte und synthetische Notizen.

Version 1.17.0 als e968504 veröffentlicht. Actions 44951848135 mit
erfolgreichen Tests und Deployment. Der versionierte Browserlauf mit zwei
Tabs bei 1365/375 px sowie historischer JSON-Rundlauf online bestanden.
Keine Dateireservierung nach Abschluss.

## 22. November 2026 – Notizbuch drucken in 1.18.0

NOTE-01 ergänzt die Druckausgabe der ausgewählten Notizbuchseite. Sie übernimmt
Text als Klartext und die Skizze aus der Zeichenfläche. Der Browser bietet
Papier und PDF zur Auswahl. Chrome bei 375 px geprüft. Kurze Notiz mit Skizze
und reine Skizze jeweils auf einer A4-Seite. Lange Testnotiz mit 160 Absätzen
und Skizze auf fünf Seiten vollständig. Alle PDF-Seiten gerendert und
visuell kontrolliert. Druckansicht und Browserstand nach Ausgabe geprüft.
127 versionierte Tests, Syntax, Diff und historischer JSON-Rundlauf
bestanden. Version 1.18.0 als b9a98d3 veröffentlicht. Actions 45029023023
erfolgreich. Derselbe Druck- und JSON-Rundlauf auf der Live-Seite bestanden.

## 1. Dezember 2026 – Ausgabeprüfung in L1.5

L15-01 korrigiert die Prüfung der neuen Startaufstellung. Die Länge der
beiden dekorativen Bindestrichlinien ist frei. Überschrift, Spielernamen
und Reihenfolge zählen weiterhin. Die Testvariante mit 20 Bindestrichen
scheiterte vorher am letzten Kriterium und erfüllt jetzt alle fünf. Eine
falsch ausgegebene Reihenfolge bleibt offen. Alle 128 versionierten Tests
bestanden. Version 1.18.1 als 2c075d3 veröffentlicht (Actions 46601692252).
Im Browser alle fünf Kriterien, 35 Punkte und gespeicherten Kapitelabschluss
auch nach Neuladen bestätigt.
