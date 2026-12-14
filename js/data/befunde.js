/* Laborbefund-Detektiv: auffällige Werte markieren (H = zu hoch, L = zu niedrig) und richtig handeln.
 * Referenzbereiche sind gängige Lehrbuchwerte für Erwachsene; jedes Labor hat eigene Bereiche.
 * Kritische Werte („Alarmwerte“) legt jedes Labor selbst fest (z. B. Kalium etwa unter 2,5–2,9 oder über 6,0–6,2 mmol/l).
 * Deshalb sind die kritischen Fälle hier bewusst eindeutig. Quellen: Warngrenzen UK Dresden, LADR-Extremwertliste, UKBB-Alarmwerte.
 * Stand: Dezember 2026.
 */
window.MFA_BEFUNDE = [
  {
    id: 'checkup', title: 'Gesundheits-Check-up', patient: 'Herr Jens Albrecht, 52 Jahre', note: 'Nüchternblut',
    rows: [
      ['Leukozyten', '6,2', 'Tsd./µl', '4,0–10,0', ''],
      ['Hämoglobin', '15,1', 'g/dl', '14–18', ''],
      ['Thrombozyten', '245', 'Tsd./µl', '150–400', ''],
      ['Glukose nüchtern', '118', 'mg/dl', '70–99', 'H'],
      ['Gesamtcholesterin', '238', 'mg/dl', '< 200', 'H'],
      ['Kreatinin', '1,0', 'mg/dl', '0,7–1,2', ''],
      ['TSH', '2,1', 'mU/l', '0,4–4,0', '']
    ],
    q: 'Was machst du mit diesem Befund?',
    options: [
      { t: 'Der Ärztin zur Durchsicht vorlegen; sie bespricht die Werte beim nächsten Termin.', ok: true, fb: 'Richtig: Leicht erhöhter Blutzucker und Cholesterin sind wichtig, aber kein Notfall. Die Ärztin bewertet und bespricht.' },
      { t: 'Sofort den Rettungsdienst verständigen, der Blutzucker ist lebensgefährlich hoch.', fb: 'Überzogen: 118 mg/dl nüchtern ist erhöht (Hinweis auf gestörte Nüchternglukose), aber kein Notfall.' },
      { t: 'Herrn Albrecht gleich anrufen und ihm mitteilen, dass er jetzt Diabetes hat.', fb: 'Falsch: Diagnosen stellt und bespricht die Ärztin. Für einen Diabetes reicht ein Wert von 118 mg/dl auch nicht.' }
    ]
  },
  {
    id: 'anaemie', title: 'Müdigkeit seit Wochen', patient: 'Frau Sandra Yilmaz, 34 Jahre', note: 'Kleines Blutbild und CRP',
    rows: [
      ['Leukozyten', '7,1', 'Tsd./µl', '4,0–10,0', ''],
      ['Erythrozyten', '4,1', 'Mio./µl', '4,0–5,4', ''],
      ['Hämoglobin', '9,8', 'g/dl', '12–16', 'L'],
      ['MCV', '72', 'fl', '80–96', 'L'],
      ['Thrombozyten', '425', 'Tsd./µl', '150–400', 'H'],
      ['CRP', '3', 'mg/l', '< 5', '']
    ],
    q: 'Frau Yilmaz ruft an und fragt, ob alles in Ordnung ist. Was sagst du?',
    options: [
      { t: '„Ihre Werte sind da. Die Ärztin ruft Sie heute noch dazu zurück.“', ok: true, fb: 'Richtig: Niedriges Hb und kleine rote Blutkörperchen (MCV) passen z. B. zu Eisenmangel – die Bewertung übernimmt die Ärztin.' },
      { t: '„Sie haben Blutarmut, nehmen Sie am besten Eisentabletten aus der Apotheke.“', fb: 'Falsch: keine Diagnosen und keine Medikamentenempfehlungen durch die MFA.' },
      { t: '„Alles bestens, Ihre Werte liegen eigentlich fast alle im Normbereich.“', fb: 'Falsch: Hb und MCV sind deutlich erniedrigt – und Befunde bewertet die Ärztin.' }
    ]
  },
  {
    id: 'inr', title: 'Gerinnungskontrolle', patient: 'Herr Walter Böhm, 71 Jahre, nimmt Phenprocoumon (Marcumar)', note: 'Zielbereich INR laut Ärztin 2,0–3,0',
    rows: [
      ['INR', '5,8', '', 'Ziel 2,0–3,0', 'H'],
      ['Hämoglobin', '13,9', 'g/dl', '14–18', 'L'],
      ['Thrombozyten', '210', 'Tsd./µl', '150–400', '']
    ],
    q: 'Was tust du?',
    options: [
      { t: 'Sofort die Ärztin informieren, nicht erst nach der Sprechstunde – es besteht Blutungsgefahr.', ok: true, fb: 'Richtig: Ein INR weit über dem Zielbereich bedeutet erhöhte Blutungsgefahr. Die Ärztin entscheidet sofort über die Dosis.' },
      { t: 'Den Befund in den Ablagekorb legen, die Ärztin sieht ihn heute Abend.', fb: 'Zu spät: Bei Blutungsgefahr muss die Ärztin sofort Bescheid wissen.' },
      { t: 'Herrn Böhm anrufen: Er soll die Tabletten ab sofort und bis auf Weiteres ganz weglassen.', fb: 'Falsch: Dosisänderungen ordnet nur die Ärztin an.' }
    ]
  },
  {
    id: 'kalium', title: 'Anruf aus dem Labor', patient: 'Frau Gertrud Haas, 80 Jahre, nimmt ein Diuretikum', note: 'Das Labor meldet telefonisch einen kritischen Wert.',
    rows: [
      ['Natrium', '128', 'mmol/l', '135–145', 'L'],
      ['Kalium', '2,4', 'mmol/l', '3,5–5,0', 'L'],
      ['Kreatinin', '1,4', 'mg/dl', '0,5–0,9', 'H'],
      ['Glukose', '96', 'mg/dl', '70–140', '']
    ],
    q: 'Das Labor ruft an und nennt dir den Kaliumwert. Was ist richtig?',
    options: [
      { t: 'Wert, Uhrzeit und Anrufer notieren, zurücklesen und sofort der Ärztin melden.', ok: true, fb: 'Richtig: Kritische Werte werden sofort weitergegeben. Rücklesen verhindert Hörfehler – 2,4 und 4,2 klingen ähnlich!' },
      { t: 'Das Labor bitten, den Befund einfach morgen früh noch einmal per Fax zu schicken.', fb: 'Gefährlich: Ein stark erniedrigtes Kalium kann Herzrhythmusstörungen auslösen – keine Zeit verlieren.' },
      { t: 'Den Wert gut merken und ihn der Ärztin dann nach dem nächsten Patienten sagen.', fb: 'Riskant: Kritische Werte immer schriftlich notieren, zurücklesen und sofort melden.' }
    ]
  },
  {
    id: 'haemolyse', title: 'Kalium zu hoch?', patient: 'Herr Moritz Lange, 29 Jahre', note: 'Laborhinweis: Probe stark hämolytisch',
    rows: [
      ['Natrium', '139', 'mmol/l', '135–145', ''],
      ['Kalium', '6,1', 'mmol/l', '3,5–5,0', 'H'],
      ['Kreatinin', '0,9', 'mg/dl', '0,7–1,2', ''],
      ['LDH', '310', 'U/l', '< 250', 'H']
    ],
    q: 'Wie ist der hohe Kaliumwert wahrscheinlich zu erklären?',
    options: [
      { t: 'Hämolyse: Aus zerstörten Erythrozyten tritt Kalium aus – vermutlich falsch hoch.', ok: true, fb: 'Richtig: Zu langes Stauen, zu dünne Kanüle oder Schütteln zerstören Erythrozyten. Die Ärztin entscheidet über eine neue Blutentnahme.' },
      { t: 'Herr Lange hat vor der Blutentnahme zu viele Bananen gegessen, das ist ganz normal.', fb: 'Falsch: Der Laborhinweis „hämolytisch“ ist der entscheidende Hinweis – nicht die Ernährung.' },
      { t: 'Der Wert ist sicher echt, und Herr Lange muss deshalb sofort ins Krankenhaus.', fb: 'Vorsicht: Bei einer hämolytischen Probe ist das Kalium oft falsch hoch. Die Ärztin bewertet – meist mit einer neuen Probe.' }
    ]
  },
  {
    id: 'infekt', title: 'Fieber und Husten', patient: 'Frau Lena Pohl, 45 Jahre', note: 'Blutbild mit Differenzierung und CRP',
    rows: [
      ['Leukozyten', '15,8', 'Tsd./µl', '4,0–10,0', 'H'],
      ['Neutrophile', '82', '%', '50–70', 'H'],
      ['Hämoglobin', '13,4', 'g/dl', '12–16', ''],
      ['Thrombozyten', '280', 'Tsd./µl', '150–400', ''],
      ['CRP', '86', 'mg/l', '< 5', 'H']
    ],
    q: 'Wofür sprechen diese Werte am ehesten – und was tust du?',
    options: [
      { t: 'Für eine bakterielle Entzündung; den Befund heute noch der Ärztin vorlegen.', ok: true, fb: 'Richtig: Hohe Leukozyten mit vielen Neutrophilen und ein hohes CRP sprechen für eine bakterielle Entzündung. Die Ärztin entscheidet über die Behandlung.' },
      { t: 'Für eine Blutarmut; Frau Pohl sollte in Zukunft einfach mehr Fleisch essen.', fb: 'Falsch: Das Hämoglobin ist normal. Erhöht sind die Entzündungswerte.' },
      { t: 'Für eine Allergie; das hat keine Eile, der Befund kann in die Ablage.', fb: 'Falsch: Bei Allergien steigen eher die Eosinophilen. Hohe Entzündungswerte bei Fieber gehören zügig zur Ärztin.' }
    ]
  }
];
