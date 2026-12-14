/* Langzeit-Patientin: Frau Inge Krüger, 58, neu entdeckter Typ-2-Diabetes – ein Jahr in der Hausarztpraxis.
 * Entscheidungen setzen Merker (flag), die spätere Kapitel verändern.
 * Faktencheck Dezember 2026:
 * - Diagnose: zwei pathologische Laborwerte, z. B. HbA1c ≥ 6,5 % und Nüchternplasmaglukose ≥ 126 mg/dl (NVL Typ-2-Diabetes 3.0, DDG)
 * - Augenärztliche Untersuchung bei Diagnosestellung; Fußuntersuchung mindestens 1x jährlich (NVL)
 * - Hypoglykämie: bei Bewusstsein schnell wirksame Kohlenhydrate (Traubenzucker, zuckerhaltiges Getränk, nicht „light“);
 *   bewusstlos: nichts in den Mund, stabile Seitenlage, Notruf
 * - Grippeimpfung jährlich für Menschen mit chronischen Krankheiten wie Diabetes (STIKO-Indikation)
 * - Chronikerpauschale: Behandlung derselben chronischen Krankheit in mindestens 3 der letzten 4 Quartale, davon mindestens 2 persönlich (KBV/KV);
 *   bewusst ohne Gebührennummern, weil sich die hausärztliche Chronikerversorgung ab 2026 ändert
 */
