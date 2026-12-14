/* „Sag's verständlich“: Fachsprache in patientengerechte Sprache übersetzen.
 * keys: Kernaussagen – jede ist erfüllt, wenn eine der Varianten (Kleinschreibung, Wortteil) im Text vorkommt.
 * jargon: Fachwörter, die nur mit Erklärung stehen dürfen (explain = Wörter, die als Erklärung zählen).
 */
window.MFA_VERSTAENDLICH = [
  { id: 'hba1c', satz: 'Ihr HbA1c ist mit 7,4 % erhöht.', wer: 'Frau Peters, 61',
    keys: [
      { label: 'Langzeit-Blutzucker bzw. Durchschnitt der letzten Monate', any: ['langzeit', 'letzten zwei monat', 'letzten drei monat', 'letzten 2', 'letzten 3', 'durchschnitt', 'mittel'] },
      { label: 'Es geht um den Blutzucker', any: ['zucker'] },
      { label: 'Der Wert ist zu hoch', any: ['zu hoch', 'erhöht', 'höher als', 'über dem', 'zu viel'] }
    ],
    jargon: [{ w: 'hba1c', explain: ['langzeit', 'durchschnitt'] }],
    muster: 'Ihr Langzeit-Blutzucker ist zu hoch. Dieser Wert zeigt, wie hoch Ihr Blutzucker im Durchschnitt der letzten zwei bis drei Monate war.' },
  { id: 'hypertonie', satz: 'Bei Ihnen besteht eine arterielle Hypertonie.', wer: 'Herr Schulz, 55',
    keys: [
      { label: 'Bluthochdruck', any: ['bluthochdruck', 'hoher blutdruck', 'blutdruck zu hoch', 'blutdruck ist zu hoch', 'blutdruck ist erhöht', 'erhöhter blutdruck'] },
      { label: 'Dauerhaft, nicht nur einmal', any: ['dauerhaft', 'ständig', 'immer wieder', 'auf dauer', 'mehrfach', 'längere zeit', 'regelmäßig'] }
    ],
    jargon: [{ w: 'hypertonie', explain: ['bluthochdruck', 'blutdruck'] }, { w: 'arteriell', explain: ['blutdruck', 'ader'] }],
    muster: 'Sie haben Bluthochdruck. Das heißt: Ihr Blutdruck ist dauerhaft zu hoch, nicht nur einmal beim Messen.' },
  { id: 'nuechtern', satz: 'Bitte erscheinen Sie morgen nüchtern zur Blutentnahme.', wer: 'Herr Krause, 48',
    keys: [
      { label: 'Nichts essen', any: ['nichts essen', 'nicht essen', 'nichts gegessen', 'kein frühstück', 'ohne frühstück', 'nicht frühstücken', 'nichts frühstücken'] },
      { label: 'Wie lange vorher (z. B. 8 Stunden / ab dem Abend)', any: ['8 stunden', 'acht stunden', 'ab mitternacht', 'ab 22', 'ab 20', 'seit dem abend', 'ab dem abend', 'nach dem abendessen', '12 stunden', 'zwölf stunden'] },
      { label: 'Wasser ist erlaubt', any: ['wasser'] }
    ],
    jargon: [{ w: 'nüchtern', explain: ['nichts essen', 'nicht essen', 'kein frühstück', 'ohne frühstück', 'nichts gegessen', 'nicht frühstücken'] }],
    muster: 'Bitte essen Sie ab 8 Stunden vor dem Termin nichts mehr, also auch kein Frühstück. Wasser dürfen Sie trinken. Kommen Sie dann morgen zur Blutabnahme.' },
  { id: 'fraktur', satz: 'Das Röntgenbild zeigt eine distale Radiusfraktur.', wer: 'Frau Arnold, 72',
    keys: [
      { label: 'Knochenbruch', any: ['bruch', 'gebrochen'] },
      { label: 'Am Unterarm / an der Speiche', any: ['unterarm', 'speiche', 'arm'] },
      { label: 'Nahe am Handgelenk', any: ['handgelenk', 'nahe der hand', 'in der nähe der hand', 'kurz vor der hand', 'bei der hand'] }
    ],
    jargon: [{ w: 'fraktur', explain: ['bruch', 'gebrochen'] }, { w: 'radius', explain: ['speiche', 'unterarm'] }, { w: 'distal', explain: ['handgelenk', 'hand'] }],
    muster: 'Auf Ihrem Röntgenbild sieht man einen Knochenbruch am Unterarm. Gebrochen ist die Speiche, kurz vor dem Handgelenk.' },
  { id: 'postprandial', satz: 'Das Medikament ist postprandial einzunehmen.', wer: 'Herr Weiß, 66',
    keys: [
      { label: 'Nach dem Essen', any: ['nach dem essen', 'nach einer mahlzeit', 'nach den mahlzeiten', 'nach der mahlzeit', 'nachdem sie gegessen'] }
    ],
    jargon: [{ w: 'postprandial', explain: ['nach dem essen', 'mahlzeit'] }],
    muster: 'Bitte nehmen Sie die Tablette immer nach dem Essen ein.' },
  { id: 'im', satz: 'Sie erhalten heute eine i.m.-Injektion.', wer: 'Frau Lorenz, 39',
    keys: [
      { label: 'Spritze', any: ['spritze', 'gespritzt', 'spritzen'] },
      { label: 'In den Muskel', any: ['muskel'] }
    ],
    jargon: [{ w: 'injektion', explain: ['spritze', 'gespritzt'] }, { w: 'i.m.', explain: ['muskel'] }],
    muster: 'Sie bekommen heute eine Spritze in den Muskel, zum Beispiel in den Oberarm.' },
  { id: 'tachykardie', satz: 'Im EKG zeigt sich eine Tachykardie.', wer: 'Frau Sommer, 50',
    keys: [
      { label: 'Herz schlägt zu schnell', any: ['zu schnell', 'sehr schnell', 'schneller als normal', 'herzrasen', 'schnell'] },
      { label: 'Herzschlag / Puls', any: ['herz', 'puls'] },
      { label: 'EKG erklärt (Herzstromkurve / Messung des Herzschlags)', any: ['herzstrom', 'herzkurve', 'herzstromkurve', 'aufzeichnung', 'messung', 'gemessen', 'untersuchung'] }
    ],
    jargon: [{ w: 'tachykardie', explain: ['schnell', 'herzrasen'] }],
    muster: 'Wir haben eine Herzstromkurve gemacht, das EKG. Dabei hat man gesehen: Ihr Herz schlägt zu schnell, mehr als 100-mal pro Minute.' },
  { id: 'sono', satz: 'Die Sonographie des Abdomens war unauffällig.', wer: 'Herr Graf, 44',
    keys: [
      { label: 'Ultraschall', any: ['ultraschall'] },
      { label: 'Bauch', any: ['bauch'] },
      { label: 'Kein krankhafter Befund / alles in Ordnung', any: ['in ordnung', 'unauffällig', 'nichts auffällig', 'nichts gefunden', 'nichts krankhaft', 'keine auffälligkeit', 'normal', 'gesund', 'nichts besonderes', 'nichts schlimmes'] }
    ],
    jargon: [{ w: 'sonograph', explain: ['ultraschall'] }, { w: 'abdomen', explain: ['bauch'] }],
    muster: 'Bei der Ultraschalluntersuchung Ihres Bauches wurde nichts Krankhaftes gefunden – es war alles in Ordnung.' },
  { id: 'koloskopie', satz: 'Die Ärztin hat eine Koloskopie zur Vorsorge angeordnet.', wer: 'Herr Becker, 56',
    keys: [
      { label: 'Darmspiegelung', any: ['darmspiegelung', 'darm'] },
      { label: 'Mit einem Schlauch / einer Kamera', any: ['schlauch', 'kamera', 'endoskop', 'gerät', 'instrument'] },
      { label: 'Zur Vorsorge / Früherkennung', any: ['vorsorge', 'früherkennung', 'frühzeitig', 'früh erkennen', 'krebs'] }
    ],
    jargon: [{ w: 'koloskopie', explain: ['darmspiegelung', 'darm'] }],
    muster: 'Die Ärztin möchte bei Ihnen zur Vorsorge eine Darmspiegelung machen lassen. Dabei schaut man mit einem dünnen Schlauch mit Kamera in den Darm. So kann man zum Beispiel Vorstufen von Darmkrebs früh erkennen.' },
  { id: 'leukozyten', satz: 'Ihre Leukozyten sind deutlich erhöht.', wer: 'Frau Kaya, 29',
    keys: [
      { label: 'Weiße Blutkörperchen', any: ['weiße blutkörperchen', 'weißen blutkörperchen', 'abwehrzellen', 'immunzellen', 'weiße blutzellen', 'weißen blutzellen'] },
      { label: 'Zu viele / erhöht', any: ['zu viele', 'erhöht', 'mehr als', 'zu hoch', 'viele'] },
      { label: 'Hinweis auf Entzündung oder Infekt', any: ['entzündung', 'infekt', 'infektion', 'abwehr'] }
    ],
    jargon: [{ w: 'leukozyt', explain: ['weiß', 'abwehrzellen', 'immunzellen'] }],
    muster: 'In Ihrem Blut sind deutlich zu viele weiße Blutkörperchen. Das sind Abwehrzellen. Das kann ein Hinweis auf eine Entzündung oder einen Infekt sein – die Ärztin bespricht mit Ihnen, wie es weitergeht.' }
];
