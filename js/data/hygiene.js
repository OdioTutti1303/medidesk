/* Hygiene-Check: Wo im Ablauf müssen die Hände desinfiziert werden – und welcher der 5 Momente gilt?
   Grundlage: WHO „My 5 Moments for Hand Hygiene“ / Aktion Saubere Hände (ambulante Medizin).
   gaps: { Index der Handlung, VOR der desinfiziert werden muss: [erlaubte Momente] }
   opt: Lücken, die nicht bewertet werden (vertretbar, aber nicht zwingend). */
window.MFA_HYGIENE = {
  moments: [
    { nr: 1, t: 'Vor Patientenkontakt' },
    { nr: 2, t: 'Vor aseptischen Tätigkeiten' },
    { nr: 3, t: 'Nach Kontakt mit potenziell infektiösem Material' },
    { nr: 4, t: 'Nach Patientenkontakt' },
    { nr: 5, t: 'Nach Kontakt mit der Patientenumgebung' }
  ],
  cases: [
    {
      id: 'blut', title: 'Blutentnahme bei Frau Ott',
      steps: [
        'Frau Ott im Wartezimmer aufrufen (ohne Handschlag)',
        'Frau Ott auf die Liege setzen und den Arm lagern',
        'Stauschlauch anlegen, Vene tasten',
        'Handschuhe anziehen',
        'Haut desinfizieren und punktieren',
        'Kanüle in den Abwurf, Tupfer aufdrücken lassen',
        'Handschuhe ausziehen',
        'Frau Ott beim Aufstehen helfen',
        'Röhrchen ins Labor bringen'
      ],
      gaps: { 1: [1], 3: [2], 7: [3], 8: [4] },
      opt: [],
      why: {
        1: 'Jetzt fasst du Frau Ott an – vor dem Patientenkontakt (Moment 1).',
        3: 'Gleich folgt die Punktion, eine aseptische Tätigkeit. Du hast die Patientin gerade angefasst – also vorher desinfizieren und dann die Handschuhe anziehen (Moment 2).',
        7: 'Nach dem Ausziehen der Handschuhe immer desinfizieren: Handschuhe sind nie ganz dicht, und beim Ausziehen kontaminiert man sich leicht (Moment 3).',
        8: 'Du hast Frau Ott beim Aufstehen angefasst. Bevor du etwas anderes berührst: nach Patientenkontakt (Moment 4).'
      }
    },
    {
      id: 'verband', title: 'Verbandwechsel bei Herrn Pohl',
      steps: [
        'Material auf der Arbeitsfläche richten',
        'Herrn Pohl begrüßen und das Bein lagern',
        'Unsterile Handschuhe anziehen, alten Verband abnehmen und verwerfen',
        'Handschuhe ausziehen',
        'Wunde mit steriler Pinzette reinigen, sterile Auflage auflegen',
        'Verband fixieren, Herrn Pohl beim Anziehen helfen',
        'Verbandwechsel am PC dokumentieren'
      ],
      gaps: { 1: [1], 4: [2, 3], 6: [4] },
      opt: [2],
      why: {
        1: 'Vor dem Kontakt mit Herrn Pohl (Moment 1).',
        4: 'Nach dem alten Verband und den Handschuhen (Moment 3) und vor der Wundversorgung (Moment 2) – hier gelten beide.',
        6: 'Nach dem Anziehen-Helfen, bevor du die Tastatur anfasst (Moment 4).',
        2: 'Vor dem Abnehmen des alten Verbands zu desinfizieren schadet nicht, wird hier aber nicht bewertet.'
      }
    },
    {
      id: 'impf', title: 'Grippeimpfung bei Frau Sander',
      steps: [
        'Impfausweis prüfen, Impfstoff aus dem Kühlschrank holen',
        'Spritze aufziehen bzw. Fertigspritze vorbereiten',
        'Frau Sander begrüßen, den Oberarm frei machen lassen',
        'Einstichstelle desinfizieren und impfen',
        'Kanüle sofort in den Abwurf',
        'Pflaster aufkleben, Frau Sander verabschieden',
        'Impfung im Impfausweis und in der Akte dokumentieren'
      ],
      gaps: { 1: [2], 2: [1], 3: [2], 6: [4] },
      opt: [4, 5],
      why: {
        1: 'Eine Injektion vorzubereiten ist eine aseptische Tätigkeit (Moment 2).',
        2: 'Vor dem Patientenkontakt (Moment 1).',
        3: 'Du hast Frau Sanders Arm angefasst – vor der Injektion noch einmal desinfizieren (Moment 2).',
        6: 'Nach dem Patientenkontakt, bevor du Ausweis und PC anfasst (Moment 4).',
        4: 'Nicht bewertet.',
        5: 'Nicht bewertet.'
      }
    },
    {
      id: 'umgebung', title: 'Blutdruck messen, dann EKG',
      steps: [
        'Bei Herrn Kranz die Manschette anlegen und den Blutdruck messen',
        'Herr Kranz geht; Liegenauflage wechseln, Blutdruckgerät zurücklegen',
        'Am Empfang die Tastatur bedienen',
        'Frau Behr begrüßen und die EKG-Elektroden anlegen'
      ],
      gaps: { 0: [1], 2: [4, 5], 3: [1] },
      opt: [1],
      why: {
        0: 'Vor dem Kontakt mit Herrn Kranz (Moment 1).',
        2: 'Du hast Herrn Kranz und danach seine Liege und das Gerät angefasst – bevor du die Tastatur berührst: nach Patienten- bzw. Umgebungskontakt (Moment 4 oder 5).',
        3: 'Die Tastatur ist keine saubere Fläche, und gleich kommt Frau Behr: vor dem Patientenkontakt (Moment 1).',
        1: 'Liegenauflage und Gerät gehören noch zur Umgebung von Herrn Kranz – hier nicht bewertet.'
      }
    },
    {
      id: 'urin', title: 'Urinstix – und das Telefon klingelt',
      steps: [
        'Handschuhe anziehen, Urinbecher von der Patientin entgegennehmen',
        'Teststreifen eintauchen und ablesen',
        'Becher und Streifen entsorgen, Handschuhe ausziehen',
        'Das klingelnde Telefon abnehmen',
        'Ergebnis in der Akte eintragen'
      ],
      gaps: { 3: [3] },
      opt: [0],
      why: {
        3: 'Nach Kontakt mit Urin und dem Ausziehen der Handschuhe – erst desinfizieren, dann ans Telefon, auch wenn es eilt (Moment 3).',
        0: 'Nicht bewertet.'
      }
    }
  ]
};
