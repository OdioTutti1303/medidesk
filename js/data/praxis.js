// Praktische Prüfung: Prüfungsaufgaben zum Üben mit Selbstcheck und Fachgespräch.
// Checklisten-Punkte mit führendem "!" sind kritisch (Hygiene, Sicherheit, Patientenidentität):
// Wer sie in der Prüfung vergisst, verliert meist besonders viele Punkte.
// links: Lektionen zum Nachlesen ('lf-id/lektion-id').
window.MFA_PRAXIS = [
  {
    id: 'blutentnahme',
    title: 'Venöse Blutentnahme',
    short: 'Vorbereitung, Punktion, Röhrchen-Reihenfolge und Probenversand',
    lfs: [3, 9],
    color: '#b91c1c',
    minutes: 20,
    situation: 'Herr Klaus Weber (58 Jahre) kommt nüchtern zur Blutentnahme. Die Ärztin hat ein kleines Blutbild, HbA1c, Kreatinin, Blutzucker und Quick/INR angeordnet. Herr Weber erzählt, dass ihm beim letzten Mal schwindelig geworden ist.',
    auftrag: [
      'Bereiten Sie die Blutentnahme vor und führen Sie sie durch.',
      'Gehen Sie auf die Angst des Patienten ein.',
      'Versorgen Sie die Proben für den Laborversand.'
    ],
    checklist: [
      { title: 'Vorbereitung', items: [
        '!Patienten mit vollem Namen und Geburtsdatum identifizieren',
        'Laboranforderung prüfen und Röhrchen passend auswählen',
        '!Röhrchen vor der Entnahme eindeutig beschriften bzw. Etiketten aufkleben',
        'Nüchternheit, Gerinnungshemmer und frühere Probleme erfragen',
        'Patienten wegen Schwindel im Liegen oder mit Liege in Reichweite lagern',
        'Material bereitlegen: Stauschlauch, Kanüle, Röhrchen, Tupfer, Pflaster, Abwurfbehälter'
      ] },
      { title: 'Durchführung', items: [
        '!Hygienische Händedesinfektion, Einmalhandschuhe anziehen',
        'Stauen ca. handbreit oberhalb der Punktionsstelle, Puls bleibt tastbar',
        '!Hautdesinfektion mit Einwirkzeit, danach Stelle nicht mehr abtasten',
        'Haut spannen, Vene mit Schliff nach oben in flachem Winkel punktieren',
        'Röhrchen in der richtigen Reihenfolge füllen (Citrat vor Serum, EDTA, Fluorid)',
        'Stauung nach spätestens 1 Minute bzw. vor dem Herausziehen lösen',
        'Gerinnungs- und EDTA-Röhrchen vorsichtig schwenken, nicht schütteln'
      ] },
      { title: 'Nachsorge und Dokumentation', items: [
        'Tupfer auflegen, Patienten 1–2 Minuten mit gestrecktem Arm drücken lassen',
        '!Kanüle sofort in den Abwurfbehälter, kein Recapping',
        'Nach Befinden fragen, Pflaster aufkleben',
        'Handschuhe ausziehen, Händedesinfektion',
        'Entnahme dokumentieren, Proben mit Begleitschein zum Versand bereitstellen'
      ] },
      { title: 'Kommunikation', items: [
        'Sich vorstellen und den Ablauf ankündigen',
        'Angst ernst nehmen, Hinlegen anbieten, während der Entnahme ansprechen'
      ] }
    ],
    gespraech: [
      { q: 'Warum darf nicht länger als etwa 1 Minute gestaut werden?', a: 'Langes Stauen verfälscht Laborwerte: Kalium, Eiweiß und Hämatokrit steigen, es kann zur Hämolyse kommen.' },
      { q: 'Nennen Sie die empfohlene Reihenfolge der Röhrchen.', a: 'Blutkultur → Citrat (Gerinnung) → Serum → Heparin → EDTA → Fluorid/Glukose. Die Kappenfarben unterscheiden sich je nach Hersteller.' },
      { q: 'Was tun Sie, wenn Herr Weber während der Entnahme blass wird und zu kippen droht?', a: 'Stauung lösen, Kanüle entfernen und Einstichstelle abdrücken, Patienten flach lagern mit erhöhten Beinen, ansprechen, Vitalzeichen kontrollieren, Ärztin informieren.' },
      { q: 'Wie verhalten Sie sich nach einer Nadelstichverletzung?', a: 'Blutung fördern (nicht quetschen), mit Antiseptikum desinfizieren, sofort die Ärztin bzw. den Durchgangsarzt aufsuchen, Unfall ins Verbandbuch und an die BG melden; Serostatus von Patient und Verletztem klären.' },
      { q: 'Warum muss Herr Weber nüchtern sein?', a: 'Blutzucker und Blutfette (v. a. Triglyzeride) steigen nach dem Essen an und wären sonst nicht aussagekräftig.' }
    ],
    fehler: [
      'Röhrchen erst nach der Entnahme beschriften – Verwechslungsgefahr.',
      'Nach der Hautdesinfektion die Vene nochmal mit dem Finger tasten.',
      'Den Arm zum Abdrücken beugen lassen – das begünstigt Blutergüsse.'
    ],
    links: ['lf09/labor', 'lf03/injektionshygiene', 'lf03/arbeitsschutz']
  },
  {
    id: 'ekg',
    title: 'Ruhe-EKG schreiben',
    short: '12-Kanal-EKG anlegen, Störungen vermeiden, Befund weitergeben',
    lfs: [5],
    color: '#be123c',
    minutes: 15,
    situation: 'Frau Ingrid Hofmann (71 Jahre) klagt über Herzstolpern seit zwei Tagen. Brustschmerzen hat sie nicht. Der Arzt möchte ein Ruhe-EKG.',
    auftrag: [
      'Bereiten Sie die Patientin auf das EKG vor.',
      'Legen Sie die Elektroden an und schreiben Sie das EKG.',
      'Erklären Sie, worauf Sie bei der Aufzeichnung achten.'
    ],
    checklist: [
      { title: 'Vorbereitung', items: [
        '!Patientin identifizieren und Ablauf erklären',
        'Nach akuten Brustschmerzen und Atemnot fragen (Notfall ausschließen)',
        '!Händedesinfektion',
        'Oberkörper frei machen lassen, Schmuck an Armen und Beinen ablegen, Intimsphäre wahren',
        'Bequem flach lagern, Raum warm, Patientin entspannt und ruhig',
        'Elektrodenstellen bei Bedarf entfetten bzw. rasieren'
      ] },
      { title: 'Elektroden anlegen', items: [
        'Extremitäten: rechter Arm rot, linker Arm gelb, linkes Bein grün, rechtes Bein schwarz',
        'V1: 4. ICR rechts neben dem Brustbein, V2: 4. ICR links',
        'V4: 5. ICR links in der Medioklavikularlinie, V3 zwischen V2 und V4',
        'V5 vordere, V6 mittlere Axillarlinie jeweils in Höhe von V4'
      ] },
      { title: 'Aufzeichnung', items: [
        'Patientendaten am Gerät eingeben',
        'Patientin bitten, ruhig zu liegen, nicht zu sprechen und normal zu atmen',
        'Kurve auf Störungen prüfen (Muskelzittern, Wechselstrom, Wackelkontakt)',
        'EKG ausdrucken bzw. speichern und sofort dem Arzt vorlegen'
      ] },
      { title: 'Nachbereitung', items: [
        'Elektroden entfernen, Gel abwischen, beim Anziehen helfen',
        'Kabel und Klemmen reinigen bzw. desinfizieren, Händedesinfektion',
        'Leistung dokumentieren'
      ] }
    ],
    gespraech: [
      { q: 'Wofür steht die Eselsbrücke „Ampel“?', a: 'Am rechten Arm beginnend im Uhrzeigersinn rot – gelb – grün, schwarz kommt an das rechte Bein (Erdung).' },
      { q: 'Welche Ableitungen liefert ein 12-Kanal-EKG?', a: 'Extremitätenableitungen nach Einthoven (I, II, III) und Goldberger (aVR, aVL, aVF) sowie die Brustwandableitungen nach Wilson (V1–V6).' },
      { q: 'Woran erkennen Sie Muskelzittern in der Kurve und was tun Sie?', a: 'Unregelmäßig zackige, unruhige Grundlinie. Patientin zudecken bzw. wärmen, entspannt lagern, beruhigen und neu schreiben.' },
      { q: 'Was tun Sie, wenn die Patientin während des EKGs plötzlich starke Brustschmerzen angibt?', a: 'Verdacht auf Herzinfarkt: sofort den Arzt rufen, Patientin nicht allein lassen, Oberkörper hoch lagern, beengende Kleidung öffnen, Notruf 112 nach Anweisung, Vitalzeichen kontrollieren, Notfallkoffer und AED bereitstellen.' },
      { q: 'Welche Funktionsdiagnostik kennen Sie noch neben dem Ruhe-EKG?', a: 'Belastungs-EKG (Ergometrie), Langzeit-EKG (meist 24 h), Langzeit-Blutdruckmessung, Spirometrie (Lungenfunktion).' }
    ],
    fehler: [
      'V1 und V2 im 5. statt im 4. Zwischenrippenraum anlegen.',
      'Brustschmerzen nicht als möglichen Notfall erkennen.',
      'Kurve mit Störungen ohne Neuschreiben abgeben.'
    ],
    links: ['lf05/ekg', 'lf05/herz-kreislauf', 'lf05/notfaelle']
  },
  {
    id: 'blutdruck',
    title: 'Blutdruck und Puls messen',
    short: 'Messung nach Riva-Rocci, Ergebnis einordnen und weitergeben',
    lfs: [5],
    color: '#c2410c',
    minutes: 10,
    situation: 'Herr Mehmet Yilmaz (49 Jahre) kommt zur Kontrolle, weil sein Blutdruck bei der Betriebsärztin erhöht war. Er ist die Treppe hochgelaufen und wirkt gehetzt.',
    auftrag: [
      'Messen Sie Blutdruck und Puls manuell.',
      'Ordnen Sie das Ergebnis ein und dokumentieren Sie es.'
    ],
    checklist: [
      { title: 'Vorbereitung', items: [
        '!Patienten identifizieren, Händedesinfektion',
        'Patienten 3–5 Minuten ruhig sitzen lassen',
        'Arm frei machen, beengende Ärmel vermeiden',
        'Manschette passend zum Oberarmumfang wählen',
        'Manschette 2–3 cm oberhalb der Ellenbeuge, auf Herzhöhe anlegen'
      ] },
      { title: 'Messung', items: [
        'Radialispuls tasten, aufpumpen bis ca. 30 mmHg über das Verschwinden des Pulses',
        'Stethoskop auf die Ellenbeuge (A. brachialis), nicht unter die Manschette',
        'Langsam ablassen, 2–3 mmHg pro Sekunde',
        'Systole beim ersten, Diastole beim Verschwinden des Klopfgeräuschs ablesen',
        'Puls 30 Sekunden zählen (bei Unregelmäßigkeit 60 Sekunden) und hochrechnen',
        'Beim ersten Mal an beiden Armen messen, später am Arm mit dem höheren Wert'
      ] },
      { title: 'Abschluss', items: [
        'Wert mit Datum, Uhrzeit, Arm und Lage dokumentieren',
        'Erhöhte Werte dem Arzt melden, keine eigene Diagnose stellen',
        'Manschette und Stethoskop desinfizieren'
      ] }
    ],
    gespraech: [
      { q: 'Ab welchem Wert spricht man von Bluthochdruck (Praxismessung)?', a: 'Ab 140/90 mmHg; optimal ist unter 120/80 mmHg.' },
      { q: 'Warum ist die richtige Manschettenbreite wichtig?', a: 'Eine zu schmale Manschette misst zu hohe Werte, eine zu breite zu niedrige.' },
      { q: 'Was ist die „Weißkittelhypertonie“ und wie lässt sie sich klären?', a: 'Erhöhter Blutdruck nur in der Praxis durch Aufregung. Klärung durch Langzeit-Blutdruckmessung (24 h) oder Selbstmessungen zu Hause.' },
      { q: 'Wie hoch ist der normale Ruhepuls eines Erwachsenen?', a: 'Etwa 60–80 Schläge pro Minute; über 100 heißt Tachykardie, unter 60 Bradykardie.' },
      { q: 'Welche Tipps geben Sie Herrn Yilmaz für die Messung zu Hause?', a: 'Immer zur gleichen Zeit, vor der Medikamenteneinnahme, nach 3–5 Minuten Ruhe im Sitzen messen, Gerät am Oberarm bevorzugen, Werte in ein Protokoll eintragen.' }
    ],
    fehler: [
      'Sofort messen, obwohl der Patient gerade die Treppe hochgelaufen ist.',
      'Arm hängt nach unten statt auf Herzhöhe.',
      'Zu schnell ablassen – die Werte werden ungenau.'
    ],
    links: ['lf05/herz-kreislauf', 'lf05/erkrankungen-herz-lunge']
  },
  {
    id: 'blutzucker',
    title: 'Blutzucker messen und beraten',
    short: 'Kapilläre Messung bei Diabetes, Unterzuckerung erkennen',
    lfs: [9, 3],
    color: '#a16207',
    minutes: 15,
    situation: 'Frau Sabine Krüger (62 Jahre, Typ-2-Diabetes, nimmt Insulin) kommt zur Quartalskontrolle. Sie wirkt zittrig und schwitzt und sagt, sie habe heute noch nichts gegessen.',
    auftrag: [
      'Messen Sie den Blutzucker kapillär.',
      'Reagieren Sie auf die Beschwerden der Patientin.',
      'Nennen Sie wichtige Beratungspunkte zum Diabetes.'
    ],
    checklist: [
      { title: 'Erste Einschätzung', items: [
        'Zittern und Schwitzen als mögliche Unterzuckerung erkennen',
        'Patientin sofort hinsetzen bzw. hinlegen lassen und den Arzt informieren'
      ] },
      { title: 'Messung', items: [
        '!Patientin identifizieren, Händedesinfektion, Einmalhandschuhe',
        'Hände der Patientin waschen bzw. Stelle desinfizieren und trocknen lassen',
        'Seitliche Fingerbeere von Mittel- oder Ringfinger punktieren',
        'Ersten Tropfen abwischen, nicht quetschen',
        'Teststreifen prüfen (Verfallsdatum), Tropfen auftragen, Wert ablesen',
        '!Lanzette sofort in den Abwurfbehälter'
      ] },
      { title: 'Bei Unterzuckerung (Patientin wach)', items: [
        'Traubenzucker oder zuckerhaltiges Getränk geben',
        'Nach ca. 15 Minuten erneut messen, Patientin nicht allein lassen',
        'Wert, Uhrzeit und Maßnahme dokumentieren'
      ] },
      { title: 'Beratung', items: [
        'Regelmäßig essen, Mahlzeiten auf Insulin abstimmen',
        'Immer Traubenzucker dabeihaben',
        'Füße täglich kontrollieren, Kontrolltermine (Augen, Füße, Nieren) wahrnehmen'
      ] }
    ],
    gespraech: [
      { q: 'Ab welchem Blutzuckerwert spricht man von Unterzuckerung?', a: 'Unter 70 mg/dl; schwer unter 54 mg/dl. Normal nüchtern sind 70–99 mg/dl.' },
      { q: 'Was tun Sie, wenn die Patientin bewusstlos wird?', a: 'Nichts in den Mund geben, Notruf bzw. Arzt (Glukose i. v.), stabile Seitenlage bei vorhandener Atmung, Atmung überwachen, bei fehlender Atmung Reanimation.' },
      { q: 'Warum wischt man den ersten Blutstropfen ab?', a: 'Er enthält Gewebsflüssigkeit und verfälscht den Messwert.' },
      { q: 'Was sagt der HbA1c-Wert aus?', a: 'Er zeigt den durchschnittlichen Blutzucker der letzten 8–12 Wochen („Blutzuckergedächtnis“) und dient der Therapiekontrolle.' },
      { q: 'Nennen Sie Folgeerkrankungen des Diabetes.', a: 'Schäden an Augen (Retinopathie), Nieren (Nephropathie), Nerven (Neuropathie), diabetisches Fußsyndrom, Herzinfarkt und Schlaganfall.' }
    ],
    fehler: [
      'Erst messen und dokumentieren, statt die Unterzuckerung sofort zu behandeln.',
      'Fingerkuppe statt seitliche Fingerbeere punktieren – das schmerzt mehr.',
      'Kräftig quetschen, um genug Blut zu bekommen.'
    ],
    links: ['lf09/diabetes', 'lf09/labor', 'lf05/notfaelle']
  },
  {
    id: 'impfung',
    title: 'Impfung vorbereiten und verabreichen',
    short: 'Intramuskuläre Injektion nach ärztlicher Anordnung, Impfdokumentation',
    lfs: [11, 4, 3],
    color: '#0d9488',
    minutes: 15,
    situation: 'Herr Jonas Becker (34 Jahre) hat sich beim Gärtnern an einem Dorn verletzt. Laut Impfausweis liegt die letzte Tetanus-Diphtherie-Impfung 12 Jahre zurück. Die Ärztin hat ihn aufgeklärt und ordnet eine Auffrischung an (Tdap, i. m. in den Oberarm). Sie delegiert die Injektion an Sie.',
    auftrag: [
      'Bereiten Sie die Impfung vor und verabreichen Sie sie.',
      'Dokumentieren Sie die Impfung vollständig.',
      'Informieren Sie den Patienten über das Verhalten danach.'
    ],
    checklist: [
      { title: 'Vorbereitung', items: [
        '!Patienten identifizieren, ärztliche Anordnung und Aufklärung prüfen',
        'Nach Fieber, Allergien, Gerinnungshemmern und früheren Impfreaktionen fragen',
        '!Impfstoff kontrollieren: richtiges Präparat, Verfallsdatum, Kühlkette eingehalten',
        'Impfstoff nach Herstellerangabe vorbereiten (ggf. schütteln, auf Raumtemperatur)',
        '!Hygienische Händedesinfektion'
      ] },
      { title: 'Injektion', items: [
        'Patient sitzt, Oberarm frei, Arm locker hängend',
        'Injektionsstelle M. deltoideus ermitteln',
        '!Hautdesinfektion mit Einwirkzeit, nicht mehr nachtasten',
        'Haut spannen, Kanüle zügig senkrecht (90°) einstechen',
        'Impfstoff langsam injizieren, Kanüle zügig herausziehen, Tupfer aufdrücken',
        '!Kanüle bzw. Spritze sofort in den Abwurfbehälter, kein Recapping'
      ] },
      { title: 'Nachsorge und Dokumentation', items: [
        'Patienten ca. 15 Minuten in der Praxis beobachten (Notfallausrüstung bereit)',
        'Impfausweis und Akte: Datum, Impfstoff, Chargennummer, Arzt bzw. Ärztin',
        'Über mögliche Impfreaktionen informieren (Rötung, Schwellung, leichtes Fieber)',
        'Nächsten Auffrischtermin nennen (Td alle 10 Jahre)'
      ] }
    ],
    gespraech: [
      { q: 'Warum wird die Chargennummer dokumentiert?', a: 'Damit sich der Impfstoff bei Problemen oder Rückrufen eindeutig zurückverfolgen lässt.' },
      { q: 'Wie wird Impfstoff gelagert?', a: 'Im Kühlschrank bei +2 bis +8 °C, nicht einfrieren, Temperatur täglich kontrollieren und dokumentieren.' },
      { q: 'Welche Voraussetzungen gelten, wenn die Ärztin Ihnen die Injektion überträgt?', a: 'Die Ärztin ordnet an und klärt auf; die MFA muss die Injektion beherrschen (Qualifikation); die Ärztin bleibt verantwortlich (Anordnungsverantwortung), die MFA ist für die korrekte Durchführung verantwortlich (Durchführungsverantwortung). Der Arzt muss erreichbar sein.' },
      { q: 'Woran erkennen Sie eine allergische Sofortreaktion und was tun Sie?', a: 'Juckreiz, Quaddeln, Atemnot, Schwellung, Kreislaufabfall. Sofort die Ärztin rufen, Patienten nicht allein lassen, Notfallkoffer holen, lagern (bei Atemnot Oberkörper hoch, bei Schock flach mit erhöhten Beinen), ggf. Notruf 112.' },
      { q: 'Wann ist bei einer Verletzung eine Tetanusimpfung nötig?', a: 'Bei unvollständiger Grundimmunisierung oder wenn die letzte Impfung länger zurückliegt – bei sauberen, kleinen Wunden nach 10 Jahren, bei verschmutzten bzw. tiefen Wunden schon nach 5 Jahren. Die Entscheidung trifft die Ärztin.' }
    ],
    fehler: [
      'Ohne ärztliche Anordnung bzw. ohne Aufklärung impfen.',
      'Chargennummer vergessen oder unleserlich eintragen.',
      'Patienten direkt nach Hause schicken, ohne ihn nachzubeobachten.'
    ],
    links: ['lf11/impfen', 'lf04/injektionstechnik', 'lf10/versorgung', 'lf01/berufsbild']
  },
  {
    id: 'verbandwechsel',
    title: 'Verbandwechsel und Wundversorgung',
    short: 'Aseptischer Verbandwechsel mit Non-Touch-Technik und Wunddokumentation',
    lfs: [10, 3],
    color: '#7c3aed',
    minutes: 20,
    situation: 'Frau Elke Neumann (45 Jahre) wurde vor drei Tagen eine kleine Hautveränderung am Unterarm entfernt; die Wunde wurde genäht. Sie kommt zur Wundkontrolle. Der Arzt bittet Sie, den Verbandwechsel vorzubereiten und durchzuführen.',
    auftrag: [
      'Führen Sie den Verbandwechsel durch.',
      'Beurteilen und dokumentieren Sie die Wunde.',
      'Informieren Sie die Patientin über den weiteren Ablauf.'
    ],
    checklist: [
      { title: 'Vorbereitung', items: [
        '!Patientin identifizieren, Ablauf erklären',
        'Arbeitsfläche desinfizieren, steriles und unsteriles Material getrennt bereitlegen',
        'Abwurf in Reichweite',
        '!Hygienische Händedesinfektion, Einmalhandschuhe'
      ] },
      { title: 'Alten Verband entfernen', items: [
        'Verband vorsichtig lösen, ggf. anfeuchten, wenn er klebt',
        'Verband direkt in den Abwurf, Wundauflage nicht über die Arbeitsfläche führen',
        'Handschuhe ausziehen, erneute Händedesinfektion'
      ] },
      { title: 'Wunde versorgen', items: [
        'Wunde beurteilen: Rötung, Schwellung, Wärme, Schmerz, Sekret, Wundränder',
        '!Mit sterilen Handschuhen oder steriler Pinzette arbeiten (Non-Touch)',
        'Wunde nach Anordnung reinigen bzw. desinfizieren, von innen nach außen',
        'Sterile Wundauflage auflegen und fixieren'
      ] },
      { title: 'Abschluss', items: [
        'Material entsorgen, Fläche desinfizieren, Händedesinfektion',
        'Befund dokumentieren und auffällige Wunde dem Arzt zeigen',
        'Termin zum Fadenzug nennen, Verhalten bis dahin erklären'
      ] }
    ],
    gespraech: [
      { q: 'Woran erkennen Sie eine Wundinfektion?', a: 'An den Entzündungszeichen Rötung, Schwellung, Überwärmung, Schmerz und Funktionseinschränkung, dazu evtl. Eiter, Geruch oder Fieber.' },
      { q: 'Was bedeutet „Non-Touch-Technik“?', a: 'Die Wunde und die sterilen Materialien werden nicht mit den Händen berührt, sondern nur mit sterilen Instrumenten (z. B. Pinzette).' },
      { q: 'Welche Phasen der Wundheilung kennen Sie?', a: 'Exsudationsphase (Entzündung und Reinigung, ca. 1.–3. Tag), Proliferationsphase (Granulationsgewebe, ca. 2.–14. Tag), Reparationsphase (Epithelisierung und Narbenbildung, ab ca. 6.–10. Tag).' },
      { q: 'Wann werden die Fäden üblicherweise gezogen?', a: 'Je nach Körperregion: im Gesicht nach ca. 4–5 Tagen, am Arm bzw. Rumpf nach ca. 7–10 Tagen, an Füßen und über Gelenken später. Der Arzt legt den Termin fest.' },
      { q: 'Was dokumentieren Sie beim Verbandwechsel?', a: 'Datum, Wundzustand (Größe, Wundgrund, Rand, Sekret, Entzündungszeichen), Schmerzen, verwendetes Material, nächsten Termin, Handzeichen.' }
    ],
    fehler: [
      'Nach dem Entfernen des alten Verbands keine erneute Händedesinfektion.',
      'Steriles Material mit unsterilen Handschuhen anfassen.',
      'Die Wunde nicht beurteilen, sondern nur neu verbinden.'
    ],
    links: ['lf10/versorgung', 'lf10/haut-wunden', 'lf10/chronische-wunden']
  },
  {
    id: 'reanimation',
    title: 'Notfall: Bewusstlose Person im Wartezimmer',
    short: 'Basic Life Support mit AED, Notruf und Teamarbeit',
    lfs: [5],
    color: '#dc2626',
    minutes: 10,
    situation: 'Sie hören einen dumpfen Schlag aus dem Wartezimmer. Ein älterer Mann liegt am Boden und reagiert nicht. Seine Frau ruft um Hilfe.',
    auftrag: [
      'Handeln Sie wie in der Realität bis zum Eintreffen des Rettungsdienstes.',
      'Beschreiben Sie dabei laut, was Sie tun.'
    ],
    checklist: [
      { title: 'Erste Schritte', items: [
        '!Eigene Sicherheit und Umgebung prüfen',
        'Laut ansprechen und an den Schultern rütteln',
        'Um Hilfe rufen: Arzt und Kollegin holen lassen',
        'Atemwege frei machen (Kopf überstrecken, Kinn anheben)',
        'Atmung maximal 10 Sekunden prüfen (sehen, hören, fühlen)'
      ] },
      { title: 'Notruf und AED', items: [
        '!Keine normale Atmung: Notruf 112 veranlassen',
        'AED und Notfallkoffer holen lassen',
        'Notruf mit den W-Fragen: Wo, was, wie viele, welche Verletzungen, warten auf Rückfragen'
      ] },
      { title: 'Herz-Lungen-Wiederbelebung', items: [
        '!Sofort mit Herzdruckmassage beginnen: Mitte des Brustkorbs, harte Unterlage',
        'Drucktiefe 5–6 cm, Frequenz 100–120 pro Minute, vollständig entlasten',
        '30 Kompressionen, dann 2 Beatmungen (30 : 2)',
        'Unterbrechungen möglichst kurz halten'
      ] },
      { title: 'AED und Übergabe', items: [
        'AED einschalten und den Anweisungen folgen, Elektroden auf die nackte Brust',
        '!Während Analyse und Schock niemand berührt den Patienten',
        'Nach dem Schock sofort weiter drücken',
        'Helfer etwa alle 2 Minuten wechseln',
        'Übergabe an den Rettungsdienst: was passiert ist, Maßnahmen, Zeiten, Schockabgaben'
      ] },
      { title: 'Organisation', items: [
        'Ehefrau betreuen, andere Patienten aus dem Wartezimmer bitten',
        'Notfall dokumentieren, verbrauchtes Material im Notfallkoffer ersetzen'
      ] }
    ],
    gespraech: [
      { q: 'Woran erkennen Sie eine Schnappatmung und wie werten Sie sie?', a: 'Seltene, langsame, schnappende Atemzüge. Sie gilt nicht als normale Atmung – sofort mit der Reanimation beginnen.' },
      { q: 'Was ist bei der Reanimation eines Kindes anders?', a: 'Zuerst 5 Beatmungen, dann 15 : 2; Drucktiefe mindestens ein Drittel des Brustkorbs (Säugling ca. 4 cm, Kind ca. 5 cm).' },
      { q: 'Welche Glieder hat die Rettungskette?', a: 'Sofortmaßnahmen – Notruf – Erste Hilfe – Rettungsdienst – Krankenhaus.' },
      { q: 'Was gehört in den Notfallkoffer der Praxis und wer kontrolliert ihn?', a: 'Z. B. Beatmungsbeutel mit Masken, Absaugpumpe, Sauerstoff, Blutdruckmessgerät, Blutzuckermessgerät, Venenzugänge, Infusionen und Notfallmedikamente nach Liste. Er wird regelmäßig nach Plan auf Vollständigkeit und Verfallsdaten geprüft, die Prüfung wird dokumentiert.' },
      { q: 'Wann bringen Sie eine bewusstlose Person in die stabile Seitenlage?', a: 'Wenn sie bewusstlos ist, aber normal atmet. Danach die Atmung ständig weiter kontrollieren.' }
    ],
    fehler: [
      'Zu lange nach dem Puls suchen, statt die Atmung zu prüfen und anzufangen.',
      'Zu flach oder zu langsam drücken.',
      'Lange Pausen bei der Herzdruckmassage, z. B. beim Ankleben der AED-Elektroden.'
    ],
    links: ['lf05/reanimation', 'lf05/rettungskette', 'lf05/notfaelle']
  },
  {
    id: 'aufbereitung',
    title: 'Instrumente aufbereiten',
    short: 'Vom Abwurf bis zur Freigabe: Reinigung, Desinfektion, Sterilisation',
    lfs: [3, 6],
    color: '#0369a1',
    minutes: 20,
    situation: 'Nach einer Wundversorgung liegen auf dem Tablett: eine Schere, eine chirurgische Pinzette, ein Nadelhalter, eine benutzte Kanüle, Tupfer und ein Ohrtrichter. Die Praxis hat ein Reinigungs- und Desinfektionsgerät (RDG) und einen Dampfsterilisator (Autoklav).',
    auftrag: [
      'Entsorgen und sortieren Sie die Materialien.',
      'Bereiten Sie die Instrumente fachgerecht auf.',
      'Erklären Sie die Einteilung der Medizinprodukte.'
    ],
    checklist: [
      { title: 'Schutz und Entsorgung', items: [
        '!Schutzausrüstung anlegen: Handschuhe, ggf. Schutzbrille und Schürze',
        '!Kanüle sofort in den durchstichsicheren Abwurfbehälter',
        'Tupfer in den Praxisabfall (Abfallschlüssel 18 01 04)'
      ] },
      { title: 'Einteilung', items: [
        'Ohrtrichter: semikritisch – reinigen und desinfizieren',
        'Schere, Pinzette, Nadelhalter: kritisch – zusätzlich sterilisieren'
      ] },
      { title: 'Aufbereitung', items: [
        'Instrumente trocken bzw. in Lösung entsorgen, Gelenke öffnen',
        'Reinigen und desinfizieren, bevorzugt maschinell im RDG',
        'Spülen und trocknen',
        'Sichtprüfung auf Sauberkeit und Schäden, Funktionsprüfung, Gelenke pflegen',
        'Kritische Instrumente verpacken (Sterilgutverpackung), mit Datum kennzeichnen',
        'Sterilisieren: Entlüftung, Haltezeit, Trocknung'
      ] },
      { title: 'Freigabe und Lagerung', items: [
        'Behandlungsindikator und Prozessprotokoll prüfen',
        '!Chargendokumentation und dokumentierte Freigabe',
        'Sterilgut staubgeschützt, trocken und dunkel lagern, Lagerfrist beachten',
        'Arbeitsflächen desinfizieren, Schutzausrüstung ablegen, Händedesinfektion'
      ] }
    ],
    gespraech: [
      { q: 'Was ist der Unterschied zwischen Desinfektion und Sterilisation?', a: 'Desinfektion macht ein Produkt keimarm, sodass es nicht mehr infizieren kann. Sterilisation tötet alle Mikroorganismen einschließlich Sporen ab – das Produkt ist keimfrei.' },
      { q: 'Was zeigt ein Behandlungsindikator an, was nicht?', a: 'Der Farbumschlag zeigt nur, dass das Gut den Prozess durchlaufen hat – nicht, dass es wirklich steril ist.' },
      { q: 'Wozu dient der Bowie-Dick-Test?', a: 'Er prüft, ob der Dampf das Sterilgut vollständig durchdringt (Entlüftung des Autoklaven). Er wird meist arbeitstäglich durchgeführt.' },
      { q: 'Warum ist maschinelle Aufbereitung im RDG besser als manuelle?', a: 'Sie ist standardisiert, validierbar und reproduzierbar, und das Personal hat weniger Kontakt mit kontaminierten Instrumenten.' },
      { q: 'Welche Vorschriften regeln die Instrumentenaufbereitung?', a: 'Medizinprodukterecht (MPDG, MPBetreibV) und die gemeinsame KRINKO/BfArM-Empfehlung; dazu der Hygieneplan der Praxis.' }
    ],
    fehler: [
      'Instrumente mit geschlossenen Gelenken aufbereiten.',
      'Den Behandlungsindikator für einen Sterilitätsnachweis halten.',
      'Freigabe ohne Dokumentation.'
    ],
    links: ['lf03/desinfektion', 'lf03/arbeitsschutz', 'lf06/medizinprodukte']
  },
  {
    id: 'urin',
    title: 'Urin gewinnen und untersuchen',
    short: 'Mittelstrahlurin anleiten, Teststreifen auswerten, Probe versenden',
    lfs: [8],
    color: '#ca8a04',
    minutes: 15,
    situation: 'Frau Laura Schmitt (27 Jahre) hat seit gestern Brennen beim Wasserlassen und muss ständig auf die Toilette. Fieber hat sie nicht. Die Ärztin möchte einen Urinstatus und bei Auffälligkeiten eine Urinkultur.',
    auftrag: [
      'Erklären Sie der Patientin die Gewinnung von Mittelstrahlurin.',
      'Führen Sie den Teststreifen-Test durch und bewerten Sie ihn.',
      'Bereiten Sie die Probe für das Labor vor.'
    ],
    checklist: [
      { title: 'Anleitung der Patientin', items: [
        '!Patientin identifizieren, Becher vorher beschriften',
        'Hände waschen, Genitalbereich mit Wasser reinigen',
        'Erste Portion in die Toilette, mittlere Portion in den Becher, Rest in die Toilette',
        'Becherinnenseite und Deckel nicht berühren',
        'Diskret erklären, Toilette und Abgabeort zeigen'
      ] },
      { title: 'Teststreifen', items: [
        '!Einmalhandschuhe, Händedesinfektion',
        'Frischen Urin verwenden, Teststreifen auf Verfallsdatum prüfen',
        'Streifen kurz eintauchen, am Rand abstreifen',
        'Ablesezeit genau einhalten, mit der Farbskala vergleichen',
        'Ergebnis dokumentieren und der Ärztin vorlegen'
      ] },
      { title: 'Probe für das Labor', items: [
        'Urin für die Kultur in ein steriles Röhrchen bzw. Eintauchnährboden geben',
        'Bis zum Versand kühl lagern (ca. 4–8 °C), wenn er nicht sofort verarbeitet wird',
        'Überweisungsschein bzw. Laborauftrag ausfüllen',
        'Arbeitsplatz desinfizieren, Händedesinfektion'
      ] }
    ],
    gespraech: [
      { q: 'Welche Teststreifen-Befunde sprechen für einen Harnwegsinfekt?', a: 'Positiver Nitrit-Test (Bakterien), Leukozyten im Urin, evtl. Blut (Erythrozyten) und Eiweiß.' },
      { q: 'Warum muss der Urin frisch sein oder gekühlt werden?', a: 'Bei Raumtemperatur vermehren sich Bakterien weiter, Zellen zerfallen und Werte verändern sich – das Ergebnis wäre verfälscht.' },
      { q: 'Warum wird die erste Urinportion verworfen?', a: 'Sie spült Keime aus der Harnröhre und vom äußeren Genitale aus. Die mittlere Portion zeigt den Zustand in der Blase.' },
      { q: 'Was bedeutet Glukose im Urin?', a: 'Der Blutzucker liegt über der Nierenschwelle (ca. 160–180 mg/dl) – Hinweis auf Diabetes mellitus. Der Arzt veranlasst eine Blutzuckerbestimmung.' },
      { q: 'Welche Tipps gibt es bei Blasenentzündung (nach ärztlicher Therapie)?', a: 'Viel trinken, Wärme, Blase regelmäßig entleeren, nach dem Stuhlgang von vorn nach hinten abwischen, nach dem Geschlechtsverkehr Wasser lassen.' }
    ],
    fehler: [
      'Urin lange offen stehen lassen und erst später testen.',
      'Ablesezeit nicht abwarten bzw. überschreiten.',
      'Becher erst nach der Abgabe beschriften.'
    ],
    links: ['lf08/urin', 'lf08/erkrankungen', 'lf08/niere']
  },
  {
    id: 'empfang',
    title: 'Empfang und Telefon in der Stoßzeit',
    short: 'Patientenaufnahme, Dringlichkeit einschätzen, Datenschutz',
    lfs: [2, 1, 7],
    color: '#0f766e',
    minutes: 15,
    situation: 'Montag, 8:15 Uhr. Am Tresen steht Herr Paul Richter (67 Jahre), der zum ersten Mal kommt. Gleichzeitig klingelt das Telefon: Eine Frau sagt, ihr Mann habe seit 20 Minuten starke Schmerzen in der Brust, die in den linken Arm ausstrahlen.',
    auftrag: [
      'Setzen Sie die richtigen Prioritäten.',
      'Führen Sie das Telefonat und die Patientenaufnahme durch.',
      'Achten Sie auf Datenschutz und Schweigepflicht.'
    ],
    checklist: [
      { title: 'Prioritäten', items: [
        'Herrn Richter freundlich um einen Moment Geduld bitten',
        '!Telefonat als möglichen Herzinfarkt erkennen'
      ] },
      { title: 'Telefonat', items: [
        '!Der Anruferin sagen, dass sie sofort 112 anrufen soll (oder Notruf selbst veranlassen)',
        'Adresse und Rückrufnummer notieren',
        'Bis zum Eintreffen: Mann nicht allein lassen, nichts essen oder trinken, Oberkörper hoch lagern, beengende Kleidung öffnen',
        'Arzt sofort informieren, Gespräch dokumentieren'
      ] },
      { title: 'Patientenaufnahme', items: [
        'Elektronische Gesundheitskarte einlesen',
        'Stammdaten und Anamnesebogen ausfüllen lassen',
        'Einwilligung in die Datenverarbeitung bzw. Datenschutzinformation aushändigen',
        'Grund des Besuchs leise erfragen und Dringlichkeit einschätzen',
        'Ins Wartezimmer begleiten bzw. Wartezeit ankündigen'
      ] },
      { title: 'Datenschutz', items: [
        '!Diskret sprechen, keine Diagnosen laut am Tresen nennen',
        'Bildschirm und Unterlagen vor fremden Blicken schützen',
        'Am Telefon keine Auskünfte an Unbekannte ohne Identitätsprüfung'
      ] }
    ],
    gespraech: [
      { q: 'Welche Leitsymptome deuten auf einen Herzinfarkt hin?', a: 'Starker, anhaltender Brustschmerz (Druck, Enge) über 5 Minuten, Ausstrahlung in Arm, Hals, Kiefer oder Oberbauch, Atemnot, Übelkeit, kalter Schweiß, Todesangst. Bei Frauen oft untypisch (Übelkeit, Oberbauchschmerz, Müdigkeit).' },
      { q: 'Warum soll die Anruferin nicht erst in die Praxis kommen?', a: 'Bei Herzinfarkt zählt jede Minute. Der Rettungsdienst kann sofort behandeln und den Patienten direkt in eine Klinik mit Herzkatheter bringen.' },
      { q: 'Welche Unterlagen braucht ein neuer GKV-Patient?', a: 'Die elektronische Gesundheitskarte und einen Lichtbildausweis bei Zweifeln an der Identität; die Praxis lässt Stammdaten und Anamnesebogen ausfüllen.' },
      { q: 'Was tun Sie, wenn der Patient seine Gesundheitskarte vergessen hat?', a: 'Behandlung trotzdem; die Karte muss innerhalb von 10 Tagen nach der Behandlung vorgelegt werden. Sonst darf eine Privatvergütung berechnet werden, die bei Vorlage bis Quartalsende zurückgezahlt wird. Im Notfall wird sofort behandelt.' },
      { q: 'Darf die Ehefrau eines Patienten am Telefon Befunde erfragen?', a: 'Nur, wenn der Patient sie von der Schweigepflicht entbunden hat. Auch Angehörige sind „Dritte“.' }
    ],
    fehler: [
      'Den Patienten am Tresen zuerst fertig aufnehmen und den Notfall warten lassen.',
      'Den Anrufer in die Praxis bestellen statt den Notruf zu veranlassen.',
      'Laut über Beschwerden sprechen, sodass andere Patienten mithören.'
    ],
    links: ['lf02/aufnahme', 'lf02/kommunikation', 'lf05/rettungskette', 'lf01/schweigepflicht', 'lf07/praxiskommunikation']
  }
];