window.MFA_STORY = {
  patient: { name: 'Inge Krüger', born: '03.05.1968', kasse: 'gesetzlich versichert', job: 'Busfahrerin' },
  chapters: [
    {
      id: 'erstbesuch', month: 'März', title: 'Ständig Durst', lf: 'lf05',
      intro: 'Frau Krüger steht am Empfang. „Ich habe seit Wochen ständig Durst, muss dauernd auf Toilette und bin total schlapp.“ Sie war seit zwei Jahren nicht mehr in der Praxis.',
      note: 'Erstvorstellung mit Durst, häufigem Wasserlassen und Müdigkeit. Kapillärer Blutzucker gemessen, Nüchternblut veranlasst.',
      steps: [
        { q: 'Wie gehst du mit ihrem Anliegen um?', options: [
          { t: 'Beschwerden aufnehmen, Ärztin informieren und sie heute noch dazwischennehmen.', ok: true, fb: 'Richtig: Durst, viel Wasserlassen und Müdigkeit sind typische Zeichen eines erhöhten Blutzuckers – das gehört heute noch abgeklärt.' },
          { t: 'Einen Routinetermin in drei Wochen geben – Durst ist bei dem warmen Wetter ganz normal.', fb: 'Zu spät: Diese Beschwerdekombination ist ein klassischer Hinweis auf Diabetes und sollte zeitnah ärztlich abgeklärt werden.' },
          { t: 'Ihr empfehlen, erst einmal weniger zu trinken und in einer Woche wiederzukommen.', fb: 'Falsch: Weniger trinken kann bei hohem Blutzucker gefährlich werden (Austrocknung). Keine eigenen Therapieempfehlungen.' }
        ] },
        { q: 'Die Ärztin ordnet eine kapilläre Blutzuckermessung an. Was ist richtig?', options: [
          { t: 'Fingerbeere seitlich stechen, den ersten Tropfen abwischen, den zweiten Tropfen messen.', ok: true, fb: 'Richtig: Seitlich sticht es weniger, und der erste Tropfen kann Gewebsflüssigkeit oder Desinfektionsmittelreste enthalten.' },
          { t: 'Mitten in die Fingerkuppe stechen und kräftig drücken, bis ein großer Tropfen kommt.', fb: 'Ungünstig: Mitte der Kuppe ist schmerzhafter, und starkes Quetschen verdünnt die Probe mit Gewebsflüssigkeit.' },
          { t: 'Direkt nach der Desinfektion stechen und den allerersten Tropfen sofort messen.', fb: 'Falsch: Desinfektionsmittel erst trocknen lassen; den ersten Tropfen abwischen.' }
        ] },
        { q: 'Für morgen ist eine Blutentnahme mit Nüchternblutzucker und HbA1c geplant. Was sagst du Frau Krüger?', flag: 'nuechtern', options: [
          { t: '„Bitte kommen Sie nüchtern – mindestens 8 Stunden nichts essen, Wasser ist erlaubt.“', ok: true, fb: 'Richtig: Für den Nüchternblutzucker mindestens 8 Stunden keine Kalorien. Wasser trinken ist erlaubt.' },
          { t: '„Frühstücken Sie ruhig ganz normal, dann ist der Wert im Alltag viel aussagekräftiger.“', fb: 'Falsch: Nach dem Frühstück ist der Nüchternwert nicht verwertbar – sie müsste noch einmal kommen.' },
          { t: '„Bitte ab heute Mittag gar nichts mehr essen und auch nichts mehr trinken, auch kein Wasser.“', fb: 'Zu streng: Wasser ist erlaubt und sogar sinnvoll – sonst ist die Blutentnahme schwieriger.' }
        ] }
      ]
    },
    {
      id: 'diagnose', month: 'April', title: 'Die Diagnose', lf: 'lf05',
      intro: 'Die Laborwerte sind da: HbA1c 7,4 %, Nüchternblutzucker 142 mg/dl.',
      introIf: [{ flag: 'nuechtern', not: true, text: 'Übrigens: Beim ersten Termin hatte Frau Krüger gefrühstückt – der Nüchternwert war nicht verwertbar, sie musste ein zweites Mal kommen.' }],
      note: 'Diagnose Typ-2-Diabetes (HbA1c 7,4 %, Nüchternglukose 142 mg/dl). Rückruf durch die Ärztin, Einschreibung ins Behandlungsprogramm vorbereitet.',
      steps: [
        { q: 'Wie sind die beiden Werte einzuordnen?', options: [
          { t: 'Beide liegen über den Grenzwerten (HbA1c ab 6,5 %, nüchtern ab 126 mg/dl) – Hinweis auf Diabetes.', ok: true, fb: 'Richtig: Zwei krankhafte Laborwerte bestätigen die Diagnose. Die Diagnose stellt und bespricht aber die Ärztin.' },
          { t: 'Beide sind noch im Normbereich – ein HbA1c bis 8 % und nüchtern bis 160 mg/dl gelten als unauffällig.', fb: 'Falsch: Ab 6,5 % HbA1c und ab 126 mg/dl nüchtern spricht man von Diabetes.' },
          { t: 'Nur der Blutzucker zählt; der HbA1c ist für die Diagnose nicht wichtig und wird nur zur Kontrolle bestimmt.', fb: 'Falsch: Der HbA1c zeigt den Blutzucker der letzten 2–3 Monate und ist ein Diagnosekriterium.' }
        ] },
        { q: 'Frau Krüger ruft an: „Sind meine Werte da? Habe ich jetzt Zucker?“', options: [
          { t: '„Die Werte sind da. Die Ärztin bespricht sie mit Ihnen – soll sie Sie heute zurückrufen?“', ok: true, fb: 'Richtig: Diagnosen teilt die Ärztin mit. Du organisierst Rückruf oder Termin.' },
          { t: '„Ja, das ist eindeutig Diabetes. Aber keine Sorge, das haben ja heutzutage sehr viele.“', fb: 'Falsch: Die Diagnose zu übermitteln und einzuordnen ist ärztliche Aufgabe.' },
          { t: '„Darüber darf ich am Telefon gar nichts sagen, kommen Sie irgendwann in den nächsten Wochen vorbei.“', fb: 'Unfreundlich und zu vage: Biete einen konkreten Rückruf oder Termin an.' }
        ] },
        { q: 'Die Ärztin möchte Frau Krüger in das strukturierte Behandlungsprogramm (DMP) Diabetes einschreiben. Was bereitest du vor?', flag: 'dmp', options: [
          { t: 'Die Einschreibe- und Einwilligungsunterlagen – sie muss nach Aufklärung schriftlich zustimmen.', ok: true, fb: 'Richtig: Die Teilnahme am DMP ist freiwillig. Nach Aufklärung durch die Ärztin unterschreibt die Patientin die Einwilligung.' },
          { t: 'Nichts – chronisch Kranke werden von ihrer Krankenkasse automatisch in das Programm eingeschrieben.', fb: 'Falsch: Die Teilnahme ist freiwillig und braucht eine Einwilligung der Patientin.' },
          { t: 'Eine Überweisung ins Krankenhaus, denn dort wird das Programm durchgeführt.', fb: 'Falsch: Das DMP Diabetes Typ 2 wird in der Regel in der Hausarztpraxis koordiniert.' }
        ] }
      ]
    },
    {
      id: 'augen', month: 'Mai', title: 'Augen und Messgerät', lf: 'lf05',
      intro: 'Frau Krüger kommt zur Kontrolle. Die Ärztin hat Metformin verordnet und möchte, dass sie zu Hause gelegentlich selbst misst.',
      introIf: [{ flag: 'dmp', not: true, text: 'Die Ärztin wundert sich: Die DMP-Einschreibung fehlt noch – die Unterlagen wurden im April nicht vorbereitet. Das wird heute nachgeholt.' }],
      note: 'Überweisung zur augenärztlichen Untersuchung. Anleitung zur Blutzuckerselbstmessung.',
      steps: [
        { q: 'Welche Überweisung ist jetzt nach der Diagnose wichtig?', flag: 'augen', options: [
          { t: 'Zum Augenarzt: Bei Diagnose eines Diabetes wird die Netzhaut untersucht.', ok: true, fb: 'Richtig: Diabetes kann die Netzhaut schädigen (Retinopathie). Eine augenärztliche Untersuchung gehört schon zur Diagnosestellung.' },
          { t: 'Zum HNO-Arzt: Diabetes führt zuerst zu Hörstörungen.', fb: 'Falsch: Typische Folgeschäden betreffen Augen, Nieren, Nerven und Füße.' },
          { t: 'Keine – Folgeschäden entstehen erst nach vielen Jahren, dann reicht das später.', fb: 'Falsch: Bei Typ 2 besteht der Diabetes oft schon Jahre vor der Diagnose. Deshalb wird gleich untersucht.' }
        ] },
        { q: 'Du erklärst ihr das Messgerät. Welcher Tipp ist richtig?', options: [
          { t: 'Vorher Hände mit warmem Wasser waschen und gut abtrocknen – Zuckerreste verfälschen den Wert.', ok: true, fb: 'Richtig: Obstreste an den Fingern können falsch hohe Werte ergeben. Warmes Wasser fördert die Durchblutung.' },
          { t: 'Immer am selben Finger an derselben Stelle stechen, dann wird die Haut mit der Zeit unempfindlich.', fb: 'Falsch: Stichstellen wechseln, sonst verhornt und schmerzt die Haut.' },
          { t: 'Die Teststreifen offen auf der Fensterbank lagern, damit sie griffbereit sind.', fb: 'Falsch: Teststreifen verschlossen, trocken und vor Licht und Hitze geschützt lagern.' }
        ] },
        { q: 'Frau Krüger fragt, wann sie das nächste Mal kommen soll.', options: [
          { t: 'Kontrolltermin nach Plan der Ärztin vergeben und in die Recall-Liste eintragen.', ok: true, fb: 'Richtig: Bei chronisch Kranken sorgt ein Recall-System dafür, dass Kontrollen nicht vergessen werden.' },
          { t: '„Kommen Sie einfach wieder, wenn Sie sich schlecht fühlen oder neue Beschwerden haben.“', fb: 'Ungünstig: Diabetes macht oft lange keine Beschwerden – regelmäßige Kontrollen sind wichtig.' },
          { t: '„In fünf Jahren reicht völlig, das Metformin wirkt ja dauerhaft und ohne Kontrollen.“', fb: 'Falsch: Blutzuckereinstellung und Folgeschäden werden regelmäßig kontrolliert.' }
        ] }
      ]
    },
    {
      id: 'hypo', month: 'August', title: 'Notfall im Wartezimmer', lf: 'lf05',
      intro: 'Ein heißer Tag. Frau Krüger bekommt seit Juli zusätzlich ein Medikament, das den Blutzucker stärker senkt. Im Wartezimmer ist sie plötzlich blass, schwitzt, zittert und wirkt verwirrt – sie spricht aber noch mit dir.',
      note: 'Unterzuckerung im Wartezimmer (Blutzucker 52 mg/dl), mit Traubenzucker behandelt, Ärztin informiert, dokumentiert.',
      steps: [
        { q: 'Was tust du zuerst?', options: [
          { t: 'Ärztin rufen lassen, bei ihr bleiben und sofort den Blutzucker messen.', ok: true, fb: 'Richtig: Schwitzen, Zittern, Blässe und Verwirrtheit bei einer Diabetikerin – an eine Unterzuckerung denken und messen.' },
          { t: 'Ihr ein Glas Wasser bringen und sie bitten, sich wieder ins Wartezimmer zu setzen.', fb: 'Gefährlich: Das ist wahrscheinlich eine Unterzuckerung – Wasser hilft nicht, und sie darf nicht allein bleiben.' },
          { t: 'Erst die Versichertenkarte einlesen, damit die Behandlung abgerechnet werden kann.', fb: 'Falsch: Im Notfall zuerst handeln, die Verwaltung kommt später.' }
        ] },
        { q: 'Das Gerät zeigt 52 mg/dl. Sie ist wach und kann schlucken. Was gibst du ihr nach Anordnung?', options: [
          { t: 'Traubenzucker oder ein zuckerhaltiges Getränk wie Saft oder normale Cola.', ok: true, fb: 'Richtig: Schnell wirksame Kohlenhydrate. Danach erneut messen.' },
          { t: 'Eine Cola light, die hat weniger Kalorien und ist deshalb bei Diabetes immer besser.', fb: 'Falsch: Light-Getränke enthalten keinen Zucker und heben den Blutzucker nicht.' },
          { t: 'Ein Vollkornbrot mit Käse, das hält länger vor als reiner Zucker.', fb: 'Zu langsam: Zuerst schnell wirksamer Zucker. Langsame Kohlenhydrate höchstens danach.' }
        ] },
        { q: 'Angenommen, sie wäre bewusstlos geworden. Was dann?', options: [
          { t: 'Nichts in den Mund geben, stabile Seitenlage, Notruf 112 und Ärztin – Atmung überwachen.', ok: true, fb: 'Richtig: Bewusstlose können sich verschlucken. Die Ärztin gibt dann Glukose in die Vene oder Glukagon.' },
          { t: 'Traubenzucker in den Mund legen und etwas Saft hinterhergießen, damit er schneller wirkt.', fb: 'Gefährlich: Bei Bewusstlosigkeit droht Ersticken. Nichts in den Mund!' },
          { t: 'Sie aufsetzen und kräftig schütteln, bis sie wieder wach wird, dann weiter abwarten.', fb: 'Falsch: Bewusstlose in die stabile Seitenlage bringen und sofort Hilfe holen.' }
        ] }
      ]
    },
    {
      id: 'fuss', month: 'Oktober', title: 'Füße und Impfung', lf: 'lf06',
      intro: 'Frau Krüger kommt zur Kontrolle. Es geht ihr gut, sie misst regelmäßig.',
      introIf: [{ flag: 'augen', not: true, text: 'Die Ärztin stellt fest: Eine augenärztliche Untersuchung ist noch nie erfolgt – die Überweisung im Mai fehlte. Sie wird heute ausgestellt.' }],
      note: 'Jährliche Fußuntersuchung, Grippeimpfung, Recall für die nächste Fußkontrolle angelegt.',
      steps: [
        { q: 'Heute ist die Fußuntersuchung dran. Wie bereitest du vor?', options: [
          { t: 'Schuhe und Strümpfe ausziehen lassen; Stimmgabel und Monofilament bereitlegen.', ok: true, fb: 'Richtig: Die Ärztin prüft Haut, Durchblutung und Empfinden (Stimmgabel, Monofilament). Das gehört mindestens einmal im Jahr dazu.' },
          { t: 'Nichts – die Füße werden nur angeschaut, wenn sie über Schmerzen klagt.', fb: 'Falsch: Nervenschäden machen oft keine Schmerzen. Deshalb wird regelmäßig untersucht.' },
          { t: 'Ihr raten, kleine Wunden und Hornhaut zu Hause mit der Rasierklinge zu entfernen.', fb: 'Gefährlich: Verletzungsgefahr! Bei Diabetes heilen Wunden schlecht – Fußpflege durch Fachleute (Podologie).' }
        ] },
        { q: 'Die Ärztin empfiehlt die Grippeimpfung. Was stimmt?', options: [
          { t: 'Für chronisch Kranke wie bei Diabetes wird sie jedes Jahr im Herbst empfohlen.', ok: true, fb: 'Richtig: Die STIKO empfiehlt die jährliche Grippeimpfung u. a. bei chronischen Krankheiten wie Diabetes.' },
          { t: 'Einmal geimpft, ist sie danach für mindestens zehn Jahre sicher gegen Grippe geschützt.', fb: 'Falsch: Grippeviren verändern sich, deshalb jedes Jahr neu impfen.' },
          { t: 'Mit Diabetes darf man wegen des Blutzuckers grundsätzlich nicht gegen Grippe geimpft werden.', fb: 'Falsch: Gerade Menschen mit Diabetes profitieren von der Impfung.' }
        ] },
        { q: 'Der Impfstoff steht vor dir. Woran denkst du?', options: [
          { t: 'Kühlkette: Impfstoff bei 2–8 °C lagern, Charge in Impfpass und Akte dokumentieren.', ok: true, fb: 'Richtig: Kühlkette und Dokumentation von Impfstoff und Charge sind Pflicht.' },
          { t: 'Den Impfstoff morgens bereitlegen, damit er bis zum Nachmittag Zimmertemperatur hat.', fb: 'Falsch: Impfstoffe gehören bis kurz vor der Gabe in den Kühlschrank.' },
          { t: 'Die Charge muss nicht notiert werden, es reicht der Name des Impfstoffs im Impfpass.', fb: 'Falsch: Die Chargennummer wird immer dokumentiert, z. B. für Rückrufe.' }
        ] }
      ]
    },
    {
      id: 'quartal', month: 'Dezember', title: 'Jahresabschluss', lf: 'lf08',
      intro: 'Ende des Jahres. Frau Krüger war in diesem Jahr jedes Quartal in der Praxis. Zeit für Abrechnung und Planung.',
      introIf: [{ flag: 'dmp', not: true, text: 'Weil die Einschreibung erst im Mai nachgeholt wurde, fehlt für das zweite Quartal eine DMP-Dokumentation.' }],
      note: 'Jahresabschluss: Chronikerkriterien erfüllt, DMP-Dokumentation fristgerecht, Termine fürs nächste Jahr geplant.',
      steps: [
        { q: 'Kann für Frau Krüger die hausärztliche Chronikerpauschale abgerechnet werden?', options: [
          { t: 'Ja: In mind. 3 der letzten 4 Quartale wegen derselben chronischen Krankheit behandelt, 2-mal persönlich.', ok: true, fb: 'Richtig: Das sind die Grundvoraussetzungen. Die genauen Regeln stehen im aktuellen EBM – sie ändern sich gelegentlich.' },
          { t: 'Nein: Die Chronikerpauschale gibt es erst, wenn die Krankheit schon länger als zehn Jahre besteht.', fb: 'Falsch: Entscheidend ist die kontinuierliche Behandlung in 3 von 4 Quartalen.' },
          { t: 'Ja, aber nur, wenn sie in jedem einzelnen Quartal mindestens dreimal persönlich in der Praxis war.', fb: 'Zu streng: Ein Kontakt pro Quartal in 3 von 4 Quartalen reicht, davon mindestens 2 persönlich.' }
        ] },
        { q: 'Was gilt für die DMP-Dokumentation?', options: [
          { t: 'Sie wird elektronisch erstellt und muss fristgerecht übermittelt werden.', ok: true, fb: 'Richtig: DMP-Dokumentationen werden elektronisch übermittelt. Verspätete Dokumentationen können zum Ausschluss aus dem Programm führen.' },
          { t: 'Sie wird auf Papier gesammelt und einmal im Jahr an die Kasse geschickt.', fb: 'Falsch: Die Dokumentation erfolgt elektronisch und mit Fristen.' },
          { t: 'Sie ist freiwillig und kann auch weggelassen werden, wenn wenig Zeit ist.', fb: 'Falsch: Die Dokumentation ist Pflicht für die Teilnahme am Programm.' }
        ] },
        { q: 'Was planst du fürs nächste Jahr?', options: [
          { t: 'Recall: Kontrollen, Fußuntersuchung im Oktober, Grippeimpfung, Augenkontrolle.', ok: true, fb: 'Richtig: Mit einem Recall-System werden regelmäßige Kontrollen bei chronisch Kranken nicht vergessen.' },
          { t: 'Nichts Besonderes – Frau Krüger meldet sich bestimmt von selbst, wenn etwas ist.', fb: 'Ungünstig: Vorsorge und Kontrollen planen die Praxis, nicht die Patientin allein.' },
          { t: 'Nur die Grippeimpfung, alle anderen Kontrollen reichen bei ihr alle fünf Jahre.', fb: 'Falsch: Füße mindestens jährlich, Blutzuckerwerte und Augen regelmäßig nach ärztlichem Plan.' }
        ] }
      ]
    }
  ]
};
