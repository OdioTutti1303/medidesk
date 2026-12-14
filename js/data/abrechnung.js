/* Abrechnungstrainer: EBM und GOÄ
 * Stand: Dezember 2026. Geprüft gegen den GOÄ-Verordnungstext (gesetze-im-internet.de)
 * und Meldungen zum Orientierungswert 2027 (Beschluss des Bewertungsausschusses vom 23.9.2026).
 * Punktwerte, Pauschalen und der Orientierungswert ändern sich – bei Änderungen hier anpassen.
 *
 * katalog: GOÄ-Auszug. typ: a = persönlich-ärztlich (Schwelle 2,3 / max. 3,5),
 *          t = medizinisch-technisch, Abschnitt A/E/O (1,8 / 2,5), l = Labor, Abschnitt M (1,15 / 1,3),
 *          z = Zuschlag (nur einfacher Satz)
 * fragen:  t = Thema, q = Frage, o = Optionen, c = richtige Option(en) als Index, e = Erklärung.
 * ziffern: Fallbeschreibungen; o = GOÄ-Nummern aus dem Katalog, c = richtige Nummern.
 */
window.MFA_ABRECHNUNG = {
  stand: 'Dezember 2026',
  pwGoae: 5.82873,
  ow: { wert: 13.0207, ab: '1. Januar 2027', vorher: 12.7404 },

  katalog: [
    { nr: '1', name: 'Beratung, auch telefonisch', p: 80, typ: 'a' },
    { nr: '3', name: 'Eingehende Beratung, mind. 10 Minuten', p: 150, typ: 'a' },
    { nr: '4', name: 'Fremdanamnese/Unterweisung von Bezugspersonen', p: 220, typ: 'a' },
    { nr: '5', name: 'Symptombezogene Untersuchung', p: 80, typ: 'a' },
    { nr: '6', name: 'Vollständige Untersuchung eines Organsystems (z. B. Augen, HNO, Gefäßstatus)', p: 100, typ: 'a' },
    { nr: '7', name: 'Vollständige Untersuchung eines Organsystems (z. B. Haut, Bauch, Brustorgane)', p: 160, typ: 'a' },
    { nr: '8', name: 'Ganzkörperstatus', p: 260, typ: 'a' },
    { nr: '34', name: 'Erörterung einer lebensverändernden Erkrankung, mind. 20 Minuten', p: 300, typ: 'a' },
    { nr: '50', name: 'Besuch, inkl. Beratung und symptombezogener Untersuchung', p: 320, typ: 'a' },
    { nr: '70', name: 'Kurze Bescheinigung, z. B. Arbeitsunfähigkeitsbescheinigung', p: 40, typ: 'a' },
    { nr: '75', name: 'Ausführlicher Krankheits- und Befundbericht', p: 130, typ: 'a' },
    { nr: '200', name: 'Verband', p: 45, typ: 'a' },
    { nr: '250', name: 'Blutentnahme aus der Vene', p: 40, typ: 't' },
    { nr: '252', name: 'Injektion s. c., i. c. oder i. m.', p: 40, typ: 'a' },
    { nr: '253', name: 'Injektion intravenös', p: 70, typ: 'a' },
    { nr: '375', name: 'Schutzimpfung i. m./s. c., inkl. Eintrag in den Impfpass', p: 80, typ: 'a' },
    { nr: '377', name: 'Zusatzinjektion bei Parallelimpfung', p: 50, typ: 'a' },
    { nr: '410', name: 'Ultraschalluntersuchung eines Organs', p: 200, typ: 'a' },
    { nr: '420', name: 'Ultraschall bis zu drei weiterer Organe, je Organ', p: 80, typ: 'a' },
    { nr: '530', name: 'Kalt- oder Heißpackung, je Sitzung', p: 35, typ: 't' },
    { nr: '650', name: 'EKG zur Rhythmusbestimmung/Verlaufskontrolle', p: 152, typ: 't' },
    { nr: '651', name: 'Ruhe-EKG mit mind. 9 Ableitungen', p: 253, typ: 't' },
    { nr: '2000', name: 'Erstversorgung einer kleinen Wunde', p: 70, typ: 'a' },
    { nr: '2001', name: 'Versorgung einer kleinen Wunde mit Naht', p: 130, typ: 'a' },
    { nr: '2003', name: 'Erstversorgung einer großen/stark verunreinigten Wunde', p: 130, typ: 'a' },
    { nr: '3511', name: 'Untersuchung mit Teststreifen (z. B. Urin), visuell', p: 50, typ: 'l' },
    { nr: '3550', name: 'Blutbild und Blutbildbestandteile', p: 60, typ: 'l' },
    { nr: '3560', name: 'Glukose', p: 40, typ: 'l' },
    { nr: 'A', name: 'Zuschlag: außerhalb der Sprechstunde', p: 70, typ: 'z' },
    { nr: 'B', name: 'Zuschlag: 20–22 Uhr oder 6–8 Uhr außerhalb der Sprechstunde', p: 180, typ: 'z' },
    { nr: 'C', name: 'Zuschlag: 22–6 Uhr', p: 320, typ: 'z' },
    { nr: 'D', name: 'Zuschlag: Samstag, Sonn- oder Feiertag', p: 220, typ: 'z' },
    { nr: 'K1', name: 'Zuschlag zu Nr. 5–8 bei Kindern bis zum vollendeten 4. Lebensjahr', p: 120, typ: 'z' }
  ],

  topics: [
    { id: 'kosten', title: 'Kostenträger', desc: 'Wer zahlt – und nach welcher Gebührenordnung?', color: '#0f766e', kind: 'choice' },
    { id: 'goae', title: 'GOÄ-Regeln', desc: 'Steigerungsfaktoren, Begründung, Zuschläge, Behandlungsfall', color: '#7c3aed', kind: 'choice' },
    { id: 'ziffern', title: 'GOÄ-Ziffern wählen', desc: 'Welche Nummern gehören auf die Rechnung?', color: '#9333ea', kind: 'ziffern' },
    { id: 'rechnung', title: 'GOÄ-Rechnung', desc: 'Rechnungsbetrag mit dem passenden Schwellenwert', color: '#6d28d9', kind: 'gen' },
    { id: 'ebm', title: 'EBM-Regeln', desc: 'Quartal, Behandlungsfall, Pauschalen, Unzeiten', color: '#0369a1', kind: 'choice' },
    { id: 'ebmrechnen', title: 'EBM in Euro', desc: 'Punkte × Orientierungswert', color: '#0891b2', kind: 'gen' }
  ],

  fragen: [
    // ---------------- Kostenträger ----------------
    { t: 'kosten', q: 'Eine Patientin knickt auf dem direkten Weg zur Arbeit um. Wer trägt die Behandlungskosten?', o: ['Ihre gesetzliche Krankenkasse', 'Die zuständige Berufsgenossenschaft bzw. Unfallkasse', 'Ihr Arbeitgeber', 'Die Patientin selbst'], c: 1, e: 'Wegeunfälle sind Arbeitsunfällen gleichgestellt. Kostenträger ist die gesetzliche Unfallversicherung (BG oder Unfallkasse), abgerechnet wird nach UV-GOÄ.' },
    { t: 'kosten', q: 'Nach welcher Gebührenordnung wird ein Arbeitsunfall abgerechnet?', o: ['EBM', 'GOÄ', 'UV-GOÄ', 'GOZ'], c: 2, e: 'Für die gesetzliche Unfallversicherung gilt die UV-GOÄ (Leistungs- und Gebührenverzeichnis der Unfallversicherungsträger).' },
    { t: 'kosten', q: 'Wann muss eine Patientin nach einem Arbeitsunfall einem Durchgangsarzt (D-Arzt) vorgestellt werden?', o: ['Bei jedem Arbeitsunfall, auch bei Bagatellen', 'Wenn die Arbeitsunfähigkeit über den Unfalltag hinaus dauert oder die Behandlung voraussichtlich länger als eine Woche nötig ist', 'Nur wenn ein Knochen gebrochen ist', 'Nur auf Wunsch der Patientin'], c: 1, e: 'Vorstellungspflicht beim D-Arzt besteht u. a. bei Arbeitsunfähigkeit über den Unfalltag hinaus, voraussichtlicher Behandlungsbedürftigkeit von mehr als einer Woche oder Verordnung von Heil- oder Hilfsmitteln.' },
    { t: 'kosten', q: 'Ein Kind verletzt sich im Kindergarten beim Spielen. Wer ist Kostenträger?', o: ['Die Familienversicherung der Eltern', 'Die Unfallkasse (gesetzliche Unfallversicherung)', 'Der Kindergarten', 'Die Haftpflichtversicherung der Eltern'], c: 1, e: 'Kinder in Tageseinrichtungen, Schüler und Studierende sind gesetzlich unfallversichert. Zuständig ist die Unfallkasse.' },
    { t: 'kosten', q: 'Ein gesetzlich versicherter Patient wünscht eine reisemedizinische Beratung, die nicht zum Leistungskatalog der Kasse gehört. Wie wird abgerechnet?', o: ['Über die eGK nach EBM', 'Als IGeL nach GOÄ, mit vorherigem schriftlichem Behandlungsvertrag', 'Gar nicht, die Beratung ist immer kostenlos', 'Über die Unfallkasse'], c: 1, e: 'Individuelle Gesundheitsleistungen (IGeL) zahlt der Patient selbst. Vorher braucht es einen schriftlichen Behandlungsvertrag mit voraussichtlichen Kosten, die Rechnung folgt der GOÄ.' },
    { t: 'kosten', q: 'Eine Beamtin ist beihilfeberechtigt und ergänzend privat versichert. Wie wird abgerechnet?', o: ['Nach EBM über die KV', 'Nach GOÄ, die Rechnung geht an die Patientin', 'Nach UV-GOÄ', 'Direkt mit der Beihilfestelle nach EBM'], c: 1, e: 'Beihilfeberechtigte sind Privatpatienten: Die Praxis stellt eine GOÄ-Rechnung an die Patientin, die sie bei Beihilfe und privater Versicherung einreicht.' },
    { t: 'kosten', q: 'Ein Tourist aus Österreich legt seine Europäische Krankenversicherungskarte (EHIC) vor. Wie wird abgerechnet?', o: ['Privat nach GOÄ', 'Über eine deutsche aushelfende Krankenkasse nach EBM', 'Über die österreichische Botschaft', 'Er muss bar zahlen und bekommt nichts erstattet'], c: 1, e: 'Mit EHIC wird der Patient wie ein gesetzlich Versicherter behandelt. Er wählt eine aushelfende deutsche Kasse, die Abrechnung läuft nach EBM über die KV.' },
    { t: 'kosten', q: 'An wen übermittelt eine Kassenpraxis ihre Quartalsabrechnung für gesetzlich Versicherte?', o: ['An jede Krankenkasse einzeln', 'An die Kassenärztliche Vereinigung (KV)', 'An die Ärztekammer', 'An den GKV-Spitzenverband'], c: 1, e: 'Die Praxis rechnet quartalsweise elektronisch mit ihrer KV ab. Die Krankenkassen zahlen eine Gesamtvergütung an die KV, die das Honorar an die Praxen verteilt.' },
    { t: 'kosten', q: 'Ein gesetzlich Versicherter hat seine eGK vergessen. Was gilt?', o: ['Er wird nicht behandelt', 'Er kann den Nachweis innerhalb von 10 Tagen nachreichen; sonst darf eine Privatrechnung gestellt werden', 'Die Praxis rechnet automatisch privat ab, ohne Frist', 'Er muss eine neue Karte vor Ort beantragen'], c: 1, e: 'Wird die eGK oder ein gültiger Anspruchsnachweis nicht innerhalb von 10 Tagen nachgereicht, darf privat liquidiert werden. Wird bis Quartalsende ein gültiger Nachweis vorgelegt, ist das Geld zurückzuzahlen.' },
    { t: 'kosten', q: 'Welche Gebührenordnung gilt für Zahnärzte bei Privatpatienten?', o: ['GOÄ', 'GOZ', 'EBM', 'BEMA'], c: 1, e: 'Zahnärztliche Privatleistungen werden nach der GOZ abgerechnet. Der BEMA ist das Gegenstück zum EBM für gesetzlich Versicherte beim Zahnarzt.' },

    // ---------------- GOÄ-Regeln ----------------
    { t: 'goae', q: 'Wie hoch ist der Punktwert der GOÄ?', o: ['5,82873 Cent', '13,0207 Cent', '10 Cent', '1 Euro'], c: 0, e: 'Der GOÄ-Punktwert beträgt seit 1996 unverändert 5,82873 Cent (§ 5 Abs. 1 GOÄ). 13,0207 Cent ist der EBM-Orientierungswert 2027.' },
    { t: 'goae', q: 'Welcher Schwellenwert (Regelhöchstsatz) gilt für persönlich-ärztliche Leistungen wie eine Beratung?', o: ['1,15-fach', '1,8-fach', '2,3-fach', '3,5-fach'], c: 2, e: 'Persönlich-ärztliche Leistungen: Gebührenrahmen 1,0 bis 3,5, Schwellenwert 2,3.' },
    { t: 'goae', q: 'Welcher Gebührenrahmen gilt für Laborleistungen nach Abschnitt M?', o: ['1,0 bis 1,3 – Schwellenwert 1,15', '1,0 bis 2,5 – Schwellenwert 1,8', '1,0 bis 3,5 – Schwellenwert 2,3', 'Nur der Einfachsatz'], c: 0, e: 'Laborleistungen (Abschnitt M) und Nr. 437: Rahmen bis 1,3-fach, Schwellenwert 1,15 (§ 5 Abs. 4 GOÄ).' },
    { t: 'goae', q: 'Für welche Leistungen gilt der Schwellenwert 1,8 (Höchstsatz 2,5)?', o: ['Für alle Beratungen', 'Für medizinisch-technische Leistungen: Abschnitte A, E und O, z. B. Blutentnahme (Nr. 250), Ruhe-EKG (Nr. 651), Röntgen', 'Nur für Laborleistungen', 'Für Zuschläge'], c: 1, e: 'Leistungen aus Abschnitt E (Physikalische Medizin), O (Strahlendiagnostik u. a.) und die in Abschnitt A gelisteten Nummern wie 250 und 651 haben den verringerten Rahmen bis 2,5, Schwellenwert 1,8 (§ 5 Abs. 3 GOÄ).' },
    { t: 'goae', q: 'Die Ärztin rechnet eine Beratung mit dem 2,8-fachen Satz ab. Was muss auf der Rechnung stehen?', o: ['Nichts weiter', 'Eine schriftliche, für den Patienten verständliche Begründung', 'Die Unterschrift des Patienten', 'Eine Genehmigung der Ärztekammer'], c: 1, e: 'Wird der Schwellenwert überschritten (hier 2,3), muss das auf der Rechnung verständlich und nachvollziehbar begründet werden, z. B. mit besonderer Schwierigkeit oder hohem Zeitaufwand.' },
    { t: 'goae', q: 'Was ist nötig, um eine Gebühr über dem 3,5-fachen Satz zu berechnen?', o: ['Eine Begründung auf der Rechnung genügt', 'Eine vorherige, schriftliche, persönlich getroffene Honorarvereinbarung', 'Das ist grundsätzlich verboten', 'Eine Zustimmung der Krankenkasse'], c: 1, e: 'Über den Höchstsatz hinaus geht es nur mit einer abweichenden Vereinbarung nach § 2 GOÄ: schriftlich, vor der Behandlung, persönlich zwischen Arzt und Patient. Für Leistungen der Abschnitte A, E, M und O ist das nicht zulässig.' },
    { t: 'goae', q: 'Mit welchem Faktor werden die Zuschläge A bis D und K1 berechnet?', o: ['Mit dem gleichen Faktor wie die Hauptleistung', 'Nur mit dem einfachen Gebührensatz (1,0)', 'Immer mit 2,3', 'Frei wählbar'], c: 1, e: 'Zuschläge sind nur mit dem einfachen Gebührensatz berechnungsfähig und je Inanspruchnahme nur einmal.' },
    { t: 'goae', q: 'Wie lange dauert ein Behandlungsfall nach der GOÄ?', o: ['Ein Quartal', 'Einen Monat nach der ersten Inanspruchnahme', 'Ein Kalenderjahr', 'Einen Tag'], c: 1, e: 'Behandlungsfall in der GOÄ: der Zeitraum eines Monats nach der jeweils ersten Inanspruchnahme wegen derselben Erkrankung. Im EBM ist es das Quartal.' },
    { t: 'goae', q: 'Mit welcher Leistung darf die eingehende Beratung nach Nr. 3 GOÄ abgerechnet werden?', o: ['Mit jeder Leistung', 'Nur allein oder zusammen mit den Untersuchungen nach Nr. 5, 6, 7, 8, 800 oder 801', 'Nur zusammen mit Nr. 1', 'Nur mit Laborleistungen'], c: 1, e: 'Nr. 3 (mind. 10 Minuten) ist nur als einzige Leistung oder neben den Untersuchungen nach Nr. 5–8, 800, 801 berechnungsfähig. Kommt z. B. eine Blutentnahme oder ein EKG hinzu, bleibt nur die Nr. 1.' },
    { t: 'goae', q: 'Welche Angaben gehören laut § 12 GOÄ auf eine Privatrechnung? (mehrere richtig)', o: ['Datum der Leistung', 'Nummer und Bezeichnung der Leistung', 'Steigerungssatz und Betrag', 'Diagnose des Ehepartners'], c: [0, 1, 2], e: 'Die Rechnung muss u. a. das Datum, die Gebührennummer mit Bezeichnung, den Betrag und den Steigerungssatz enthalten, bei Überschreitung des Schwellenwerts zusätzlich die Begründung.' },
    { t: 'goae', q: 'Wann verjährt eine GOÄ-Rechnung, die im März 2026 zugestellt wurde?', o: ['Am 31.3.2029', 'Am 31.12.2029', 'Am 31.12.2027', 'Nie'], c: 1, e: 'Die regelmäßige Verjährungsfrist beträgt 3 Jahre und beginnt am Ende des Jahres, in dem die Rechnung fällig wurde: 31.12.2026 + 3 Jahre = 31.12.2029.' },
    { t: 'goae', q: 'Was ist eine Analogbewertung (§ 6 GOÄ)?', o: ['Eine Rechnung auf Papier statt digital', 'Eine Leistung, die nicht im Verzeichnis steht, wird nach einer gleichwertigen Leistung berechnet', 'Ein Rabatt für Stammpatienten', 'Eine Abrechnung über die KV'], c: 1, e: 'Neue Leistungen, die nicht im Gebührenverzeichnis stehen, werden analog nach einer nach Art, Kosten- und Zeitaufwand gleichwertigen Leistung berechnet und auf der Rechnung als „analog“ gekennzeichnet.' },

    // ---------------- EBM-Regeln ----------------
    { t: 'ebm', q: 'Was ist der Abrechnungszeitraum im EBM?', o: ['Der Monat', 'Das Quartal', 'Das Kalenderjahr', 'Der Behandlungstag'], c: 1, e: 'Kassenpraxen rechnen quartalsweise mit der KV ab.' },
    { t: 'ebm', q: 'Wie oft kann die Versichertenpauschale abgerechnet werden?', o: ['Bei jedem Besuch', 'Einmal im Behandlungsfall (Quartal)', 'Einmal im Jahr', 'Einmal im Monat'], c: 1, e: 'Die Versichertenpauschale (Hausärzte) bzw. Grundpauschale (Fachärzte) ist einmal im Behandlungsfall berechnungsfähig und nach dem Alter gestaffelt.' },
    { t: 'ebm', q: 'Wie wird der Eurobetrag einer EBM-Leistung berechnet?', o: ['Punkte × GOÄ-Punktwert × Faktor', 'Punkte × Orientierungswert', 'Punkte : 100', 'Pauschal 10 € je Leistung'], c: 1, e: 'Jede Gebührenordnungsposition (GOP) ist in Punkten bewertet. Punkte × Orientierungswert (2027: 13,0207 Cent) = Eurobetrag. Steigerungsfaktoren gibt es im EBM nicht.' },
    { t: 'ebm', q: 'Wer legt den Orientierungswert jedes Jahr fest?', o: ['Die Ärztekammer', 'Der Bewertungsausschuss aus KBV und GKV-Spitzenverband', 'Das Bundesgesundheitsministerium allein', 'Jede Praxis selbst'], c: 1, e: 'Der Bewertungsausschuss (Kassenärztliche Bundesvereinigung und GKV-Spitzenverband) passt den Orientierungswert jährlich an. Für 2027 steigt er um 2,2 % auf 13,0207 Cent.' },
    { t: 'ebm', q: 'Welches Zusatzkennzeichen bekommt eine Verdachtsdiagnose im ICD-10-GM?', o: ['G', 'V', 'A', 'Z'], c: 1, e: 'G = gesichert, V = Verdacht, A = ausgeschlossen, Z = Zustand nach.' },
    { t: 'ebm', q: 'Ein Patient ruft an einem Dienstag um 20:30 Uhr wegen starker Schmerzen an, die Ärztin berät ihn. Welche Unzeit-GOP passt?', o: ['01100', '01101', 'Keine, das ist normale Sprechzeit', '01732'], c: 0, e: '01100: unvorhergesehene Inanspruchnahme werktags zwischen 19 und 22 Uhr (an Wochenenden und Feiertagen 7–19 Uhr). 01101 gilt werktags von 22 bis 7 Uhr.' },
    { t: 'ebm', q: 'Wann ist die GOP 01100 NICHT berechnungsfähig?', o: ['Wenn der Patient von sich aus anruft', 'Wenn die Praxis zu dieser Zeit Sprechstunde hat oder den Patienten bestellt hat', 'Bei telefonischem Kontakt', 'An Feiertagen'], c: 1, e: '„Unvorhergesehen“ heißt: Der Patient kommt aus eigenem Anlass. Bei Sprechstunden oder bestellten Terminen nach 19 Uhr ist 01100 nicht berechnungsfähig.' },
    { t: 'ebm', q: 'Wie oft haben gesetzlich Versicherte ab 35 Jahren Anspruch auf die Gesundheitsuntersuchung (Check-up, GOP 01732)?', o: ['Jedes Jahr', 'Alle zwei Jahre', 'Alle drei Jahre', 'Einmal im Leben'], c: 2, e: 'Ab 35 alle drei Jahre. Zwischen 18 und 34 Jahren besteht einmalig ein Anspruch.' },
    { t: 'ebm', q: 'Was ist ein Krankheitsfall im EBM?', o: ['Ein Quartal', 'Das aktuelle und die drei folgenden Quartale bei derselben Erkrankung', 'Ein Monat', 'Jeder einzelne Arztbesuch'], c: 1, e: 'Der Krankheitsfall umfasst vier Quartale (das aktuelle und die drei folgenden). Er ist für bestimmte Höchstwerte wichtig.' },
    { t: 'ebm', q: 'Was versteht man unter einem Behandlungsfall im EBM?', o: ['Alle Leistungen bei einem Versicherten in derselben Praxis im Quartal zulasten derselben Krankenkasse', 'Jede einzelne Behandlung', 'Alle Leistungen eines Jahres', 'Alle Patienten mit derselben Diagnose'], c: 0, e: 'Behandlungsfall = derselbe Versicherte, dieselbe Praxis, dasselbe Quartal, dieselbe Kasse.' },
    { t: 'ebm', q: 'In welchem EBM-Kapitel stehen die Laborleistungen?', o: ['Kapitel 1', 'Kapitel 3', 'Kapitel 32', 'Kapitel 40'], c: 2, e: 'Kapitel 32 enthält die Laboratoriumsuntersuchungen. Kapitel 3 betrifft den hausärztlichen Versorgungsbereich, Kapitel 1 allgemeine Leistungen wie 01100 oder 01732.' },
    { t: 'ebm', q: 'Seit 1. Juli 2026 gibt es für Hausarztpraxen die Versorgungspauschale (GOP 03100). Was ersetzt sie bei den betroffenen Patienten?', o: ['Die Laborleistungen', 'Versichertenpauschale, Chronikerpauschale und den Zuschlag für den Medikationsplan', 'Die Unzeit-Gebühren', 'Die Gesundheitsuntersuchung'], c: 1, e: 'Die Versorgungspauschale gilt für Erwachsene von 18 bis 74 Jahren mit genau einer chronischen Erkrankung, die mit genau einem Arzneimittel behandelt wird. Sie ersetzt dann 03000, 03220/03221 und 03222. Bei mehreren chronischen Erkrankungen bleibt es bei Versicherten- plus Chronikerpauschale.' },
    { t: 'ebm', q: 'Wie lange gilt eine Überweisung?', o: ['Eine Woche', 'Für das Quartal, in dem sie ausgestellt wurde', 'Ein Jahr', 'Unbegrenzt'], c: 1, e: 'Überweisungen gelten im Ausstellungsquartal.' }
  ],

  ziffern: [
    { q: 'Ein Privatpatient kommt in die Sprechstunde wegen Halsschmerzen. Die Ärztin berät ihn kurz und schaut sich Rachen und Lymphknoten an.', o: ['1', '3', '5', '7', '250'], c: ['1', '5'], e: 'Kurze Beratung = Nr. 1, symptombezogene Untersuchung = Nr. 5. Nr. 3 setzt mindestens 10 Minuten voraus, Nr. 7 eine vollständige Organsystem-Untersuchung.' },
    { q: 'Eine Privatpatientin wird 20 Minuten lang eingehend zu ihren Bauchbeschwerden beraten. Die Ärztin untersucht vollständig die Bauchorgane. Weitere Leistungen gibt es nicht.', o: ['1', '3', '5', '7', '8'], c: ['3', '7'], e: 'Eingehende Beratung ab 10 Minuten = Nr. 3. Sie darf neben einer Untersuchung nach Nr. 5–8 stehen. Vollständige Untersuchung der Bauchorgane = Nr. 7.' },
    { q: 'Ein Privatpatient wird 15 Minuten beraten, danach nimmt die MFA Blut ab und bestimmt im Praxislabor das Blutbild.', o: ['1', '3', '250', '252', '3550'], c: ['1', '250', '3550'], e: 'Weil Blutentnahme und Labor hinzukommen, ist Nr. 3 ausgeschlossen – trotz 15 Minuten bleibt nur Nr. 1. Blutentnahme aus der Vene = Nr. 250, Blutbild = Nr. 3550.' },
    { q: 'Eine Privatpatientin bekommt nach kurzer Beratung eine Grippeimpfung.', o: ['1', '252', '375', '377', '70'], c: ['1', '375'], e: 'Schutzimpfungen werden mit Nr. 375 berechnet (nicht als Injektion nach Nr. 252); der Eintrag in den Impfpass ist darin enthalten. Nr. 377 gibt es nur für eine zweite, parallele Impfung.' },
    { q: 'Ein Privatpatient erhält in einer Sitzung eine Tetanus-Impfung und zusätzlich eine Grippeimpfung. Beraten wird nicht.', o: ['375', '377', '252', '1'], c: ['375', '377'], e: 'Erste Impfung Nr. 375, die zweite Impfung in derselben Sitzung als Zusatzinjektion bei Parallelimpfung Nr. 377.' },
    { q: 'Samstag, 11 Uhr, die Praxis hat geschlossen. Die Ärztin behandelt einen Privatpatienten mit Fieber: kurze Beratung und symptombezogene Untersuchung.', o: ['1', '5', 'A', 'D', 'C'], c: ['1', '5', 'D'], e: 'Für Samstag, Sonn- und Feiertage gilt Zuschlag D. Zuschlag A ist neben D nicht berechnungsfähig, C gilt nur zwischen 22 und 6 Uhr. Zuschläge werden nur mit dem Einfachsatz berechnet.' },
    { q: 'Ein dreijähriges Privatkind wird wegen Ohrenschmerzen kurz beraten (über die Mutter) und symptombezogen untersucht.', o: ['1', '5', 'K1', '4', '3'], c: ['1', '5', 'K1'], e: 'Beratung Nr. 1, Untersuchung Nr. 5 und dazu Zuschlag K1 für Kinder bis zum vollendeten 4. Lebensjahr. Nr. 4 setzt eine Fremdanamnese bzw. Unterweisung der Bezugsperson voraus und ist hier nicht beschrieben.' },
    { q: 'Ein Privatpatient hat sich in den Finger geschnitten. Die Ärztin berät kurz und versorgt die kleine Wunde mit einer Naht.', o: ['1', '2000', '2001', '2003'], c: ['1', '2001'], e: 'Kleine Wunde mit Naht = Nr. 2001. Nr. 2000 ist die Erstversorgung ohne Naht und nicht zusätzlich berechnungsfähig; Nr. 2003 gilt für große oder stark verschmutzte Wunden.' },
    { q: 'Bei einer Privatpatientin mit Herzstolpern wird nach kurzer Beratung ein Ruhe-EKG mit 12 Ableitungen geschrieben.', o: ['1', '3', '650', '651'], c: ['1', '651'], e: 'Ruhe-EKG mit mindestens 9 Ableitungen = Nr. 651. Nr. 3 ist neben dem EKG nicht möglich. Nr. 650 und 651 sind in der Regel nicht nebeneinander berechnungsfähig.' },
    { q: 'Ein Privatpatient ruft an, lässt sich telefonisch beraten und benötigt eine Arbeitsunfähigkeitsbescheinigung.', o: ['1', '3', '70', '75'], c: ['1', '70'], e: 'Nr. 1 gilt ausdrücklich auch für Beratungen „mittels Fernsprecher“. Die AU-Bescheinigung ist eine kurze Bescheinigung nach Nr. 70; Nr. 75 ist ein ausführlicher Bericht.' },
    { q: 'Nach kurzer Beratung untersucht die Ärztin per Ultraschall Leber und Gallenblase einer Privatpatientin.', o: ['1', '410', '420', '5'], c: ['1', '410', '420'], e: 'Ultraschall des ersten Organs Nr. 410, jedes weitere Organ (bis zu drei) Nr. 420. Die Organe müssen auf der Rechnung genannt werden.' },
    { q: 'Ein Privatpatient bekommt nach kurzer Beratung eine intramuskuläre Schmerzmittelspritze und einen Urinstreifentest.', o: ['1', '252', '253', '375', '3511'], c: ['1', '252', '3511'], e: 'Intramuskuläre Injektion = Nr. 252 (Nr. 253 ist intravenös, Nr. 375 nur für Impfungen). Urinteststreifen visuell = Nr. 3511.' }
  ]
};
