(function (root) {
  "use strict";
  const unit = (id, title, description, sourceRefs, goals) => ({ id, title, description, sourceRefs, goals, points: 100, ready: false, tasks: [] });
  const lessonPhoto = (name, alt, caption) => ({
    src: `assets/${name}-960.webp`,
    small: `assets/${name}-480.webp`,
    alt,
    caption
  });
  const modules = [
    { id: "L1", number: "01", title: "Daten organisieren", subtitle: "Datenstrukturen kennenlernen und Arrays mit Python nutzen.", plan: "BPE7.1", color: "mint", units: [
      unit("L1.1", "Datenstrukturen kennenlernen", "Welche Struktur passt zu welcher Situation?", ["L1_1"], ["Den Begriff Datenstruktur erklären", "Array, verkettete Liste, Stapel, Warteschlange und Baum unterscheiden", "Eine passende Datenstruktur begründet auswählen"]),
      unit("L1.2", "Arrays und Index verstehen", "Werte geordnet speichern und auf einzelne Plätze zugreifen.", ["L1_2"], ["Ein eindimensionales Array anlegen und initialisieren", "Index und Länge unterscheiden", "Elemente lesen und verändern"]),
      unit("L1.3", "Arrays durchlaufen", "Mit einer Schleife alle Elemente erreichen.", ["L1_3.1.1", "L1_3.1.2"], ["Indexzugriff und Schleifenzugriff verbinden", "Arrayelemente systematisch ausgeben"]),
      unit("L1.4", "Arrays auswerten", "Minimum, Maximum und Durchschnitt selbst ermitteln.", ["L1_3.2", "L1_3.3"], ["Algorithmen zur Auswertung entwerfen", "Zwischenergebnisse mit einem Schreibtischtest überprüfen"]),
      unit("L1.5", "Elemente vertauschen", "Zwei Plätze tauschen, ohne einen Wert zu verlieren.", ["L1_3.4"], ["Arrayelemente über ihre Indizes tauschen", "Die Rolle einer Hilfsvariablen erklären"]),
      unit("L1.6", "Elemente einfügen", "Ein neues Element an der richtigen Stelle einordnen.", ["L1_3.5"], ["Ein Element an einer bestimmten Position einfügen", "Veränderungen von Indizes und Länge nachvollziehen"]),
      unit("L1.7", "Elemente entfernen", "Ein Element löschen und die veränderte Reihenfolge prüfen.", ["L1_3.6", "L1_4.1"], ["Ein Element an einer bestimmten Position entfernen", "Ein Arrayprogramm im Schreibtischtest nachvollziehen"])
    ] },
    { id: "L2", number: "02", title: "Sortieren und Suchen", subtitle: "Verfahren nachvollziehen, selbst programmieren und überprüfen.", plan: "BPE7.2", color: "gold", units: [
      unit("L2.1", "Algorithmen verstehen", "Aus einer Idee wird eine eindeutige Folge von Schritten.", ["L2_1"], ["Algorithmusbegriff und Eigenschaften erläutern", "Einen Algorithmus formulieren"]),
      unit("L2.2", "Bubble Sort", "Benachbarte Werte vergleichen und schrittweise sortieren.", ["L2_2.1.1", "L2_2.1.2", "L2_2.1.3"], ["Bubble-Phasen nachvollziehen", "Bubble Sort selbst implementieren"]),
      unit("L2.3", "Selection Sort", "Den passenden Wert auswählen und an seine Position setzen.", ["L2_2.2.1", "L2_2.2.2", "L2_2.2.3"], ["Selection Sort erläutern", "Aufsteigend und absteigend sortieren"]),
      unit("L2.4", "Sortierverfahren überprüfen", "Abläufe vergleichen und Fehler mit Testdaten finden.", ["L2_2.3.1", "L2_2.3.2", "L2_2.3.3"], ["Sortierverfahren auf Probleme anwenden", "Korrektheit mit geeigneten Testfällen prüfen"]),
      unit("L2.5", "Lineare Suche", "Element für Element nach einem Wert suchen.", ["L2_3.1.1", "L2_3.1.2", "L2_3.1.3"], ["Lineare Suche nachvollziehen und implementieren", "Gefunden und nicht gefunden unterscheiden"]),
      unit("L2.6", "Binäre Suche", "In sortierten Daten den Suchbereich immer weiter halbieren.", ["L2_3.2.1", "L2_3.2.2"], ["Die Voraussetzung sortierter Daten erklären", "Binäre Suche implementieren"]),
      unit("L2.7", "Suchverfahren überprüfen", "Suchwege vergleichen und Randfälle testen.", ["L2_3.3.1", "L2_3.3.2"], ["Suchverfahren begründet auswählen", "Randpositionen und erfolglose Suche testen"]),
      unit("L2.8", "Algorithmen anwenden", "Suchen und Verändern zu einer eigenen Lösung verbinden.", ["L2_3.4", "L2_3.5", "L2_3.6", "L2_4.1", "L2_4.2"], ["Algorithmen auf neue Aufgaben übertragen", "Die eigene Lösung erklären und überprüfen"])
    ] },
    { id: "L3", number: "03", title: "Dynamische Datenstrukturen", subtitle: "Verbindungen, Reihenfolgen und Hierarchien modellieren.", plan: "BPE7.3", color: "violet", units: [
      unit("L3.1", "Verkettete Listen", "Knoten verbinden und Verbindungen gezielt verändern.", ["L3_1.1", "L3_1.2"], ["Anker, Knoten, Daten und Zeiger beschreiben", "Einfügen und Löschen modellieren"]),
      unit("L3.2", "Stapelspeicher", "Was zuletzt hineinkommt, kommt zuerst wieder heraus.", ["L3_2.1", "L3_2.2"], ["Das LIFO-Prinzip erklären", "push und pop anwenden und modellieren"]),
      unit("L3.3", "Warteschlangen", "Was zuerst hineinkommt, kommt zuerst wieder heraus.", ["L3_3.1", "L3_3.2"], ["Das FIFO-Prinzip erklären", "enqueue und dequeue anwenden und modellieren"]),
      unit("L3.4", "Bäume und Binärbäume", "Hierarchien aufbauen und ihre Eigenschaften untersuchen.", ["L3_4.1", "L3_4.2"], ["Wurzel, Knoten und Beziehungen beschreiben", "Geordnet, voll und vollständig unterscheiden", "Bäume situationsgerecht modellieren"])
    ] }
  ];
  modules[0].overview = {
    outcome: "Du speicherst Daten in Arrays und kannst einzelne Werte lesen, ändern oder die ganze Liste auswerten.",
    exampleUnit: "L1.2",
    example: "Beim Schulturnier korrigierst du die Punkte eines Teams und ergänzt ein neu angemeldetes Team."
  };
  modules[1].overview = {
    outcome: "Du sortierst und durchsuchst Listen. Du kannst erklären, wann ein Verfahren passt und mit welchen Daten du es prüfst.",
    exampleUnit: "L2.6",
    example: "Bei der Tombola findest du ein Gewinnlos in einer sortierten Liste, indem du den Suchbereich immer wieder halbierst."
  };
  modules[2].overview = {
    outcome: "Du modellierst Verweise, Stapel, Warteschlangen und Bäume und entscheidest, welche Struktur zur Aufgabe passt.",
    exampleUnit: "L3.1",
    example: "Für die Schulparty fügst du einen Wunschsong in die Wiedergabeliste ein, indem du zwei Verweise anpasst."
  };
  const first = modules[0].units[0];
  first.ready = true;
  first.intro = "Eine Datenstruktur beschreibt, wie Daten organisiert sind und wie du mit ihnen arbeiten kannst. Die passende Struktur hängt davon ab, was dein Programm tun soll.";
  first.examples = [
    { title: "Array", text: "Ein Arraymodell ordnet Werte in nummerierten Feldern an. Über den Index greifst du auf ein bestimmtes Feld zu. In unseren Python-Aufgaben verwenden wir Listen als Umsetzungshilfe; Python-Listen können ihre Länge verändern." },
    { title: "Verkettete Liste", text: "Knoten speichern Daten und eine Verbindung zum nächsten Knoten. Beim Einfügen und Löschen werden diese Verbindungen angepasst. Das ist ein anderes Modell als die eingebaute Python-Liste." },
    { title: "Stapelspeicher · Stack", text: "Du legst ein Element oben auf den Stapel und nimmst es dort wieder herunter. Das zuletzt eingefügte Element kommt zuerst heraus: Last In, First Out (LIFO)." },
    { title: "Warteschlange · Queue", text: "Neue Elemente kommen hinten dazu. Vorne wird das Element entnommen, das am längsten wartet: First In, First Out (FIFO)." },
    { title: "Baum", text: "Ein Baum bildet eine Hierarchie ab. Die Wurzel steht am Anfang; darunter verbinden sich Elternknoten mit ihren Kindknoten. So lässt sich zum Beispiel eine Abteilungsstruktur darstellen." }
  ];
  first.tasks = [
    { id: "struktur", points: 25, prompt: "Was beschreibt eine Datenstruktur?", options: ["Wie Daten organisiert sind und welche Zugriffe und Operationen vorgesehen sind.", "Wie schnell ein Computer arbeitet.", "Welche Farben ein Programm verwendet."], correct: 0, hint: "Denke an die Anordnung von Daten und daran, wie du auf sie zugreifen kannst." },
    { id: "stapel", points: 25, prompt: "Du machst immer die zuletzt ausgeführte Aktion rückgängig. Welches Modell passt dazu?", options: ["Warteschlange", "Stapelspeicher", "Baum"], correct: 1, hint: "Die letzte Aktion muss zuerst wieder herauskommen. Welches Prinzip beschreibt das?" },
    { id: "queue", points: 25, prompt: "Druckaufträge sollen in der Reihenfolge ihres Eingangs bearbeitet werden. Welche Datenstruktur passt?", options: ["Baum", "Stapelspeicher", "Warteschlange"], correct: 2, hint: "Der älteste Auftrag wird zuerst bearbeitet. Denke an FIFO." },
    { id: "baum", points: 25, prompt: "Eine Firma besteht aus einer Leitung, Abteilungen und untergeordneten Teams. Welches Modell bildet diese Beziehungen ab?", options: ["Baum", "Stapelspeicher", "Eine einzelne Zahl"], correct: 0, hint: "Gesucht ist eine Struktur, die über- und untergeordnete Ebenen sichtbar macht." }
  ];
  first.readTitle = "Wie organisieren wir Daten?";
  first.checkTitle = "Welche Struktur passt?";
  first.predictionLab = {
    title: "Welche Karte kommt zuerst heraus?",
    intro: "Beim Schulfest kommen drei Namenskarten nacheinander an. Die Nummern zeigen die Reihenfolge. Wähle für jede Situation eine Karte.",
    cards: { label: "Ankunftsreihenfolge", items: ["1. Mia", "2. Sam", "3. Lea"] },
    choices: ["Mia", "Sam", "Lea"],
    cases: [
      {
        id: "queue",
        prompt: "Warteschlange: Wer ist am Einlass zuerst dran?",
        correct: 0,
        hint: "Schau auf die Ankunftsreihenfolge. Wer wartet schon am längsten?",
        explanation: "Mia kam zuerst an. Wer zuerst ankommt, ist zuerst dran (FIFO)."
      },
      {
        id: "stack",
        prompt: "Stapel: Welche Karte nimmst du zuerst herunter?",
        correct: 2,
        hint: "Jede neue Karte kommt oben auf den Stapel. Welche wurde zuletzt aufgelegt?",
        explanation: "Leas Karte liegt oben. Was zuletzt dazukommt, kommt zuerst wieder heraus (LIFO)."
      }
    ]
  };
  first.reflections = [
    { id: "definition", title: "Deine Definition", prompt: "Erkläre in einem eigenen Satz, was eine Datenstruktur beschreibt. Nenne dabei auch den Zugriff auf die Daten.", criteria: "Deine Erklärung nennt die Organisation von Daten und passende Zugriffe oder Operationen." },
    { id: "merkmale", title: "Die fünf Modelle vergleichen", prompt: "Notiere für Array, verkettete Liste, Stapel, Warteschlange und Baum jeweils: Wie sind die Daten angeordnet und wie greifst du auf sie zu?", criteria: "Array: Indexzugriff. Verkettete Liste: Verweisen folgen. Stapel: oben, LIFO. Warteschlange: hinten einfügen, vorne entnehmen, FIFO. Baum: Eltern-Kind-Beziehungen." },
    { id: "auswahl", title: "Eine Entscheidung begründen", prompt: "Wähle je ein Modell für sechs geordnete Messwerte, den Rückgängig-Verlauf eines Editors, eine faire Warteliste und einen Turnierplan. Begründe deine Wahl mit einer Operation. Was verändert sich, wenn du häufig mitten in einer Messreihe Elemente einfügst?", criteria: "Begründe mit Indexzugriff, LIFO, FIFO oder Hierarchie. Für häufige Einfügungen kannst du eine verkettete Liste diskutieren; eine dynamische Python-Liste ist ebenfalls veränderbar. Länge allein entscheidet nicht über das passende Modell." }
  ];
  const arrays = modules[0].units[1];
  arrays.ready = true;
  arrays.goals.push("Werte mit append ergänzen und die Länge mit len ermitteln");
  arrays.readTitle = "Ein Wert hat eine Adresse";
  arrays.checkTitle = "Index, Länge und Veränderung prüfen";
  arrays.intro = "Du speicherst die Punkte von vier Teams: 12, 8, 15 und 9. Statt vier einzelner Variablen nutzt du eine geordnete Folge. Jedes Feld hat einen Index. In Python beginnt der Index bei 0: Das erste Feld ist punkte[0], das vierte punkte[3].";
  arrays.examples = [
    { title: "Anlegen und initialisieren", text: "punkte = [12, 8, 15, 9] legt eine Python-Liste an und füllt sie mit vier Werten. Das Arraymodell beschreibt nummerierte Felder; unsere Python-Liste setzt dieses Modell für die Übungen um. Ein klassisches statisches Array hat eine feste Größe und einen einheitlichen Elementtyp. Python-Listen können wachsen und verschiedene Typen speichern; hier verwenden wir bewusst nur ganze Zahlen.", code: "punkte = [12, 8, 15, 9]\nprint(punkte)" },
    { title: "Index und Länge unterscheiden", text: "len(punkte) ergibt 4. Die gültigen nichtnegativen Indizes sind 0, 1, 2 und 3. Der letzte dieser Indizes ist also len(punkte) - 1. punkte[4] liegt außerhalb dieser Liste und verursacht einen IndexError. Python unterstützt zusätzlich negative Indizes; in dieser Einheit üben wir zunächst die Indizes ab 0.", code: "print(len(punkte))  # 4 Elemente\nprint(punkte[0])    # 12\nprint(punkte[3])    # 9" },
    { title: "Ein Feld verändern", text: "punkte[1] = 11 ersetzt den Wert im zweiten Feld. Die Länge bleibt 4. Eine Zuweisung liest zuerst die rechte Seite und schreibt danach das Ergebnis in das Feld links.", code: "punkte[1] = 11\nprint(punkte)  # [12, 11, 15, 9]" },
    { title: "Am Ende ergänzen", text: "punkte.append(7) fügt einen Wert am Ende an. Die Python-Liste hat danach fünf Elemente; der neue Wert liegt am Index 4. Das ist eine Größenänderung und keine reine Änderung eines bestehenden Feldes.", code: "punkte.append(7)\nprint(len(punkte))  # 5\nprint(punkte[4])    # 7" }
  ];
  arrays.explorer = true;
  arrays.help = { href: "https://jakobsawazki.github.io/PythonLab/#lesson/listen", label: "Python-Grundlagen zu Listen auffrischen" };
  arrays.pythonWarmup = {
    starter: "temperaturen = [18, 21, 24]\nprint(temperaturen[0])"
  };
  arrays.trace = [
    { code: "punkte = [12, 8, 15, 9]", values: [12, 8, 15, 9], why: "Vier Werte werden angelegt. Die Indizes sind 0 bis 3." },
    { code: "punkte[1] = punkte[2]", values: [12, 15, 15, 9], why: "Der Wert 15 von Index 2 wird in das Feld am Index 1 kopiert. Index 2 bleibt unverändert." },
    { code: "punkte[3] = punkte[3] + 2", values: [12, 15, 15, 11], why: "Zuerst wird 9 + 2 berechnet, dann wird 11 am Index 3 gespeichert." },
    { code: "punkte.append(6)", values: [12, 15, 15, 11, 6], why: "Ein neues Feld kommt am Ende dazu. Die Länge wächst auf 5." },
    { code: "i = 2; punkte[i] = i", values: [12, 15, 2, 11, 6], why: "i hat den Wert 2. Deshalb wird der Wert 2 im Feld mit dem Index 2 gespeichert." }
  ];
  arrays.tasks = [
    { id: "index", points: 20, prompt: "werte = [6, 14, 3, 10]: Welchen Wert liefert werte[2]?", options: ["14", "3", "10"], correct: 1, hint: "Zähle die Indizes ab 0: 0 → 6, 1 → 14, 2 → …" },
    { id: "laenge", points: 20, prompt: "Eine Liste hat fünf Elemente. Welcher nichtnegative Index gehört zum letzten Element?", options: ["5", "6", "4"], correct: 2, hint: "Der erste Index ist 0. Der letzte nichtnegative Index ist Länge minus 1." },
    { id: "kopieren", points: 20, prompt: "a = [4, 7, 2]; a[0] = a[2]; a.append(9). Wie sieht a danach aus?", options: ["[2, 7, 2, 9]", "[2, 7, 9]", "[4, 7, 9, 2]"], correct: 0, hint: "Die Zuweisung kopiert den Wert von Index 2 nach Index 0. append ergänzt hinten, ohne andere Werte zu entfernen." },
    { id: "teamcode", type: "code", points: 40, correct: true, options: [], title: "Teamwerte selbst verwalten", prompt: "Lege punkte mit [12, 8, 15, 9] an. Speichere den ersten Wert in erster. Ändere danach den Wert am Index 1 auf 11. Ergänze 7 am Ende mit append. Speichere die Länge in anzahl. Gib punkte, erster und anzahl mit jeweils einem print aus.", starter: "# 1. Lege die Liste punkte an.\n\n# 2. Lies den ersten Wert in die Variable erster.\n\n# 3. Ändere Index 1 auf 11 und ergänze 7 am Ende.\n\n# 4. Speichere die Länge in anzahl und gib die Ergebnisse aus.\n", hint: "Nutze eckige Klammern zum Anlegen und für den Indexzugriff, append zum Ergänzen und len für die Länge. Du kannst die Beispiele oben öffnen.", checks: [
      { expression: "isinstance(globals().get('punkte'), list) and punkte == [12, 11, 15, 9, 7]", message: "punkte enthält nach Änderung und Ergänzung [12, 11, 15, 9, 7]." },
      { expression: "globals().get('erster') == 12", message: "erster speichert den ursprünglichen Wert am Index 0." },
      { expression: "globals().get('anzahl') == 5", message: "anzahl enthält die mit len ermittelte Länge 5." },
      { expression: "any(isinstance(n, __import__('ast').Call) and isinstance(n.func, __import__('ast').Attribute) and n.func.attr == 'append' for n in __import__('ast').walk(__import__('ast').parse(__algolab_source__)))", message: "Dein Programm ergänzt einen Wert mit append." },
      { expression: "any(isinstance(n, __import__('ast').Call) and isinstance(n.func, __import__('ast').Name) and n.func.id == 'len' for n in __import__('ast').walk(__import__('ast').parse(__algolab_source__)))", message: "Dein Programm ermittelt eine Länge mit len." },
      { expression: "any(isinstance(n, __import__('ast').Subscript) and isinstance(n.ctx, __import__('ast').Load) for n in __import__('ast').walk(__import__('ast').parse(__algolab_source__))) and any(isinstance(n, __import__('ast').Subscript) and isinstance(n.ctx, __import__('ast').Store) for n in __import__('ast').walk(__import__('ast').parse(__algolab_source__)))", message: "Dein Programm liest und verändert Felder über einen Index." },
      { expression: "__algolab_output__.splitlines() == ['[12, 11, 15, 9, 7]', '12', '5']", message: "Die Ausgabe zeigt die Liste, den ersten Wert und die Länge jeweils in einer eigenen Zeile." }
    ] }
  ];
  first.situation = { title: "Ordnung für euer Schulfest", text: "Euer Team organisiert ein Schulfest. Ihr braucht eine Warteliste für Helfer, eine Übersicht der Angebote und einen Weg, Änderungen rückgängig zu machen. Welche Datenstruktur unterstützt jeweils die Operation, die ihr braucht? Begründe deine Entscheidung, statt nur den Namen zu nennen." };
  arrays.situation = { title: "Die Punkte eures Schulturniers", text: "Vier Teams treten beim Schulfest gegeneinander an. Du verwaltest ihre Punkte. Ein Ergebnis wird korrigiert und ein fünftes Team kommt dazu. Deine Aufgabe: Ändere gezielt die Liste und zeige zuverlässig den aktuellen Stand an." };
  first.image = lessonPhoto("l1-1-datenstrukturen", "Drei Schüler ordnen Planungskarten, Bausteine und ein Knotenmodell für ein Schulfest.", "Welche Ordnung hilft eurem Team bei seiner Aufgabe?");
  arrays.image = lessonPhoto("l1-2-arrays", "Zwei Schüler organisieren ein Schulturnier und arbeiten mit Laptop und geordneten Punktebausteinen.", "Ein Feld pro Team. So behältst du die Turnierpunkte im Blick.");
  const loops = modules[0].units[2];
  loops.ready = true;
  loops.goals.push("Eine Platzierung ab 1 in einen Index ab 0 umrechnen", "Ausgabefunktionen für wechselnde Listen schreiben", "Startaufstellung und Ersatzspieler zu einem Kader verbinden");
  loops.readTitle = "Einmal beschreiben, alle Felder erreichen";
  loops.checkTitle = "Deine Turnieranzeige programmieren";
  loops.intro = "Beim Schulturnier soll niemand auf der Mannschaftsliste fehlen. Eine Schleife führt dieselbe Anweisung für jedes Element aus. Mit for i in range(len(namen)) nimmt i nacheinander alle gültigen nichtnegativen Indizes an. In der eingerückten Zeile liest du namen[i].";
  loops.examples = [
    { title: "range endet vor der Grenze", text: "range(3) liefert 0, 1 und 2. Bei einer Liste mit drei Namen sind das genau die gültigen Indizes. range(len(namen) + 1) würde zusätzlich den ungültigen Index 3 erreichen. Eine leere Liste hat Länge 0: range(0) führt zu keinem Schleifendurchlauf.", code: 'namen = ["Mila", "Jonas", "Sam"]\nfor i in range(len(namen)):\n    print(namen[i])' },
    { title: "Einrücken bestimmt den Schleifenkörper", text: "Nach dem Doppelpunkt gehören die eingerückten Anweisungen zur Schleife. print(namen[i]) wird für jeden Index ausgeführt. Eine nicht eingerückte Anweisung nach der Schleife läuft einmal. Nutze vier Leerzeichen pro Einrückung.", code: 'for i in range(len(namen)):\n    print(i, namen[i])\nprint("Alle Namen angezeigt")' },
    { title: "Position und Index verbinden", text: "Menschen zählen Plätze meist ab 1; Listenindizes beginnen hier bei 0. Platz 2 gehört deshalb zu Index 1. Eine Funktion erhält die Liste und den Platz als Parameter. return gibt den gefundenen Namen an die aufrufende Stelle zurück. Unsere Pflichtaufgabe setzt einen gültigen Platz voraus: 1 bis len(platzierungen).", code: 'def name_auf_platz(platzierungen, platz):\n    return platzierungen[platz - 1]\n\nprint(name_auf_platz(["Mila", "Jonas", "Sam"], 2))' },
    { title: "Struktogramm: alle Elemente ausgeben", text: "So sieht der Schleifendurchlauf als Struktogramm aus. Die zählergesteuerte Schleife beginnt bei 0 und läuft, solange i kleiner als die Anzahl der Elemente ist.", nsd: { title: "zeige_liste(namen)", blocks: [{ loop: "Wiederhole von i = 0 solange i < Anzahl der Elemente des Arrays namen, Schrittweite 1", body: [{ s: "Ausgabe: namen[i] + Zeilenumbruch" }] }] } },
    { title: "Eine Ausgabefunktion mehrfach verwenden", text: "Die Funktion zeige_liste erhält eine Liste als Parameter. Du kannst sie für Startaufstellung, Ersatzspieler und Gesamtkader wiederverwenden. namen ist bei jedem Aufruf die übergebene Liste. Die Einrückung unter def und for zeigt, welche Anweisungen zusammengehören.", code: 'def zeige_liste(namen):\n    for i in range(len(namen)):\n        print(namen[i])\n\nstart = ["Mila", "Jonas"]\nersatz = ["Sam"]\nzeige_liste(start)\nzeige_liste(ersatz)\nzeige_liste(start + ersatz)' },
    { title: "Direkter Zugriff auf Werte als Alternative", text: "Wenn du nur die Werte brauchst, kannst du direkt über die Liste laufen: for name in namen. name ist dann ein Wert, kein Index. In der Pflichtaufgabe verwenden wir bewusst range und Indexzugriff, um das Arraymodell zu üben. Verändere die Länge der Liste nicht während dieses Durchlaufs.", code: 'for name in namen:\n    print(name)' }
  ];
  loops.loopExplorer = true;
  loops.help = { text: "Brauchst du eine Wiederholung zu Schleifen, Parametern oder return? Öffne die passende PythonLab-Lektion und kehre danach zu dieser Einheit zurück.", links: [
    { href: "https://jakobsawazki.github.io/PythonLab/#lesson/for", label: "for und range wiederholen" },
    { href: "https://jakobsawazki.github.io/PythonLab/#lesson/funktionen-parameter", label: "Funktionsparameter wiederholen" },
    { href: "https://jakobsawazki.github.io/PythonLab/#lesson/funktionen-rueckgabe", label: "Rückgabewerte mit return wiederholen" }
  ] };
  loops.reflections = [
    { id: "schleifentest", title: "Dein Schreibtischtest", prompt: 'Für namen = ["Mila", "Jonas", "Sam"]: Notiere vor dem Ausprobieren für jeden Durchlauf i, namen[i] und die neue Ausgabezeile. Erkläre danach, warum i = 3 nicht mehr vorkommt und was bei einer leeren Liste passiert.', criteria: "Durchläufe: 0 → Mila, 1 → Jonas, 2 → Sam. range stoppt vor len(namen) = 3. Für eine leere Liste gibt es keinen Durchlauf und keine Ausgabezeile." },
    { id: "transfer", title: "Eigene Erweiterung: Drei Ansichten", prompt: "Entwirf auf Papier oder in deinem Python-Editor die Funktionen zeige_startaufstellung(), zeige_ersatzspieler() und zeige_kader(). Sie sollen zeige_liste mit der passenden Liste aufrufen. Ergänze Überschriften. Beschreibe, welche Eingabe eine spätere Menüauswahl benötigen würde. Zusatz: Wie prüfst du einen Platz, bevor du auf das Feld zugreifst?", criteria: "Startansicht nutzt start, Ersatzansicht ersatz, Kaderansicht start + ersatz. Überschriften kommen vor dem Funktionsaufruf. Eine Menüauswahl benötigt z. B. eine Zahl von 1 bis 3. Gültige Plätze erfüllen 1 <= platz <= len(platzierungen); Platz 0 ist kein erster Platz, denn Index -1 hätte in Python eine andere Bedeutung." }
  ];
  loops.situation = { title: "Alle auf dem Spielfeld im Blick", text: "Euer Schulteam organisiert ein Volleyballturnier. Am Infotisch soll eine Anzeige einzelne Platzierungen und vollständige Mannschaftslisten zeigen. Du programmierst zwei wiederverwendbare Funktionen. Sie sollen auch funktionieren, wenn eine andere Mannschaft antritt oder die Ersatzbank leer ist." };
  loops.image = lessonPhoto("l1-3-arrays-durchlaufen", "Drei Schüler bereiten am Laptop neben einer Sporthalle eine Volleyball-Mannschaftsliste vor und prüfen eine Reihe blauer Spielermarken.", "Wie stellst du sicher, dass beim Durchlaufen kein Name fehlt?");
  loops.tasks = [
    { id: "grenze", points: 20, prompt: "namen hat vier Elemente. Welche Werte nimmt i bei for i in range(len(namen)) an?", options: ["1, 2, 3, 4", "0, 1, 2, 3", "0, 1, 2, 3, 4"], correct: 1, hint: "range startet bei 0 und stoppt vor der Grenze. Bei Länge 4 endet der letzte Index bei 3." },
    { id: "leer", points: 20, prompt: "namen = []. Wie oft läuft print(namen[i]) im Körper von for i in range(len(namen))?", options: ["Keinmal", "Einmal mit i = 0", "Unendlich oft"], correct: 0, hint: "len([]) ergibt 0. range(0) enthält keinen Index, also gibt es keinen Schleifendurchlauf." },
    { id: "platzcode", type: "code", points: 20, correct: true, options: [], title: "Eine Platzierung zuverlässig abrufen", prompt: 'Schreibe name_auf_platz(platzierungen, platz). Die Funktion soll den Namen auf dem angegebenen Platz mit return zurückgeben. Plätze zählen ab 1. Die drei print-Aufrufe sind bereits vorhanden; lasse sie stehen. Sie müssen Jonas, Mila und Sam ausgeben. Wir prüfen zusätzlich andere Listen. Du darfst einen gültigen Platz voraussetzen.', starter: 'def name_auf_platz(platzierungen, platz):\n    # Übersetze den Platz in einen Index und gib den Namen zurück.\n    pass\n\nplatzierungen = ["Mila", "Jonas", "Sam"]\nprint(name_auf_platz(platzierungen, 2))\nprint(name_auf_platz(platzierungen, 1))\nprint(name_auf_platz(platzierungen, 3))\n', hint: "Der passende Index ist platz - 1. Mit return platzierungen[...] gibst du den Namen zurück; print allein ersetzt return nicht.", checks: [
      { expression: "callable(globals().get('name_auf_platz')) and name_auf_platz(['Mila', 'Jonas', 'Sam'], 2) == 'Jonas'", message: "Platz 2 liefert den Namen vom Index 1 zurück." },
      { expression: "name_auf_platz(['Ada', 'Bo', 'Cem', 'Dina'], 1) == 'Ada' and name_auf_platz(['Ada', 'Bo', 'Cem', 'Dina'], 4) == 'Dina' and name_auf_platz(['Nur ein Name'], 1) == 'Nur ein Name'", message: "Die Funktion funktioniert auch am Anfang, am Ende und bei einer Liste mit einem Namen." },
      { expression: "any(isinstance(n, __import__('ast').Subscript) and isinstance(n.ctx, __import__('ast').Load) for n in __import__('ast').walk(__import__('ast').parse(__algolab_source__)))", message: "Dein Programm liest einen Namen über den Indexzugriff." },
      { expression: "__algolab_output__.splitlines() == ['Jonas', 'Mila', 'Sam']", message: "Die drei vorgegebenen Aufrufe geben Jonas, Mila und Sam aus." }
    ] },
    { id: "kadercode", type: "code", points: 40, correct: true, options: [], title: "Die komplette Mannschaft anzeigen", prompt: 'Schreibe zeige_liste(namen). Verwende darin for i in range(len(namen)) und print(namen[i]), damit jeder Name eine eigene Zeile erhält. Lege kader mit start + ersatz an. Die vorgegebenen Aufrufe zeigen zuerst start, dann ersatz und dann den gesamten kader. Lasse die Aufrufe stehen. Zusätzliche Prüfungen testen andere Listen und eine leere Ersatzbank.', starter: 'def zeige_liste(namen):\n    # Durchlaufe die Indizes und gib jeden Namen einzeln aus.\n    pass\n\nstart = ["Mila", "Jonas", "Sam"]\nersatz = ["Ada", "Bo"]\n# Lege hier kader an.\n\nzeige_liste(start)\nzeige_liste(ersatz)\nzeige_liste(kader)\n', hint: "Nutze zwei Einrückungsebenen: for gehört in die Funktion, print in die Schleife. kader = start + ersatz verbindet beide Listen, ohne sie zu verändern.", checks: [
      { expression: "globals().get('kader') == ['Mila', 'Jonas', 'Sam', 'Ada', 'Bo'] and globals().get('start') == ['Mila', 'Jonas', 'Sam'] and globals().get('ersatz') == ['Ada', 'Bo']", message: "kader verbindet Startaufstellung und Ersatzspieler in dieser Reihenfolge; beide Ausgangslisten bleiben erhalten." },
      { expression: "__algolab_output__.splitlines() == ['Mila', 'Jonas', 'Sam', 'Ada', 'Bo', 'Mila', 'Jonas', 'Sam', 'Ada', 'Bo']", message: "Alle drei Ansichten geben jeden Namen einzeln und in der richtigen Reihenfolge aus." },
      { expression: "__algolab_capture__('zeige_liste', ['Cem', 'Dina', 'Eli', 'Fin']) == ['Cem', 'Dina', 'Eli', 'Fin']", message: "Die Funktion durchläuft auch eine andere Liste vollständig." },
      { expression: "__algolab_capture__('zeige_liste', []) == [] and __algolab_capture__('zeige_liste', ['Solo']) == ['Solo']", message: "Leere Listen und Listen mit einem Namen werden korrekt behandelt." },
      { expression: "any(isinstance(n, __import__('ast').For) and isinstance(n.iter, __import__('ast').Call) and isinstance(n.iter.func, __import__('ast').Name) and n.iter.func.id == 'range' and any(isinstance(c, __import__('ast').Call) and isinstance(c.func, __import__('ast').Name) and c.func.id == 'len' for c in __import__('ast').walk(n.iter)) and any(isinstance(c, __import__('ast').Subscript) and isinstance(c.ctx, __import__('ast').Load) for c in __import__('ast').walk(n)) for n in __import__('ast').walk(__import__('ast').parse(__algolab_source__)))", message: "Du verbindest eine for-Schleife über range(len(...)) mit dem Indexzugriff." }
    ] }
  ];
  const analysis = modules[0].units[3];
  analysis.ready = true;
  analysis.goals.push("Eine Liste in einer Schleife mit append aufbauen", "Startwerte und leere Listen begründet behandeln", "Eigene Auswertungen mit unterschiedlichen Testdaten prüfen");
  analysis.readTitle = "Aus vielen Werten wird ein Überblick";
  analysis.checkTitle = "Sammeln und auswerten";
  analysis.intro = "Euer Dartteam hat sechs Trainingsergebnisse: 18, 42, 0, 30, 12 und 24 Punkte. Du möchtest den kleinsten Wert, den größten Wert und den Durchschnitt bestimmen. Dazu prüfst du jeden Wert. Du merkst dir das bisherige Minimum, das bisherige Maximum und die laufende Summe.";
  analysis.examples = [
    { title: "Neue Werte in einer Liste sammeln", text: "Beginne mit einer leeren Liste. In jedem Schleifendurchlauf hängst du genau einen Wert mit append an. Damit bleibt die Reihenfolge erhalten. Unsere Browseraufgabe bekommt die gezogenen Losnummern als Parameter statt über input. Die zurückgegebene Liste ist eine neue Liste; die Eingabe wird nicht verändert.", code: "def sammle(werte):\n    gesammelt = []\n    for i in range(len(werte)):\n        gesammelt.append(werte[i])\n    return gesammelt" },
    { title: "Minimum und Maximum sinnvoll starten", text: "Bei einer nicht leeren Liste startest du beide Merker mit werte[0]. So sind sie echte Werte aus der Liste. Ein Startmaximum von 0 wäre bei ausschließlich negativen Messwerten falsch; ein Startminimum von 0 wäre bei ausschließlich positiven Werten falsch. Vor dem Indexzugriff prüfen wir deshalb zuerst, ob die Liste leer ist.", code: "if not werte:\n    return None\nkleinster = werte[0]\ngroesster = werte[0]\nsumme = 0" },
    { title: "Den nächsten Wert mit beiden Merkern vergleichen", text: "Ist der aktuelle Wert kleiner als kleinster, ersetzt du den Merker. Ist er größer als groesster, ersetzt du diesen Merker. Die beiden if-Anweisungen prüfen getrennt. Gleiche Werte ändern das Ergebnis nicht. Dieser Code gehört in eine Funktion und unter die Schleife; die Einrückung zeigt den Zusammenhang.", code: "for i in range(len(werte)):\n    wert = werte[i]\n    if wert < kleinster:\n        kleinster = wert\n    if wert > groesster:\n        groesster = wert\n    summe = summe + wert" },
    { title: "Den Durchschnitt nach der Schleife berechnen", text: "Für den Durchschnitt teilst du die Summe durch die Anzahl der Werte. Im Training ergibt 126 / 6 den Wert 21.0. Python liefert bei / einen Gleitkommawert. // würde den Quotienten abrunden und ist für einen allgemeinen Durchschnitt ungeeignet. Die Division kommt nach der Schleife; eine leere Liste wird vorher abgefangen.", code: "durchschnitt = summe / len(werte)\nreturn kleinster, groesster, durchschnitt" },
    { title: "Mehrere Ergebnisse zurückgeben", text: "return kleinster, groesster, durchschnitt gibt drei Werte als Tupel zurück. Die Reihenfolge ist Teil der Vereinbarung: erst Minimum, dann Maximum, dann Durchschnitt. print zeigt zum Beispiel (0, 42, 21.0). Für eine leere Liste vereinbaren wir None als Signal: Es gibt kein Ergebnis, nicht etwa einen Durchschnitt von 0.", code: "ergebnis = analysiere([18, 42, 0, 30, 12, 24])\nprint(ergebnis)\nprint(analysiere([]))" },
    { title: "Struktogramm der Auswertung", text: "Das Struktogramm zeigt den ganzen Algorithmus von analysiere(werte): erst die leere Liste abfangen, dann Merker setzen, alle Werte prüfen und nach der Schleife den Durchschnitt berechnen.", nsd: { title: "analysiere(werte)", blocks: [
      { if: "Anzahl der Elemente des Arrays werte == 0", yes: [{ s: "Rückgabe: None (kein Ergebnis)" }], no: [
        { s: "Deklaration und Initialisierung: kleinster = werte[0]" },
        { s: "Deklaration und Initialisierung: groesster = werte[0]" },
        { s: "Deklaration und Initialisierung: summe = 0" },
        { loop: "Wiederhole von i = 0 solange i < Anzahl der Elemente des Arrays werte, Schrittweite 1", body: [
          { if: "werte[i] < kleinster", yes: [{ s: "Zuweisung: kleinster = werte[i]" }], no: [] },
          { if: "werte[i] > groesster", yes: [{ s: "Zuweisung: groesster = werte[i]" }], no: [] },
          { s: "Zuweisung: summe = summe + werte[i]" }
        ] },
        { s: "Deklaration und Initialisierung: durchschnitt = summe / Anzahl der Elemente des Arrays werte" },
        { s: "Rückgabe: kleinster, groesster, durchschnitt" }
      ] }
    ] } },
    { title: "Warum die Auswertung hier selbst programmiert wird", text: "Python hat hilfreiche Funktionen wie min, max und sum. In dieser Einheit schreibst du die Vergleiche und das Aufsummieren selbst, damit du den Algorithmus erklären kannst. Du kannst eine Schleife für alle drei Merker oder getrennte Schleifen verwenden. Verändere die ursprüngliche Liste dabei nicht." }
  ];
  analysis.analysisExplorer = true;
  analysis.help = { text: "Wenn Vergleiche, Schleifen oder Rückgabewerte noch unsicher sind, kannst du sie in PythonLab auffrischen.", links: [
    { href: "https://jakobsawazki.github.io/PythonLab/#lesson/if", label: "Vergleiche und if wiederholen" },
    { href: "https://jakobsawazki.github.io/PythonLab/#lesson/for", label: "for und range wiederholen" },
    { href: "https://jakobsawazki.github.io/PythonLab/#lesson/funktionen-rueckgabe", label: "return wiederholen" }
  ] };
  analysis.reflections = [
    { id: "auswertungstest", title: "Dein Schreibtischtest", prompt: "Notiere für [18, 42, 0, 30, 12, 24] nach jedem Schleifendurchlauf den Index, den Wert, Minimum, Maximum und Summe. Sage den nächsten Zustand voraus, bevor du im Modell weiterklickst. Wann wird der Durchschnitt berechnet?", criteria: "Minimum bleibt zuerst 18 und wird bei Index 2 zu 0. Maximum wird bei Index 1 zu 42. Die Summen lauten 18, 60, 60, 90, 102, 126. Erst nach allen sechs Werten ergibt 126 / 6 den Durchschnitt 21.0." },
    { id: "auswertungtransfer", title: "Eigene Erweiterung: Weniger Wiederholung", prompt: "Du kannst mit summe = werte[0] starten und die Schleife erst bei Index 1 beginnen lassen. Beschreibe, welche beiden Codezeilen du dafür ändern musst und warum der erste Wert sonst doppelt gezählt würde. Welche Testlisten prüfen zuverlässig Anfang, Ende, gleiche Werte und eine leere Liste?", criteria: "Ändere den Summenstart und zugleich range(1, len(werte)). Minimum und Maximum starten weiterhin bei werte[0]. Mit Summe = erster Wert und Startindex 0 würdest du ihn erneut addieren. Prüfe u. a. [9], [9, 9, 9], [1, 2, 8], [8, 2, 1], [0, 0], negative Messwerte und []." }
  ];
  analysis.situation = { title: "Was sagt euer Training über euch?", text: "Beim Schulfest bietet euer Team ein Darttraining und eine kleine Sachpreisziehung an. Du sammelst die gezogenen Losnummern und programmierst eine Trainingsauswertung. Sie zeigt den besten und schwächsten Wurf sowie den Durchschnitt. Ein einzelner hoher Wurf sagt noch wenig über die ganze Serie: Deine Auswertung hilft beim Vergleichen." };
  analysis.image = lessonPhoto("l1-4-arrays-auswerten", "Drei Schüler vergleichen am Laptop und mit Punktebausteinen ihre Trainingsergebnisse. Im Hintergrund hängt eine Dartscheibe.", "Was verrät die ganze Wurfserie über euer Training?");
  analysis.tasks = [
    { id: "startwert", points: 10, prompt: "werte = [13, 8, 21]. Wie starten Minimum und Maximum im gezeigten Algorithmus?", options: ["Beide mit 0", "Beide mit werte[0], also 13", "Minimum mit dem Index 0, Maximum mit der Länge 3"], correct: 1, hint: "Die Merker sollen zunächst einen echten Wert aus der Liste enthalten. werte[0] liefert den ersten Wert, nicht den Index." },
    { id: "summe", points: 10, prompt: "summe startet bei 0 und die Schleife durchläuft alle Werte von [4, 10, 7]. Welche Summe steht danach fest?", options: ["21", "25", "7"], correct: 0, hint: "Addiere jeden Wert genau einmal: 0 + 4 + 10 + 7. Das Maximum allein ist keine Summe." },
    { id: "durchschnitt", points: 10, prompt: "Die Werte sind [2, 3]. Welche Berechnung liefert den genauen Durchschnitt?", options: ["5 // 2 ergibt 2", "5 / 2 ergibt 2.5", "3 - 2 ergibt 1"], correct: 1, hint: "Durchschnitt = Summe / Anzahl. / liefert auch einen Bruchanteil; // würde ihn hier verlieren." },
    { id: "losecode", type: "code", points: 20, correct: true, options: [], title: "Gezogene Losnummern sammeln", prompt: "Schreibe speichere_lose(gezogen): Lege eine neue leere Liste an. Übernimm jeden Wert aus gezogen mit einer Schleife und append in diese Liste, in derselben Reihenfolge. Gib die neue Liste mit return zurück. Lasse den print-Aufruf stehen. Wir prüfen auch andere Längen, wiederholte Werte und eine leere Eingabe; die Eingabeliste muss unverändert bleiben.", starter: "def speichere_lose(gezogen):\n    # Leere Ergebnisliste anlegen, jeden Wert anhängen, Liste zurückgeben.\n    pass\n\ngezogen = [125, 48, 302, 91, 214]\nprint(speichere_lose(gezogen))\n", hint: "Beginne mit lose = []. Nutze eine Schleife für alle Werte, lose.append(...) im Schleifenkörper und return lose nach der Schleife.", checks: [
      { expression: "__algolab_collected__([125, 48, 302, 91, 214])", message: "Die fünf Losnummern werden in eine neue Liste übernommen, ohne die Eingabe zu verändern." },
      { expression: "__algolab_collected__([7, 7, 2]) and __algolab_collected__([81]) and __algolab_collected__([])", message: "Auch andere Längen, gleiche Werte und leere Eingaben funktionieren." },
      { expression: "any(isinstance(n, __import__('ast').For) for n in __algolab_nodes__('speichere_lose')) and any(isinstance(n, __import__('ast').Call) and isinstance(n.func, __import__('ast').Attribute) and n.func.attr == 'append' for n in __algolab_nodes__('speichere_lose'))", message: "Deine Funktion verwendet eine for-Schleife und append zum Sammeln." },
      { expression: "__algolab_output__.splitlines() == ['[125, 48, 302, 91, 214]']", message: "Der vorgegebene Aufruf zeigt die vollständige Liste der Losnummern." }
    ] },
    { id: "analysecode", type: "code", points: 50, correct: true, options: [], title: "Das Training selbst auswerten", prompt: "Schreibe analysiere(werte). Für eine nicht leere Liste gibst du mit return die drei Ergebnisse in dieser Reihenfolge zurück: Minimum, Maximum, Durchschnitt. Initialisiere Minimum und Maximum mit dem ersten Wert und ermittle sie mit Vergleichen in Schleifen. Berechne die Summe selbst und teile sie durch len(werte). Nutze hier keine fertigen Auswertungen wie min, max, sum oder sorted und verändere die Eingabe nicht. Die Behandlung einer leeren Liste ist vorgegeben: return None. Lasse beide print-Aufrufe stehen.", starter: "def analysiere(werte):\n    if not werte:\n        return None\n    # Minimum und Maximum mit dem ersten Wert initialisieren.\n    # Summe bilden, alle Werte prüfen, Durchschnitt berechnen.\n    # Minimum, Maximum, Durchschnitt zurückgeben.\n    pass\n\nwuerfe = [18, 42, 0, 30, 12, 24]\nprint(analysiere(wuerfe))\nprint(analysiere([]))\n", hint: "Beginne kleinster und groesster mit werte[0], summe mit 0. Prüfe in einer Schleife beide Vergleiche und addiere den aktuellen Wert. Nach der Schleife: return kleinster, groesster, summe / len(werte).", checks: [
      { expression: "__algolab_result__('analysiere', [18, 42, 0, 30, 12, 24], (0, 42, 21.0))", message: "Das Training ergibt Minimum 0, Maximum 42 und Durchschnitt 21.0; die Eingabe bleibt unverändert." },
      { expression: "__algolab_result__('analysiere', [13, 8, 21], (8, 21, 14.0)) and __algolab_result__('analysiere', [2, 3], (2, 3, 2.5)) and __algolab_result__('analysiere', [8, 2, 1], (1, 8, 11 / 3))", message: "Andere positive Werte und nicht ganzzahlige Durchschnitte werden korrekt berechnet." },
      { expression: "__algolab_result__('analysiere', [-8, -3, -11, -3], (-11, -3, -6.25))", message: "Die Auswertung funktioniert auch für ausschließlich negative Messwerte." },
      { expression: "__algolab_result__('analysiere', [9, 9, 9], (9, 9, 9.0)) and __algolab_result__('analysiere', [6], (6, 6, 6.0)) and __algolab_result__('analysiere', [0, 0], (0, 0, 0.0)) and __algolab_result__('analysiere', [], None)", message: "Gleiche Werte, ein einzelner Wert, Nullen und eine leere Liste sind berücksichtigt." },
      { expression: "any(isinstance(n, __import__('ast').For) for n in __algolab_nodes__('analysiere')) and any(isinstance(n, __import__('ast').Compare) and any(isinstance(op, (__import__('ast').Lt, __import__('ast').LtE)) for op in n.ops) for n in __algolab_nodes__('analysiere')) and any(isinstance(n, __import__('ast').Compare) and any(isinstance(op, (__import__('ast').Gt, __import__('ast').GtE)) for op in n.ops) for n in __algolab_nodes__('analysiere')) and not any(isinstance(n, __import__('ast').Call) and ((isinstance(n.func, __import__('ast').Name) and n.func.id in ['min', 'max', 'sum', 'sorted']) or (isinstance(n.func, __import__('ast').Attribute) and n.func.attr in ['min', 'max', 'sum', 'sort', 'mean', 'fmean'])) for n in __algolab_nodes__('analysiere'))", message: "Du implementierst die Auswertung mit Schleife und beiden Vergleichen ohne fertige Auswertungsfunktionen." },
      { expression: "__algolab_output__.splitlines() == ['(0, 42, 21.0)', 'None']", message: "Die beiden Aufrufe zeigen das Trainingsergebnis und None für die leere Liste." }
    ] }
  ];
  // Struktogramm-Bausteine für Beispiele (Notation nach Operatorenliste BW v2.2).
  const nsdS = s => ({ s });
  const nsdLoop = (loop, body) => ({ loop, body });
  const nsdIf = (cond, yes, no = []) => ({ if: cond, yes, no });
  const ast = "__import__('ast')";
  const swapUnit = modules[0].units[4];
  swapUnit.ready = true;
  swapUnit.goals.push("Eine Spielerposition ab 1 in den passenden Index umrechnen", "Tauschen als Baustein für das Umdrehen einer Liste nutzen");
  swapUnit.readTitle = "Zwei Plätze tauschen – ohne Datenverlust";
  swapUnit.checkTitle = "Die Startaufstellung umstellen";
  swapUnit.intro = "Die Namen einer Volleyballmannschaft stehen in der Reihenfolge ihrer Startpositionen in einem Array: Position 1 hat Index 0. Die Trainerin möchte zwei Positionen tauschen. Eine Zuweisung überschreibt aber immer den bisherigen Inhalt eines Feldes. Damit kein Name verloren geht, sicherst du zuerst einen Wert in einer Hilfsvariablen – dem zwischenspeicher.";
  swapUnit.examples = [
    { title: "Warum ein direkter Tausch scheitert", text: "spieler[3] = spieler[1] kopiert Batu auf Index 3. Sven stand dort vorher – sein Name ist überschrieben. spieler[1] = spieler[3] kopiert danach nur Batu zurück. Ergebnis: Batu steht zweimal im Array, Sven fehlt.", code: 'spieler = ["Armin", "Batu", "Kai", "Sven"]\nspieler[3] = spieler[1]\nspieler[1] = spieler[3]\nprint(spieler)  # ["Armin", "Batu", "Kai", "Batu"]' },
    { title: "Der Ringtausch mit einer Hilfsvariablen", text: "Stell dir zwei volle Gläser vor, deren Inhalt du tauschen willst. Du brauchst ein drittes, leeres Glas. Genauso: (1) Wert von Index b sichern, (2) Index b mit dem Wert von Index a überschreiben, (3) Index a mit dem gesicherten Wert füllen. Die Reihenfolge der drei Zuweisungen ist entscheidend.", code: "zwischenspeicher = spieler[3]\nspieler[3] = spieler[1]\nspieler[1] = zwischenspeicher" },
    { title: "Positionen in Indizes übersetzen", text: "Menschen zählen Startpositionen ab 1, das Array beginnt bei Index 0. Position 2 gehört deshalb zu Index 1, Position 4 zu Index 3. Rechne immer position - 1, bevor du auf das Feld zugreifst.", code: "position_a = 2\nposition_b = 4\nzwischenspeicher = spieler[position_b - 1]\nspieler[position_b - 1] = spieler[position_a - 1]\nspieler[position_a - 1] = zwischenspeicher" },
    { title: "Funktionen verändern die übergebene Liste", text: "Übergibst du eine Liste an eine Funktion, arbeitet die Funktion mit genau dieser Liste. Ein Tausch innerhalb der Funktion ist danach auch außerhalb sichtbar. Ein return ist dafür nicht nötig.", code: 'def tausche(liste, a, b):\n    zwischenspeicher = liste[b]\n    liste[b] = liste[a]\n    liste[a] = zwischenspeicher\n\nteam = ["Armin", "Batu", "Kai"]\ntausche(team, 0, 2)\nprint(team)  # ["Kai", "Batu", "Armin"]' },
    { title: "Ausblick: Python kann es kürzer", text: "Python erlaubt liste[a], liste[b] = liste[b], liste[a]. Intern werden dabei ebenfalls beide Werte zwischengespeichert. In dieser Einheit programmierst du den Tausch bewusst mit zwischenspeicher – so funktioniert er in jeder Programmiersprache und du kannst ihn im Struktogramm darstellen." },
    { title: "Tauschen ist ein Baustein", text: "Viele Algorithmen bestehen aus wiederholten Tauschvorgängen: Das Einfügen in L1.6 schiebt ein Element per Tausch nach vorne, Bubble Sort und Selection Sort in L2 sortieren ausschließlich durch Tauschen. Wer den Tausch sicher beherrscht, versteht diese Verfahren schneller." }
  ];
  swapUnit.help = { text: "Unsicher bei Funktionen mit Parametern? Eine kurze Wiederholung in PythonLab hilft.", links: [{ href: "https://jakobsawazki.github.io/PythonLab/#lesson/funktionen-parameter", label: "Funktionsparameter wiederholen" }] };
  swapUnit.stepLab = { title: "Tauschen Schritt für Schritt", text: "Sage vor jedem Klick voraus, welches Feld sich als Nächstes ändert und was im zwischenspeicher steht. Vergleiche danach den fehlerhaften Tausch ohne Hilfsvariable.", cases: [
    { label: "Position 2 ↔ 4 mit zwischenspeicher", model: "swap", args: [["Armin", "Batu", "Kai", "Sven", "Paul", "Milan"], 1, 3] },
    { label: "Position 2 ↔ 4 ohne Hilfsvariable (Fehler)", model: "swapWithoutHelper", args: [["Armin", "Batu", "Kai", "Sven", "Paul", "Milan"], 1, 3] },
    { label: "Randfall: erste ↔ letzte Position", model: "swap", args: [["Armin", "Batu", "Kai", "Sven", "Paul", "Milan"], 0, 5] },
    { label: "Transfer: Liste umdrehen", model: "reverse", args: [[3, 8, 1, 9, 4]] }
  ] };
  swapUnit.reflections = [
    { id: "tauschtest", title: "Dein Schreibtischtest", prompt: 'spieler = ["Armin", "Batu", "Kai", "Sven", "Paul", "Milan"]. Getauscht werden die Positionen 2 und 4. Notiere nach jeder der drei Zuweisungen den Inhalt von zwischenspeicher und des Arrays. Erkläre, warum die Reihenfolge der Zuweisungen nicht beliebig ist.', criteria: 'Nach Zeile 1: zwischenspeicher = "Sven", Array unverändert. Nach Zeile 2: Index 3 = "Batu" (Batu doppelt). Nach Zeile 3: Index 1 = "Sven". Ergebnis ["Armin", "Sven", "Kai", "Batu", "Paul", "Milan"]. Gesichert werden muss der Wert, der zuerst überschrieben wird.' },
    { id: "tauschanalyse", title: "Problemanalyse wie im Arbeitsauftrag", prompt: "Lege für die Funktion mannschaft_umstellen_pos() eine Variablenliste an (Bedeutung, Typ, Variable) und beschreibe die Verarbeitung in vier Sätzen. Welche Eingaben wären ungültig und wie könnte das Programm darauf reagieren?", criteria: "Variablen: position_a und position_b (Ganzzahlen, Eingabe), zwischenspeicher (Zeichenkette), spieler (Array mit Zeichenketten). Verarbeitung: sichern, überschreiben, gesicherten Wert schreiben, Aufstellung ausgeben. Ungültig sind Positionen kleiner 1 oder größer len(spieler); eine Prüfung mit if 1 <= position <= len(spieler) verhindert einen IndexError bzw. den ungewollten Zugriff mit Index -1." }
  ];
  swapUnit.situation = { title: "Taktikwechsel vor dem Aufschlag", text: "Eure Schulmannschaft spielt im Volleyballturnier. Vor dem zweiten Satz stellt die Trainerin um: Zwei Spieler sollen ihre Startpositionen tauschen. Die Turniersoftware verwaltet die Aufstellung als Array. Du programmierst den Tausch so, dass garantiert kein Name verloren geht – auch wenn die erste und die letzte Position betroffen sind." };
  swapUnit.image = lessonPhoto("l1-5-tauschen", "Eine Trainerin zeigt zwei Volleyballspielerinnen an der Taktiktafel, welche Positionen sie tauschen sollen.", "Wie tauscht ihr zwei Startpositionen, ohne einen Namen zu verlieren?");
  swapUnit.tasks = [
    { id: "hilfsvariable", points: 15, prompt: "Wozu dient der zwischenspeicher beim Tauschen zweier Arrayelemente?", options: ["Er sichert einen Wert, bevor dessen Feld überschrieben wird.", "Er zählt, wie oft getauscht wurde.", "Er speichert die Länge des Arrays."], correct: 0, hint: "Was passiert mit dem alten Inhalt eines Feldes, wenn du ihm einen neuen Wert zuweist?" },
    { id: "positionen", points: 15, prompt: "spieler hat sechs Namen in der Reihenfolge der Startpositionen 1 bis 6. Welche Indizes tauschst du für die Positionen 2 und 4?", options: ["2 und 4", "1 und 3", "3 und 5"], correct: 1, hint: "Position 1 gehört zu Index 0. Ziehe von jeder Position 1 ab." },
    { id: "ueberschreiben", points: 15, prompt: "a = [3, 8]; a[1] = a[0]; a[0] = a[1]. Welchen Inhalt hat a danach?", options: ["[8, 3]", "[3, 3]", "[8, 8]"], correct: 1, hint: "Nach der ersten Zuweisung ist die 8 überschrieben. Was kopiert die zweite Zuweisung dann zurück?" },
    { id: "tauschcode", type: "code", points: 35, correct: true, options: [], title: "Die Startaufstellung umstellen", prompt: "Schreibe tausche_positionen(spieler, position_a, position_b). Die Funktion tauscht die Namen auf den beiden Startpositionen (gezählt ab 1) direkt im übergebenen Array. Verwende dafür einen zwischenspeicher, nicht die Kurzschreibweise mit Tupeln. Die Funktion gibt nichts aus und braucht kein return. Lasse die vorgegebenen Aufrufe stehen. Wir testen zusätzlich die erste und letzte Position, gleiche Positionen und andere Mannschaften.", starter: 'spieler = ["Armin", "Batu", "Kai", "Sven", "Paul", "Milan"]\n\ndef startaufstellung_ausgeben():\n    print("----------------------")\n    print("Neue Startaufstellung")\n    print("----------------------")\n    for i in range(len(spieler)):\n        print(spieler[i])\n\ndef tausche_positionen(spieler, position_a, position_b):\n    # 1. Wert der zweiten Position im zwischenspeicher sichern.\n    # 2. Zweite Position mit dem Namen der ersten überschreiben.\n    # 3. Erste Position mit dem zwischenspeicher füllen.\n    pass\n\ntausche_positionen(spieler, 2, 4)\nstartaufstellung_ausgeben()\n', hint: "Der Index zu position_b ist position_b - 1. Beginne mit zwischenspeicher = spieler[position_b - 1] und halte die Reihenfolge sichern → überschreiben → zurückschreiben ein.", checks: [
      { expression: "__algolab_mutates__('tausche_positionen', ['Armin', 'Batu', 'Kai', 'Sven', 'Paul', 'Milan'], (2, 4), ['Armin', 'Sven', 'Kai', 'Batu', 'Paul', 'Milan'])", message: "Positionen 2 und 4 tauschen Batu und Sven." },
      { expression: "__algolab_mutates__('tausche_positionen', ['Armin', 'Batu', 'Kai', 'Sven', 'Paul', 'Milan'], (1, 6), ['Milan', 'Batu', 'Kai', 'Sven', 'Paul', 'Armin']) and __algolab_mutates__('tausche_positionen', ['Ada', 'Bo'], (2, 1), ['Bo', 'Ada'])", message: "Erste und letzte Position sowie andere Mannschaften werden korrekt getauscht." },
      { expression: "__algolab_mutates__('tausche_positionen', ['Ada', 'Bo', 'Cem'], (3, 3), ['Ada', 'Bo', 'Cem'])", message: "Der Tausch einer Position mit sich selbst lässt das Array unverändert." },
      { expression: "__algolab_helper_swap__('tausche_positionen')", message: "Du sicherst einen Arraywert in einer Hilfsvariablen, bevor du sein Feld überschreibst." },
      { expression: "['-' if line and not line.strip('-') else line for line in __algolab_output__.splitlines()] == ['-', 'Neue Startaufstellung', '-', 'Armin', 'Sven', 'Kai', 'Batu', 'Paul', 'Milan']", message: "Die Ausgabe zeigt die neue Startaufstellung." }
    ] },
    { id: "umdrehcode", type: "code", points: 20, correct: true, options: [], title: "Transfer: Die Reihenfolge umdrehen", prompt: "Schreibe umdrehen(liste). Die Funktion kehrt die Reihenfolge direkt in der übergebenen Liste um, indem sie wiederholt das erste mit dem letzten, das zweite mit dem vorletzten Element usw. tauscht. Nutze eine Schleife und Tauschvorgänge – keine fertigen Hilfen wie reverse, reversed oder Slicing mit [::-1]. Wir testen gerade und ungerade Längen, ein einzelnes Element und eine leere Liste.", starter: "def umdrehen(liste):\n    # Tausche Paare von außen nach innen, bis die Mitte erreicht ist.\n    pass\n\nzahlen = [3, 8, 1, 9, 4]\numdrehen(zahlen)\nprint(zahlen)\n", hint: "Bei Länge n tauschst du Index i mit Index n - 1 - i. Es reichen n // 2 Durchläufe: for i in range(len(liste) // 2). Läufst du bis zum Ende, wird alles zurückgetauscht.", checks: [
      { expression: "__algolab_mutates__('umdrehen', [3, 8, 1, 9, 4], (), [4, 9, 1, 8, 3])", message: "Eine Liste ungerader Länge wird umgedreht; die Mitte bleibt stehen." },
      { expression: "__algolab_mutates__('umdrehen', [1, 2, 3, 4], (), [4, 3, 2, 1]) and __algolab_mutates__('umdrehen', ['A', 'B'], (), ['B', 'A'])", message: "Listen gerader Länge werden vollständig umgedreht." },
      { expression: "__algolab_mutates__('umdrehen', [7], (), [7]) and __algolab_mutates__('umdrehen', [], (), [])", message: "Ein einzelnes Element und eine leere Liste funktionieren." },
      { expression: "__algolab_loops__('umdrehen') and not __algolab_uses__('umdrehen', 'reverse', 'reversed') and not __algolab_slices__('umdrehen')", message: "Du drehst mit Schleife und Tauschvorgängen um, ohne reverse, reversed oder Slicing." },
      { expression: "__algolab_output__.splitlines() == ['[4, 9, 1, 8, 3]']", message: "Der vorgegebene Aufruf zeigt die umgedrehte Liste." }
    ] }
  ];

  const insertUnit = modules[0].units[5];
  insertUnit.ready = true;
  insertUnit.goals.push("Ein Element mit append anhängen und durch Tauschen nach vorne bewegen", "Randfälle am Anfang und am Ende prüfen");
  insertUnit.readTitle = "Platz schaffen, ohne die Ordnung zu zerstören";
  insertUnit.checkTitle = "Einen Spieler in den Kader einfügen";
  insertUnit.intro = "Mit append landet ein neues Element immer am Ende des Arrays. Soll es an einer bestimmten Stelle stehen, wanderst du es Schritt für Schritt nach vorne: Es tauscht so lange mit seinem linken Nachbarn, bis es den gewünschten Index erreicht hat. Alle anderen Elemente behalten dabei ihre Reihenfolge – sie rücken nur um einen Platz nach hinten.";
  insertUnit.examples = [
    { title: "Schritt 1: hinten anhängen", text: 'orte = ["Mannheim", "Stuttgart", "Freiburg", "Konstanz"]. Esslingen soll zwischen Stuttgart und Freiburg, also an Index 2. Zuerst hängt append den Ort am Ende an: Er liegt jetzt an Index 4, die Länge ist 5.', code: 'orte = ["Mannheim", "Stuttgart", "Freiburg", "Konstanz"]\norte.append("Esslingen")\n# ["Mannheim", "Stuttgart", "Freiburg", "Konstanz", "Esslingen"]' },
    { title: "Schritt 2: nach vorne tauschen", text: "Esslingen tauscht mit Konstanz (Index 3 ↔ 4), danach mit Freiburg (Index 2 ↔ 3). Jetzt steht Esslingen an Index 2. Zwei Tauschvorgänge waren nötig: von Index 4 bis Index 2.", code: '# 1. Tausch: ["Mannheim", "Stuttgart", "Freiburg", "Esslingen", "Konstanz"]\n# 2. Tausch: ["Mannheim", "Stuttgart", "Esslingen", "Freiburg", "Konstanz"]' },
    { title: "Die Schleife läuft rückwärts", text: "range(len(liste) - 1, index, -1) beginnt beim letzten Index und zählt rückwärts. Der dritte Wert -1 ist die Schrittweite. Die Grenze index selbst wird nicht mehr erreicht – im letzten Durchlauf ist i = index + 1 und das Element tauscht auf Index i - 1 = index.", code: "def einfuegen(liste, neu, index):\n    liste.append(neu)\n    for i in range(len(liste) - 1, index, -1):\n        zwischenspeicher = liste[i - 1]\n        liste[i - 1] = liste[i]\n        liste[i] = zwischenspeicher" },
    { title: "Randfälle: Anfang und Ende", text: "Index 0: Das neue Element wandert ganz nach vorne, alle anderen rücken nach hinten – das sind len(liste) - 1 Tauschvorgänge nach dem append. Index len(liste) vor dem Einfügen: Das Element steht nach append schon richtig, die Schleife läuft keinmal." },
    { title: "Ausblick: insert", text: "Python bietet liste.insert(index, wert). Intern verschiebt auch insert alle folgenden Elemente. In dieser Einheit programmierst du das Verschieben selbst, um den Aufwand zu verstehen: Je weiter vorne eingefügt wird, desto mehr Elemente müssen bewegt werden." }
  ];
  insertUnit.help = { text: "range mit drei Argumenten (Start, Ende, Schrittweite) ist neu? In PythonLab kannst du range wiederholen.", links: [{ href: "https://jakobsawazki.github.io/PythonLab/#lesson/for", label: "for und range wiederholen" }] };
  insertUnit.stepLab = { title: "Ein Element wandert an seinen Platz", text: "Sage voraus, wie viele Tauschvorgänge nötig sind, bevor du startest. Beobachte, dass alle anderen Elemente ihre Reihenfolge behalten.", cases: [
    { label: "Esslingen an Index 2", model: "insert", args: [["Mannheim", "Stuttgart", "Freiburg", "Konstanz"], "Esslingen", 2] },
    { label: "Tom an Index 6 im Kader", model: "insert", args: [["Armin", "Batu", "Kai", "Sven", "Paul", "Milan", "Goran", "Chris"], "Tom", 6] },
    { label: "Randfall: ganz vorne (Index 0)", model: "insert", args: [["Batu", "Kai", "Sven"], "Armin", 0] },
    { label: "Randfall: ganz hinten", model: "insert", args: [["Armin", "Batu", "Kai"], "Sven", 3] }
  ] };
  insertUnit.reflections = [
    { id: "einfuegetest", title: "Dein Schreibtischtest", prompt: 'kader = ["Armin", "Batu", "Kai", "Sven"]. Tom soll an Index 1 eingefügt werden. Notiere nach dem append und nach jedem Tausch den Wert von i und den Inhalt des Arrays.', criteria: 'append: [Armin, Batu, Kai, Sven, Tom]. i = 4: [Armin, Batu, Kai, Tom, Sven]. i = 3: [Armin, Batu, Tom, Kai, Sven]. i = 2: [Armin, Tom, Batu, Kai, Sven]. Für i = 1 läuft die Schleife nicht mehr, weil range vor index = 1 stoppt.' },
    { id: "einfuegeaufwand", title: "Aufwand einschätzen", prompt: "Ein Kader hat 30 Namen. Wie viele Tauschvorgänge braucht dein Algorithmus, um einen Namen an Index 0, an Index 15 und am Ende einzufügen? Formuliere eine allgemeine Regel.", criteria: "Nach dem append hat die Liste 31 Elemente; das neue steht an Index 30. Tauschvorgänge = 30 - index: 30, 15 und 0. Allgemein: (Länge vor dem Einfügen) - index. Einfügen vorne ist am aufwendigsten." }
  ];
  insertUnit.situation = { title: "Neuzugang für das Turnier", text: "Kurz vor dem Turnier meldet sich Tom für eure Volleyballmannschaft an. Im Kader sind die Spieler nach Trikotnummern sortiert, Tom soll deshalb nicht einfach hinten stehen, sondern an einer bestimmten Stelle. Du erweiterst die Turniersoftware um eine Funktion, die einen Namen an jedem gültigen Index einfügen kann." };
  insertUnit.image = lessonPhoto("l1-6-einfuegen", "Am Kaderplatz der Volleyballmannschaft wird eine neue Spielerkarte zwischen zwei vorhandene Karten gehalten.", "Wo gehört der Neuzugang hin, wenn die Trikotnummern geordnet bleiben sollen?");
  insertUnit.tasks = [
    { id: "append", points: 20, prompt: 'orte = ["Mannheim", "Stuttgart", "Freiburg", "Konstanz"]. An welchem Index steht "Esslingen" direkt nach orte.append("Esslingen")?', options: ["Index 2", "Index 4", "Index 5"], correct: 1, hint: "append hängt am Ende an. Die Liste hatte vier Elemente mit den Indizes 0 bis 3." },
    { id: "tauschzahl", points: 20, prompt: "Nach dem append steht ein neues Element an Index 6. Wie viele Tauschvorgänge bringen es an Index 2?", options: ["2", "4", "6"], correct: 1, hint: "Jeder Tausch bewegt das Element genau um einen Index nach vorne: 6 → 5 → 4 → …" },
    { id: "randfall", points: 20, prompt: "Ein Array hat 5 Elemente. Ein neues Element soll an Index 5 eingefügt werden. Was passiert in der Tauschschleife range(len(liste) - 1, index, -1) nach dem append?", options: ["Sie läuft keinmal, das Element steht schon richtig.", "Sie läuft fünfmal.", "Es entsteht ein IndexError."], correct: 0, hint: "Nach dem append ist len(liste) - 1 = 5. Wie viele Werte liefert range(5, 5, -1)?" },
    { id: "einfuegecode", type: "code", points: 40, correct: true, options: [], title: "Einen Spieler einfügen", prompt: "Schreibe einfuegen_spieler(kader, name, index). Hänge name zuerst mit append an und lasse ihn dann durch Tauschen mit dem linken Nachbarn bis zum gewünschten index wandern. Verwende kein insert und kein Slicing. Die Funktion verändert das übergebene Array und gibt nichts aus. Lasse die vorgegebenen Aufrufe stehen. Wir testen auch Index 0, das Ende und eine leere Liste.", starter: 'kader = ["Armin", "Batu", "Kai", "Sven", "Paul", "Milan", "Goran", "Chris", "Nico", "Dennis", "Emin", "Luca"]\n\ndef kader_ausgeben():\n    print("------------------------")\n    print("Kader")\n    print("------------------------")\n    for i in range(len(kader)):\n        print(kader[i])\n\ndef einfuegen_spieler(kader, name, index):\n    # 1. Name am Ende anhängen.\n    # 2. Rückwärts bis index tauschen.\n    pass\n\neinfuegen_spieler(kader, "Tom", 6)\nkader_ausgeben()\n', hint: "for i in range(len(kader) - 1, index, -1) liefert die Indizes von hinten bis index + 1. Tausche im Schleifenkörper kader[i - 1] und kader[i] mit einem zwischenspeicher.", checks: [
      { expression: "__algolab_mutates__('einfuegen_spieler', ['Armin', 'Batu', 'Kai', 'Sven', 'Paul', 'Milan', 'Goran', 'Chris', 'Nico', 'Dennis', 'Emin', 'Luca'], ('Tom', 6), ['Armin', 'Batu', 'Kai', 'Sven', 'Paul', 'Milan', 'Tom', 'Goran', 'Chris', 'Nico', 'Dennis', 'Emin', 'Luca'])", message: "Tom steht an Index 6, alle anderen behalten ihre Reihenfolge." },
      { expression: "__algolab_mutates__('einfuegen_spieler', ['Batu', 'Kai', 'Sven'], ('Armin', 0), ['Armin', 'Batu', 'Kai', 'Sven'])", message: "Einfügen am Anfang (Index 0) funktioniert." },
      { expression: "__algolab_mutates__('einfuegen_spieler', ['Armin', 'Batu'], ('Kai', 2), ['Armin', 'Batu', 'Kai']) and __algolab_mutates__('einfuegen_spieler', [], ('Solo', 0), ['Solo'])", message: "Einfügen am Ende und in eine leere Liste funktioniert." },
      { expression: "'append' in __algolab_uses__('einfuegen_spieler', 'append') and __algolab_loops__('einfuegen_spieler') and not __algolab_uses__('einfuegen_spieler', 'insert') and not __algolab_slices__('einfuegen_spieler')", message: "Du nutzt append und eine Tauschschleife, ohne insert oder Slicing." },
      { expression: "__algolab_output__.splitlines()[3:] == ['Armin', 'Batu', 'Kai', 'Sven', 'Paul', 'Milan', 'Tom', 'Goran', 'Chris', 'Nico', 'Dennis', 'Emin', 'Luca']", message: "Die Ausgabe zeigt den Kader mit Tom an der richtigen Stelle." }
    ] }
  ];

  const removeUnit = modules[0].units[6];
  removeUnit.ready = true;
  removeUnit.goals.push("Nachfolgende Elemente um einen Platz nach vorne rücken lassen", "Variablenwerte in einem Schreibtischtest protokollieren");
  removeUnit.readTitle = "Eine Lücke schließen";
  removeUnit.checkTitle = "Entfernen und Schreibtischtests";
  removeUnit.intro = "Entfernst du ein Element aus einem Array, entsteht eine Lücke. Damit die Reihenfolge erhalten bleibt, rückt jedes nachfolgende Element um einen Platz nach vorne. Am Ende ist das letzte Feld überzählig: In Python entfernst du es mit pop(), in einem Array fester Größe würdest du es leeren. Mit einem Schreibtischtest prüfst du solche Abläufe Zeile für Zeile, bevor du sie programmierst.";
  removeUnit.examples = [
    { title: "Nachrücken von vorne nach hinten", text: 'orte = ["Mannheim", "Stuttgart", "Esslingen", "Freiburg", "Konstanz"]. Stuttgart (Index 1) soll entfernt werden. Esslingen rückt auf Index 1, Freiburg auf Index 2, Konstanz auf Index 3. Danach steht Konstanz noch einmal an Index 4.', code: 'for i in range(1, len(orte) - 1):\n    orte[i] = orte[i + 1]\n# ["Mannheim", "Esslingen", "Freiburg", "Konstanz", "Konstanz"]' },
    { title: "Das überzählige Feld entfernen", text: "pop() ohne Argument entfernt das letzte Element und verkürzt die Liste. Das Unterrichtsmaterial leert das letzte Feld stattdessen mit einem leeren Text \"\" – so würde man in einem Array mit fester Größe vorgehen. In unserer Aufgabe soll die Liste danach wirklich kürzer sein.", code: 'orte.pop()\n# ["Mannheim", "Esslingen", "Freiburg", "Konstanz"]' },
    { title: "Warum die Schleife bei len - 1 endet", text: "Im Schleifenkörper liest du liste[i + 1]. Der größte erlaubte Index ist len(liste) - 1. Deshalb darf i höchstens len(liste) - 2 werden – range(index, len(liste) - 1) stoppt genau davor. Läuft i bis len(liste) - 1, entsteht ein IndexError." },
    { title: "Was ist ein Schreibtischtest?", text: "Du führst einen Algorithmus gedanklich aus und notierst in einer Tabelle jede Änderung einer Variablen in einer neuen Zeile. Spalten: Durchgang, Schleifenvariable, Arrayinhalt. So findest du Fehler, ohne den Code auszuführen – und verstehst, was ein unbekannter Algorithmus leistet.", code: "arr = [5, 11, 3, 1, 10]\nfor i in range(1, len(arr)):\n    arr[i] = arr[i - 1] + 1\nprint(arr)" },
    { title: "Ausblick: del, remove und pop(index)", text: "Python kann mit del liste[i], liste.pop(i) oder liste.remove(wert) direkt entfernen. Auch diese Befehle verschieben intern alle folgenden Elemente. Hier programmierst du das Nachrücken selbst." }
  ];
  removeUnit.stepLab = { title: "Elemente rücken nach", text: "Beobachte, dass jedes Element kurzzeitig doppelt vorkommt, bis das letzte Feld entfernt ist. Vergleiche das Entfernen am Anfang mit dem Entfernen am Ende.", cases: [
    { label: "Stuttgart (Index 1) entfernen", model: "remove", args: [["Mannheim", "Stuttgart", "Esslingen", "Freiburg", "Konstanz"], 1] },
    { label: "Paul (Index 4) aus dem Kader", model: "remove", args: [["Armin", "Batu", "Kai", "Sven", "Paul", "Milan", "Goran", "Chris"], 4] },
    { label: "Randfall: erstes Element", model: "remove", args: [["Armin", "Batu", "Kai", "Sven"], 0] },
    { label: "Randfall: letztes Element", model: "remove", args: [["Armin", "Batu", "Kai", "Sven"], 3] }
  ] };
  removeUnit.reflections = [
    { id: "schreibtisch1", title: "Schreibtischtest 1", prompt: "arr = [5, 11, 3, 1, 10]; for i in range(1, len(arr)): arr[i] = arr[i - 1] + 1. Lege eine Tabelle mit den Spalten Durchgang, i und arr an. Beschreibe danach allgemein, was der Algorithmus leistet.", criteria: "i = 1: [5, 6, 3, 1, 10]; i = 2: [5, 6, 7, 1, 10]; i = 3: [5, 6, 7, 8, 10]; i = 4: [5, 6, 7, 8, 9]. Ausgabe [5, 6, 7, 8, 9]. Der Algorithmus behält den ersten Wert und überschreibt alle weiteren mit aufsteigenden Zahlen im Abstand 1." },
    { id: "schreibtisch2", title: "Schreibtischtest 2", prompt: "arr = [5, 3, 8, 7, 9]; for i in range(0, len(arr)): if arr[i] > 5: arr[i] = 1, sonst arr[i] = 0. Protokolliere jeden Durchgang und beschreibe allgemein, was der Algorithmus leistet.", criteria: "i = 0: 5 > 5 falsch → 0; i = 1: 3 → 0; i = 2: 8 → 1; i = 3: 7 → 1; i = 4: 9 → 1. Ausgabe [0, 0, 1, 1, 1]. Jeder Wert wird durch eine Markierung ersetzt: 1, wenn er größer als 5 ist, sonst 0." }
  ];
  removeUnit.situation = { title: "Abmeldung kurz vor Spielbeginn", text: "Paul hat sich verletzt und fällt für das Turnier aus. Sein Name muss aus dem Kader verschwinden, ohne dass sich die Reihenfolge der anderen ändert und ohne dass eine leere Lücke in der Anzeige bleibt. Außerdem prüft ihr zwei fremde Programmteile der Turniersoftware mit einem Schreibtischtest." };
  removeUnit.image = lessonPhoto("l1-7-entfernen", "Zwei Turnierhelfer arbeiten in der Sporthalle mit einer Reihe von Spielerkarten.", "Wie schließt ihr die Lücke im Kader, ohne die Reihenfolge zu ändern?");
  removeUnit.tasks = [
    { id: "nachruecken", points: 20, prompt: 'orte = ["Mannheim", "Stuttgart", "Esslingen", "Freiburg", "Konstanz"]. Index 1 wird durch Nachrücken und pop() entfernt. Welchen Inhalt hat orte danach?', options: ['["Mannheim", "Esslingen", "Freiburg", "Konstanz"]', '["Stuttgart", "Esslingen", "Freiburg", "Konstanz"]', '["Mannheim", "Stuttgart", "Freiburg", "Konstanz"]'], correct: 0, hint: "Stuttgart steht an Index 1. Alle Orte dahinter rücken einen Platz nach vorne." },
    { id: "test1", points: 20, prompt: "arr = [5, 11, 3, 1, 10]; for i in range(1, len(arr)): arr[i] = arr[i - 1] + 1. Was gibt print(arr) aus?", options: ["[5, 12, 4, 2, 11]", "[5, 6, 7, 8, 9]", "[6, 7, 8, 9, 10]"], correct: 1, hint: "Jeder Durchgang nutzt den gerade neu berechneten linken Nachbarn, nicht den ursprünglichen Wert." },
    { id: "test2", points: 20, prompt: "arr = [5, 3, 8, 7, 9]; for i in range(len(arr)): wenn arr[i] > 5, dann arr[i] = 1, sonst arr[i] = 0. Was gibt print(arr) aus?", options: ["[1, 0, 1, 1, 1]", "[0, 0, 1, 1, 1]", "[0, 1, 0, 0, 0]"], correct: 1, hint: "Prüfe den ersten Wert genau: Ist 5 > 5?" },
    { id: "entfernecode", type: "code", points: 40, correct: true, options: [], title: "Einen Spieler entfernen", prompt: "Schreibe entferne_spieler(kader, index). Lasse alle Spieler nach index in einer Schleife um einen Platz nach vorne rücken und entferne danach das überzählige letzte Feld mit pop(). Verwende kein del, remove, pop(index) oder Slicing. Die Funktion verändert das übergebene Array und gibt nichts aus. Lasse die vorgegebenen Aufrufe stehen. Wir testen auch den ersten, den letzten und den einzigen Spieler.", starter: 'kader = ["Armin", "Batu", "Kai", "Sven", "Paul", "Milan", "Goran", "Chris", "Nico", "Dennis", "Emin", "Luca"]\n\ndef kader_ausgeben():\n    print("------------------------")\n    print("Kader")\n    print("------------------------")\n    for i in range(len(kader)):\n        print(kader[i])\n\ndef entferne_spieler(kader, index):\n    # 1. Nachfolgende Spieler rücken nach vorne.\n    # 2. Das letzte Feld entfernen.\n    pass\n\nentferne_spieler(kader, 4)\nkader_ausgeben()\n', hint: "for i in range(index, len(kader) - 1): kader[i] = kader[i + 1]. Danach – nicht in der Schleife – kader.pop() ohne Argument.", checks: [
      { expression: "__algolab_mutates__('entferne_spieler', ['Armin', 'Batu', 'Kai', 'Sven', 'Paul', 'Milan', 'Goran', 'Chris', 'Nico', 'Dennis', 'Emin', 'Luca'], (4,), ['Armin', 'Batu', 'Kai', 'Sven', 'Milan', 'Goran', 'Chris', 'Nico', 'Dennis', 'Emin', 'Luca'])", message: "Paul (Index 4) ist entfernt, alle anderen behalten ihre Reihenfolge." },
      { expression: "__algolab_mutates__('entferne_spieler', ['Armin', 'Batu', 'Kai'], (0,), ['Batu', 'Kai']) and __algolab_mutates__('entferne_spieler', ['Armin', 'Batu', 'Kai'], (2,), ['Armin', 'Batu'])", message: "Der erste und der letzte Spieler lassen sich entfernen." },
      { expression: "__algolab_mutates__('entferne_spieler', ['Solo'], (0,), [])", message: "Ein einziger Spieler wird entfernt; die Liste ist danach leer." },
      { expression: "__algolab_loops__('entferne_spieler') and not __algolab_uses__('entferne_spieler', 'remove') and not __algolab_slices__('entferne_spieler') and not any(isinstance(n, " + ast + ".Delete) for n in __algolab_nodes__('entferne_spieler')) and all(not n.args for n in __algolab_nodes__('entferne_spieler') if isinstance(n, " + ast + ".Call) and isinstance(n.func, " + ast + ".Attribute) and n.func.attr == 'pop')", message: "Du lässt die Elemente in einer Schleife nachrücken und nutzt nur pop() ohne Index." },
      { expression: "__algolab_output__.splitlines()[3:] == ['Armin', 'Batu', 'Kai', 'Sven', 'Milan', 'Goran', 'Chris', 'Nico', 'Dennis', 'Emin', 'Luca']", message: "Die Ausgabe zeigt den Kader ohne Paul." }
    ] }
  ];
  const noBuiltins = (name, ...methods) => `not __algolab_uses__('${name}', ${methods.map(m => `'${m}'`).join(", ")})`;
  const [algo, bubble, selection, sortCheck, linear, binary, searchCheck, apply] = modules[1].units;

  algo.ready = true;
  algo.goals.push("Eine Berechnungsvorschrift als Python-Funktion umsetzen");
  algo.readTitle = "Was macht eine Anleitung zum Algorithmus?";
  algo.checkTitle = "Eigenschaften erkennen und einen Algorithmus umsetzen";
  algo.predictionLab = {
    title: "Zwei Vergleiche, ein Durchlauf",
    intro: "In L1.5 hast du zwei Werte vertauscht. Jetzt legst du fest, wann ein Tausch nötig ist. Vergleiche zuerst Index 0 mit Index 1. Tausche, falls links der größere Wert steht. Vergleiche danach Index 1 mit Index 2 und nutze dieselbe Regel.",
    cards: { label: "Ausgangswerte", items: ["Index 0: 7", "Index 1: 4", "Index 2: 2"] },
    review: { unit: "L1.5", label: "Tauschen zweier Werte wiederholen" },
    choices: ["[4, 2, 7]", "[2, 4, 7]", "[7, 4, 2]"],
    cases: [
      {
        id: "first-pass",
        prompt: "Wie sieht die Liste nach dem ersten Durchlauf aus?",
        correct: 0,
        hint: "Nach dem ersten Tausch steht 7 am Index 1. Vergleiche jetzt diesen Wert mit 2.",
        explanation: "7 und 4 tauschen, danach 7 und 2. Die größte Zahl ist rechts. Die ersten beiden Zahlen stehen noch in der falschen Reihenfolge."
      },
      {
        id: "second-pass",
        prompt: "Beginne mit deinem Ergebnis und führe die Regel noch einmal von links nach rechts aus. Was kommt jetzt heraus?",
        correct: 1,
        hint: "Starte mit [4, 2, 7]. Vergleiche zuerst 4 mit 2 und danach den neuen mittleren Wert mit 7.",
        explanation: "Nur 4 und 2 tauschen. Jetzt ist die Liste aufsteigend sortiert. In L2.2 nutzt du diese Idee für Bubble Sort."
      }
    ]
  };
  algo.intro = "Routenplaner, Onlinebanking, Suchmaschinen – aber auch Spielregeln, Bedienungsanleitungen und Kochrezepte: Überall stecken Handlungsanweisungen. Ein Algorithmus ist eine Handlungsanweisung, die eindeutig den Weg zur Lösung eines gegebenen Problems beschreibt. Damit ein Computer ihn ausführen kann, muss er bestimmte Eigenschaften erfüllen.";
  algo.examples = [
    { title: "Allgemeinheit", text: "Ein Algorithmus löst nicht nur einen Einzelfall, sondern eine ganze Klasse gleichartiger Probleme. Ein Verfahren, das die Primzahlen zwischen 3 und 100 findet, muss auch für 3 bis 1000 funktionieren. Deshalb arbeiten unsere Funktionen mit Parametern statt mit festen Werten." },
    { title: "Eindeutigkeit und Ausführbarkeit", text: "Jede Anweisung muss widerspruchsfrei und für den Ausführenden verständlich sein. „Zwiebel in Würfel schneiden“ und danach „Zwiebelringe in die Pfanne geben“ widersprechen sich. „Wasser auf 120 °C erhitzen“ ist bei normalem Luftdruck im Kochtopf nicht ausführbar." },
    { title: "Endlichkeit (Finitheit) und Terminierung", text: "Die Beschreibung besteht aus endlich vielen Anweisungen. Terminiert heißt: Der Algorithmus kommt nach endlich vielen Schritten zu einem Ende und liefert ein Ergebnis. Die Schleife unten terminiert nicht – zahl wird immer größer und bleibt größer als 0.", code: "zahl = 2\nwhile zahl > 0:\n    zahl = zahl * 2\nprint(zahl)  # wird nie erreicht" },
    { title: "Determiniertheit", text: "Gleiche Eingaben liefern immer das gleiche Ergebnis. Eine Anweisung wie „Hausaufgaben bearbeiten“ ist nicht determiniert: Jede Person kommt zu einem anderen Ergebnis. Eine Funktion, die Zufallszahlen verwendet, ist ebenfalls nicht determiniert." },
    { title: "Determinismus", text: "Zu jedem Zeitpunkt gibt es höchstens eine Möglichkeit, wie es weitergeht. Ein Rezept, das „nach Belieben mit Salz oder Zucker würzen“ erlaubt, ist nichtdeterministisch. In Programmen sorgen Bedingungen dafür, dass der nächste Schritt eindeutig feststeht." },
    { title: "Vom Text zur Funktion: die Kfz-Steuer", text: "Diesel: 9,50 € je angefangene 100 cm³ Hubraum, Benzin: 2,00 €. Dazu 2,00 € je g CO₂/km oberhalb des Freibetrags von 95 g/km. Für einen Diesel mit 1990 cm³ und 174 g/km: 20 · 9,50 + (174 − 95) · 2 = 348,00 €. „Angefangene 100“ bedeutet aufrunden: 1990 cm³ zählen als 20 Einheiten, 2000 cm³ ebenfalls als 20, 2001 cm³ als 21.", code: "einheiten = (hubraum + 99) // 100   # aufrunden ohne math\n# alternativ: import math; einheiten = math.ceil(hubraum / 100)" },
    { title: "Struktogramm der Kfz-Steuer", text: "Eine mögliche Lösung als Struktogramm. Vergleiche es mit deinem eigenen Entwurf: Wo stehen die beiden Verzweigungen, und warum wird erst am Ende zurückgegeben?", nsd: { title: "berechne_kfz_steuer(antrieb, hubraum, co2)", blocks: [
      nsdS("Deklaration und Initialisierung: einheiten = aufgerundeter Wert von hubraum / 100"),
      nsdIf('antrieb == "Diesel"', [nsdS("Deklaration und Initialisierung: steuer = einheiten * 9,50")], [nsdS("Deklaration und Initialisierung: steuer = einheiten * 2,00")]),
      nsdIf("co2 > 95", [nsdS("Zuweisung: steuer = steuer + (co2 − 95) * 2,00")]),
      nsdS("Rückgabe: steuer")
    ] } }
  ];
  algo.help = { text: "Für die Kfz-Steuer brauchst du Verzweigungen. In PythonLab kannst du if, elif und else wiederholen.", links: [{ href: "https://jakobsawazki.github.io/PythonLab/#lesson/if", label: "Verzweigungen wiederholen" }] };
  algo.reflections = [
    { id: "definition", title: "Deine Definition", prompt: "Formuliere einen Satz, der den Begriff Algorithmus definiert. Lege danach eine Übersicht der sieben Eigenschaften mit je einem eigenen Beispiel an.", criteria: "Ein Algorithmus ist eine Handlungsanweisung, die eindeutig den Weg zur Lösung eines gegebenen Problems beschreibt. Eigenschaften: Allgemeinheit, Eindeutigkeit, Ausführbarkeit, Endlichkeit, Terminierung, Determiniertheit, Determinismus." },
    { id: "aufbau", title: "Eine Aufbauanleitung als Algorithmus", prompt: "Formuliere für einen Tisch mit einer Platte, vier Beinen, vier Filzgleitern und 16 Schrauben eine nummerierte Aufbauanleitung. Kennzeichne, wo sich Schritte wiederholen, und prüfe deine Anleitung an zwei Eigenschaften.", criteria: "Teile prüfen; Filzgleiter in jedes Bein stecken (4-mal); Platte mit der Unterseite nach oben ablegen; je Bein aufsetzen und vier Schrauben anziehen (4-mal); Tisch umdrehen. Wiederholungen entsprechen Schleifen. Eindeutig: klare Reihenfolge; terminiert: endet nach dem Umdrehen." }
  ];
  algo.situation = { title: "Ein Rechner für das Autohaus", text: "Ein Autohaus möchte Kundinnen und Kunden schon im Verkaufsgespräch die jährliche Kfz-Steuer nennen. Bisher wird mit Taschenrechner und Tabelle gerechnet – fehleranfällig. Du formulierst die Berechnungsvorschrift als Algorithmus und setzt sie als Python-Funktion um, die für jedes Fahrzeug funktioniert." };
  algo.image = lessonPhoto("l2-1-algorithmen", "Zwei Personen vergleichen im Autohaus Fahrzeugdaten am Schreibtisch.", "Welche Rechenschritte braucht ein Programm für die Kfz-Steuer?");
  algo.tasks = [
    { id: "terminierung", points: 15, prompt: "zahl = 2; solange zahl > 0: zahl = zahl * 2. Welche Eigenschaft verletzt dieser Algorithmus?", options: ["Terminierung", "Allgemeinheit", "Ausführbarkeit"], correct: 0, hint: "Kommt der Algorithmus jemals zu einem Ende und liefert ein Ergebnis?" },
    { id: "determiniertheit", points: 15, prompt: "Ein Programm liefert bei denselben Eingabedaten an verschiedenen Tagen unterschiedliche Ergebnisse. Welche Eigenschaft fehlt?", options: ["Endlichkeit", "Determiniertheit", "Eindeutigkeit der Beschreibung"], correct: 1, hint: "Gesucht ist die Eigenschaft „gleiche Voraussetzungen – gleiches Ergebnis“." },
    { id: "determinismus", points: 15, prompt: "Ein Rezept sagt: „Würze nach Belieben mit Salz oder mit Zucker.“ Welche Eigenschaft ist verletzt?", options: ["Determinismus", "Terminierung", "Allgemeinheit"], correct: 0, hint: "Es gibt an dieser Stelle zwei mögliche Fortsetzungen, ohne Vorgabe, welche gewählt wird." },
    { id: "aufrunden", points: 15, prompt: "Wie viele „angefangene 100 cm³“ hat ein Motor mit 1901 cm³ Hubraum?", options: ["19", "20", "1901"], correct: 1, hint: "1900 cm³ sind 19 volle Einheiten. Jeder weitere Kubikzentimeter beginnt eine neue Einheit." },
    { id: "kfzcode", type: "code", points: 40, correct: true, options: [], title: "Die Kfz-Steuer berechnen", prompt: 'Schreibe berechne_kfz_steuer(antrieb, hubraum, co2). antrieb ist "Diesel" oder "Benzin". Gib die Steuer in Euro mit return zurück: 9,50 € (Diesel) bzw. 2,00 € (Benzin) je angefangene 100 cm³ Hubraum plus 2,00 € je g CO₂/km über dem Freibetrag von 95 g/km. Liegt der CO₂-Wert bei höchstens 95, entfällt dieser Anteil (keine negative Steuer). Lasse den print-Aufruf stehen. Wir testen weitere Fahrzeuge, volle Hunderter und niedrige CO₂-Werte.', starter: 'def berechne_kfz_steuer(antrieb, hubraum, co2):\n    # 1. Angefangene 100 cm³ ermitteln (aufrunden).\n    # 2. Satz je nach Antrieb wählen.\n    # 3. CO2-Anteil über 95 g/km berechnen.\n    # 4. Summe zurückgeben.\n    pass\n\nprint(berechne_kfz_steuer("Diesel", 1990, 174))\n', hint: "einheiten = (hubraum + 99) // 100 rundet auf. Für den CO₂-Anteil: if co2 > 95: co2_anteil = (co2 - 95) * 2, sonst 0.", checks: [
      { expression: "__algolab_returns__('berechne_kfz_steuer', ('Diesel', 1990, 174), 348.0)", message: "Diesel, 1990 cm³, 174 g/km ergibt 348,00 €." },
      { expression: "__algolab_returns__('berechne_kfz_steuer', ('Benzin', 1398, 120), 78.0) and __algolab_returns__('berechne_kfz_steuer', ('Diesel', 2001, 140), 289.5)", message: "Benzin- und Dieselfahrzeuge werden mit dem richtigen Satz und aufgerundeten Einheiten berechnet." },
      { expression: "__algolab_returns__('berechne_kfz_steuer', ('Benzin', 1000, 95), 20.0) and __algolab_returns__('berechne_kfz_steuer', ('Diesel', 1500, 80), 142.5)", message: "Volle Hunderter werden nicht aufgerundet; CO₂-Werte bis 95 g/km kosten nichts." },
      { expression: "__algolab_output__.splitlines() == ['348.0']", message: "Der vorgegebene Aufruf gibt 348.0 aus." }
    ] }
  ];

  bubble.ready = true;
  bubble.goals.push("Die Anzahl der Bubble-Phasen benennen", "Bubble Sort optimieren, sobald eine Phase ohne Tausch bleibt");
  bubble.readTitle = "Die größten Werte steigen auf";
  bubble.checkTitle = "Bubble Sort anwenden und implementieren";
  bubble.intro = "Sortierte Daten lassen sich viel schneller durchsuchen – denk an ein Stichwortverzeichnis oder einen Medaillenspiegel. Bubble Sort ist ein vergleichsbasiertes Sortierverfahren: Du vergleichst immer zwei Nachbarn und tauschst sie, wenn der linke größer ist. Nach der ersten Bubble-Phase ist der größte Wert ganz rechts „aufgestiegen“ – wie eine Luftblase im Wasser.";
  bubble.examples = [
    { title: "Das Prinzip in vier Sätzen", text: "1. Starte mit dem ersten Element. Ist es größer als sein rechter Nachbar, tausche beide. 2. Fahre mit dem zweiten Element fort. 3. Wiederhole das bis zum Ende des Arrays – das ist eine Bubble-Phase. 4. Wiederhole die Phasen, bis das Array sortiert ist; das jeweils letzte Element muss nicht mehr betrachtet werden." },
    { title: "Bubble-Phase 1 an einem Beispiel", text: "[5, 4, 9, 1, 3]: 5 > 4 → Tausch. 5 > 9? Nein. 9 > 1 → Tausch. 9 > 3 → Tausch. Ergebnis [4, 5, 1, 3, 9]: Die 9 steht endgültig an Index 4." },
    { title: "Zwei verschachtelte Schleifen", text: "Die äußere Schleife zählt die Bubble-Phasen: i läuft von 1 bis laenge - 1. Die innere Schleife vergleicht die Nachbarn j und j + 1. Weil nach Phase i die letzten i Elemente sortiert sind, läuft j nur bis laenge - i - 1.", code: "laenge = len(zahlen)\nfor i in range(1, laenge):\n    for j in range(laenge - i):\n        if zahlen[j] > zahlen[j + 1]:\n            zwischenspeicher = zahlen[j]\n            zahlen[j] = zahlen[j + 1]\n            zahlen[j + 1] = zwischenspeicher" },
    { title: "Wie viele Bubble-Phasen?", text: "Ohne Optimierung durchläuft Bubble Sort immer laenge - 1 Phasen – auch wenn das Array schon früher sortiert ist. Bei [10, 1, 2, …, 9] steigt die 10 in Phase 1 nach rechts auf; die übrigen acht Phasen tauschen nichts mehr." },
    { title: "Optimierung mit einem Merker", text: "Ein boolescher Merker tausch zeigt, ob in der aktuellen Phase getauscht wurde. Bleibt eine Phase ohne Tausch, ist das Array sortiert und die while-Schleife endet.", code: "bubble_phasen = 0\ntausch = True\nwhile tausch:\n    tausch = False\n    bubble_phasen = bubble_phasen + 1\n    for j in range(len(zahlen) - bubble_phasen):\n        if zahlen[j] > zahlen[j + 1]:\n            # ... tauschen wie oben ...\n            tausch = True" },
    { title: "Best Case und Worst Case", text: "Sortierverfahren vergleicht man über den günstigsten und den ungünstigsten Fall. Für den optimierten Bubble Sort ist ein bereits sortiertes Array der Best Case (eine Phase). Ein absteigend sortiertes Array ist der Worst Case: Jeder Vergleich führt zu einem Tausch." }
  ];
  bubble.stepLab = { title: "Bubble-Phase für Bubble-Phase", text: "Sage vor jedem Schritt voraus, ob getauscht wird. Achte darauf, wie der sortierte Bereich (grün) von rechts wächst. Vergleiche danach die optimierte Variante.", cases: [
    { label: "Beispiel [5, 4, 9, 1, 3]", model: "bubbleSort", args: [[5, 4, 9, 1, 3]] },
    { label: "Lottozahlen [48, 5, 17, 32, 7, 29]", model: "bubbleSort", args: [[48, 5, 17, 32, 7, 29]] },
    { label: "Ohne Optimierung: [10, 1, 2, …, 9]", model: "bubbleSort", args: [[10, 1, 2, 3, 4, 5, 6, 7, 8, 9]] },
    { label: "Optimiert: [10, 1, 2, …, 9]", model: "bubbleSortOptimized", args: [[10, 1, 2, 3, 4, 5, 6, 7, 8, 9]] },
    { label: "Worst Case: absteigend sortiert", model: "bubbleSortOptimized", args: [[6, 5, 4, 3, 2, 1]] }
  ] };
  bubble.reflections = [
    { id: "phasentabelle", title: "Bubble Sort tabellarisch", prompt: "Sortiere [12, 50, 11, 85, 2, 5, 9, 10] mit Bubble Sort. Notiere das Array nach jeder Bubble-Phase in einer eigenen Zeile.", criteria: "Phase 1: [12, 11, 50, 2, 5, 9, 10, 85]; 2: [11, 12, 2, 5, 9, 10, 50, 85]; 3: [11, 2, 5, 9, 10, 12, 50, 85]; 4: [2, 5, 9, 10, 11, 12, 50, 85]; Phasen 5–7 ändern nichts mehr." },
    { id: "optimierung", title: "Optimierung begründen", prompt: "Begründe, warum das Array sortiert sein muss, wenn eine Bubble-Phase ohne Tausch endet. Wie viele Phasen braucht der optimierte Bubble Sort für [10, 1, 2, 3, 4, 5, 6, 7, 8, 9]?", criteria: "Ohne Tausch gilt für jedes Nachbarpaar zahlen[j] <= zahlen[j + 1] – das ist genau die Definition einer aufsteigenden Sortierung. Für das Beispiel: Phase 1 tauscht (die 10 steigt auf), Phase 2 bleibt ohne Tausch → 2 Phasen statt 9." }
  ];
  bubble.situation = { title: "Ordnung in die Lottoziehung", text: "Beim Schulfest zieht ihr sechs Lottozahlen für eine Tombola. Sie werden in der Reihenfolge der Ziehung erfasst: 48, 5, 17, 32, 7, 29. Auf der Leinwand sollen sie aufsteigend erscheinen. Ihr programmiert das Sortieren selbst – und sorgt dafür, dass euer Programm bei bereits sortierten Daten keine Zeit verschwendet." };
  bubble.image = lessonPhoto("l2-2-bubble-sort", "Zwei Jugendliche ordnen Lotteriekugeln neben einer Lostrommel auf dem Schulfest.", "Was passiert, wenn ihr immer zwei benachbarte Kugeln vergleicht?");
  bubble.tasks = [
    { id: "phase1", points: 15, prompt: "Welchen Inhalt hat [5, 4, 9, 1, 3] nach der ersten Bubble-Phase?", options: ["[4, 5, 1, 3, 9]", "[1, 3, 4, 5, 9]", "[4, 5, 9, 1, 3]"], correct: 0, hint: "Vergleiche nacheinander die Paare (5,4), (5,9), (9,1), (9,3) und tausche, wenn links größer ist." },
    { id: "phasenzahl", points: 15, prompt: "Wie viele Bubble-Phasen durchläuft der nicht optimierte Bubble Sort bei einem Array mit 10 Elementen?", options: ["10", "9", "45"], correct: 1, hint: "Nach jeder Phase steht ein weiteres Element endgültig. Für das letzte verbliebene Element ist keine eigene Phase nötig." },
    { id: "optimiert", points: 15, prompt: "Woran erkennt der optimierte Bubble Sort, dass er aufhören darf?", options: ["Eine Bubble-Phase endet ohne einen einzigen Tausch.", "Das erste Element ist das kleinste.", "Es wurden laenge Vergleiche gemacht."], correct: 0, hint: "Was bedeutet es, wenn alle Nachbarpaare bereits in der richtigen Reihenfolge stehen?" },
    { id: "bubblecode", type: "code", points: 35, correct: true, options: [], title: "Bubble Sort implementieren", prompt: "Schreibe bubble_sort(zahlen). Die Funktion sortiert das übergebene Array aufsteigend mit Bubble Sort: zwei verschachtelte Schleifen, Vergleich benachbarter Elemente und Tausch über einen zwischenspeicher. Verwende kein sort, sorted, min oder max. Lasse die vorgegebenen Aufrufe stehen. Wir testen auch doppelte Werte, negative Zahlen, bereits sortierte und leere Arrays.", starter: "def bubble_sort(zahlen):\n    laenge = len(zahlen)\n    # Äußere Schleife: Bubble-Phasen. Innere Schleife: Nachbarn vergleichen und tauschen.\n    pass\n\nlotto = [48, 5, 17, 32, 7, 29]\nbubble_sort(lotto)\nprint(lotto)\n", hint: "for i in range(1, laenge): und darin for j in range(laenge - i):. Vergleiche zahlen[j] > zahlen[j + 1] und tausche mit zwischenspeicher.", checks: [
      { expression: "__algolab_mutates__('bubble_sort', [48, 5, 17, 32, 7, 29], (), [5, 7, 17, 29, 32, 48])", message: "Die Lottozahlen werden aufsteigend sortiert." },
      { expression: "__algolab_mutates__('bubble_sort', [3, -2, 3, 0, -7, 3], (), [-7, -2, 0, 3, 3, 3]) and __algolab_mutates__('bubble_sort', [9, 8, 7, 6, 5, 4, 3, 2, 1], (), [1, 2, 3, 4, 5, 6, 7, 8, 9])", message: "Doppelte, negative und absteigend sortierte Werte werden korrekt sortiert." },
      { expression: "__algolab_mutates__('bubble_sort', [1, 2, 3], (), [1, 2, 3]) and __algolab_mutates__('bubble_sort', [4], (), [4]) and __algolab_mutates__('bubble_sort', [], (), [])", message: "Sortierte Arrays, ein Element und leere Arrays funktionieren." },
      { expression: "__algolab_helper_swap__('bubble_sort') and sum(isinstance(n, (" + ast + ".For, " + ast + ".While)) for n in __algolab_nodes__('bubble_sort')) >= 2 and " + noBuiltins("bubble_sort", "sort", "sorted", "min", "max"), message: "Du sortierst selbst mit zwei Schleifen und Tausch über einen zwischenspeicher." },
      { expression: "__algolab_output__.splitlines() == ['[5, 7, 17, 29, 32, 48]']", message: "Der vorgegebene Aufruf zeigt die sortierten Lottozahlen." }
    ] },
    { id: "bubbleopt", type: "code", points: 20, correct: true, options: [], title: "Optimierter Bubble Sort", prompt: "Schreibe bubble_sort_optimiert(zahlen). Sortiere aufsteigend und brich ab, sobald eine Bubble-Phase ohne Tausch bleibt. Gib die Anzahl der durchlaufenen Bubble-Phasen mit return zurück (die letzte Phase ohne Tausch zählt mit). Mehr als laenge - 1 Phasen sind nie nötig; bei weniger als zwei Elementen ist keine Phase nötig (Rückgabe 0).", starter: "def bubble_sort_optimiert(zahlen):\n    bubble_phasen = 0\n    tausch = True\n    # Solange getauscht wurde: neue Phase, Merker zurücksetzen, Nachbarn vergleichen.\n    pass\n    return bubble_phasen\n\nzahlen = [10, 1, 2, 3, 4, 5, 6, 7, 8, 9]\nprint(bubble_sort_optimiert(zahlen))\nprint(zahlen)\n", hint: "while tausch and bubble_phasen < len(zahlen) - 1: tausch = False; bubble_phasen += 1; innere Schleife bis len(zahlen) - bubble_phasen; nach jedem Tausch tausch = True.", checks: [
      { expression: "__algolab_mutates__('bubble_sort_optimiert', [10, 1, 2, 3, 4, 5, 6, 7, 8, 9], (), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]) and __algolab_returns__('bubble_sort_optimiert', ([10, 1, 2, 3, 4, 5, 6, 7, 8, 9],), 2)", message: "[10, 1, …, 9] ist nach 2 Bubble-Phasen sortiert." },
      { expression: "__algolab_returns__('bubble_sort_optimiert', ([1, 2, 3, 4],), 1) and __algolab_returns__('bubble_sort_optimiert', ([4, 3, 2, 1],), 3)", message: "Best Case: eine Phase; Worst Case: laenge - 1 Phasen." },
      { expression: "__algolab_returns__('bubble_sort_optimiert', ([7],), 0) and __algolab_returns__('bubble_sort_optimiert', ([],), 0) and __algolab_mutates__('bubble_sort_optimiert', [3, 1, 2, 1], (), [1, 1, 2, 3])", message: "Kurze Arrays und doppelte Werte werden korrekt behandelt." },
      { expression: noBuiltins("bubble_sort_optimiert", "sort", "sorted", "min", "max"), message: "Du sortierst ohne fertige Sortierfunktionen." },
      { expression: "__algolab_output__.splitlines() == ['2', '[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]']", message: "Die Ausgabe zeigt 2 Phasen und das sortierte Array." }
    ] }
  ];

  selection.ready = true;
  selection.goals.push("Den unsortierten und den sortierten Bereich unterscheiden");
  selection.readTitle = "Den Kleinsten auswählen und nach vorne holen";
  selection.checkTitle = "Selection Sort anwenden und implementieren";
  selection.intro = "Selection Sort geht vor, wie viele Menschen intuitiv Spielkarten ordnen: Suche das kleinste Element und tausche es mit dem ersten. Suche dann das zweitkleinste und tausche es mit dem zweiten – und so weiter. Links wächst ein sortierter Bereich, rechts schrumpft der unsortierte Bereich. Das Suchen des kleinsten Werts kennst du schon aus L1.4.";
  selection.examples = [
    { title: "Zwei Rollen: akt_idx und min_idx", text: "akt_idx markiert den Anfang des unsortierten Bereichs – hier soll der nächste kleinste Wert hin. min_idx merkt sich den Index des bisher kleinsten Werts. Gemerkt wird der Index, nicht der Wert, damit du anschließend tauschen kannst." },
    { title: "Ein Durchgang an einem Beispiel", text: "[48, 5, 17, 32, 7, 29], akt_idx = 0: Kleinster Wert ist 5 an Index 1. Tausch mit Index 0 → [5, 48, 17, 32, 7, 29]. Sortiert bis Index 0. Nächster Durchgang ab akt_idx = 1: kleinster Wert 7 an Index 4." },
    { title: "Der Algorithmus in Python", text: "Die äußere Schleife läuft bis laenge - 2: Ist alles bis zum vorletzten Element sortiert, steht das letzte automatisch richtig. Getauscht wird nur, wenn sich min_idx verändert hat.", code: "laenge = len(zahlen)\nfor akt_idx in range(laenge - 1):\n    min_idx = akt_idx\n    for j in range(akt_idx + 1, laenge):\n        if zahlen[j] < zahlen[min_idx]:\n            min_idx = j\n    if akt_idx != min_idx:\n        zwischenspeicher = zahlen[akt_idx]\n        zahlen[akt_idx] = zahlen[min_idx]\n        zahlen[min_idx] = zwischenspeicher" },
    { title: "Absteigend sortieren", text: "Für eine absteigende Reihenfolge suchst du in jedem Durchgang den größten statt den kleinsten Wert. Es ändert sich nur der Vergleich: zahlen[j] > zahlen[max_idx]." },
    { title: "Selection Sort und Bubble Sort im Vergleich", text: "Selection Sort braucht immer gleich viele Vergleiche: bei n Elementen (n − 1) + (n − 2) + … + 1 = n · (n − 1) / 2. Er tauscht aber höchstens n − 1-mal – pro Durchgang höchstens einmal. Bubble Sort tauscht oft viel häufiger, kann dafür mit Optimierung bei fast sortierten Daten früh aufhören." },
    { title: "Auch Texte lassen sich vergleichen", text: "Python vergleicht Zeichenketten zeichenweise nach dem Alphabet: \"Armin\" < \"Batu\" ist True. Achtung: Großbuchstaben kommen vor Kleinbuchstaben, \"Zoe\" < \"anna\" ist ebenfalls True. Für Namen mit großem Anfangsbuchstaben funktioniert die alphabetische Sortierung problemlos." }
  ];
  selection.stepLab = { title: "Auswählen, tauschen, weiterrücken", text: "Sage voraus, welcher Index als min_idx übrig bleibt, bevor der Tausch passiert. Der grüne Bereich links ist sortiert und wird nicht mehr angefasst.", cases: [
    { label: "Lottozahlen aufsteigend", model: "selectionSort", args: [[48, 5, 17, 32, 7, 29]] },
    { label: "Zahlenreihe absteigend", model: "selectionSortDescending", args: [[15, 6, 11, 3, 20, 50, 2, 42]] },
    { label: "Buchstaben alphabetisch", model: "selectionSort", args: [["B", "F", "A", "D", "C", "E"]] },
    { label: "Bereits sortiert", model: "selectionSort", args: [[1, 2, 3, 4, 5]] }
  ] };
  selection.reflections = [
    { id: "selectiontabelle", title: "Selection Sort tabellarisch", prompt: "Sortiere [48, 5, 17, 32, 7, 29] mit Selection Sort. Notiere für jeden Durchgang akt_idx, den gefundenen min_idx und das Array nach dem Tausch.", criteria: "akt_idx 0: min_idx 1 → [5, 48, 17, 32, 7, 29]; 1: min_idx 4 → [5, 7, 17, 32, 48, 29]; 2: min_idx 2 → kein Tausch; 3: min_idx 5 → [5, 7, 17, 29, 48, 32]; 4: min_idx 5 → [5, 7, 17, 29, 32, 48]." },
    { id: "selectionvergleich", title: "Welches Verfahren wann?", prompt: "Ein Array ist bis auf ein einziges Element bereits sortiert. Begründe, ob der optimierte Bubble Sort oder Selection Sort weniger Vergleiche braucht. Welches Verfahren tauscht bei einem absteigend sortierten Array seltener?", criteria: "Fast sortiert: Der optimierte Bubble Sort kann nach wenigen Phasen abbrechen, Selection Sort vergleicht immer n · (n − 1) / 2-mal. Absteigend sortiert: Selection Sort tauscht höchstens n − 1-mal, Bubble Sort tauscht bei jedem Vergleich." }
  ];
  selection.situation = { title: "Bestenliste beim Sporttag", text: "Beim Sporttag eurer Schule werden Weitsprungergebnisse und Namen in der Reihenfolge der Anmeldung erfasst. Für die Siegerehrung braucht ihr eine absteigende Bestenliste, für die Urkunden eine alphabetische Namensliste. Ihr setzt Selection Sort ein – einmal für Zahlen, einmal für Texte." };
  selection.image = lessonPhoto("l2-3-selection-sort", "Am Rand der Weitsprunganlage bereiten Jugendliche die Ergebnisliste vor.", "Wie findet ihr aus den übrigen Ergebnissen jeweils den nächsten Platz?");
  selection.tasks = [
    { id: "prinzip", points: 15, prompt: "Was passiert in einem Durchgang des aufsteigenden Selection Sort?", options: ["Der kleinste Wert des unsortierten Bereichs wird an dessen Anfang getauscht.", "Benachbarte Werte werden verglichen und bei Bedarf getauscht.", "Der Bereich wird halbiert und die Mitte geprüft."], correct: 0, hint: "Der Name „Selection“ verrät es: Ein Element wird ausgewählt." },
    { id: "zweidurchgaenge", points: 15, prompt: "Wie sieht [48, 5, 17, 32, 7, 29] nach den ersten zwei Durchgängen des Selection Sort aus?", options: ["[5, 7, 17, 32, 48, 29]", "[5, 17, 7, 32, 29, 48]", "[5, 7, 17, 29, 32, 48]"], correct: 0, hint: "Durchgang 1 holt die 5 nach Index 0. Durchgang 2 sucht den kleinsten Wert ab Index 1." },
    { id: "vergleiche", points: 15, prompt: "Wie viele Vergleiche braucht Selection Sort für 6 Elemente?", options: ["6", "15", "36"], correct: 1, hint: "Im ersten Durchgang 5 Vergleiche, im zweiten 4, dann 3, 2 und 1." },
    { id: "selectioncode", type: "code", points: 30, correct: true, options: [], title: "Selection Sort implementieren", prompt: "Schreibe selection_sort(zahlen). Die Funktion sortiert das übergebene Array aufsteigend mit Selection Sort: Suche im unsortierten Bereich den Index des kleinsten Werts und tausche ihn an den Anfang dieses Bereichs. Verwende kein sort, sorted, min, max oder index. Lasse die vorgegebenen Aufrufe stehen. Wir testen auch Texte, doppelte Werte und leere Arrays.", starter: "def selection_sort(zahlen):\n    laenge = len(zahlen)\n    # Für jeden akt_idx: min_idx suchen, dann tauschen.\n    pass\n\nlotto = [48, 5, 17, 32, 7, 29]\nselection_sort(lotto)\nprint(lotto)\n", hint: "for akt_idx in range(laenge - 1): min_idx = akt_idx; innere Schleife for j in range(akt_idx + 1, laenge); danach tauschen.", checks: [
      { expression: "__algolab_mutates__('selection_sort', [48, 5, 17, 32, 7, 29], (), [5, 7, 17, 29, 32, 48])", message: "Die Lottozahlen werden aufsteigend sortiert." },
      { expression: "__algolab_mutates__('selection_sort', ['Nico', 'Batu', 'Paul', 'Kai', 'Armin'], (), ['Armin', 'Batu', 'Kai', 'Nico', 'Paul']) and __algolab_mutates__('selection_sort', [2, 9, 2, -1, 9], (), [-1, 2, 2, 9, 9])", message: "Namen werden alphabetisch, doppelte und negative Werte korrekt sortiert." },
      { expression: "__algolab_mutates__('selection_sort', [], (), []) and __algolab_mutates__('selection_sort', [5], (), [5]) and __algolab_mutates__('selection_sort', [1, 2, 3], (), [1, 2, 3])", message: "Leere, einelementige und sortierte Arrays funktionieren." },
      { expression: "sum(isinstance(n, (" + ast + ".For, " + ast + ".While)) for n in __algolab_nodes__('selection_sort')) >= 2 and " + noBuiltins("selection_sort", "sort", "sorted", "min", "max", "index"), message: "Du suchst den kleinsten Wert selbst mit verschachtelten Schleifen." },
      { expression: "__algolab_output__.splitlines() == ['[5, 7, 17, 29, 32, 48]']", message: "Der vorgegebene Aufruf zeigt die sortierten Lottozahlen." }
    ] },
    { id: "absteigendcode", type: "code", points: 25, correct: true, options: [], title: "Die Bestenliste absteigend", prompt: "Schreibe selection_sort_absteigend(zahlen). Sortiere das Array absteigend mit Selection Sort, indem du in jedem Durchgang den größten Wert des unsortierten Bereichs nach vorne holst. Keine fertigen Sortierfunktionen.", starter: "def selection_sort_absteigend(zahlen):\n    # Wie selection_sort, aber den größten Wert suchen.\n    pass\n\nweiten = [15, 6, 11, 3, 20, 50, 2, 42]\nselection_sort_absteigend(weiten)\nprint(weiten)\n", hint: "Benenne min_idx in max_idx um und drehe den Vergleich: zahlen[j] > zahlen[max_idx].", checks: [
      { expression: "__algolab_mutates__('selection_sort_absteigend', [15, 6, 11, 3, 20, 50, 2, 42], (), [50, 42, 20, 15, 11, 6, 3, 2])", message: "Die acht Zahlen werden absteigend sortiert." },
      { expression: "__algolab_mutates__('selection_sort_absteigend', [1, 3, 3, -4], (), [3, 3, 1, -4]) and __algolab_mutates__('selection_sort_absteigend', [], (), [])", message: "Doppelte, negative Werte und leere Arrays funktionieren." },
      { expression: noBuiltins("selection_sort_absteigend", "sort", "sorted", "min", "max", "index", "reverse"), message: "Du sortierst ohne fertige Hilfen." },
      { expression: "__algolab_output__.splitlines() == ['[50, 42, 20, 15, 11, 6, 3, 2]']", message: "Der vorgegebene Aufruf zeigt die absteigende Bestenliste." }
    ] }
  ];

  sortCheck.ready = true;
  sortCheck.goals.push("Logische Fehler in einem Sortieralgorithmus finden und beheben");
  sortCheck.readTitle = "Vertrauen ist gut, Testen ist besser";
  sortCheck.checkTitle = "Algorithmen analysieren, korrigieren und anwenden";
  sortCheck.intro = "Ein Sortieralgorithmus, der bei deinem Beispiel funktioniert, kann bei anderen Daten trotzdem falsch sein. Profis prüfen ihn deshalb systematisch: mit Schreibtischtests, mit Randfällen und mit gezielt gewählten Testdaten. In dieser Einheit analysierst du fremde Algorithmen, findest logische Fehler und wendest Sortieren auf neue Probleme an.";
  sortCheck.examples = [
    { title: "Einen unbekannten Algorithmus erkennen", text: "Ein Algorithmus merkt sich mit index_klein den Index des kleinsten Werts im Bereich ab zaehler1 und tauscht ihn am Ende des Durchgangs nach vorne. Das ist Selection Sort – auch wenn die Variablen anders heißen. Achte auf die Struktur, nicht auf die Namen.", code: 'a = ["B", "F", "A", "D", "C", "E"]\nfor zaehler1 in range(len(a) - 1):\n    index_klein = zaehler1\n    for zaehler2 in range(zaehler1 + 1, len(a)):\n        if a[zaehler2] < a[index_klein]:\n            index_klein = zaehler2\n    if zaehler1 != index_klein:\n        merker = a[zaehler1]\n        a[zaehler1] = a[index_klein]\n        a[index_klein] = merker' },
    { title: "Typische logische Fehler", text: "Off-by-one: Die äußere Schleife startet bei 0 statt bei 1, dann greift range(laenge - zaehler1) zu weit. Falscher Vergleich: zahlen[j] < zahlen[zaehler1 + 1] statt zahlen[j] < zahlen[j + 1]. Falscher Tausch: Der zwischenspeicher wird nicht zurückgeschrieben. Solche Fehler erzeugen keine Fehlermeldung – nur ein falsches Ergebnis." },
    { title: "Gute Testdaten wählen", text: "Teste mindestens: ein leeres Array, ein Element, bereits sortierte Daten, umgekehrt sortierte Daten, doppelte Werte, negative Zahlen. Ein Fehler zeigt sich oft erst bei einem dieser Randfälle." },
    { title: "Umsortieren ohne Sortieren", text: "Bei einer Gewinnziehung wird zuerst der niedrigste Preis gezogen, zuletzt der Hauptpreis. Für die Anzeige „Hauptgewinn zuerst“ musst du die Losnummern nicht nach Größe sortieren, sondern ihre Reihenfolge umdrehen – die Technik aus L1.5." }
  ];
  sortCheck.stepLab = { title: "Zwei Verfahren, dieselben Daten", text: "Vergleiche Bubble Sort und Selection Sort an denselben Daten. Zähle Vergleiche und Tauschvorgänge in der Variablenleiste mit. Welches Verfahren ist bei fast sortierten Daten im Vorteil?", cases: [
    { label: "Bubble Sort (optimiert): [96, 5, 38, 55, 11, 17]", model: "bubbleSortOptimized", args: [[96, 5, 38, 55, 11, 17]] },
    { label: "Selection Sort: [96, 5, 38, 55, 11, 17]", model: "selectionSort", args: [[96, 5, 38, 55, 11, 17]] },
    { label: "Bubble Sort (optimiert): fast sortiert", model: "bubbleSortOptimized", args: [[1, 2, 3, 5, 4, 6, 7]] },
    { label: "Selection Sort: fast sortiert", model: "selectionSort", args: [[1, 2, 3, 5, 4, 6, 7]] },
    { label: "Gewinnlose umdrehen", model: "reverse", args: [[1000254, 1000365, 1000587, 1000698, 1000146]] }
  ] };
  sortCheck.reflections = [
    { id: "fehleranalyse", title: "Fehler im Struktogramm", prompt: "Ein Bubble Sort soll [96, 5, 38, 55, 11, 17] absteigend sortieren. Im Entwurf startet die äußere Schleife bei zaehler1 = 0, der Vergleich lautet zahlenreihe[zaehler2] < zahlenreihe[zaehler1 + 1] und beim Tausch wird zahlenreihe[zaehler2 + 1] = zahlenreihe[zaehler2] geschrieben. Benenne die drei Fehler und korrigiere sie.", criteria: "Start bei zaehler1 = 1; Vergleich zahlenreihe[zaehler2] < zahlenreihe[zaehler2 + 1]; im Tausch zahlenreihe[zaehler2 + 1] = merker. Ergebnis: [96, 55, 38, 17, 11, 5]." },
    { id: "testplan", title: "Dein Testplan", prompt: "Lege für eine eigene Sortierfunktion eine Tabelle mit sechs Testfällen an: Eingabe, erwartete Ausgabe, was der Fall prüft.", criteria: "Z. B. [] → [] (leer), [7] → [7] (ein Element), [1, 2, 3] → unverändert (Best Case), [3, 2, 1] → [1, 2, 3] (Worst Case), [2, 1, 2] → [1, 2, 2] (Duplikate), [0, -5, 3] → [-5, 0, 3] (negative Zahlen)." }
  ];
  sortCheck.situation = { title: "Qualitätskontrolle für die Vereinssoftware", text: "Ein Sportverein nutzt eine selbstgeschriebene Software für Lotterie, Mannschaftsaufstellung und Ergebnislisten. Einige Funktionen liefern falsche Reihenfolgen. Ihr übernehmt die Qualitätskontrolle: Algorithmen erkennen, Fehler finden, korrigieren und den Kader alphabetisch ausgeben." };
  sortCheck.image = lessonPhoto("l2-4-sortierverfahren", "Ein Team im Vereinsheim vergleicht eine Papierliste mit den Ergebnissen am Laptop.", "Mit welchen Testdaten findet ihr Fehler in der Reihenfolge?");
  sortCheck.tasks = [
    { id: "erkennen", points: 15, prompt: "Ein Algorithmus merkt sich in jedem Durchgang den Index des kleinsten Werts und tauscht ihn am Ende des Durchgangs nach vorne. Um welches Verfahren handelt es sich?", options: ["Bubble Sort", "Selection Sort", "Lineare Suche"], correct: 1, hint: "Bei welchem Verfahren gibt es pro Durchgang höchstens einen Tausch?" },
    { id: "ergebnis", points: 15, prompt: 'Welches Ergebnis liefert der Selection-Sort-Algorithmus für a = ["B", "F", "A", "D", "C", "E"]?', options: ['["A", "B", "C", "D", "E", "F"]', '["F", "E", "D", "C", "B", "A"]', '["B", "F", "A", "D", "C", "E"]'], correct: 0, hint: "Zeichenketten werden alphabetisch verglichen: \"A\" < \"B\"." },
    { id: "umdrehen", points: 15, prompt: "Losnummern werden vom niedrigsten Preis bis zum Hauptpreis gezogen. Wie bringst du sie in die Reihenfolge „Hauptpreis zuerst“?", options: ["Aufsteigend sortieren", "Die Reihenfolge umdrehen", "Absteigend sortieren"], correct: 1, hint: "Die Losnummern haben nichts mit dem Wert des Preises zu tun – nur ihre Ziehungsreihenfolge zählt." },
    { id: "kadercode", type: "code", points: 30, correct: true, options: [], title: "Den Kader alphabetisch sortieren", prompt: 'Schreibe kader_sortieren(kader). Sortiere die Namen alphabetisch mit einem selbst programmierten Verfahren (Bubble Sort oder Selection Sort). Keine fertigen Sortierfunktionen. Lasse die vorgegebenen Aufrufe stehen.', starter: 'def kader_sortieren(kader):\n    # Bubble Sort oder Selection Sort – du entscheidest.\n    pass\n\nkader = ["Nico", "Batu", "Paul", "Kai", "Sven", "Milan", "Goran", "Chris", "Armin", "Dennis", "Emin", "Luca"]\nkader_sortieren(kader)\nprint("Kader alphabetisch sortiert:")\nprint(kader)\n', hint: "Du kannst deine Funktion aus L2.2 oder L2.3 übernehmen – Zeichenketten vergleichst du genauso mit < und >.", checks: [
      { expression: "__algolab_mutates__('kader_sortieren', ['Nico', 'Batu', 'Paul', 'Kai', 'Sven', 'Milan', 'Goran', 'Chris', 'Armin', 'Dennis', 'Emin', 'Luca'], (), ['Armin', 'Batu', 'Chris', 'Dennis', 'Emin', 'Goran', 'Kai', 'Luca', 'Milan', 'Nico', 'Paul', 'Sven'])", message: "Der Kader wird alphabetisch sortiert." },
      { expression: "__algolab_mutates__('kader_sortieren', ['Zoe', 'Ada'], (), ['Ada', 'Zoe']) and __algolab_mutates__('kader_sortieren', [], (), [])", message: "Auch andere und leere Kader funktionieren." },
      { expression: "__algolab_loops__('kader_sortieren') and " + noBuiltins("kader_sortieren", "sort", "sorted", "min", "max"), message: "Du sortierst mit einem eigenen Verfahren." },
      { expression: "__algolab_output__.splitlines()[-1] == \"['Armin', 'Batu', 'Chris', 'Dennis', 'Emin', 'Goran', 'Kai', 'Luca', 'Milan', 'Nico', 'Paul', 'Sven']\"", message: "Die Ausgabe zeigt den sortierten Kader." }
    ] },
    { id: "fehlercode", type: "code", points: 25, correct: true, options: [], title: "Einen fehlerhaften Algorithmus reparieren", prompt: "Die Funktion absteigend_sortieren soll mit Bubble Sort absteigend sortieren. Sie enthält drei logische Fehler (siehe Reflexion „Fehler im Struktogramm“). Korrigiere die Funktion, ohne das Verfahren zu wechseln.", starter: "def absteigend_sortieren(zahlenreihe):\n    laenge = len(zahlenreihe)\n    for zaehler1 in range(0, laenge):\n        for zaehler2 in range(laenge - zaehler1):\n            if zahlenreihe[zaehler2] < zahlenreihe[zaehler1 + 1]:\n                merker = zahlenreihe[zaehler2]\n                zahlenreihe[zaehler2] = zahlenreihe[zaehler2 + 1]\n                zahlenreihe[zaehler2 + 1] = zahlenreihe[zaehler2]\n\nzahlen = [96, 5, 38, 55, 11, 17]\nabsteigend_sortieren(zahlen)\nprint(zahlen)\n", hint: "Prüfe Startwert der äußeren Schleife (IndexError bei zaehler1 = 0), den Vergleichspartner (Nachbar von zaehler2) und was beim Tausch in das rechte Feld geschrieben werden muss.", checks: [
      { expression: "__algolab_mutates__('absteigend_sortieren', [96, 5, 38, 55, 11, 17], (), [96, 55, 38, 17, 11, 5])", message: "Die Zahlenreihe wird absteigend sortiert." },
      { expression: "__algolab_mutates__('absteigend_sortieren', [1, 2, 3, 4], (), [4, 3, 2, 1]) and __algolab_mutates__('absteigend_sortieren', [2, 7, 2], (), [7, 2, 2]) and __algolab_mutates__('absteigend_sortieren', [], (), [])", message: "Weitere Testdaten und Randfälle werden korrekt sortiert." },
      { expression: "__algolab_helper_swap__('absteigend_sortieren') and " + noBuiltins("absteigend_sortieren", "sort", "sorted", "reverse"), message: "Das Verfahren bleibt ein Bubble Sort mit Tausch über merker." },
      { expression: "__algolab_output__.splitlines() == ['[96, 55, 38, 17, 11, 5]']", message: "Der vorgegebene Aufruf zeigt das korrekte Ergebnis." }
    ] }
  ];

  linear.ready = true;
  linear.goals.push("Eine Suche mit gefunden-Merker und vorzeitigem Abbruch umsetzen", "Lineare Suche zum Verschlüsseln nutzen");
  linear.readTitle = "Eins nach dem anderen prüfen";
  linear.checkTitle = "Lineare Suche anwenden und implementieren";
  linear.intro = "Die lineare Suche ist der einfachste Suchalgorithmus: Jedes Arrayelement wird der Reihe nach daraufhin geprüft, ob es mit dem gesuchten Wert übereinstimmt. Ein Merker gefunden (True/False) hält das Ergebnis fest. Die Daten müssen dafür nicht sortiert sein – im ungünstigsten Fall prüfst du aber jedes einzelne Element.";
  linear.examples = [
    { title: "Mit einem gefunden-Merker", text: "gefunden startet mit False. Stimmt ein Element mit dem gesuchten Wert überein, wird gefunden auf True gesetzt. Nach der Schleife entscheidet gefunden über die Ausgabe.", code: 'gefunden = False\nfor i in range(len(mnr)):\n    if mnr[i] == nummer:\n        gefunden = True\nif gefunden:\n    print("Zutritt gewährt")\nelse:\n    print("Zutritt verweigert")' },
    { title: "Früher aufhören mit while", text: "Die for-Schleife prüft weiter, obwohl das Ergebnis schon feststeht. Eine while-Schleife kann abbrechen, sobald gefunden True ist. Die Bedingung prüft zuerst gefunden und dann, ob der zaehler noch ein gültiger Index ist.", code: "gefunden = False\nzaehler = 0\nwhile gefunden == False and zaehler < len(kader):\n    if kader[zaehler] == spielername:\n        gefunden = True\n    else:\n        zaehler = zaehler + 1" },
    { title: "Als Funktion mit return", text: "In einer Funktion kannst du direkt mit return True abbrechen. Erst wenn die Schleife ohne Treffer endet, gibt die Funktion False zurück. Achtung: return False darf nicht im else-Zweig innerhalb der Schleife stehen – sonst endet die Suche schon nach dem ersten Element.", code: "def enthalten(liste, gesucht):\n    for i in range(len(liste)):\n        if liste[i] == gesucht:\n            return True\n    return False" },
    { title: "Wie viele Vergleiche?", text: "Best Case: Das gesuchte Element steht vorne – 1 Vergleich. Worst Case: Es steht ganz hinten oder fehlt – so viele Vergleiche wie Elemente. Bei 1000 Mitgliedern sind das bis zu 1000 Vergleiche." },
    { title: "Suchen in zwei parallelen Arrays", text: "Für eine einfache Verschlüsselung (Substitution) stehen in alphabet_klar die Buchstaben A–Z und in alphabet_geheim am gleichen Index der Ersatzbuchstabe. Du suchst den Index des Klarbuchstabens und liest am selben Index den Geheimbuchstaben.", code: 'alphabet_klar = ["A", "B", "C", "D", "E", ...]\nalphabet_geheim = ["A", "D", "Z", "V", "P", ...]\n# B steht an Index 1 → Geheimbuchstabe alphabet_geheim[1] = "D"' }
  ];
  linear.stepLab = { title: "Suchen, bis es passt", text: "Zähle die Vergleiche mit. Vergleiche die for-Variante, die immer bis zum Ende läuft, mit der while-Variante, die abbricht.", cases: [
    { label: "42 suchen (mit Abbruch)", model: "linearSearch", args: [[17, 8, 31, 5, 42, 25, 12, 39], 42] },
    { label: "42 suchen (for ohne Abbruch)", model: "linearSearchAll", args: [[17, 8, 31, 5, 42, 25, 12, 39], 42] },
    { label: "Spielername im Kader", model: "linearSearch", args: [["Armin", "Batu", "Kai", "Sven", "Paul", "Milan"], "Paul"] },
    { label: "Nicht enthalten (Worst Case)", model: "linearSearch", args: [[10, 12, 8, 11, 3, 15, 5, 1, 2], 7] }
  ] };
  linear.reflections = [
    { id: "lineartest", title: "Vergleiche zählen", prompt: "Gegeben ist [10, 12, 8, 11, 3, 15, 5, 1, 2]. Nach wie vielen Vergleichen findet die lineare Suche die 2, die 10 und die 15? Wie viele Vergleiche sind es für die 7?", criteria: "2: 9 Vergleiche (letztes Element). 10: 1 Vergleich. 15: 6 Vergleiche. 7 fehlt: alle 9 Elemente werden geprüft." },
    { id: "lineartransfer", title: "Wann lohnt sich die lineare Suche?", prompt: "Nenne zwei Situationen, in denen die lineare Suche sinnvoll ist, und eine, in der sie zu langsam wird. Begründe mit der Anzahl der Vergleiche.", criteria: "Sinnvoll bei kleinen oder unsortierten Daten und wenn nur selten gesucht wird. Zu langsam bei sehr großen Datenbeständen mit vielen Suchanfragen (z. B. Millionen Kundennummern) – dort lohnt es sich, einmal zu sortieren und binär zu suchen." }
  ];
  linear.situation = { title: "Einlasskontrolle im Sportverein", text: "Beim Vereinsabend dürfen nur Mitglieder in den Saal. Am Eingang wird die Mitgliedsnummer eingegeben, die Software prüft sie gegen die Mitgliederliste. Außerdem möchte die Jugendabteilung eine einfache Geheimschrift für ihre Schnitzeljagd. Beide Aufgaben löst ihr mit der linearen Suche." };
  linear.image = lessonPhoto("l2-5-lineare-suche", "Am Eingang zum Vereinsabend gleicht ein Team einen Mitgliedsausweis mit einer Liste ab.", "Wie prüft ihr eine Mitgliedsnummer, wenn die Liste unsortiert ist?");
  linear.tasks = [
    { id: "vergleiche", points: 20, prompt: "Nach wie vielen Vergleichen findet die lineare Suche die Zahl 2 in [10, 12, 8, 11, 3, 15, 5, 1, 2]?", options: ["2", "9", "5"], correct: 1, hint: "Die lineare Suche beginnt bei Index 0. An welchem Index steht die 2?" },
    { id: "sortiert", points: 20, prompt: "Muss ein Array für die lineare Suche sortiert sein?", options: ["Ja, sonst findet sie nichts.", "Nein, sie prüft jedes Element der Reihe nach.", "Nur bei Zahlen, nicht bei Texten."], correct: 1, hint: "Die lineare Suche überspringt kein Element." },
    { id: "mitgliedcode", type: "code", points: 25, correct: true, options: [], title: "Ist die Nummer ein Mitglied?", prompt: "Schreibe ist_mitglied(mnr, nummer). Die Funktion prüft mit einer linearen Suche, ob nummer im Array mnr vorkommt, und gibt True oder False zurück. Verwende eine Schleife – keine Hilfen wie in, index oder count. Lasse die vorgegebenen Aufrufe stehen.", starter: "def ist_mitglied(mnr, nummer):\n    gefunden = False\n    # Jedes Element prüfen.\n    return gefunden\n\nmnr = [1001, 1019, 1014, 1009, 1005, 1002, 1018, 1008, 1003, 1010]\nif ist_mitglied(mnr, 1018):\n    print(\"Zutritt gewährt\")\nelse:\n    print(\"Zutritt verweigert\")\nprint(ist_mitglied(mnr, 1011))\n", hint: "for i in range(len(mnr)): if mnr[i] == nummer: gefunden = True. Optional: mit while früher abbrechen.", checks: [
      { expression: "__algolab_returns__('ist_mitglied', ([1001, 1019, 1014, 1009, 1005], 1009), True) and __algolab_returns__('ist_mitglied', ([1001, 1019, 1014, 1009, 1005], 1011), False)", message: "Vorhandene Nummern liefern True, fehlende False." },
      { expression: "__algolab_returns__('ist_mitglied', ([1001, 1019, 1014], 1001), True) and __algolab_returns__('ist_mitglied', ([1001, 1019, 1014], 1014), True) and __algolab_returns__('ist_mitglied', ([], 1001), False)", message: "Erstes und letztes Element sowie leere Listen funktionieren." },
      { expression: "__algolab_loops__('ist_mitglied') and not __algolab_compares__('ist_mitglied') and " + noBuiltins("ist_mitglied", "index", "count"), message: "Du suchst selbst mit einer Schleife, ohne in, index oder count." },
      { expression: "__algolab_output__.splitlines() == ['Zutritt gewährt', 'False']", message: "Die vorgegebenen Aufrufe geben „Zutritt gewährt“ und False aus." }
    ] },
    { id: "geheimcode", type: "code", points: 35, correct: true, options: [], title: "Eine Geheimschrift für die Schnitzeljagd", prompt: "Schreibe verschluesseln(buchstabe). Suche den Großbuchstaben mit einer linearen Suche in alphabet_klar und gib den Buchstaben am selben Index aus alphabet_geheim zurück. Kommt das Zeichen nicht vor (z. B. ein Leerzeichen), gib es unverändert zurück. Keine Hilfen wie index, find oder dict.", starter: 'alphabet_klar = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"]\nalphabet_geheim = ["A", "D", "Z", "V", "P", "H", "W", "X", "B", "Q", "R", "C", "O", "Y", "E", "G", "U", "L", "M", "F", "J", "S", "T", "I", "K", "N"]\n\ndef verschluesseln(buchstabe):\n    # Index des Klarbuchstabens suchen, Geheimbuchstaben zurückgeben.\n    pass\n\nprint(verschluesseln("B"))\nprint(verschluesseln("E"))\nprint(verschluesseln("D"))\n', hint: "Starte mit geheim = buchstabe. Durchlaufe alphabet_klar; bei Gleichheit geheim = alphabet_geheim[i]. Gib geheim nach der Schleife zurück.", checks: [
      { expression: "__algolab_returns__('verschluesseln', ('B',), 'D') and __algolab_returns__('verschluesseln', ('E',), 'P') and __algolab_returns__('verschluesseln', ('D',), 'V')", message: "B → D, E → P und D → V." },
      { expression: "__algolab_returns__('verschluesseln', ('A',), 'A') and __algolab_returns__('verschluesseln', ('Z',), 'N')", message: "Erster und letzter Buchstabe werden korrekt verschlüsselt." },
      { expression: "__algolab_returns__('verschluesseln', (' ',), ' ') and __algolab_returns__('verschluesseln', ('!',), '!')", message: "Zeichen außerhalb des Alphabets bleiben unverändert." },
      { expression: "__algolab_loops__('verschluesseln') and " + noBuiltins("verschluesseln", "index", "find", "dict", "zip", "translate"), message: "Du suchst den Index selbst mit einer Schleife." },
      { expression: "__algolab_output__.splitlines() == ['D', 'P', 'V']", message: "Die vorgegebenen Aufrufe geben D, P und V aus." }
    ] }
  ];

  binary.ready = true;
  binary.goals.push("Die Mitte mit ganzzahliger Division bestimmen", "Gefunden und nicht gefunden sicher unterscheiden");
  binary.readTitle = "Halbieren statt durchprobieren";
  binary.checkTitle = "Binäre Suche anwenden und implementieren";
  binary.intro = "Wie suchst du ein Wort im Wörterbuch? Du schlägst irgendwo in der Mitte auf und entscheidest: weiter vorne oder weiter hinten. Genau so arbeitet die binäre Suche – Voraussetzung ist, dass das Array sortiert ist. Mit jedem Vergleich halbiert sie den Suchbereich. Bei 1000 Elementen genügen höchstens 10 Vergleiche statt bis zu 1000.";
  binary.examples = [
    { title: "Die Vorgehensweise", text: "1. index_anfang auf das erste, index_ende auf das letzte Element setzen. 2. Die Mitte bestimmen (abrunden). 3. Ist das gesuchte Element kleiner als das Element in der Mitte, index_ende = index_mitte - 1. 4. Ist es größer, index_anfang = index_mitte + 1. 5. Ist es gleich: gefunden! 6. Wiederhole ab Schritt 2, solange index_anfang <= index_ende." },
    { title: "Abrunden der Mitte", text: "(0 + 9) / 2 ergibt 4.5 – kein gültiger Index. Mit int((0 + 9) / 2) oder (0 + 9) // 2 erhältst du 4. Beide schneiden den Nachkommaanteil ab; für nichtnegative Zahlen ist das Abrunden.", code: "index_mitte = (index_anfang + index_ende) // 2\n# gleichwertig: int((index_anfang + index_ende) / 2)" },
    { title: "Der Algorithmus in Python", text: "Die Schleife läuft, solange nichts gefunden wurde und der Suchbereich nicht leer ist. Ist index_anfang größer als index_ende, gibt es keinen Kandidaten mehr – das Element fehlt.", code: "gefunden = False\nindex_anfang = 0\nindex_ende = len(liste) - 1\nwhile gefunden == False and index_anfang <= index_ende:\n    index_mitte = (index_anfang + index_ende) // 2\n    if liste[index_mitte] == gesucht:\n        gefunden = True\n    elif liste[index_mitte] > gesucht:\n        index_ende = index_mitte - 1\n    else:\n        index_anfang = index_mitte + 1" },
    { title: "Warum ± 1?", text: "Das Element an index_mitte wurde bereits geprüft. Deshalb beginnt der neue Bereich bei index_mitte + 1 bzw. endet bei index_mitte - 1. Setzt du nur index_ende = index_mitte, kann die Schleife bei zwei verbleibenden Elementen endlos laufen – die Terminierung aus L2.1 wäre verletzt." },
    { title: "Unsortierte Daten erst sortieren", text: "Die Mitgliedsnummern liegen in der Reihenfolge des Vereinseintritts vor. Bevor du binär suchst, sortierst du sie einmal – zum Beispiel mit deinem Bubble Sort. Das lohnt sich, wenn danach sehr oft gesucht wird." }
  ];
  binary.stepLab = { title: "Der Suchbereich schrumpft", text: "Der gestrichelte Bereich ist der aktuelle Suchbereich. Sage index_mitte voraus, bevor du klickst. Teste auch eine erfolglose Suche.", cases: [
    { label: "42 suchen", model: "binarySearch", args: [[3, 8, 11, 17, 20, 25, 31, 39, 42, 57], 42] },
    { label: "Gewinnlos 85665", model: "binarySearch", args: [[11586, 12569, 22254, 23654, 32541, 55589, 85665, 87512, 98521, 98741], 85665] },
    { label: "2 in neun Zahlen", model: "binarySearch", args: [[1, 2, 3, 5, 8, 10, 11, 12, 15], 2] },
    { label: "Nicht enthalten: 40", model: "binarySearch", args: [[3, 8, 11, 17, 20, 25, 31, 39, 42, 57], 40] },
    { label: "Vergleich: lineare Suche nach 42", model: "linearSearch", args: [[3, 8, 11, 17, 20, 25, 31, 39, 42, 57], 42] }
  ] };
  binary.reflections = [
    { id: "binaertest", title: "Dein Schreibtischtest", prompt: "Suche 85665 in [11586, 12569, 22254, 23654, 32541, 55589, 85665, 87512, 98521, 98741]. Notiere für jeden Durchlauf index_anfang, index_ende, index_mitte, den Wert in der Mitte und die Entscheidung.", criteria: "0/9/4: 32541 < 85665 → index_anfang = 5. 5/9/7: 87512 > 85665 → index_ende = 6. 5/6/5: 55589 < 85665 → index_anfang = 6. 6/6/6: 85665 gefunden. 4 Vergleiche statt 7 bei der linearen Suche." },
    { id: "binaerwachstum", title: "Wie schnell wächst der Aufwand?", prompt: "Wie viele Vergleiche braucht die binäre Suche höchstens bei 15, 31, 1023 und 1 000 000 Elementen? Erkläre das Muster.", criteria: "15 → 4, 31 → 5, 1023 → 10, 1 000 000 → 20. Jeder Vergleich halbiert den Bereich; verdoppelt sich die Datenmenge, kommt nur ein Vergleich hinzu (logarithmisches Wachstum)." }
  ];
  binary.situation = { title: "Habe ich gewonnen?", text: "Bei der großen Tombola des Vereins gibt es zehn Gewinnlose, aufsteigend sortiert ausgehängt. Hunderte Gäste wollen gleichzeitig wissen, ob ihr Los dabei ist. Eure App soll blitzschnell antworten – auch dann, wenn es später tausende Gewinnlose gibt." };
  binary.image = lessonPhoto("l2-6-binaere-suche", "Zwei Gäste mit Losen schauen beim Vereinsfest auf eine ausgehängte Gewinnliste.", "Wie hilft euch die sortierte Liste, ein Gewinnlos schneller zu finden?");
  binary.tasks = [
    { id: "voraussetzung", points: 15, prompt: "Welche Voraussetzung muss ein Array für die binäre Suche erfüllen?", options: ["Es muss sortiert sein.", "Es darf keine doppelten Werte enthalten.", "Es muss eine gerade Anzahl an Elementen haben."], correct: 0, hint: "Die Entscheidung „links oder rechts weitersuchen“ funktioniert nur unter einer Bedingung." },
    { id: "mitte", points: 15, prompt: "index_anfang = 5 und index_ende = 9. Welchen Wert hat index_mitte = (index_anfang + index_ende) // 2?", options: ["7", "7.5", "4"], correct: 0, hint: "(5 + 9) // 2 = 14 // 2. Die ganzzahlige Division liefert keinen Nachkommaanteil." },
    { id: "zwei", points: 20, prompt: "Nach wie vielen Vergleichen findet die binäre Suche die 2 in [1, 2, 3, 5, 8, 10, 11, 12, 15]?", options: ["1", "2", "8"], correct: 1, hint: "Erste Mitte: Index (0 + 8) // 2 = 4, Wert 8. 2 < 8 → index_ende = 3. Neue Mitte?" },
    { id: "binaercode", type: "code", points: 50, correct: true, options: [], title: "Die Gewinnlos-App", prompt: "Schreibe ist_gewinnlos(ln_gewinne, losnr). ln_gewinne ist aufsteigend sortiert. Die Funktion prüft mit der binären Suche, ob losnr enthalten ist, und gibt True oder False zurück. Halbiere den Suchbereich mit index_anfang, index_ende und index_mitte. Keine Hilfen wie in, index, count oder bisect. Wir prüfen zusätzlich, dass deine Suche wirklich halbiert und nicht jedes Element ansieht.", starter: 'def ist_gewinnlos(ln_gewinne, losnr):\n    gefunden = False\n    index_anfang = 0\n    index_ende = len(ln_gewinne) - 1\n    # Solange nicht gefunden und Bereich nicht leer: Mitte prüfen, Bereich anpassen.\n    return gefunden\n\nln_gewinne = [11586, 12569, 22254, 23654, 32541, 55589, 85665, 87512, 98521, 98741]\nprint(ist_gewinnlos(ln_gewinne, 85665))\nprint(ist_gewinnlos(ln_gewinne, 85666))\n', hint: "while gefunden == False and index_anfang <= index_ende: index_mitte = (index_anfang + index_ende) // 2; dann if / elif / else wie im Beispiel.", checks: [
      { expression: "__algolab_returns__('ist_gewinnlos', ([11586, 12569, 22254, 23654, 32541, 55589, 85665, 87512, 98521, 98741], 85665), True) and __algolab_returns__('ist_gewinnlos', ([11586, 12569, 22254, 23654, 32541, 55589, 85665, 87512, 98521, 98741], 85666), False)", message: "Ein Gewinnlos wird gefunden, eine fehlende Nummer nicht." },
      { expression: "all(__algolab_returns__('ist_gewinnlos', ([1, 4, 9, 16, 25, 36, 49], v), True) for v in [1, 4, 9, 16, 25, 36, 49]) and all(__algolab_returns__('ist_gewinnlos', ([1, 4, 9, 16, 25, 36, 49], v), False) for v in [0, 5, 50])", message: "Jede Position (auch Rand und Mitte) wird gefunden; Werte davor, dazwischen und dahinter nicht." },
      { expression: "__algolab_returns__('ist_gewinnlos', ([], 3), False) and __algolab_returns__('ist_gewinnlos', ([3], 3), True) and __algolab_returns__('ist_gewinnlos', ([3, 8], 8), True)", message: "Leere, einelementige und zweielementige Listen funktionieren ohne Endlosschleife." },
      { expression: "(lambda Probe: (lambda p: (__algolab_returns__('ist_gewinnlos', (p, 1023), True), p.zugriffe)[1] <= 40)(Probe(range(1024))))(type('Probe', (list,), {'zugriffe': 0, '__getitem__': lambda self, i: (setattr(self, 'zugriffe', self.zugriffe + 1), list.__getitem__(self, i))[1], '__deepcopy__': lambda self, memo: self}))", message: "Bei 1024 Elementen greift deine Suche höchstens 40-mal auf die Liste zu (statt bis zu 1024-mal) – sie halbiert wirklich." },
      { expression: "not __algolab_compares__('ist_gewinnlos') and " + noBuiltins("ist_gewinnlos", "index", "count", "bisect_left", "bisect_right", "bisect"), message: "Du suchst selbst, ohne in, index, count oder bisect." },
      { expression: "__algolab_output__.splitlines() == ['True', 'False']", message: "Die vorgegebenen Aufrufe geben True und False aus." }
    ] }
  ];

  searchCheck.ready = true;
  searchCheck.goals.push("Lineare und binäre Suche anhand der Vergleiche bewerten", "Einen Filteralgorithmus mit Modulo im Schreibtischtest prüfen");
  searchCheck.readTitle = "Welche Suche passt?";
  searchCheck.checkTitle = "Suchverfahren vergleichen und prüfen";
  searchCheck.intro = "Lineare und binäre Suche lösen dasselbe Problem auf völlig verschiedene Weise. Welche besser passt, hängt von den Daten ab: Sind sie sortiert? Wie viele sind es? Wie oft wird gesucht? In dieser Einheit vergleichst du beide Verfahren anhand der Anzahl der Vergleiche, prüfst fremde Algorithmen und findest logische Fehler.";
  searchCheck.examples = [
    { title: "Vergleiche gegenüberstellen", text: "[1, 10, 12, 58, 87, 89, 101]: Die lineare Suche findet 58 nach 4, 101 nach 7 Vergleichen. Die binäre Suche prüft zuerst die Mitte (Index 3 = 58) und findet 58 nach 1, 101 nach 3 Vergleichen. Die 1 findet dagegen die lineare Suche schneller (1 statt 3)." },
    { title: "Der Modulo-Operator", text: "zahl1 % zahl2 liefert den Rest der ganzzahligen Division. 20 % 7 ergibt 6, denn 7 · 2 + 6 = 20. Eine Zahl ist durch 3 teilbar, wenn zahl % 3 == 0 gilt.", code: "zahlen = [80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90]\nteilbar = []\nfor zaehler in range(len(zahlen)):\n    rest = zahlen[zaehler] % 3\n    if rest == 0:\n        teilbar.append(zahlen[zaehler])\nprint(teilbar)  # [81, 84, 87, 90]" },
    { title: "Fehler in einer binären Suche finden", text: "Typische Fehler: index_anfang startet bei len - 1 statt bei 0, index_ende bei 0 statt bei len - 1; nach dem Treffer wird gefunden nicht auf True gesetzt; der Bereich wird in die falsche Richtung verschoben (index_ende = index_mitte + 1). Ein Schreibtischtest mit einem Wert links und einem rechts der Mitte deckt solche Fehler auf." },
    { title: "Entscheidungshilfe", text: "Wenige Daten oder unsortiert und nur eine Suche → linear. Viele Daten, sortiert oder einmal sortierbar, viele Suchen → binär. Bei sich ständig ändernden Daten kostet das wiederholte Sortieren zusätzlich Zeit." }
  ];
  searchCheck.stepLab = { title: "Lineare und binäre Suche im direkten Vergleich", text: "Wähle denselben Suchwert in beiden Verfahren und vergleiche die Anzahl der Vergleiche. Für welche Werte ist die lineare Suche schneller?", cases: [
    { label: "Linear: 101 suchen", model: "linearSearch", args: [[1, 10, 12, 58, 87, 89, 101], 101] },
    { label: "Binär: 101 suchen", model: "binarySearch", args: [[1, 10, 12, 58, 87, 89, 101], 101] },
    { label: "Linear: 1 suchen", model: "linearSearch", args: [[1, 10, 12, 58, 87, 89, 101], 1] },
    { label: "Binär: 1 suchen", model: "binarySearch", args: [[1, 10, 12, 58, 87, 89, 101], 1] },
    { label: "Binär: 60 (nicht enthalten)", model: "binarySearch", args: [[1, 10, 12, 58, 87, 89, 101], 60] }
  ] };
  searchCheck.reflections = [
    { id: "vergleichstabelle", title: "Vergleichstabelle", prompt: "Lege für [1, 10, 12, 58, 87, 89, 101] eine Tabelle an: Für jeden der sieben Werte die Anzahl der Vergleiche bei linearer und bei binärer Suche.", criteria: "Linear: 1, 2, 3, 4, 5, 6, 7. Binär: 1 → 3, 10 → 2, 12 → 3, 58 → 1, 87 → 3, 89 → 2, 101 → 3. Summe linear 28, binär 17." },
    { id: "moduloschreibtisch", title: "Schreibtischtest mit Modulo", prompt: "Protokolliere für zahlen = [80, 81, …, 90] in jeder Zeile zaehler, zahlen[zaehler], rest und das Array teilbar.", criteria: "Rest 0 bei 81, 84, 87 und 90; die anderen Reste sind 1 oder 2. teilbar wächst: [81] → [81, 84] → [81, 84, 87] → [81, 84, 87, 90]." }
  ];
  searchCheck.situation = { title: "Welche Suche für welches System?", text: "Die Schülerzeitung plant eine Online-Bibliothek, die Mensa ein Bestellsystem und die SV eine Wahl-App. Jedes System muss Daten durchsuchen – aber unter ganz verschiedenen Bedingungen. Ihr ermittelt mit Messungen, welche Suche jeweils passt, und prüft vorhandene Programmteile auf Fehler." };
  searchCheck.image = lessonPhoto("l2-7-suchverfahren", "Drei Jugendliche planen in der Schulbibliothek Suchfunktionen für verschiedene Projekte.", "Welche Suchmethode passt zu den Daten der Bibliothek, der Mensa oder der Schülervertretung?");
  searchCheck.tasks = [
    { id: "binaer101", points: 15, prompt: "Wie viele Vergleiche braucht die binäre Suche für 101 in [1, 10, 12, 58, 87, 89, 101]?", options: ["1", "3", "7"], correct: 1, hint: "Mitte Index 3 (58), dann Index 5 (89), dann Index 6." },
    { id: "linearbesser", points: 15, prompt: "Für welchen Suchwert in [1, 10, 12, 58, 87, 89, 101] braucht die lineare Suche weniger Vergleiche als die binäre?", options: ["1", "58", "101"], correct: 0, hint: "Die lineare Suche beginnt vorne, die binäre Suche in der Mitte." },
    { id: "modulo", points: 15, prompt: "Welche Zahlen aus [80, 81, …, 90] sammelt der Algorithmus mit zahlen[zaehler] % 3 == 0?", options: ["[81, 84, 87, 90]", "[80, 83, 86, 89]", "[82, 85, 88]"], correct: 0, hint: "81 = 3 · 27. Von dort aus jede dritte Zahl." },
    { id: "teilbarcode", type: "code", points: 25, correct: true, options: [], title: "Teilbare Zahlen herausfiltern", prompt: "Schreibe teilbar_durch(zahlen, teiler). Gib ein neues Array mit allen Zahlen zurück, die ohne Rest durch teiler teilbar sind – in der ursprünglichen Reihenfolge. Das übergebene Array bleibt unverändert. Verwende eine Schleife, den Modulo-Operator und append.", starter: "def teilbar_durch(zahlen, teiler):\n    teilbar = []\n    # Rest berechnen, bei Rest 0 anhängen.\n    return teilbar\n\nzahlen = [80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90]\nprint(teilbar_durch(zahlen, 3))\n", hint: "for zaehler in range(len(zahlen)): rest = zahlen[zaehler] % teiler; if rest == 0: teilbar.append(zahlen[zaehler]).", checks: [
      { expression: "__algolab_returns__('teilbar_durch', ([80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90], 3), [81, 84, 87, 90])", message: "Durch 3 teilbar sind 81, 84, 87 und 90." },
      { expression: "__algolab_returns__('teilbar_durch', ([10, 15, 22, 35], 5), [10, 15, 35]) and __algolab_returns__('teilbar_durch', ([1, 2], 7), []) and __algolab_returns__('teilbar_durch', ([], 3), [])", message: "Andere Teiler, keine Treffer und leere Arrays funktionieren." },
      { expression: "(lambda d: (__algolab_returns__('teilbar_durch', (d, 2), [2, 4]), d == [1, 2, 3, 4])[1])([1, 2, 3, 4]) and any(isinstance(n, " + ast + ".BinOp) and isinstance(n.op, " + ast + ".Mod) for n in __algolab_nodes__('teilbar_durch')) and 'append' in __algolab_uses__('teilbar_durch', 'append')", message: "Du nutzt Modulo und append; die Eingabe bleibt unverändert." },
      { expression: "__algolab_output__.splitlines() == ['[81, 84, 87, 90]']", message: "Der vorgegebene Aufruf gibt [81, 84, 87, 90] aus." }
    ] },
    { id: "zaehlcode", type: "code", points: 30, correct: true, options: [], title: "Vergleiche messen", prompt: "Schreibe vergleiche_zaehlen(liste, gesucht) für eine aufsteigend sortierte liste. Die Funktion führt eine lineare Suche (mit Abbruch beim Treffer) und eine binäre Suche aus und gibt beide Vergleichsanzahlen als Tupel (linear, binaer) zurück. Gezählt wird jeder Vergleich eines Listenelements mit gesucht – bei der binären Suche also ein Vergleich je untersuchter Mitte. Fehlt der Wert, zählen alle durchgeführten Vergleiche.", starter: "def vergleiche_zaehlen(liste, gesucht):\n    linear = 0\n    binaer = 0\n    # 1. Lineare Suche mit Zähler.\n    # 2. Binäre Suche mit Zähler.\n    return linear, binaer\n\nprint(vergleiche_zaehlen([1, 10, 12, 58, 87, 89, 101], 101))\n", hint: "Erhöhe den jeweiligen Zähler genau einmal pro untersuchtem Element bzw. pro index_mitte – direkt vor dem Vergleich.", checks: [
      { expression: "__algolab_returns__('vergleiche_zaehlen', ([1, 10, 12, 58, 87, 89, 101], 101), (7, 3)) and __algolab_returns__('vergleiche_zaehlen', ([1, 10, 12, 58, 87, 89, 101], 58), (4, 1))", message: "101: 7 lineare, 3 binäre Vergleiche; 58: 4 und 1." },
      { expression: "__algolab_returns__('vergleiche_zaehlen', ([1, 10, 12, 58, 87, 89, 101], 1), (1, 3)) and __algolab_returns__('vergleiche_zaehlen', ([1, 2, 3, 5, 8, 10, 11, 12, 15], 2), (2, 2))", message: "Auch Werte am Anfang werden korrekt gezählt." },
      { expression: "__algolab_returns__('vergleiche_zaehlen', ([1, 10, 12, 58, 87, 89, 101], 60), (7, 3)) and __algolab_returns__('vergleiche_zaehlen', ([], 5), (0, 0))", message: "Fehlende Werte und leere Listen werden korrekt gezählt." },
      { expression: "__algolab_output__.splitlines() == ['(7, 3)']", message: "Der vorgegebene Aufruf gibt (7, 3) aus." }
    ] }
  ];

  apply.ready = true;
  apply.goals.push("Suchen mit Tauschen, Einfügen und Entfernen kombinieren", "Häufigkeiten in einem Array zählen");
  apply.readTitle = "Bausteine kombinieren";
  apply.checkTitle = "Die Vereinssoftware erweitern";
  apply.intro = "Bisher hast du Positionen und Indizes direkt angegeben. In der Praxis kennt die Trainerin aber Namen, nicht Indizes: „Tausche Batu mit Sven“, „Entferne Paul“, „Füge Tom nach Milan ein“. Dazu suchst du zuerst den Index mit der linearen Suche und wendest dann die Operation aus L1 an. Außerdem zählst du, wie oft ein Wert vorkommt.";
  apply.examples = [
    { title: "Erst suchen, dann tauschen", text: "Für einen Tausch nach Namen suchst du beide Indizes in einer Schleife. Danach tauschst du die Felder wie in L1.5.", code: 'for i in range(len(spieler)):\n    if spieler[i] == spieler1:\n        idx_spieler1 = i\n    if spieler[i] == spieler2:\n        idx_spieler2 = i\nzwischenspeicher = spieler[idx_spieler1]\nspieler[idx_spieler1] = spieler[idx_spieler2]\nspieler[idx_spieler2] = zwischenspeicher' },
    { title: "Erst suchen, dann entfernen", text: "Wird der Name gefunden, lässt du die nachfolgenden Spieler aufrücken (L1.7). Wird er nicht gefunden, bleibt der Kader unverändert und das Programm meldet das. Ein gefunden-Merker trennt beide Fälle.", code: "gefunden = False\nfor i in range(len(kader)):\n    if kader[i] == spielername:\n        idx_spieler = i\n        gefunden = True\nif gefunden:\n    # nachrücken lassen und letztes Feld entfernen\n    ..." },
    { title: "Einfügen nach einem Namen", text: "„Füge Tom nach Milan ein“: Der Zielindex ist der Index von Milan plus 1. Dann folgt das Einfügen aus L1.6 – append und rückwärts tauschen." },
    { title: "Häufigkeiten zählen", text: "Eine lineare Suche ohne Abbruch kann zählen statt nur finden: Bei jedem Treffer wird anzahl um 1 erhöht. So findest du heraus, wie oft eine Punktzahl geworfen wurde oder wie viele Mitglieder einem Jahrgang angehören.", code: "anzahl = 0\nfor i in range(len(wuerfe)):\n    if wuerfe[i] == gesucht:\n        anzahl = anzahl + 1" }
  ];
  apply.stepLab = { title: "Suchen und verändern", text: "Verfolge zuerst die Suche nach dem Namen und danach die Veränderung des Arrays. Beide Schritte sind Bausteine, die du schon kennst.", cases: [
    { label: "1. Paul im Kader suchen", model: "linearSearch", args: [["Armin", "Batu", "Kai", "Sven", "Paul", "Milan", "Goran"], "Paul"] },
    { label: "2. Paul (Index 4) entfernen", model: "remove", args: [["Armin", "Batu", "Kai", "Sven", "Paul", "Milan", "Goran"], 4] },
    { label: "1. Milan suchen", model: "linearSearch", args: [["Milan", "Dennis", "Emin", "Armin", "Batu"], "Milan"] },
    { label: "2. Tom nach Milan einfügen (Index 1)", model: "insert", args: [["Milan", "Dennis", "Emin", "Armin", "Batu"], "Tom", 1] },
    { label: "Zählen: Wie oft wurde 60 geworfen?", model: "countOccurrences", args: [[60, 20, 1, 60, 40, 60, 20], 60] }
  ] };
  apply.reflections = [
    { id: "einfuegennach", title: "Einfügen nach einem Namen", prompt: 'Beschreibe in Pseudocode oder als Struktogramm eine Funktion einfuegen_nach(kader, neu, name). Was soll passieren, wenn name nicht im Kader steht? Wie fügst du jemanden an die erste Stelle ein?', criteria: "Index von name linear suchen; wenn gefunden: append(neu) und rückwärts bis Index + 1 tauschen; sonst Meldung „Spieler nicht gefunden“ und Kader unverändert lassen. Erste Stelle: append und bis Index 0 tauschen." },
    { id: "jahrgaenge", title: "Mitglieder je Jahrgang", prompt: "Ein Array enthält die Geburtsjahrgänge aller Mitglieder (2000 bis 2010). Beschreibe einen Algorithmus, der für jeden Jahrgang die Anzahl der Mitglieder als Tabelle ausgibt. Welche zwei Schleifen brauchst du?", criteria: "Zuerst den größten Jahrgang ermitteln (wie Maximum in L1.4). Äußere Schleife über die Jahre 2000 bis max_jahrgang, innere Schleife über alle Mitglieder: bei Gleichheit anzahl erhöhen. Nach jeder inneren Schleife Jahr und Anzahl ausgeben und anzahl auf 0 zurücksetzen." }
  ];
  apply.situation = { title: "Die Trainer-App", text: "Die Trainerin der Volleyballmannschaft möchte ihre Mannschaft per App verwalten – ohne Indizes zu kennen. Sie tippt Namen ein: tauschen, entfernen, auswerten. Gleichzeitig wünscht sich die Dartabteilung eine Trainingsstatistik. Ihr kombiniert eure Algorithmen aus L1 und L2 zu einer kleinen, robusten Vereinssoftware." };
  apply.image = lessonPhoto("l2-8-trainer-app", "Eine Volleyballtrainerin zeigt zwei Jugendlichen in der Sporthalle etwas auf einem Tablet.", "Was soll die Trainerin mit einem Namen in der App erledigen können?");
  apply.tasks = [
    { id: "zielindex", points: 15, prompt: 'kader = ["Milan", "Dennis", "Emin", "Armin"]. Tom soll nach "Dennis" eingefügt werden. An welchem Index steht Tom danach?', options: ["1", "2", "3"], correct: 1, hint: "Dennis steht an Index 1. Tom soll direkt dahinter." },
    { id: "nichtgefunden", points: 15, prompt: 'Was soll entferne_name(kader, "Zoe") tun, wenn "Zoe" nicht im Kader steht?', options: ["Den letzten Spieler entfernen", "Den Kader unverändert lassen und das melden", "Den ersten Spieler entfernen"], correct: 1, hint: "Eine Funktion darf bei unbekannten Namen keine Daten zerstören." },
    { id: "namenstausch", type: "code", points: 25, correct: true, options: [], title: "Positionen nach Namen tauschen", prompt: "Schreibe tausche_namen(spieler, name1, name2). Suche die Indizes beider Namen mit einer Schleife und tausche die beiden Felder mit einem zwischenspeicher. Du darfst voraussetzen, dass beide Namen vorkommen. Keine Hilfen wie index.", starter: 'spieler = ["Armin", "Batu", "Kai", "Sven", "Paul", "Milan"]\n\ndef tausche_namen(spieler, name1, name2):\n    # 1. Beide Indizes suchen.\n    # 2. Tauschen.\n    pass\n\ntausche_namen(spieler, "Batu", "Sven")\nprint(spieler)\n', hint: "In einer Schleife zwei if-Abfragen: eine für name1, eine für name2. Danach der Tausch aus L1.5.", checks: [
      { expression: "__algolab_mutates__('tausche_namen', ['Armin', 'Batu', 'Kai', 'Sven', 'Paul', 'Milan'], ('Batu', 'Sven'), ['Armin', 'Sven', 'Kai', 'Batu', 'Paul', 'Milan'])", message: "Batu und Sven tauschen ihre Positionen." },
      { expression: "__algolab_mutates__('tausche_namen', ['Armin', 'Batu', 'Kai'], ('Kai', 'Armin'), ['Kai', 'Batu', 'Armin']) and __algolab_mutates__('tausche_namen', ['Ada', 'Bo'], ('Ada', 'Ada'), ['Ada', 'Bo'])", message: "Randpositionen und gleiche Namen funktionieren." },
      { expression: "__algolab_loops__('tausche_namen') and __algolab_helper_swap__('tausche_namen') and " + noBuiltins("tausche_namen", "index"), message: "Du suchst mit einer Schleife und tauschst über einen zwischenspeicher." },
      { expression: "__algolab_output__.splitlines() == [\"['Armin', 'Sven', 'Kai', 'Batu', 'Paul', 'Milan']\"]", message: "Der vorgegebene Aufruf zeigt die neue Aufstellung." }
    ] },
    { id: "nameentfernen", type: "code", points: 25, correct: true, options: [], title: "Einen Spieler nach Namen entfernen", prompt: "Schreibe entferne_name(kader, name). Suche den Namen linear. Wird er gefunden, lasse die nachfolgenden Spieler aufrücken, entferne das letzte Feld mit pop() und gib True zurück. Wird er nicht gefunden, bleibt der Kader unverändert und die Funktion gibt False zurück. Keine Hilfen wie remove, index, del oder pop mit Index.", starter: 'kader = ["Armin", "Batu", "Kai", "Sven", "Paul", "Milan"]\n\ndef entferne_name(kader, name):\n    # Suchen, dann nachrücken lassen.\n    pass\n\nprint(entferne_name(kader, "Paul"))\nprint(entferne_name(kader, "Zoe"))\nprint(kader)\n', hint: "gefunden-Merker und idx_spieler setzen. Wenn gefunden: for i in range(idx_spieler, len(kader) - 1): kader[i] = kader[i + 1]; kader.pop(); return True.", checks: [
      { expression: "__algolab_mutates__('entferne_name', ['Armin', 'Batu', 'Kai', 'Sven', 'Paul', 'Milan'], ('Paul',), ['Armin', 'Batu', 'Kai', 'Sven', 'Milan']) and __algolab_returns__('entferne_name', (['Armin', 'Paul'], 'Paul'), True)", message: "Paul wird entfernt; die Funktion gibt True zurück." },
      { expression: "__algolab_mutates__('entferne_name', ['Armin', 'Batu'], ('Zoe',), ['Armin', 'Batu']) and __algolab_returns__('entferne_name', (['Armin', 'Batu'], 'Zoe'), False) and __algolab_returns__('entferne_name', ([], 'Zoe'), False)", message: "Unbekannte Namen lassen den Kader unverändert und liefern False." },
      { expression: "__algolab_mutates__('entferne_name', ['Armin', 'Batu', 'Kai'], ('Armin',), ['Batu', 'Kai']) and __algolab_mutates__('entferne_name', ['Solo'], ('Solo',), [])", message: "Erster und einziger Spieler werden korrekt entfernt." },
      { expression: "__algolab_loops__('entferne_name') and " + noBuiltins("entferne_name", "remove", "index") + " and not any(isinstance(n, " + ast + ".Delete) for n in __algolab_nodes__('entferne_name')) and all(not n.args for n in __algolab_nodes__('entferne_name') if isinstance(n, " + ast + ".Call) and isinstance(n.func, " + ast + ".Attribute) and n.func.attr == 'pop')", message: "Du suchst und lässt nachrücken, ohne remove, index, del oder pop(index)." },
      { expression: "__algolab_output__.splitlines() == ['True', 'False', \"['Armin', 'Batu', 'Kai', 'Sven', 'Milan']\"]", message: "Die Ausgabe zeigt True, False und den Kader ohne Paul." }
    ] },
    { id: "haeufigkeit", type: "code", points: 20, correct: true, options: [], title: "Trainingsstatistik", prompt: "Schreibe anzahl_wuerfe(wuerfe, gesucht). Zähle mit einer Schleife, wie oft die Punktzahl gesucht im Array vorkommt, und gib die Anzahl zurück. Keine Hilfen wie count.", starter: "def anzahl_wuerfe(wuerfe, gesucht):\n    anzahl = 0\n    # Jeden Wurf prüfen, bei Treffer zählen.\n    return anzahl\n\nwuerfe = [60, 20, 1, 2, 40, 38, 57, 19, 18, 12, 6, 18, 18, 20, 50, 25, 60, 60, 20, 20, 25, 50]\nprint(\"Sie haben\", anzahl_wuerfe(wuerfe, 20), \"Mal die Punktzahl 20 geworfen.\")\n", hint: "Wie die lineare Suche, nur ohne Abbruch: if wuerfe[i] == gesucht: anzahl = anzahl + 1.", checks: [
      { expression: "__algolab_returns__('anzahl_wuerfe', ([60, 20, 1, 2, 40, 38, 57, 19, 18, 12, 6, 18, 18, 20, 50, 25, 60, 60, 20, 20, 25, 50], 20), 4) and __algolab_returns__('anzahl_wuerfe', ([60, 20, 1, 2, 40, 38, 57, 19, 18, 12, 6, 18, 18, 20, 50, 25, 60, 60, 20, 20, 25, 50], 60), 3)", message: "Die 20 wurde viermal, die 60 dreimal geworfen." },
      { expression: "__algolab_returns__('anzahl_wuerfe', ([1, 2, 3], 7), 0) and __algolab_returns__('anzahl_wuerfe', ([], 7), 0) and __algolab_returns__('anzahl_wuerfe', ([5, 5, 5], 5), 3)", message: "Keine Treffer, leere Arrays und nur Treffer funktionieren." },
      { expression: "__algolab_loops__('anzahl_wuerfe') and " + noBuiltins("anzahl_wuerfe", "count", "Counter", "sum"), message: "Du zählst selbst mit einer Schleife." },
      { expression: "__algolab_output__.splitlines() == ['Sie haben 4 Mal die Punktzahl 20 geworfen.']", message: "Die Ausgabe nennt 4 Würfe mit 20 Punkten." }
    ] }
  ];
  const [linked, stackUnit, queueUnit, treeUnit] = modules[2].units;
  const shopping = [["K1", "Milch"], ["K2", "Brot"], ["K3", "Käse"], ["K4", "Kerzen"]];

  linked.ready = true;
  linked.goals.push("Eine verkettete Liste über ihre Zeiger durchlaufen", "Array und verkettete Liste anhand des Aufwands vergleichen");
  linked.readTitle = "Daten, die aufeinander zeigen";
  linked.checkTitle = "Verkettete Listen modellieren";
  linked.intro = "Beim Einfügen ins Arraymodell hast du Werte verschoben, um Platz zu schaffen (L1.6). In einer verketteten Liste speichert jeder Knoten einen Wert und einen Verweis auf seinen Nachfolger. Beim Durchlaufen folgst du den Verweisen. Sobald du den Vorgänger der gewünschten Stelle gefunden hast, kannst du dort durch Ändern der Verweise einfügen oder löschen.";
  linked.predictionLab = {
    title: "Welcher Song kommt als Nächstes?",
    intro: "Beim Array findest du Werte über ihre Position. Hier zeigt der Anker auf den ersten Knoten. Danach folgst du jeweils dem Verweis in der Spalte Nachfolger. NULL bedeutet, dass es keinen weiteren Knoten gibt.",
    table: {
      label: "Wiedergabeliste mit Anker K2",
      columns: ["Knoten", "Song", "Nachfolger"],
      rows: [
        ["K3", "Refrain", "NULL"],
        ["K1", "Zwischenspiel", "K3"],
        ["K2", "Auftakt", "K1"]
      ]
    },
    review: { unit: "L1.2", label: "Indexzugriff im Array wiederholen" },
    choices: ["Auftakt → Zwischenspiel → Refrain", "Refrain → Zwischenspiel → Auftakt", "Zwischenspiel → Refrain → Auftakt"],
    cases: [
      {
        id: "follow-links",
        prompt: "In welcher Reihenfolge werden die Songs abgespielt?",
        correct: 0,
        hint: "Beginne beim Anker K2. Schau in dieser Zeile nach, welcher Knoten auf K2 folgt.",
        explanation: "K2 ist der Start. Von K2 geht es zu K1, dann zu K3. Bei NULL endet die Wiedergabe."
      },
      {
        id: "change-anchor",
        prompt: "Der Anker wird auf K1 gesetzt. Alle Nachfolger bleiben gleich. Welche Songs hörst du jetzt?",
        choices: ["Auftakt → Zwischenspiel", "Zwischenspiel → Refrain", "Zwischenspiel → Refrain → Auftakt"],
        correct: 1,
        hint: "Starte diesmal bei K1 und folge seinem Nachfolger. Prüfe danach, ob es weitergeht.",
        explanation: "Von K1 geht es zu K3 und dann endet die Liste. K2 ist vom neuen Anker aus nicht erreichbar."
      }
    ]
  };
  linked.examples = [
    { title: "Anker, Knoten, Daten, Zeiger", text: "Der Anker enthält die Adresse des ersten Knotens, des Listenkopfs. Jeder Knoten besteht aus Daten und einem Zeiger auf den nächsten Knoten. Der Zeiger des letzten Knotens zeigt auf die Endmarke NULL. Listen können unterschiedliche Datentypen speichern." },
    { title: "Einfügen am Anfang, in der Mitte, am Ende", text: "Anfang: neuen Knoten erstellen, sein Zeiger erhält die Adresse des bisherigen Listenkopfs, dann erhält der Anker die Adresse des neuen Knotens. Mitte (zwischen K2 und K3): neuer Knoten zeigt auf K3, dann zeigt K2 auf den neuen Knoten. Ende: neuer Knoten zeigt auf NULL, der bisherige letzte Knoten zeigt auf den neuen." },
    { title: "Die wichtigste Regel", text: "Immer zuerst den Zeiger des neuen Knotens auf seinen Nachfolger richten, erst danach den alten Zeiger umbiegen. In umgekehrter Reihenfolge ist die Adresse des Nachfolgers überschrieben – der ganze Rest der Liste wäre nicht mehr erreichbar. Das kennst du schon vom Tauschen in L1.5: erst sichern, dann überschreiben." },
    { title: "Löschen", text: "Ersten Knoten löschen: Der Anker erhält die Adresse aus dem Zeiger von K1. Knoten Kx in der Mitte löschen: Der Zeiger des Vorgängers erhält die Adresse aus dem Zeiger von Kx. Letzten Knoten löschen: Der Zeiger des Vorgängers erhält NULL. Der gelöschte Knoten bleibt im Speicher, ist aber nicht mehr erreichbar; das Aufräumen übernimmt das System." },
    { title: "Eine verkettete Liste in Python modellieren", text: "Python hat keine eingebauten Zeiger, die du direkt sehen kannst. Wir modellieren die Knoten deshalb als Tabelle: Jeder Knotenname verweist auf [Daten, Name des Nachfolgers]. None steht für NULL. So siehst du jeden Zeiger und kannst ihn gezielt verändern.", code: 'anker = "K1"\nknoten = {\n    "K1": ["Milch", "K2"],\n    "K2": ["Brot", "K3"],\n    "K3": ["Käse", None]\n}\n# Einfügen von "Eier" zwischen K2 und K3:\nknoten["K4"] = ["Eier", knoten["K2"][1]]   # 1. neuer Knoten zeigt auf K3\nknoten["K2"][1] = "K4"                      # 2. K2 zeigt auf den neuen Knoten' },
    { title: "Array oder verkettete Liste?", text: "Array: direkter Zugriff über den Index (liste[500]), aber Einfügen und Löschen in der Mitte verschiebt im Schnitt n/2 Elemente. Verkettete Liste: Einfügen und Löschen ändert nur zwei bzw. einen Zeiger, dafür muss man für den 500. Knoten 499 Zeigern folgen. Typische Anwendungen: Wiedergabelisten, Verläufe, Warteschlangen, Speicherverwaltung." }
  ];
  linked.stepLab = { title: "Zeiger umbiegen – Schritt für Schritt", text: "Jeder Knoten zeigt Daten | Zeiger. Sage voraus, welcher Zeiger sich als Nächstes ändert. Vergleiche danach das Einfügen in falscher Reihenfolge.", cases: [
    { label: "„Eier“ zwischen K2 und K3 einfügen", model: "listInsert", args: [shopping, "K2", "K5", "Eier"] },
    { label: "„Leergut“ am Anfang einfügen", model: "listInsert", args: [shopping, null, "K0", "Leergut"] },
    { label: "Fehler: zuerst den alten Zeiger umbiegen", model: "listInsertWrong", args: [shopping, "K2", "K5", "Eier"] },
    { label: "„Kerzen“ (letzter Knoten) löschen", model: "listDelete", args: [shopping, "K4"] },
    { label: "„Brot“ (Mitte) löschen", model: "listDelete", args: [shopping, "K2"] },
    { label: "Liste durchlaufen", model: "listTraverse", args: [shopping] }
  ] };
  linked.reflections = [
    { id: "einkauf", title: "Ein Einkaufszettel als verkettete Liste", prompt: "Lege für Cola, Wein, Schokoladeneis, Milch, Tiefkühlpizza, Schokolade, Toilettenpapier und Kerzen eine verkettete Liste in einer sinnvollen Laufreihenfolge durch einen Supermarkt an (Kühlware zuletzt). Danach soll „Leergut“ an den Anfang und „Kerzen“ entfernt werden. Beschreibe jeden geänderten Zeiger.", criteria: "Leergut: neuen Knoten erzeugen, sein Zeiger erhält die Adresse des bisherigen Listenkopfs, der Anker erhält die Adresse von Leergut. Kerzen löschen: Der Zeiger des Vorgängers erhält die Adresse aus dem Zeiger von Kerzen (bzw. NULL, falls Kerzen der letzte Knoten war)." },
    { id: "routine", title: "Eine Morgenroutine umbauen", prompt: "Modelliere eine Morgenroutine (Wasser trinken, Gymnastik, Duschen, Zähne putzen, Anziehen, Kaffee trinken, Losgehen) als verkettete Liste. Später wird „Kaffee trinken“ durch „Tee trinken“ ersetzt und „Duschen“ auf den Vorabend verschoben. Beschreibe die Zeigeränderungen in der richtigen Reihenfolge.", criteria: "Tee: neuen Knoten erstellen, sein Zeiger erhält die Adresse des Nachfolgers von „Kaffee trinken“, dann zeigt der Vorgänger von „Kaffee trinken“ auf „Tee trinken“. Duschen: Der Vorgänger von „Duschen“ zeigt auf den Nachfolger von „Duschen“; danach wird „Duschen“ an der neuen Stelle eingefügt – neuer Zeiger zuerst." }
  ];
  linked.situation = { title: "Die Wiedergabeliste der Schulparty", text: "Für die Abiparty stellt ihr eine Wiedergabeliste zusammen. Ständig kommen Wünsche dazu, Titel werden gestrichen oder sollen direkt nach einem bestimmten Song laufen. Eine Liste, in der bei jeder Änderung hunderte Einträge verschoben werden müssen, ist zu langsam. Ihr modelliert die Wiedergabeliste deshalb als verkettete Liste." };
  linked.image = lessonPhoto("l3-1-verkettete-listen", "Zwei Jugendliche bereiten am Mischpult die Musik für eine Schulparty vor.", "Wie fügt ihr einen Wunschsong ein, ohne den nächsten Titel aus der Folge zu verlieren?");
  linked.tasks = [
    { id: "bestandteile", points: 15, prompt: "Woraus besteht ein Knoten einer verketteten Liste?", options: ["Aus Daten und einem Zeiger auf den nächsten Knoten", "Aus einem Index und einem Wert", "Aus dem Anker und der Endmarke NULL"], correct: 0, hint: "Jeder Knoten muss wissen, wo es weitergeht." },
    { id: "reihenfolge", points: 15, prompt: "Ein neuer Knoten Kneu soll zwischen K2 und K3 eingefügt werden. Was passiert zuerst?", options: ["Der Zeiger von K2 erhält die Adresse von Kneu.", "Der Zeiger von Kneu erhält die Adresse von K3.", "Der Anker erhält die Adresse von Kneu."], correct: 1, hint: "Welche Adresse wäre verloren, wenn du zuerst den Zeiger von K2 überschreibst?" },
    { id: "loeschen", points: 15, prompt: "Anker → K1 → K2 → K3 → NULL. K2 wird gelöscht. Welcher Zeiger ändert sich?", options: ["Der Zeiger von K1 erhält die Adresse von K3.", "Der Zeiger von K3 erhält die Adresse von K1.", "Der Anker erhält die Adresse von K2."], correct: 0, hint: "Der Vorgänger von K2 muss K2 „überspringen“." },
    { id: "durchlaufcode", type: "code", points: 25, correct: true, options: [], title: "Die Wiedergabeliste abspielen", prompt: "Schreibe durchlaufen(anker, knoten). knoten ordnet jedem Knotennamen [Daten, Nachfolger] zu; None steht für NULL. Beginne beim Anker, folge den Zeigern und gib die Daten in Listenreihenfolge als Python-Liste zurück. Bei anker = None ist die Liste leer. Die Reihenfolge im Wörterbuch spielt keine Rolle – nur die Zeiger zählen.", starter: 'def durchlaufen(anker, knoten):\n    daten = []\n    # Beim Anker beginnen und den Zeigern folgen, bis None erreicht ist.\n    return daten\n\nknoten = {\n    "K3": ["Song C", None],\n    "K1": ["Song A", "K2"],\n    "K2": ["Song B", "K3"]\n}\nprint(durchlaufen("K1", knoten))\n', hint: "aktuell = anker; while aktuell is not None: daten.append(knoten[aktuell][0]); aktuell = knoten[aktuell][1].", checks: [
      { expression: "__algolab_returns__('durchlaufen', ('K1', {'K3': ['Song C', None], 'K1': ['Song A', 'K2'], 'K2': ['Song B', 'K3']}), ['Song A', 'Song B', 'Song C'])", message: "Die drei Songs werden in Zeigerreihenfolge zurückgegeben." },
      { expression: "__algolab_returns__('durchlaufen', ('X', {'A': ['erst', 'B'], 'B': ['dann', None], 'X': ['Start', 'A']}), ['Start', 'erst', 'dann']) and __algolab_returns__('durchlaufen', ('K7', {'K7': ['allein', None]}), ['allein'])", message: "Der Anker bestimmt den Start; auch einzelne Knoten funktionieren." },
      { expression: "__algolab_returns__('durchlaufen', (None, {}), [])", message: "Eine leere Liste (Anker None) ergibt []." },
      { expression: "__algolab_loops__('durchlaufen') and " + noBuiltins("durchlaufen", "values", "items", "sorted"), message: "Du folgst den Zeigern mit einer Schleife, statt das Wörterbuch der Reihe nach auszulesen." },
      { expression: "__algolab_output__.splitlines() == [\"['Song A', 'Song B', 'Song C']\"]", message: "Der vorgegebene Aufruf zeigt die Wiedergabereihenfolge." }
    ] },
    { id: "einfuegecode", type: "code", points: 30, correct: true, options: [], title: "Einen Musikwunsch einfügen", prompt: "Schreibe einfuegen_nach(knoten, vorgaenger, neu, daten). Lege den Knoten neu mit den Daten an und hänge ihn direkt hinter vorgaenger ein – in der richtigen Reihenfolge der Zeigeränderungen. Ist vorgaenger der letzte Knoten, wird neu das Listenende. Die Funktion verändert knoten und gibt nichts zurück.", starter: 'def einfuegen_nach(knoten, vorgaenger, neu, daten):\n    # 1. Neuen Knoten anlegen, sein Zeiger erhält den Nachfolger von vorgaenger.\n    # 2. Zeiger von vorgaenger auf neu richten.\n    pass\n\nknoten = {"K1": ["Song A", "K2"], "K2": ["Song B", "K3"], "K3": ["Song C", None]}\neinfuegen_nach(knoten, "K1", "K4", "Wunschsong")\nprint(knoten["K1"], knoten["K4"])\n', hint: "knoten[neu] = [daten, knoten[vorgaenger][1]] und danach knoten[vorgaenger][1] = neu.", checks: [
      { expression: "(lambda k: (einfuegen_nach(k, 'K1', 'K4', 'Wunsch'), __algolab_chain__('K1', k))[1])({'K1': ['A', 'K2'], 'K2': ['B', 'K3'], 'K3': ['C', None]}) == ['A', 'Wunsch', 'B', 'C']", message: "Der Wunschsong steht direkt hinter K1; die übrigen Songs bleiben erhalten." },
      { expression: "(lambda k: (einfuegen_nach(k, 'K3', 'K9', 'Zugabe'), __algolab_chain__('K1', k), k['K9'][1])[1:])({'K1': ['A', 'K2'], 'K2': ['B', 'K3'], 'K3': ['C', None]}) == (['A', 'B', 'C', 'Zugabe'], None)", message: "Hinter dem letzten Knoten wird neu das Listenende mit Zeiger None." },
      { expression: "(lambda k: (einfuegen_nach(k, 'S', 'N', 'neu'), __algolab_chain__('S', k))[1])({'S': ['solo', None]}) == ['solo', 'neu']", message: "Auch eine Liste mit einem Knoten funktioniert." },
      { expression: "__algolab_output__.splitlines() == [\"['Song A', 'K4'] ['Wunschsong', 'K2']\"]", message: "Die Ausgabe zeigt K1 → K4 und K4 → K2." }
    ] }
  ];

  stackUnit.ready = true;
  stackUnit.goals.push("Einen Stapel in Python mit append und pop modellieren", "Abläufe mit PUSH und POP tabellarisch protokollieren");
  stackUnit.readTitle = "Last In, First Out";
  stackUnit.checkTitle = "Mit dem Stapel arbeiten";
  stackUnit.intro = "Ein Stapelspeicher (Stack) ist eine dynamische Datenstruktur, die nach dem LIFO-Prinzip arbeitet: Last In, First Out. Was zuletzt hineingelegt wurde, kommt zuerst wieder heraus – wie bei einem Tellerstapel oder einer Kiste, die man nur von oben befüllen und leeren kann. Zugriff gibt es immer nur auf das oberste Element.";
  stackUnit.examples = [
    { title: "PUSH und POP", text: "PUSH(element) legt ein Element oben auf den Stapel. POP() entnimmt das oberste Element. Nach PUSH(\"Hallo\"), PUSH(\"Ich\"), PUSH(\"bin\"), PUSH(\"Tom\") liegt „Tom“ oben. POP() entnimmt „Tom“, danach liegt „bin“ oben." },
    { title: "Zurück im Browser", text: "Jede aufgerufene Seite wird auf einen Stapel gelegt (PUSH). Der Zurück-Knopf entfernt die aktuelle Seite (POP) – angezeigt wird dann die Seite, die jetzt oben liegt." },
    { title: "Rückgängig und Backspace", text: "Textprogramme legen jede Eingabe auf einen Stapel. Strg+Z oder Backspace nimmt immer das zuletzt Getippte zurück – nie etwas aus der Mitte." },
    { title: "Funktionsaufrufe", text: "Ruft ein Programm eine Funktion auf, merkt sich der Computer die Rücksprungadresse auf dem Aufrufstapel (Call Stack). Ruft diese Funktion eine weitere auf, kommt die nächste Adresse oben drauf. Bei return wird die oberste Adresse entnommen. Fehlermeldungen in Python zeigen diesen Stapel als „Traceback“." },
    { title: "Einen Stapel in Python modellieren", text: "Eine Python-Liste kann als Stapel dienen, wenn du dich an eine Regel hältst: nur am Ende arbeiten. append ist PUSH, pop() ohne Index ist POP, stapel[-1] zeigt das oberste Element. Vor einem POP prüfst du, ob der Stapel leer ist.", code: 'stapel = []\nstapel.append("Hallo")   # PUSH\nstapel.append("Tom")     # PUSH\noben = stapel.pop()      # POP → "Tom"\nif stapel:               # nicht leer?\n    print(stapel[-1])    # oberstes Element: "Hallo"' }
  ];
  stackUnit.stepLab = { title: "Der Stapel wächst und schrumpft", text: "Sage vor jedem Schritt voraus, welches Element oben liegt bzw. entnommen wird. Das Tastenbeispiel entspricht einem Textprogramm mit Backspace.", cases: [
    { label: "Hallo Ich bin Tom – POP", model: "stack", args: [[], [["push", "Hallo"], ["push", "Ich"], ["push", "bin"], ["push", "Tom"], ["pop"]]] },
    { label: "Textprogramm mit Backspace", model: "typing", args: [["A", "l", "h", "⌫", "g", "h", "⌫", "o", "r", "y", "h", "⌫", "⌫", "i", "t", "m", "h", "⌫", "⌫", "h", "m", "i", "g", "⌫", "k"]] },
    { label: "Browserverlauf mit Zurück", model: "stack", args: [[], [["push", "youtube"], ["push", "wikipedia"], ["pop"], ["push", "deacademic"], ["push", "heise"], ["push", "uni-mannheim"], ["push", "kit"], ["push", "warum-informatik"], ["pop"], ["pop"]]] },
    { label: "Randfall: POP auf leerem Stapel", model: "stack", args: [["X"], [["pop"], ["pop"]]] }
  ] };
  stackUnit.reflections = [
    { id: "murmelbahn", title: "Würfel umschichten", prompt: "Sechs Würfel W1 bis W6 liegen auf Stapel S1 (W6 oben). Sie sollen in einen Stapel S_geordnet so umgeschichtet werden, dass bestimmte Würfel unten, andere oben liegen. Ein Ablagestapel hilft. Beschreibe, warum du mit nur einem Ablagestapel jede Reihenfolge herstellen kannst und wie viele Operationen du ungefähr brauchst.", criteria: "Jeder Würfel kann per POP von S1 entweder direkt auf S_geordnet oder vorübergehend auf die Ablage. Was zuerst unten liegen soll, muss zuerst auf S_geordnet. Würfel, die später gebraucht werden, wandern auf die Ablage und werden in umgekehrter Reihenfolge wieder entnommen (LIFO). Pro Würfel je ein POP und ein PUSH, bei Zwischenablage zusätzlich ein Paar." },
    { id: "anwendung", title: "Stapel im Alltag der Informatik", prompt: "Nenne drei Anwendungen von Stapelspeichern und erkläre bei einer davon genau, wann PUSH und wann POP ausgeführt wird.", criteria: "Z. B. Zurück im Browser (Seite öffnen = PUSH, Zurück = POP), Rückgängig im Editor (Aktion = PUSH, Strg+Z = POP), Rücksprungadressen bei Funktionsaufrufen (Aufruf = PUSH, return = POP), Klammerprüfung (öffnende Klammer = PUSH, schließende = POP)." }
  ];
  stackUnit.situation = { title: "Rückgängig für den Schülerzeitungs-Editor", text: "Die Schülerzeitung entwickelt einen kleinen Online-Editor. Wichtigste Funktion für die Redaktion: Backspace und Rückgängig müssen zuverlässig funktionieren. Ihr untersucht, welche Datenstruktur dafür passt, und programmiert das Verhalten der Backspace-Taste." };
  stackUnit.image = lessonPhoto("l3-2-stapelspeicher", "Zwei Mitglieder der Schülerzeitung überarbeiten einen Text am Laptop.", "Welche Änderung muss Rückgängig zuerst zurücknehmen?");
  stackUnit.tasks = [
    { id: "lifo", points: 15, prompt: "Welches Prinzip beschreibt einen Stapelspeicher?", options: ["FIFO – First In, First Out", "LIFO – Last In, First Out", "Sortiert nach Größe"], correct: 1, hint: "Bei einem Tellerstapel nimmst du den Teller, den du zuletzt abgelegt hast." },
    { id: "hallo", points: 15, prompt: 'PUSH("Hallo"), PUSH("Ich"), PUSH("bin"), PUSH("Tom"), POP(). Welches Element liegt danach oben?', options: ['"Tom"', '"bin"', '"Hallo"'], correct: 1, hint: "POP entfernt das oberste Element. Was lag direkt darunter?" },
    { id: "browser", points: 15, prompt: "Seiten A, B, C werden nacheinander aufgerufen (PUSH). Danach wird zweimal auf Zurück geklickt (POP, POP). Welche Seite wird angezeigt?", options: ["A", "B", "C"], correct: 0, hint: "Nach dem ersten POP liegt B oben, nach dem zweiten …" },
    { id: "rueckgaengig", points: 15, prompt: "Für welche Funktion ist ein Stapelspeicher die passende Datenstruktur?", options: ["Druckaufträge in Eingangsreihenfolge abarbeiten", "Die letzte Änderung rückgängig machen", "Eine Mitgliederliste alphabetisch ausgeben"], correct: 1, hint: "Rückgängig betrifft immer die jüngste Aktion." },
    { id: "backspacecode", type: "code", points: 40, correct: true, options: [], title: "Die Backspace-Taste programmieren", prompt: 'Schreibe text_eingeben(tasten). tasten ist eine Liste aus Zeichen; das Zeichen "⌫" steht für Backspace. Modelliere den Text als Stapel: Jedes Zeichen wird mit append auf den Stapel gelegt (PUSH), Backspace entfernt mit pop() das oberste Zeichen (POP). Backspace bei leerem Stapel bewirkt nichts. Gib am Ende den Text als Zeichenkette zurück ("".join(stapel)). Kein Slicing, kein del.', starter: 'def text_eingeben(tasten):\n    stapel = []\n    # Jede Taste verarbeiten: Zeichen → PUSH, "⌫" → POP (nur wenn nicht leer).\n    return "".join(stapel)\n\ntasten = ["A", "l", "h", "⌫", "g", "h", "⌫", "o", "r", "y", "h", "⌫", "⌫", "i", "t", "m", "h", "⌫", "⌫", "h", "m", "i", "g", "⌫", "k"]\nprint(text_eingeben(tasten))\n', hint: 'for taste in tasten: if taste == "⌫": if stapel: stapel.pop() — sonst stapel.append(taste).', checks: [
      { expression: "__algolab_returns__('text_eingeben', (['A', 'l', 'h', '⌫', 'g', 'h', '⌫', 'o', 'r', 'y', 'h', '⌫', '⌫', 'i', 't', 'm', 'h', '⌫', '⌫', 'h', 'm', 'i', 'g', '⌫', 'k'],), 'Algorithmik')", message: "Die Tastenfolge ergibt „Algorithmik“." },
      { expression: "__algolab_returns__('text_eingeben', (['⌫', 'H', 'i', '⌫', '⌫', '⌫', 'O', 'K'],), 'OK') and __algolab_returns__('text_eingeben', ([],), '')", message: "Backspace auf leerem Text bewirkt nichts; keine Eingabe ergibt einen leeren Text." },
      { expression: "__algolab_returns__('text_eingeben', (['a', 'b', 'c'],), 'abc') and __algolab_returns__('text_eingeben', (['a', '⌫'],), '')", message: "Ohne Backspace bleibt alles erhalten; ein Backspace löscht das letzte Zeichen." },
      { expression: "'append' in __algolab_uses__('text_eingeben', 'append') and 'pop' in __algolab_uses__('text_eingeben', 'pop') and not __algolab_slices__('text_eingeben') and not any(isinstance(n, " + ast + ".Delete) for n in __algolab_nodes__('text_eingeben'))", message: "Du modellierst den Stapel mit append und pop." },
      { expression: "__algolab_output__.splitlines() == ['Algorithmik']", message: "Der vorgegebene Aufruf gibt „Algorithmik“ aus." }
    ] }
  ];

  queueUnit.ready = true;
  queueUnit.goals.push("Eine Warteschlange in Python mit append und pop(0) modellieren", "Verstöße gegen das FIFO-Prinzip erkennen");
  queueUnit.readTitle = "First In, First Out";
  queueUnit.checkTitle = "Warteschlangen analysieren und modellieren";
  queueUnit.intro = "Eine Warteschlange (Queue) arbeitet nach dem FIFO-Prinzip: First In, First Out. Wer zuerst kommt, wird zuerst bedient – wie an der Supermarktkasse oder am Taxistand. Neue Elemente stellen sich immer hinten an (ENQUEUE), entnommen wird immer vorne (DEQUEUE). Überholen ist nicht erlaubt.";
  queueUnit.examples = [
    { title: "ENQUEUE und DEQUEUE", text: "ENQUEUE(element) fügt hinten an. DEQUEUE() entnimmt das vorderste Element. Nach ENQUEUE(\"Hallo\"), ENQUEUE(\"Ich\"), ENQUEUE(\"bin\"), ENQUEUE(\"Tom\") steht „Hallo“ vorne. DEQUEUE() entnimmt „Hallo“, danach steht „Ich“ vorne." },
    { title: "Druckerwarteschlange", text: "Das Textprogramm schreibt jeden Druckauftrag in eine Warteschlange. Der Drucker arbeitet die Aufträge in der Reihenfolge ihres Eingangs ab – auch wenn ein späterer Auftrag kürzer wäre." },
    { title: "Puffer und Pipes", text: "Ein Puffer entkoppelt zwei unterschiedlich schnelle Vorgänge: Die Festplatte schreibt Daten hinein, ein Programm liest sie in derselben Reihenfolge wieder aus. Eine Pipe verbindet zwei Programme: Programm 1 schreibt seine Ausgabe hinein, Programm 2 liest sie als Eingabe." },
    { title: "Stapel und Warteschlange im Vergleich", text: "Beide sind dynamisch und erlauben nur eingeschränkten Zugriff. Der Stapel hat ein offenes Ende (oben) für PUSH und POP. Die Warteschlange hat zwei Enden: hinten hinein, vorne hinaus." },
    { title: "Eine Warteschlange in Python modellieren", text: "Mit einer Python-Liste: append(element) ist ENQUEUE, pop(0) ist DEQUEUE und entnimmt das Element am Index 0. Für sehr lange Schlangen bietet Python collections.deque mit popleft(), weil pop(0) intern alle Elemente verschiebt (L1.7).", code: 'schlange = []\nschlange.append("T254")   # ENQUEUE\nschlange.append("T255")   # ENQUEUE\nerstes = schlange.pop(0)  # DEQUEUE → "T254"\nprint(schlange)           # ["T255"]' }
  ];
  queueUnit.stepLab = { title: "Am Taxistand", text: "Ankommende Taxis stellen sich hinten an, abfahren kann nur das vorderste. Sage vor jedem Schritt voraus, welches Taxi als Nächstes vorne steht.", cases: [
    { label: "Hallo Ich bin Tom – DEQUEUE", model: "queue", args: [[], [["enqueue", "Hallo"], ["enqueue", "Ich"], ["enqueue", "bin"], ["enqueue", "Tom"], ["dequeue"]]] },
    { label: "Taxistand am 01.08. (08:00–08:21)", model: "queue", args: [["T085", "T432"], [["enqueue", "T021"], ["enqueue", "T099"], ["dequeue"], ["dequeue"], ["dequeue"], ["enqueue", "T123"], ["dequeue"], ["enqueue", "T525"], ["enqueue", "T456"]]] },
    { label: "Druckerwarteschlange", model: "queue", args: [[], [["enqueue", "Referat.pdf"], ["enqueue", "Foto.jpg"], ["dequeue"], ["enqueue", "Brief.docx"], ["dequeue"], ["dequeue"], ["dequeue"]]] }
  ] };
  queueUnit.reflections = [
    { id: "taxifehler", title: "Fehler im Erfassungssystem", prompt: "Einfahrt T254, Einfahrt T255, Ausfahrt T254, Einfahrt T432, Ausfahrt T432, Einfahrt T123. Beschreibe, warum das Protokoll fehlerhaft sein muss.", criteria: "T432 fährt als drittes Taxi ein, aber als zweites aus. T255 steht noch vor T432 in der Schlange; im Taxistand kann nicht überholt werden. Das widerspricht dem FIFO-Prinzip." },
    { id: "taxiwarte", title: "Wer stand schon da?", prompt: "Am 01.08. fährt T021 um 08:00 ein, T085 um 08:05 und T432 um 08:08 aus, T021 erst um 08:10. Wie viele Taxis standen vor T021 im Taxistand? Begründe mit dem FIFO-Prinzip. Ein Fahrgast möchte ab 08:01 nur mit T021 fahren: Wann fährt er ab und wie viele Fahrgäste lässt er vor?", criteria: "Alle Taxis, die vor T021 ausfahren, müssen vor ihm eingefahren sein: T085 und T432, also zwei Taxis. Der Fahrgast fährt um 08:10 ab und lässt zwei Fahrgäste (für T085 und T432) vor." }
  ];
  queueUnit.situation = { title: "Taxistand am Flughafen", text: "Am Flughafen gibt es einen Taxistand mit zehn Stellplätzen. Wenden ist nicht möglich: Nur das vorderste Taxi darf Fahrgäste aufnehmen. Ein elektronisches System protokolliert Ein- und Ausfahrten – doch manchmal liefert es unplausible Daten. Ihr modelliert den Taxistand und entwickelt eine automatische Plausibilitätsprüfung." };
  queueUnit.image = lessonPhoto("l3-3-warteschlange", "Am Flughafenterminal stehen mehrere Taxis hintereinander. Am vordersten Taxi steigt ein Fahrgast ein.", "Welches Taxi darf den nächsten Fahrgast mitnehmen?");
  queueUnit.tasks = [
    { id: "fifo", points: 15, prompt: "Welches Prinzip beschreibt eine Warteschlange?", options: ["FIFO – First In, First Out", "LIFO – Last In, First Out", "Das größte Element zuerst"], correct: 0, hint: "An der Supermarktkasse wird zuerst bedient, wer zuerst da war." },
    { id: "vorne", points: 15, prompt: 'ENQUEUE("Hallo"), ENQUEUE("Ich"), ENQUEUE("bin"), ENQUEUE("Tom"), DEQUEUE(). Welches Element steht danach vorne?', options: ['"Hallo"', '"Ich"', '"Tom"'], correct: 1, hint: "DEQUEUE entnimmt das Element, das am längsten wartet." },
    { id: "auswahl", points: 15, prompt: "Für welche Aufgabe ist eine Warteschlange die passende Datenstruktur?", options: ["Druckaufträge in der Reihenfolge ihres Eingangs abarbeiten", "Den Zurück-Knopf eines Browsers umsetzen", "Eine Abteilungshierarchie darstellen"], correct: 0, hint: "Gesucht ist eine faire Abarbeitung in Eingangsreihenfolge." },
    { id: "abfertigencode", type: "code", points: 30, correct: true, options: [], title: "Den Taxistand simulieren", prompt: 'Schreibe abfertigen(schlange, befehle). schlange enthält die wartenden Taxis (vorne = Index 0). befehle ist eine Liste aus Texten wie "ENQUEUE T021" oder "DEQUEUE". Führe die Befehle der Reihe nach aus: ENQUEUE hängt mit append hinten an, DEQUEUE entnimmt mit pop(0) vorne. Ein DEQUEUE auf eine leere Schlange wird ignoriert. Gib die Liste der abgefahrenen Taxis in Abfahrtsreihenfolge zurück; schlange enthält danach die noch wartenden Taxis.', starter: 'def abfertigen(schlange, befehle):\n    abgefahren = []\n    # Jeden Befehl ausführen: ENQUEUE → append, DEQUEUE → pop(0).\n    return abgefahren\n\nschlange = ["T085", "T432"]\nbefehle = ["ENQUEUE T021", "ENQUEUE T099", "DEQUEUE", "DEQUEUE", "DEQUEUE", "ENQUEUE T123", "DEQUEUE", "ENQUEUE T525", "ENQUEUE T456"]\nprint(abfertigen(schlange, befehle))\nprint(schlange)\n', hint: 'befehl.split() zerlegt "ENQUEUE T021" in ["ENQUEUE", "T021"]. Alternativ: befehl.startswith("ENQUEUE") und befehl[8:] für die Taxinummer.', checks: [
      { expression: "__algolab_returns__('abfertigen', (['T085', 'T432'], ['ENQUEUE T021', 'ENQUEUE T099', 'DEQUEUE', 'DEQUEUE', 'DEQUEUE', 'ENQUEUE T123', 'DEQUEUE', 'ENQUEUE T525', 'ENQUEUE T456']), ['T085', 'T432', 'T021', 'T099'])", message: "Die Taxis fahren in der Reihenfolge T085, T432, T021, T099 ab." },
      { expression: "__algolab_mutates__('abfertigen', ['T085', 'T432'], (['ENQUEUE T021', 'ENQUEUE T099', 'DEQUEUE', 'DEQUEUE', 'DEQUEUE', 'ENQUEUE T123', 'DEQUEUE', 'ENQUEUE T525', 'ENQUEUE T456'],), ['T123', 'T525', 'T456'])", message: "Um 08:22 warten T123, T525 und T456 – in dieser Reihenfolge." },
      { expression: "__algolab_returns__('abfertigen', ([], ['DEQUEUE', 'ENQUEUE A', 'DEQUEUE', 'DEQUEUE']), ['A']) and __algolab_returns__('abfertigen', (['X'], []), [])", message: "DEQUEUE auf eine leere Schlange wird ignoriert; ohne Befehle fährt niemand ab." },
      { expression: "'append' in __algolab_uses__('abfertigen', 'append') and any(isinstance(n, " + ast + ".Call) and isinstance(n.func, " + ast + ".Attribute) and n.func.attr in ('pop', 'popleft') for n in __algolab_nodes__('abfertigen'))", message: "Du modellierst ENQUEUE mit append und DEQUEUE mit pop(0)." },
      { expression: "__algolab_output__.splitlines() == [\"['T085', 'T432', 'T021', 'T099']\", \"['T123', 'T525', 'T456']\"]", message: "Die Ausgabe zeigt die abgefahrenen und die wartenden Taxis." }
    ] },
    { id: "fifocode", type: "code", points: 25, correct: true, options: [], title: "Unplausible Daten erkennen", prompt: "Schreibe fifo_fehler(einfahrten, ausfahrten). Beide Listen enthalten Taxinummern in zeitlicher Reihenfolge; alle Taxis stehen zu Beginn noch nicht im Taxistand. Nach dem FIFO-Prinzip muss die k-te Ausfahrt das k-te eingefahrene Taxi sein. Gib die erste Taxinummer aus ausfahrten zurück, die dagegen verstößt. Gibt es keinen Verstoß, gib None zurück.", starter: "def fifo_fehler(einfahrten, ausfahrten):\n    # Jede Ausfahrt mit dem Taxi vergleichen, das nach FIFO an der Reihe wäre.\n    return None\n\nprint(fifo_fehler([\"T254\", \"T255\", \"T432\", \"T123\"], [\"T254\", \"T432\"]))\nprint(fifo_fehler([\"T021\", \"T099\", \"T123\"], [\"T021\", \"T099\"]))\n", hint: "for k in range(len(ausfahrten)): if ausfahrten[k] != einfahrten[k]: return ausfahrten[k]. Nach der Schleife: return None.", checks: [
      { expression: "__algolab_returns__('fifo_fehler', (['T254', 'T255', 'T432', 'T123'], ['T254', 'T432']), 'T432')", message: "T432 überholt T255 – der Fehler wird erkannt." },
      { expression: "__algolab_returns__('fifo_fehler', (['T021', 'T099', 'T123'], ['T021', 'T099']), None) and __algolab_returns__('fifo_fehler', (['A'], []), None)", message: "Korrekte Protokolle und Protokolle ohne Ausfahrt liefern None." },
      { expression: "__algolab_returns__('fifo_fehler', (['A', 'B', 'C'], ['B', 'A']), 'B') and __algolab_returns__('fifo_fehler', (['A', 'B', 'C'], ['A', 'B', 'D']), 'D')", message: "Auch ein Fehler bei der ersten oder letzten Ausfahrt wird gefunden." },
      { expression: "__algolab_output__.splitlines() == ['T432', 'None']", message: "Die vorgegebenen Aufrufe geben T432 und None aus." }
    ] }
  ];

  treeUnit.ready = true;
  treeUnit.goals.push("Einen Binärbaum aus einer Tabelle lesen und zeichnen", "Blätter und Vollständigkeit eines Baums automatisch prüfen");
  treeUnit.readTitle = "Hierarchien abbilden";
  treeUnit.checkTitle = "Bäume beschreiben, bewerten und modellieren";
  treeUnit.intro = "Ein Baum ist eine Datenstruktur aus Knoten, die durch Kanten verbunden sind. Entscheidend: Zwischen zwei beliebigen Knoten gibt es genau einen Weg. Bäume bilden Hierarchien ab – Ordner auf dem Rechner, Organigramme, Turnierpläne oder Entscheidungsbäume. Ein besonders wichtiger Sonderfall ist der Binärbaum.";
  treeUnit.examples = [
    { title: "Die Bestandteile", text: "Wurzel: der einzige Knoten ohne Eltern (oben). Eltern: Vorgänger eines Knotens. Kind: Nachfolger eines Knotens. Blatt: Knoten ohne Kinder. Teilbaum: ein Knoten mit all seinen direkten und indirekten Nachfolgern. Höhe: Anzahl der Knoten auf dem Weg von der Wurzel bis zu einem Knoten – die Wurzel hat Höhe 1." },
    { title: "Baum oder kein Baum?", text: "Gibt es zwischen zwei Knoten zwei verschiedene Wege, ist es kein Baum. Beispiel: A ist mit B und C verbunden, beide mit D. Von A nach D führen A–B–D und A–C–D. Solche Strukturen heißen Graphen und gehören nicht zum Pflichtumfang." },
    { title: "Binärbaum", text: "Ein Baum ist ein Binärbaum, wenn jeder Knoten höchstens zwei Kinder hat und zwischen linkem und rechtem Kind unterschieden wird. Zwei Bäume, bei denen X einmal linkes und einmal rechtes Kind von W ist, sind deshalb verschiedene Binärbäume. Auch der leere Baum ist ein Binärbaum." },
    { title: "Tabellarische Darstellung", text: "Für jeden Knoten werden Index, Inhalt, linkes und rechtes Kind notiert. Fehlt ein Kind, steht dort NULL. Die Zeile mit Index 0 ist die Wurzel. In Python modellieren wir eine Zeile als [Inhalt, links, rechts] mit None für NULL.", code: 'baum = [\n    ["W", 1, 2],        # Index 0: Wurzel\n    ["X", 3, None],     # Index 1\n    ["Y", None, None],  # Index 2: Blatt\n    ["Z", None, None]   # Index 3: Blatt\n]' },
    { title: "Voll, vollständig, sortiert", text: "Voll: Jeder Knoten ist ein Blatt oder hat genau zwei Kinder. Vollständig: Der Baum ist voll und alle Blätter liegen auf derselben Höhe. Sortiert (binärer Suchbaum): Für jeden Knoten enthält der linke Teilbaum nur kleinere, der rechte nur größere Inhalte. Ob ein Baum „geordnet“ ist, hängt immer von der angegebenen Ordnungsrelation ab." },
    { title: "Warum binäre Suchbäume schnell sind", text: "In einem sortierten Binärbaum entscheidest du an jedem Knoten: links oder rechts weiter. Das ist die Idee der binären Suche aus L2.6 – als Datenstruktur gebaut. Bei einem vollständigen Baum mit 1023 Knoten erreichst du jeden Knoten über höchstens 10 Kanten." }
  ];
  treeUnit.treeLab = { title: "Baum-Prüfstand", text: "Wähle einen Baum, sage für jede Eigenschaft voraus, ob sie erfüllt ist, und prüfe dann. Die Begründung zeigt dir, an welchem Knoten es hängt.", cases: [
    { label: "Ordnerstruktur aus einer Tabelle", note: "Index 0 Home (links 1, rechts 2), 1 Schule, 2 Privat (links 3, rechts 4), 3 Bilder, 4 Videos.", table: [{ inhalt: "Home", links: 1, rechts: 2 }, { inhalt: "Schule", links: null, rechts: null }, { inhalt: "Privat", links: 3, rechts: 4 }, { inhalt: "Bilder", links: null, rechts: null }, { inhalt: "Videos", links: null, rechts: null }] },
    { label: "Fünf Zahlen als voller Binärbaum", note: "Die Knoten {25, 50, 60, 75, 80} als voller, sortierter Binärbaum.", table: [{ inhalt: 50, links: 1, rechts: 2 }, { inhalt: 25, links: null, rechts: null }, { inhalt: 75, links: 3, rechts: 4 }, { inhalt: 60, links: null, rechts: null }, { inhalt: 80, links: null, rechts: null }] },
    { label: "Vollständiger Suchbaum (7 Knoten)", table: [{ inhalt: 50, links: 1, rechts: 2 }, { inhalt: 30, links: 3, rechts: 4 }, { inhalt: 70, links: 5, rechts: 6 }, { inhalt: 20, links: null, rechts: null }, { inhalt: 40, links: null, rechts: null }, { inhalt: 60, links: null, rechts: null }, { inhalt: 80, links: null, rechts: null }] },
    { label: "Knoten 5 mit nur einem Kind", table: [{ inhalt: 2, links: 1, rechts: 2 }, { inhalt: 1, links: null, rechts: null }, { inhalt: 5, links: null, rechts: 3 }, { inhalt: 7, links: null, rechts: null }] },
    { label: "Turnierplan (Viertelfinale)", note: "Gewinner stehen im Elternknoten. Ein Turnierbaum ist nicht nach Namen sortiert.", table: [{ inhalt: "Federer", links: 1, rechts: 2 }, { inhalt: "Federer", links: 3, rechts: 4 }, { inhalt: "Nadal", links: 5, rechts: 6 }, { inhalt: "Federer", links: null, rechts: null }, { inhalt: "Dimitrov", links: null, rechts: null }, { inhalt: "Nadal", links: null, rechts: null }, { inhalt: "Medvedev", links: null, rechts: null }] },
    { label: "Musikstile (kein Binärbaum)", tree: { inhalt: "Musikstil", kinder: [{ inhalt: "Elektro", kinder: [{ inhalt: "House", kinder: [] }, { inhalt: "Techno", kinder: [] }] }, { inhalt: "Rock", kinder: [{ inhalt: "Metal", kinder: [] }, { inhalt: "Indie", kinder: [] }] }, { inhalt: "Hip Hop", kinder: [{ inhalt: "Rap", kinder: [] }, { inhalt: "Dancehall", kinder: [] }] }] } }
  ] };
  treeUnit.reflections = [
    { id: "verein", title: "Einen Verein als Baum modellieren", prompt: "Ein Sportverein hat die Abteilungen Fußball und Handball. Fußball gliedert sich in Herren (1. und 2. Mannschaft) und Jugend (A-Junioren, D-Junioren; bei D gibt es eine Jungen- und eine Mädchenmannschaft). Handball hat eine Frauen- und eine Herrenmannschaft. Zeichne den Baum und beurteile: Binärbaum? voll? vollständig?", criteria: "Wurzel Verein, Kinder Fußball und Handball; Fußball → Herren, Jugend; Herren → 1., 2.; Jugend → A, D; D → Jungen, Mädchen; Handball → Frauen, Herren. Binärbaum: ja (höchstens zwei Kinder, links/rechts unterschieden). Voll: ja. Vollständig: nein, die Blätter liegen auf unterschiedlichen Höhen." },
    { id: "binaerumbau", title: "Einen Baum in einen Binärbaum überführen", prompt: "Ein Knoten „Musikstil“ hat die drei Kinder Elektro, Rock und Hip Hop. Wie kannst du daraus einen Binärbaum machen, ohne Informationen zu verlieren? Beschreibe eine Möglichkeit.", criteria: "Z. B. einen Zwischenknoten einführen: Musikstil → Elektro und „Weitere“; „Weitere“ → Rock und Hip Hop. Alternativ das linke Kind als ersten Nachfolger und das rechte Kind als nächsten Geschwisterknoten deuten. Es gibt mehrere richtige Lösungen." }
  ];
  treeUnit.situation = { title: "Navigation für die Schulwebsite", text: "Die neue Schulwebsite bekommt ein Navigationsmenü: Startseite, darunter Schule und Privat bzw. Profile, AGs und Termine – jede Ebene mit Unterpunkten. Ihr modelliert die Seitenstruktur als Baum, beschreibt sie tabellarisch und prüft automatisch, welche Seiten Endpunkte (Blätter) sind." };
  treeUnit.image = lessonPhoto("l3-4-binaerbaeume", "Jugendliche legen mit Karten und Verbindungen die Navigation einer Schulwebsite aus.", "Welche Seiten erreicht ihr von der Startseite und wo endet ein Pfad?");
  treeUnit.tasks = [
    { id: "kreis", points: 15, prompt: "A ist mit B und C verbunden, B und C jeweils mit D. Ist das ein Baum?", options: ["Ja, weil alle Knoten verbunden sind", "Nein, weil es von A nach D zwei Wege gibt", "Ja, weil A die Wurzel ist"], correct: 1, hint: "Prüfe die Bedingung: genau ein Weg zwischen zwei beliebigen Knoten." },
    { id: "begriffe", points: 15, prompt: "Wie heißt ein Knoten ohne Kinder?", options: ["Wurzel", "Blatt", "Teilbaum"], correct: 1, hint: "Im Bild eines Baums sitzen sie ganz außen an den Zweigen." },
    { id: "vollstaendig", points: 15, prompt: "Alle Blätter eines Binärbaums liegen auf Höhe 3, aber ein Knoten hat nur ein Kind. Wie ist der Baum zu bewerten?", options: ["Voll und vollständig", "Weder voll noch vollständig", "Voll, aber nicht vollständig"], correct: 1, hint: "Vollständig setzt voraus, dass der Baum voll ist." },
    { id: "tabelle", points: 15, prompt: "Zeile 0: Home, links 1, rechts 2. Zeile 2: Privat, links 3, rechts 4. Zeile 3: Bilder. Wer ist das linke Kind von Privat?", options: ["Home", "Bilder", "Schule"], correct: 1, hint: "In Zeile 2 steht beim linken Kind der Index 3." },
    { id: "blattcode", type: "code", points: 20, correct: true, options: [], title: "Endseiten finden", prompt: "Schreibe blaetter(baum). baum ist eine Tabelle mit Zeilen [Inhalt, links, rechts] (None für NULL). Gib die Inhalte aller Blätter in der Reihenfolge der Tabelle als Liste zurück.", starter: 'def blaetter(baum):\n    ergebnis = []\n    # Jede Zeile prüfen: keine Kinder → Blatt.\n    return ergebnis\n\nbaum = [\n    ["Home", 1, 2],\n    ["Schule", None, None],\n    ["Privat", 3, 4],\n    ["Bilder", None, None],\n    ["Videos", None, None]\n]\nprint(blaetter(baum))\n', hint: "for zeile in baum: if zeile[1] is None and zeile[2] is None: ergebnis.append(zeile[0]).", checks: [
      { expression: "__algolab_returns__('blaetter', ([['Home', 1, 2], ['Schule', None, None], ['Privat', 3, 4], ['Bilder', None, None], ['Videos', None, None]],), ['Schule', 'Bilder', 'Videos'])", message: "Schule, Bilder und Videos sind die Blätter." },
      { expression: "__algolab_returns__('blaetter', ([[5, None, 1], [7, None, None]],), [7]) and __algolab_returns__('blaetter', ([['Wurzel', None, None]],), ['Wurzel']) and __algolab_returns__('blaetter', ([],), [])", message: "Knoten mit nur einem Kind sind keine Blätter; ein einzelner Knoten ist Wurzel und Blatt zugleich." },
      { expression: "__algolab_output__.splitlines() == [\"['Schule', 'Bilder', 'Videos']\"]", message: "Der vorgegebene Aufruf zeigt die drei Blätter." }
    ] },
    { id: "vollcode", type: "code", points: 20, correct: true, options: [], title: "Ist der Baum voll?", prompt: "Schreibe ist_voll(baum) für eine Binärbaum-Tabelle wie oben. Ein Binärbaum ist voll, wenn jeder Knoten entweder keine oder genau zwei Kinder hat. Gib True oder False zurück. Ein leerer Baum gilt als voll.", starter: 'def ist_voll(baum):\n    # Gibt es einen Knoten mit genau einem Kind?\n    return True\n\nbaum = [["Home", 1, 2], ["Schule", None, None], ["Privat", 3, 4], ["Bilder", None, None], ["Videos", None, None]]\nprint(ist_voll(baum))\nprint(ist_voll([[2, 1, 2], [1, None, None], [5, None, 3], [7, None, None]]))\n', hint: "Ein Knoten hat genau ein Kind, wenn (zeile[1] is None) != (zeile[2] is None).", checks: [
      { expression: "__algolab_returns__('ist_voll', ([['Home', 1, 2], ['Schule', None, None], ['Privat', 3, 4], ['Bilder', None, None], ['Videos', None, None]],), True)", message: "Die Ordnerstruktur ist voll." },
      { expression: "__algolab_returns__('ist_voll', ([[2, 1, 2], [1, None, None], [5, None, 3], [7, None, None]],), False) and __algolab_returns__('ist_voll', ([[2, 1, None], [1, None, None]],), False)", message: "Ein Knoten mit nur einem (rechten oder linken) Kind macht den Baum nicht voll." },
      { expression: "__algolab_returns__('ist_voll', ([['solo', None, None]],), True) and __algolab_returns__('ist_voll', ([],), True)", message: "Ein einzelner Knoten und der leere Baum gelten als voll." },
      { expression: "__algolab_output__.splitlines() == ['True', 'False']", message: "Die vorgegebenen Aufrufe geben True und False aus." }
    ] }
  ];
  // Vertiefung und Zusatz: freiwillige, geprüfte Aufgaben ohne Punkte und ohne Einfluss auf die Freischaltung.
  const extra = (id, source, title, prompt, starter, hint, checks) => ({ id, type: "code", optional: true, source, title, prompt, starter, hint, checks, points: 0, correct: true, options: [] });
  loops.extras = [
    extra("kapital", "L1_4.3 Vertiefung", "Kapitalrechner mit Zinsstaffel", "Eine Bank gewährt bei einer Anlage von mehr als 50.000 € je Jahr einen eigenen Zinssatz (Jahr 1: 0,1 %, Jahr 2: 0,2 % … Jahr 9: 1 %), gespeichert im Array zinssatz. Schreibe auszahlung(betrag, laufzeit): Für jedes Jahr der Laufzeit (1 bis 9) werden die Zinsen dieses Jahres zum Betrag addiert. Gib den Auszahlungsbetrag zurück. Bei einem Betrag von höchstens 50.000 € gibt die Funktion None zurück.", "zinssatz = [0.1, 0.2, 0.3, 0.3, 0.3, 0.4, 0.4, 0.5, 1]\n\ndef auszahlung(betrag, laufzeit):\n    # Nur Beträge über 50000 werden verzinst.\n    # Für jedes Jahr i: betrag = betrag + betrag * zinssatz[i] / 100\n    pass\n\nprint(auszahlung(60000, 5))\nprint(auszahlung(50000, 5))\n", "Der Zinssatz für das erste Jahr steht an Index 0. for i in range(laufzeit) durchläuft genau die Jahre der Laufzeit.", [
      { expression: "__algolab_returns__('auszahlung', (60000, 5), 60723.36756810325) and __algolab_returns__('auszahlung', (100000, 1), 100100.0)", message: "60.000 € über 5 Jahre ergeben 60.723,37 €; 100.000 € über ein Jahr 100.100 €." },
      { expression: "__algolab_returns__('auszahlung', (75000, 9), 77664.17310008901)", message: "Die volle Laufzeit von 9 Jahren nutzt alle Zinssätze." },
      { expression: "__algolab_returns__('auszahlung', (50000, 5), None) and __algolab_returns__('auszahlung', (12000, 3), None)", message: "Beträge bis 50.000 € werden nicht verzinst (None)." },
      { expression: "__algolab_loops__('auszahlung')", message: "Du verzinst Jahr für Jahr in einer Schleife." }
    ])
  ];
  analysis.extras = [
    extra("wetter", "L1_4.2 Vertiefung", "Wetterstation", "Schreibe wetter_auswertung(temperaturen) für die Höchsttemperaturen einer Woche. Gib ein Tupel (hoechste, niedrigste, durchschnitt, unterschied) zurück; unterschied ist hoechste − niedrigste. Programmiere die Auswertung selbst, ohne min, max oder sum. Du darfst voraussetzen, dass mindestens ein Wert vorhanden ist.", "def wetter_auswertung(temperaturen):\n    # Höchste, niedrigste, Durchschnitt und Unterschied ermitteln.\n    pass\n\nwoche = [12, 15, 16, 10, 17, 20, 22]\nprint(wetter_auswertung(woche))\n", "Wie in L1.4: Merker mit temperaturen[0] starten, in einer Schleife vergleichen und aufsummieren, danach Durchschnitt und Unterschied berechnen.", [
      { expression: "__algolab_returns__('wetter_auswertung', ([12, 15, 16, 10, 17, 20, 22],), (22, 10, 16.0, 12))", message: "Die Beispielwoche ergibt 22, 10, 16.0 und 12." },
      { expression: "__algolab_returns__('wetter_auswertung', ([-3.5, -1, -7.5],), (-1, -7.5, -4.0, 6.5)) and __algolab_returns__('wetter_auswertung', ([8],), (8, 8, 8.0, 0))", message: "Frosttage, Dezimalwerte und ein einzelner Messwert funktionieren." },
      { expression: "__algolab_loops__('wetter_auswertung') and " + noBuiltins("wetter_auswertung", "min", "max", "sum", "sorted", "sort"), message: "Du wertest selbst mit einer Schleife aus." }
    ]),
    extra("gewinnlose", "L1_5 Zusatzaufgabe", "Automatische Gewinnziehung ohne doppelte Lose", "500 Lose mit den Nummern 1000001 bis 1000500 sind verkauft. Schreibe ziehe_gewinnlose(anzahl): Ziehe mit random.randint(1, 500) zufällig Losnummern (1000000 + Zufallszahl) und sammle sie in einem Array. Eine bereits gezogene Nummer darf nicht noch einmal gewinnen – ziehe dann neu. Gib das Array mit genau anzahl verschiedenen Losnummern zurück.", "import random\n\ndef ziehe_gewinnlose(anzahl):\n    gewinnlose = []\n    # Solange noch Lose fehlen: zufällig ziehen, nur neue Nummern übernehmen.\n    return gewinnlose\n\nprint(ziehe_gewinnlose(5))\n", "while len(gewinnlose) < anzahl: nummer = 1000000 + random.randint(1, 500); nur wenn die Nummer noch nicht im Array steht, mit append übernehmen.", [
      { expression: "(lambda r: len(r) == 5 and len(set(r)) == 5 and all(isinstance(n, int) and 1000001 <= n <= 1000500 for n in r))((__import__('random').seed(7), ziehe_gewinnlose(5))[1])", message: "Fünf verschiedene Losnummern im Bereich 1000001 bis 1000500." },
      { expression: "(lambda r: sorted(r) == list(range(1000001, 1000501)))((__import__('random').seed(1), ziehe_gewinnlose(500))[1]) and __algolab_returns__('ziehe_gewinnlose', (0,), [])", message: "Auch alle 500 Lose lassen sich ohne Doppelte ziehen; 0 Lose ergeben []." },
      { expression: "'randint' in __algolab_uses__('ziehe_gewinnlose', 'randint') and __algolab_loops__('ziehe_gewinnlose')", message: "Du ziehst mit random.randint in einer Schleife." }
    ])
  ];
  linear.extras = [
    extra("wort", "L2_4.4 Zusatzaufgabe", "Ganze Wörter verschlüsseln", "Erweitere die Geheimschrift: Schreibe verschluessele_wort(wort). Verschlüssele jeden Großbuchstaben mit einer linearen Suche in alphabet_klar; alle anderen Zeichen (Leerzeichen, Ziffern) bleiben unverändert. Gib den verschlüsselten Text zurück. Keine Hilfen wie index, find, dict oder translate.", 'alphabet_klar = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"]\nalphabet_geheim = ["A", "D", "Z", "V", "P", "H", "W", "X", "B", "Q", "R", "C", "O", "Y", "E", "G", "U", "L", "M", "F", "J", "S", "T", "I", "K", "N"]\n\ndef verschluessele_wort(wort):\n    geheimtext = ""\n    # Für jedes Zeichen: im Klartext-Alphabet suchen und ersetzen.\n    return geheimtext\n\nprint(verschluessele_wort("HALLO"))\n', "Zwei verschachtelte Schleifen: außen über die Zeichen von wort, innen über alphabet_klar. Starte für jedes Zeichen mit zeichen_geheim = zeichen.", [
      { expression: "__algolab_returns__('verschluessele_wort', ('HALLO',), 'XACCE') and __algolab_returns__('verschluessele_wort', ('ALGORITHMIK',), 'ACWELBFXOBR')", message: "HALLO → XACCE, ALGORITHMIK → ACWELBFXOBR." },
      { expression: "__algolab_returns__('verschluessele_wort', ('BPE 7',), 'DGP 7') and __algolab_returns__('verschluessele_wort', ('',), '')", message: "Leerzeichen und Ziffern bleiben erhalten; ein leeres Wort bleibt leer." },
      { expression: "sum(isinstance(n, (" + ast + ".For, " + ast + ".While)) for n in __algolab_nodes__('verschluessele_wort')) >= 2 and " + noBuiltins("verschluessele_wort", "index", "find", "dict", "translate", "maketrans", "zip"), message: "Du suchst jeden Buchstaben selbst mit einer Schleife." }
    ])
  ];
  apply.extras = [
    extra("jahrgaenge", "L2_4.3 Zusatzaufgabe", "Mitglieder je Jahrgang", "Die Jugendabteilung möchte wissen, wie viele Mitglieder in den Jahren ab 2000 geboren wurden. Schreibe mitglieder_je_jahrgang(jahrgang): Ermittle zuerst den größten Jahrgang und zähle dann für jedes Jahr von 2000 bis zu diesem Jahrgang die Mitglieder. Gib eine Liste von Tupeln (jahr, anzahl) zurück. Keine Hilfen wie count, max oder Counter.", "jahrgang = [2002, 2004, 2006, 2000, 2003, 2006, 2001, 2001, 2005, 2003, 2007, 2002, 2006, 2003, 2004, 2006, 2002, 2001, 2007, 2009, 2003, 2005, 2002, 2004, 2000, 2004, 2004, 2002, 2003, 2008, 2002, 2005, 2000, 2004, 2007, 2001, 2005, 2006, 2007, 2003, 2005, 2009, 2001, 2003, 2009, 2004, 2006, 2000, 2003, 2002, 2000, 2001, 2005, 2001, 2001, 2003, 2006, 2007, 2003, 2005, 2005, 2007, 2010, 2004, 2008, 2002, 2007, 2003, 2006, 2004, 2008, 2001, 2003, 2005, 2006, 2008, 2002, 2004, 2006]\n\ndef mitglieder_je_jahrgang(jahrgang):\n    ergebnis = []\n    # 1. Größten Jahrgang suchen.\n    # 2. Für jedes Jahr ab 2000 zählen und (jahr, anzahl) anhängen.\n    return ergebnis\n\nprint(\"Jahrgang   Anzahl Mitglieder\")\nfor jahr, anzahl in mitglieder_je_jahrgang(jahrgang):\n    print(jahr, \"      \", anzahl)\n", "Maximum wie in L1.4, danach for jahr in range(2000, max_jahrgang + 1) mit einer inneren Zählschleife wie in L2.8; anzahl für jedes Jahr wieder auf 0 setzen.", [
      { expression: "__algolab_returns__('mitglieder_je_jahrgang', (jahrgang,), [(2000, 5), (2001, 9), (2002, 9), (2003, 12), (2004, 10), (2005, 9), (2006, 10), (2007, 7), (2008, 4), (2009, 3), (2010, 1)])", message: "Für 2000 bis 2010 stimmen alle Anzahlen (5, 9, 9, 12 …)." },
      { expression: "__algolab_returns__('mitglieder_je_jahrgang', ([2003, 2000, 2003],), [(2000, 1), (2001, 0), (2002, 0), (2003, 2)])", message: "Jahre ohne Mitglieder erscheinen mit Anzahl 0." },
      { expression: "sum(isinstance(n, (" + ast + ".For, " + ast + ".While)) for n in __algolab_nodes__('mitglieder_je_jahrgang')) >= 2 and " + noBuiltins("mitglieder_je_jahrgang", "count", "max", "Counter", "sorted"), message: "Du ermittelst Maximum und Anzahlen selbst mit Schleifen." }
    ])
  ];
  stackUnit.extras = [
    extra("klammern", "Zusatz (Transfer)", "Klammern prüfen mit einem Stapel", "Editoren und Compiler prüfen, ob Klammern korrekt geschlossen werden. Schreibe klammern_ok(text): Jede öffnende Klammer ( [ { wird auf einen Stapel gelegt. Bei einer schließenden Klammer muss oben die passende öffnende liegen – dann wird sie entfernt, sonst ist der Text falsch. Am Ende muss der Stapel leer sein. Andere Zeichen werden übersprungen. Gib True oder False zurück.", "def klammern_ok(text):\n    stapel = []\n    # Öffnende Klammern: PUSH. Schließende: oben prüfen und POP.\n    return False\n\nprint(klammern_ok(\"print(liste[2])\"))\nprint(klammern_ok(\"(]\"))\n", "Lege ein Wörterbuch oder zwei Strings für die Paare an, z. B. auf = \"([{\", zu = \")]}\". Bei einer schließenden Klammer: Ist der Stapel leer oder passt stapel[-1] nicht, return False.", [
      { expression: "__algolab_returns__('klammern_ok', ('print(liste[2])',), True) and __algolab_returns__('klammern_ok', ('{a: [1, (2)]}',), True) and __algolab_returns__('klammern_ok', ('',), True)", message: "Korrekt verschachtelte Klammern und Texte ohne Klammern sind in Ordnung." },
      { expression: "__algolab_returns__('klammern_ok', ('(]',), False) and __algolab_returns__('klammern_ok', ('([)]',), False)", message: "Falsch gepaarte und überkreuzte Klammern werden erkannt." },
      { expression: "__algolab_returns__('klammern_ok', ('((',), False) and __algolab_returns__('klammern_ok', ('())',), False) and __algolab_returns__('klammern_ok', (')(',), False)", message: "Nicht geschlossene und zu früh geschlossene Klammern werden erkannt." },
      { expression: "'append' in __algolab_uses__('klammern_ok', 'append') and 'pop' in __algolab_uses__('klammern_ok', 'pop')", message: "Du arbeitest mit einem Stapel (append und pop)." }
    ])
  ];
  treeUnit.extras = [
    extra("hoehe", "Zusatz (Transfer)", "Die Höhe eines Baums mit einer Warteschlange", "Schreibe hoehe(baum) für eine Binärbaum-Tabelle mit Zeilen [Inhalt, links, rechts]. Besuche die Knoten ebenenweise mit einer Warteschlange: Starte mit (0, 1) für die Wurzel auf Höhe 1. Entnimm vorne ein Paar (index, ebene) und hänge die vorhandenen Kinder mit ebene + 1 hinten an. Gib die größte erreichte Ebene zurück; ein leerer Baum hat Höhe 0.", "def hoehe(baum):\n    if not baum:\n        return 0\n    schlange = [(0, 1)]\n    groesste = 0\n    # Solange die Schlange nicht leer ist: vorne entnehmen, Kinder hinten anhängen.\n    return groesste\n\nbaum = [[\"Home\", 1, 2], [\"Schule\", None, None], [\"Privat\", 3, 4], [\"Bilder\", None, None], [\"Videos\", None, None]]\nprint(hoehe(baum))\n", "while schlange: index, ebene = schlange.pop(0); groesste aktualisieren; für links und rechts: wenn nicht None, schlange.append((kind, ebene + 1)).", [
      { expression: "__algolab_returns__('hoehe', ([['Home', 1, 2], ['Schule', None, None], ['Privat', 3, 4], ['Bilder', None, None], ['Videos', None, None]],), 3)", message: "Die Ordnerstruktur hat die Höhe 3." },
      { expression: "__algolab_returns__('hoehe', ([[50, 1, 2], [30, 3, 4], [70, 5, 6], [20, None, None], [40, None, None], [60, None, None], [80, None, None]],), 3) and __algolab_returns__('hoehe', ([[1, None, 1], [2, None, 2], [3, None, None]],), 3)", message: "Vollständige Bäume und „Ketten“ mit nur rechten Kindern werden richtig gemessen." },
      { expression: "__algolab_returns__('hoehe', ([['solo', None, None]],), 1) and __algolab_returns__('hoehe', ([],), 0)", message: "Ein einzelner Knoten hat Höhe 1, ein leerer Baum Höhe 0." },
      { expression: "'append' in __algolab_uses__('hoehe', 'append') and any(isinstance(n, " + ast + ".Call) and isinstance(n.func, " + ast + ".Attribute) and n.func.attr in ('pop', 'popleft') for n in __algolab_nodes__('hoehe'))", message: "Du nutzt eine Warteschlange (append und pop(0))." }
    ])
  ];

  // Glossar: Fachbegriffe aus BPE 7 und der Operatorenliste, mit den Einheiten, in denen sie vorkommen.
  const term = (category, name, text, units, aliases = []) => ({ category, name, text, units, aliases });
  const glossary = [
    term("Arrays", "Datenstruktur", "Beschreibt, wie Daten organisiert sind und welche Zugriffe und Operationen darauf vorgesehen sind.", ["L1.1"]),
    term("Arrays", "Array", "Geordnete Folge von Elementen, auf die über einen Index zugegriffen wird. In Python setzen wir das Arraymodell mit Listen um.", ["L1.1", "L1.2"], ["Feld"]),
    term("Arrays", "Index", "Nummer eines Arrayfelds. In Python beginnt der Index bei 0; das letzte Element hat den Index Länge − 1.", ["L1.2", "L1.3"], ["Feldindex"]),
    term("Arrays", "Länge", "Anzahl der Elemente eines Arrays, in Python len(liste). In Struktogrammen: „Anzahl der Elemente des Arrays …“.", ["L1.2"], ["len", "Anzahl der Elemente"]),
    term("Arrays", "Deklaration und Initialisierung", "Eine Variable oder ein Array wird angelegt und erhält zugleich einen Anfangswert, z. B. punkte = [12, 8, 15, 9].", ["L1.2"]),
    term("Arrays", "Durchlaufen", "Alle Elemente eines Arrays nacheinander bearbeiten, meist mit for i in range(len(liste)).", ["L1.3"], ["Schleife", "for", "range"]),
    term("Arrays", "Schreibtischtest", "Ein Algorithmus wird gedanklich ausgeführt; jede Änderung einer Variablen wird in einer Tabellenzeile notiert.", ["L1.2", "L1.4", "L1.7"]),
    term("Arrays", "Zwischenspeicher", "Hilfsvariable, die einen Wert sichert, bevor sein Feld überschrieben wird – unverzichtbar beim Tauschen.", ["L1.5", "L2.2"], ["Hilfsvariable", "merker"]),
    term("Arrays", "Einfügen (Array)", "Neues Element mit append anhängen und durch Tauschen nach vorne an den Zielindex bewegen; alle folgenden Elemente rücken nach hinten.", ["L1.6"]),
    term("Arrays", "Entfernen (Array)", "Alle Elemente hinter dem Index rücken einen Platz nach vorne; danach wird das letzte, überzählige Feld entfernt bzw. geleert.", ["L1.7"]),
    term("Arrays", "IndexError", "Python-Fehler bei einem Zugriff außerhalb der gültigen Indizes, z. B. liste[4] bei vier Elementen.", ["L1.2", "L1.7"]),
    term("Algorithmen", "Algorithmus", "Handlungsanweisung, die eindeutig den Weg zur Lösung eines gegebenen Problems beschreibt.", ["L2.1"]),
    term("Algorithmen", "Allgemeinheit", "Ein Algorithmus löst eine ganze Klasse gleichartiger Probleme, nicht nur einen Einzelfall.", ["L2.1"]),
    term("Algorithmen", "Eindeutigkeit", "Die Anweisungen eines Algorithmus sind widerspruchsfrei und unmissverständlich.", ["L2.1"]),
    term("Algorithmen", "Ausführbarkeit", "Jeder einzelne Schritt kann vom Ausführenden (Mensch oder Computer) tatsächlich ausgeführt werden.", ["L2.1"]),
    term("Algorithmen", "Endlichkeit", "Die Beschreibung des Algorithmus besteht aus endlich vielen Anweisungen (Finitheit).", ["L2.1"], ["Finitheit"]),
    term("Algorithmen", "Terminierung", "Der Algorithmus endet nach endlich vielen Schritten und liefert ein Ergebnis.", ["L2.1", "L2.6"], ["terminiert"]),
    term("Algorithmen", "Determiniertheit", "Gleiche Eingaben führen immer zum gleichen Ergebnis.", ["L2.1"]),
    term("Algorithmen", "Determinismus", "Zu jedem Zeitpunkt gibt es höchstens eine Möglichkeit, wie der Algorithmus fortgesetzt wird.", ["L2.1"]),
    term("Algorithmen", "Struktogramm", "Grafische Darstellung eines Algorithmus nach Nassi-Shneiderman mit Anweisungen, Verzweigungen und Schleifen; in Baden-Württemberg mit den Formulierungen der Operatorenliste.", ["L1.3", "L1.4", "L2.1", "L2.2"], ["Nassi-Shneiderman", "Operatorenliste"]),
    term("Algorithmen", "Operator (Aufgabenstellung)", "Handlungsleitendes Verb am Anfang einer Prüfungsaufgabe wie nennen, dokumentieren, erläutern oder begründen. Er legt fest, was die Lösung enthalten muss.", ["L2.1"], ["Operatoren", "Aufgabenstellung"]),
    term("Algorithmen", "Anforderungsbereich", "Stufe einer Prüfungsaufgabe: AFB I Wiedergeben und Beschreiben, AFB II Anwenden und Übertragen, AFB III Beurteilen und neue Lösungen entwickeln.", ["L2.1"], ["AFB"]),
    term("Algorithmen", "Bewertungseinheit", "Punkt in der Abiturbewertung (BE). Die schriftliche Informatikprüfung umfasst 80 BE in 210 Minuten – gut zweieinhalb Minuten je BE.", ["L2.1"], ["BE"]),
    term("Sortieren", "Vertauschung", "Tausch zweier Nachbarelemente bei Bubble Sort. In Prüfungen wird oft nach jeder Vertauschung eine neue Tabellenzeile verlangt und ihre Anzahl bestimmt.", ["L2.2", "L2.4"], ["Tausch"]),
    term("Algorithmen", "Best Case / Worst Case", "Günstigster und ungünstigster Fall eines Algorithmus, etwa gemessen an der Zahl der Vergleiche.", ["L2.2", "L2.5"], ["bester Fall", "schlechtester Fall"]),
    term("Sortieren", "Bubble Sort", "Vergleicht benachbarte Elemente und tauscht sie, wenn das linke größer ist. Nach jeder Bubble-Phase steht das größte unsortierte Element am Ende.", ["L2.2", "L2.4"]),
    term("Sortieren", "Bubble-Phase", "Ein vollständiger Durchlauf von Nachbarvergleichen. Ohne Optimierung braucht Bubble Sort Länge − 1 Phasen.", ["L2.2"]),
    term("Sortieren", "Selection Sort", "Sucht im unsortierten Bereich den kleinsten (bzw. größten) Wert und tauscht ihn an dessen Anfang.", ["L2.3", "L2.4"]),
    term("Sortieren", "aufsteigend / absteigend", "Sortierrichtung: vom kleinsten zum größten Wert bzw. umgekehrt. Texte werden alphabetisch verglichen.", ["L2.3"]),
    term("Suchen", "Lineare Suche", "Prüft die Elemente der Reihe nach, bis das Gesuchte gefunden ist oder alle geprüft wurden. Die Daten müssen nicht sortiert sein.", ["L2.5", "L2.7"], ["sequenzielle Suche"]),
    term("Suchen", "Binäre Suche", "Halbiert in sortierten Daten den Suchbereich mit jedem Vergleich über index_anfang, index_mitte und index_ende.", ["L2.6", "L2.7"]),
    term("Suchen", "Merker", "Boolesche Variable wie gefunden oder tausch, die festhält, ob ein Ereignis eingetreten ist.", ["L2.2", "L2.5"], ["Flag", "gefunden"]),
    term("Suchen", "Ganzzahlige Division", "Division ohne Nachkommaanteil, in Python //; z. B. (0 + 9) // 2 ergibt 4.", ["L2.6"], ["//"]),
    term("Suchen", "Modulo", "Rest der ganzzahligen Division, in Python %; z. B. 20 % 7 ergibt 6.", ["L2.7"], ["%", "Rest"]),
    term("Dynamische Datenstrukturen", "Dynamische Datenstruktur", "Datenstruktur, die während des Programmlaufs beliebig wachsen und schrumpfen kann.", ["L3.1"]),
    term("Dynamische Datenstrukturen", "Verkettete Liste", "Folge von Knoten, die jeweils Daten und einen Zeiger auf den nächsten Knoten enthalten. Einfügen und Löschen ändern nur Zeiger.", ["L1.1", "L3.1"]),
    term("Dynamische Datenstrukturen", "Knoten", "Element einer verketteten Liste oder eines Baums; enthält Daten und Verweise auf andere Knoten.", ["L3.1", "L3.4"]),
    term("Dynamische Datenstrukturen", "Zeiger", "Verweis auf die Adresse eines anderen Knotens.", ["L3.1"], ["Verweis", "Pointer"]),
    term("Dynamische Datenstrukturen", "Anker", "Enthält die Adresse des ersten Knotens (Listenkopf) einer verketteten Liste.", ["L3.1"], ["Listenkopf"]),
    term("Dynamische Datenstrukturen", "NULL", "Endmarke: Der Zeiger des letzten Knotens zeigt auf NULL. In Python modellieren wir das mit None.", ["L3.1", "L3.4"], ["None"]),
    term("Dynamische Datenstrukturen", "Stapelspeicher", "Dynamische Datenstruktur nach dem LIFO-Prinzip; Zugriff nur auf das oberste Element.", ["L1.1", "L3.2"], ["Stack", "Stapel"]),
    term("Dynamische Datenstrukturen", "LIFO", "Last In, First Out: Was zuletzt hineinkommt, kommt zuerst wieder heraus.", ["L3.2"]),
    term("Dynamische Datenstrukturen", "PUSH / POP", "Operationen des Stapelspeichers: PUSH legt oben ab, POP entnimmt das oberste Element.", ["L3.2"]),
    term("Dynamische Datenstrukturen", "Warteschlange", "Dynamische Datenstruktur nach dem FIFO-Prinzip; hinten wird angefügt, vorne entnommen.", ["L1.1", "L3.3"], ["Queue"]),
    term("Dynamische Datenstrukturen", "FIFO", "First In, First Out: Was zuerst hineinkommt, kommt zuerst wieder heraus.", ["L3.3"]),
    term("Dynamische Datenstrukturen", "ENQUEUE / DEQUEUE", "Operationen der Warteschlange: ENQUEUE fügt hinten an, DEQUEUE entnimmt vorne.", ["L3.3"]),
    term("Bäume", "Baum", "Datenstruktur aus Knoten und Kanten, bei der es zwischen zwei Knoten genau einen Weg gibt.", ["L1.1", "L3.4"]),
    term("Bäume", "Wurzel", "Der einzige Knoten ohne Eltern; oberster Knoten des Baums.", ["L3.4"]),
    term("Bäume", "Eltern / Kind", "Eltern sind der Vorgänger eines Knotens, Kinder seine direkten Nachfolger.", ["L3.4"], ["Elternknoten", "Kindknoten"]),
    term("Bäume", "Blatt", "Knoten ohne Kinder; Blätter bilden die äußeren Enden eines Baums.", ["L3.4"]),
    term("Bäume", "Teilbaum", "Ein Knoten mit all seinen direkten und indirekten Nachfolgern.", ["L3.4"]),
    term("Bäume", "Höhe", "Anzahl der Knoten auf dem Weg von der Wurzel bis zu einem Knoten; die Wurzel hat Höhe 1.", ["L3.4"]),
    term("Bäume", "Binärbaum", "Baum, in dem jeder Knoten höchstens zwei Kinder hat und linkes und rechtes Kind unterschieden werden.", ["L3.4"]),
    term("Bäume", "geordnet", "Die Anordnung der Kinder bzw. Teilbäume spielt eine Rolle; welche Ordnung gilt, muss angegeben sein.", ["L3.4"]),
    term("Bäume", "voll", "Jeder Knoten eines Binärbaums ist ein Blatt oder hat genau zwei Kinder.", ["L3.4"]),
    term("Bäume", "vollständig", "Der Binärbaum ist voll und alle Blätter liegen auf derselben Höhe.", ["L3.4"]),
    term("Bäume", "Binärer Suchbaum", "Sortierter Binärbaum: Links stehen nur kleinere, rechts nur größere Inhalte als im jeweiligen Knoten.", ["L3.4"], ["sortierter Binärbaum"]),
    term("Python", "Liste (Python)", "Pythons dynamische Folge von Werten. Wir nutzen sie als Umsetzung des Arraymodells sowie für Stapel und Warteschlangen.", ["L1.1", "L1.2"], ["list"]),
    term("Python", "append / pop", "append hängt am Ende an, pop() entfernt das letzte Element, pop(0) das erste.", ["L1.2", "L1.7", "L3.2", "L3.3"]),
    term("Python", "Funktion, Parameter, return", "Eine Funktion bündelt Anweisungen; Parameter übergeben Werte, return gibt ein Ergebnis zurück.", ["L1.3", "L1.4"], ["def", "Rückgabe"])
  ];

  // Ich-kann-Listen aus dem Material (je Lernfortschritt), mit den Einheiten, in denen geübt wird.
  const can = (module, entries) => ({ module, items: entries.map(([number, text, units]) => ({ id: `${module}-${number}`, number, text, units })) });
  const selfcheck = [
    can("L1", [
      ["1.1", "Ich kann den Begriff Datenstruktur definieren.", ["L1.1"]],
      ["1.2", "Ich kann Array, verkettete Liste, Stapelspeicher, Warteschlange und Baum anhand ihrer Merkmale erklären.", ["L1.1"]],
      ["1.3", "Ich kann einem Sachverhalt eine passende Datenstruktur zuordnen.", ["L1.1"]],
      ["2.1", "Ich kann ein Array deklarieren und initialisieren.", ["L1.2"]],
      ["2.2", "Ich kann mit einem Index auf ein Arrayelement zugreifen.", ["L1.2"]],
      ["2.3", "Ich kann einem Array Elemente hinzufügen.", ["L1.2"]],
      ["2.4", "Ich kann Arrayelemente verändern.", ["L1.2"]],
      ["2.5", "Ich kann die Anzahl der Arrayelemente ermitteln.", ["L1.2"]],
      ["2.6", "Ich kann ein Array mit einer Schleife durchlaufen und auf die Elemente zugreifen.", ["L1.3"]],
      ["2.7", "Ich kann das größte und das kleinste Arrayelement ermitteln.", ["L1.4"]],
      ["2.8", "Ich kann den Durchschnitt aller Arrayelemente ermitteln.", ["L1.4"]],
      ["2.9", "Ich kann einen Schreibtischtest mit einem Array durchführen.", ["L1.2", "L1.7"]],
      ["2.10", "Ich kann Arrayelemente vertauschen.", ["L1.5"]],
      ["2.11", "Ich kann ein neues Arrayelement an einem bestimmten Index einfügen.", ["L1.6"]],
      ["2.12", "Ich kann ein Arrayelement an einem bestimmten Index entfernen.", ["L1.7"]]
    ]),
    can("L2", [
      ["1.1", "Ich kann den Begriff Algorithmus definieren.", ["L2.1"]],
      ["1.2", "Ich kann die Eigenschaften eines Algorithmus erklären.", ["L2.1"]],
      ["1.3", "Ich kann einen Algorithmus formulieren.", ["L2.1"]],
      ["2.1", "Ich kann die Funktionsweise von Bubble Sort beschreiben.", ["L2.2"]],
      ["2.2", "Ich kann zwei Arrayelemente tauschen.", ["L1.5", "L2.2"]],
      ["2.3", "Ich kann Bubble Sort implementieren.", ["L2.2"]],
      ["2.4", "Ich kann die Anzahl der Bubble-Phasen benennen.", ["L2.2"]],
      ["2.5", "Ich kann Bubble Sort tabellarisch anwenden.", ["L2.2", "L2.4"]],
      ["2.6", "Ich kann die Funktionsweise von Selection Sort beschreiben.", ["L2.3"]],
      ["2.7", "Ich kann Selection Sort implementieren.", ["L2.3", "L2.4"]],
      ["3.1", "Ich kann die Funktionsweise der linearen Suche beschreiben.", ["L2.5"]],
      ["3.2", "Ich kann die lineare Suche implementieren.", ["L2.5", "L2.8"]],
      ["3.3", "Ich kann die Funktionsweise der binären Suche beschreiben.", ["L2.6", "L2.7"]],
      ["3.4", "Ich kann die binäre Suche implementieren.", ["L2.6"]]
    ]),
    can("L3", [
      ["1.1", "Ich kann die verkettete Liste anhand ihrer Eigenschaften erklären.", ["L3.1"]],
      ["1.2", "Ich kann die Operationen Einfügen und Löschen einer verketteten Liste beschreiben und anwenden.", ["L3.1"]],
      ["1.3", "Ich kann Problemstellungen mit einer verketteten Liste abbilden.", ["L3.1"]],
      ["1.4", "Ich kann Anwendungsbereiche verketteter Listen in der Informatik beschreiben.", ["L3.1"]],
      ["2.1", "Ich kann den Stapelspeicher beschreiben.", ["L3.2"]],
      ["2.2", "Ich kann die Operationen PUSH und POP beschreiben und anwenden.", ["L3.2"]],
      ["2.3", "Ich kann Problemstellungen mit einem Stapelspeicher abbilden.", ["L3.2"]],
      ["2.4", "Ich kann Anwendungsbereiche von Stapelspeichern in der Informatik beschreiben.", ["L3.2"]],
      ["3.1", "Ich kann die Warteschlange beschreiben.", ["L3.3"]],
      ["3.2", "Ich kann die Operationen ENQUEUE und DEQUEUE beschreiben und anwenden.", ["L3.3"]],
      ["3.3", "Ich kann Problemstellungen mit einer Warteschlange abbilden.", ["L3.3"]],
      ["3.4", "Ich kann Anwendungsbereiche von Warteschlangen in der Informatik beschreiben.", ["L3.3"]],
      ["4.1", "Ich kann den Aufbau und die Bestandteile eines Baums beschreiben.", ["L3.4"]],
      ["4.2", "Ich kann einen Binärbaum definieren.", ["L3.4"]],
      ["4.3", "Ich kann einen Baum hinsichtlich der Eigenschaften geordnet, voll und vollständig bewerten.", ["L3.4"]],
      ["4.4", "Ich kann Bäume modellieren.", ["L3.4"]]
    ])
  ];
  const selfcheckLevels = [{ value: 1, symbol: "☐", label: "Noch nicht" }, { value: 2, symbol: "✓", label: "Ich kann das" }, { value: 3, symbol: "✓✓", label: "Ich kann das sicher" }];
  // Gemeinsame Ergebnissicherung: je Klasse ein geteiltes Word-Dokument (OneDrive) mit einer
  // Überschrift je Aufgabe, nur fachliche Inhalte. `match` wird in der Profilklasse gesucht.
  // Ohne gültigen https-Link bleibt ein Dokument ausgeblendet.
  const results = { title: "Ergebnissicherung", documents: [
    { label: "J2 INF1", match: "INF1", url: "https://1drv.ms/w/c/68a5e182d1aed930/IQCYNvH4htZ5QbC2WleRssaCAQFdBn-VNnrHu9uuRPNATLE?e=MhqgaA" },
    { label: "J2 INF2", match: "INF2", url: "https://1drv.ms/w/c/68a5e182d1aed930/IQBcBsB5CIn-TKnLrKF9YsimARC8nV05vxGjfoHxRR2C_KQ?e=t3O1tP" }
  ] };
  const httpsUrl = value => {
    try { const url = new URL(value); return url.protocol === "https:" ? url.href : ""; } catch { return ""; }
  };
  // Passt die Profilklasse zu genau einem Dokument, nur dieses; sonst alle zur Auswahl.
  const resultDocuments = (className = "") => {
    const valid = results.documents.map(doc => ({ ...doc, url: httpsUrl(doc.url) })).filter(doc => doc.url);
    const key = String(className).toLocaleUpperCase("de").replace(/[\s_-]/g, "");
    const own = valid.filter(doc => new RegExp(`${doc.match}(?!\\d)`).test(key));
    return own.length === 1 ? own : valid;
  };
  // Gliederung der Dokumente: Überschrift 1 „Lernfortschritt n – …“, darunter Überschrift 2 „Aufgabe x“.
  const resultSections = unit => unit.sourceRefs.map(ref => `Lernfortschritt ${ref.match(/^L(\d+)_/)[1]} → Aufgabe ${ref.replace(/^L\d+_/, "")}`);
  const data = { version: "1.18.1", modules, units: modules.flatMap(m => m.units), results, resultDocuments, resultSections, selfcheck, selfcheckLevels, glossary };
  if (typeof module !== "undefined" && module.exports) { data.practice = require("./practice.js"); data.exam = require("./exam.js"); module.exports = data; }
  else root.ALGOLAB_CONTENT = data;
})(typeof window !== "undefined" ? window : globalThis);
