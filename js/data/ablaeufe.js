/* Abläufe sortieren: Arbeitsschritte in die richtige Reihenfolge bringen.
   rules: [vorher, nachher, Begründung] – Verstöße gelten als kritische Fehler. */
window.MFA_ABLAEUFE = [
  {
    id: 'bz', title: 'Kapillare Blutzuckermessung', lf: 'lf09',
    steps: [
      'Material richten und Messgerät prüfen',
      'Patientin identifizieren und informieren',
      'Hände desinfizieren, Handschuhe anziehen',
      'Seitliche Fingerbeere als Einstichstelle wählen',
      'Haut desinfizieren und trocknen lassen',
      'Mit der Lanzette einstechen',
      'Ersten Blutstropfen abwischen',
      'Nächsten Tropfen an den Teststreifen bringen',
      'Tupfer auf die Einstichstelle drücken lassen',
      'Lanzette sofort in den Abwurfbehälter',
      'Wert ablesen und dokumentieren'
    ],
    rules: [
      [4, 5, 'Erst stechen, wenn das Desinfektionsmittel getrocknet ist – sonst verfälscht es den Wert und es brennt.'],
      [5, 6, 'Der erste Tropfen kann Gewebeflüssigkeit oder Desinfektionsmittel enthalten – er wird verworfen.'],
      [2, 5, 'Handschuhe vor dem Einstich – Schutz vor Blutkontakt.']
    ]
  },
  {
    id: 'blut', title: 'Venöse Blutentnahme', lf: 'lf09',
    steps: [
      'Patient identifizieren, Röhrchen nach Anforderung beschriften',
      'Hände desinfizieren, Handschuhe anziehen',
      'Stauschlauch eine Handbreit oberhalb der Punktionsstelle anlegen',
      'Geeignete Vene tasten',
      'Haut desinfizieren, Einwirkzeit abwarten',
      'Vene punktieren',
      'Röhrchen in der richtigen Reihenfolge füllen und schwenken',
      'Stauung lösen',
      'Kanüle ziehen, Tupfer aufdrücken lassen',
      'Kanüle sofort in den Abwurfbehälter',
      'Röhrchen kontrollieren und ins Labor geben'
    ],
    rules: [
      [3, 4, 'Nach der Desinfektion nicht mehr tasten – sonst ist die Stelle wieder unsteril.'],
      [7, 8, 'Erst die Stauung lösen, dann die Kanüle ziehen – sonst blutet es stark nach und es gibt ein Hämatom.'],
      [0, 5, 'Identität und Beschriftung vor der Punktion klären – Verwechslungen sind eine der häufigsten Fehlerquellen.']
    ]
  },
  {
    id: 'ekg', title: 'Ruhe-EKG anlegen und schreiben', lf: 'lf05',
    steps: [
      'Patient identifizieren und den Ablauf erklären',
      'Oberkörper frei machen, Patient liegt entspannt',
      'Haut an den Elektrodenstellen vorbereiten',
      'Extremitätenelektroden anlegen (rot, gelb, grün, schwarz)',
      'Brustwandelektroden V1 bis V6 anlegen',
      'Patient bitten, ruhig zu liegen und nicht zu sprechen',
      'Aufzeichnung starten',
      'Kurve auf Störungen und Vollständigkeit prüfen',
      'Elektroden entfernen, beim Anziehen helfen',
      'EKG beschriftet der Ärztin vorlegen'
    ],
    rules: [
      [5, 6, 'Bewegung und Sprechen erzeugen Muskelzittern in der Kurve – vor dem Start ansagen.'],
      [7, 8, 'Erst die Qualität prüfen, dann Elektroden abnehmen – sonst muss man alles neu anlegen.'],
      [2, 3, 'Haut vorher vorbereiten – sonst haften die Elektroden schlecht und die Kurve wird gestört.']
    ]
  },
  {
    id: 'verband', title: 'Aseptischer Verbandwechsel', lf: 'lf10',
    steps: [
      'Hände desinfizieren, Material auf der Arbeitsfläche richten',
      'Patient informieren und lagern',
      'Unsterile Handschuhe anziehen',
      'Alten Verband abnehmen und direkt verwerfen',
      'Handschuhe ausziehen, Hände desinfizieren',
      'Wunde ansehen (Rötung, Sekret, Geruch)',
      'Wunde mit steriler Technik reinigen',
      'Sterile Wundauflage auflegen (Non-Touch)',
      'Verband fixieren',
      'Verbandwechsel und Wundbefund dokumentieren'
    ],
    rules: [
      [3, 4, 'Nach dem alten Verband sind Handschuhe und Hände kontaminiert – vor dem Kontakt mit der Wunde wechseln.'],
      [5, 6, 'Erst ansehen, dann reinigen – sonst kann man den Wundzustand nicht beurteilen und dokumentieren.'],
      [6, 7, 'Erst reinigen, dann die sterile Auflage.']
    ]
  },
  {
    id: 'instrumente', title: 'Instrumente aufbereiten', lf: 'lf03',
    steps: [
      'Schutzkleidung anlegen',
      'Einmalmaterial und spitze Teile entsorgen',
      'Instrumente zerlegen bzw. öffnen',
      'Reinigen und desinfizieren',
      'Gründlich spülen',
      'Trocknen',
      'Auf Sauberkeit, Schäden und Funktion prüfen',
      'Verpacken',
      'Sterilisieren',
      'Charge prüfen und freigeben, dokumentieren',
      'Trocken und staubgeschützt lagern'
    ],
    rules: [
      [3, 8, 'Nur saubere Instrumente lassen sich sterilisieren – Schmutz schützt Keime.'],
      [6, 7, 'Vor dem Verpacken prüfen – ein kaputtes oder verschmutztes Instrument darf nicht in die Sterilgutverpackung.'],
      [9, 10, 'Erst nach der Freigabe gilt die Charge als steril und darf ins Lager.'],
      [0, 1, 'Schutzkleidung vor dem Kontakt mit benutztem Material.']
    ]
  },
  {
    id: 'rr', title: 'Blutdruck messen nach Riva-Rocci', lf: 'lf05',
    steps: [
      'Patient einige Minuten sitzend ruhen lassen',
      'Passende Manschettengröße wählen',
      'Manschette 2–3 cm oberhalb der Ellenbeuge, Arm auf Herzhöhe',
      'Puls am Handgelenk tasten und aufpumpen, bis er verschwindet, dann etwa 30 mmHg weiter',
      'Stethoskop auf die Ellenbeuge (Armarterie) setzen',
      'Druck langsam ablassen, etwa 2–3 mmHg pro Sekunde',
      'Ersten Ton ablesen: systolischer Wert',
      'Verschwinden der Töne ablesen: diastolischer Wert',
      'Manschette vollständig entlüften und abnehmen',
      'Werte mit Arm und Uhrzeit dokumentieren'
    ],
    rules: [
      [0, 6, 'Ohne Ruhephase wird der Blutdruck oft zu hoch gemessen.'],
      [6, 7, 'Systolisch ist der erste Ton, diastolisch das Verschwinden – nie umgekehrt.'],
      [1, 2, 'Eine zu kleine Manschette ergibt zu hohe Werte – Größe vor dem Anlegen wählen.']
    ]
  }
];
