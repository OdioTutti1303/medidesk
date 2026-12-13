/* Kurzquiz: 3 Fragen am Ende jeder Lektion, Schlüssel = "lf-id/lektion-id" */
window.MFA_KURZ = window.MFA_KURZ || {};
Object.assign(window.MFA_KURZ, {
  // ---------------------------------------------------------------- LF 1
  'lf01/ausbildung': [
    { q: 'Wie lange darf die Probezeit in der Ausbildung höchstens dauern?', options: ['2 Wochen', '1 Monat', '4 Monate', '6 Monate'], correct: 2, explanation: 'Nach dem BBiG dauert die Probezeit mindestens 1 und höchstens 4 Monate.' },
    { q: 'Welche Stelle ist für die MFA-Ausbildung zuständig und nimmt die Prüfung ab?', options: ['Industrie- und Handelskammer', 'Landesärztekammer', 'Kassenärztliche Vereinigung', 'Gesundheitsamt'], correct: 1, explanation: 'Zuständige Stelle ist die Landesärztekammer: Sie führt das Verzeichnis, überwacht die Ausbildung und prüft.' },
    { q: 'Wie lange dürfen Jugendliche unter 18 höchstens pro Tag arbeiten?', options: ['8 Stunden', '9 Stunden', '10 Stunden', '6 Stunden'], correct: 0, explanation: 'Nach dem JArbSchG höchstens 8 Stunden täglich und 40 Stunden wöchentlich.' }
  ],
  'lf01/gesundheitswesen': [
    { q: 'Welches Gremium legt in Richtlinien fest, welche Leistungen die GKV bezahlt?', options: ['Bundesministerium für Gesundheit', 'Landesärztekammer', 'Gemeinsamer Bundesausschuss (G-BA)', 'Gesundheitsamt'], correct: 2, explanation: 'Der G-BA ist das oberste Gremium der Selbstverwaltung und bestimmt den Leistungskatalog der GKV.' },
    { q: 'Wer ist Pflichtmitglied der Ärztekammer?', options: ['Nur Vertragsärzte', 'Jede approbierte Ärztin und jeder approbierte Arzt', 'Nur angestellte Ärzte', 'Nur Krankenhausärzte'], correct: 1, explanation: 'In der Kammer sind alle approbierten Ärzte Pflichtmitglied, in der KV nur Vertragsärzte.' },
    { q: 'Was unterscheidet eine Praxisgemeinschaft von einer Berufsausübungsgemeinschaft?', options: ['In der Praxisgemeinschaft werden nur Räume, Geräte und Personal geteilt', 'Die Praxisgemeinschaft hat eine gemeinsame Abrechnung', 'In der Praxisgemeinschaft sind alle Ärzte angestellt', 'Es gibt keinen Unterschied'], correct: 0, explanation: 'Praxisgemeinschaft: getrennte Patienten und Abrechnung. BAG: gemeinsame Patientenkartei und Abrechnung.' }
  ],
  'lf01/sozialversicherung': [
    { q: 'Wer zahlt die Beiträge zur gesetzlichen Unfallversicherung?', options: ['Arbeitnehmer allein', 'Arbeitnehmer und Arbeitgeber je zur Hälfte', 'Allein der Arbeitgeber', 'Der Staat'], correct: 2, explanation: 'Die Unfallversicherung (BG) wird allein vom Arbeitgeber finanziert.' },
    { q: 'Nach welchem Prinzip rechnet die PKV ab?', options: ['Sachleistungsprinzip', 'Kostenerstattungsprinzip', 'Solidaritätsprinzip', 'Äquivalenzprinzip über die KV'], correct: 1, explanation: 'Privatpatienten erhalten eine Rechnung und bekommen die Kosten erstattet (Kostenerstattungsprinzip).' },
    { q: 'Welche Säule der Sozialversicherung ist die jüngste (1995)?', options: ['Rentenversicherung', 'Arbeitslosenversicherung', 'Unfallversicherung', 'Pflegeversicherung'], correct: 3, explanation: 'Die Pflegeversicherung (SGB XI) wurde 1995 als fünfte Säule eingeführt.' }
  ],
  'lf01/schweigepflicht': [
    { q: 'In welchem Gesetz ist die Strafbarkeit bei Verletzung der Schweigepflicht geregelt?', options: ['§ 203 StGB', '§ 630a BGB', 'Art. 9 DSGVO', '§ 6 IfSG'], correct: 0, explanation: '§ 203 StGB stellt die Verletzung von Privatgeheimnissen unter Strafe, auch für MFA als Gehilfen.' },
    { q: 'Wie lange muss die Patientenakte aufbewahrt werden?', options: ['3 Jahre', '5 Jahre', '10 Jahre nach Abschluss der Behandlung', '30 Jahre'], correct: 2, explanation: 'Nach § 630f BGB 10 Jahre nach Abschluss der Behandlung.' },
    { q: 'Innerhalb welcher Frist muss eine Datenpanne der Aufsichtsbehörde gemeldet werden?', options: ['24 Stunden', '72 Stunden', '7 Tage', '1 Monat'], correct: 1, explanation: 'Nach der DSGVO innerhalb von 72 Stunden.' }
  ],
  'lf01/berufsbild': [
    { q: 'Wer trägt bei einer delegierten Leistung die Durchführungsverantwortung?', options: ['Die Ärztin/der Arzt', 'Die ausführende MFA', 'Die Kassenärztliche Vereinigung', 'Niemand'], correct: 1, explanation: 'Die Ärztin trägt die Anordnungs-, die MFA die Durchführungsverantwortung.' },
    { q: 'Welche Leistung ist NICHT delegierbar?', options: ['Blutentnahme', 'EKG schreiben', 'Aufklärung über einen Eingriff', 'Verbandwechsel'], correct: 2, explanation: 'Aufklärung, Diagnose und Therapieentscheidung sind ärztliche Kernleistungen.' },
    { q: 'Was bedeutet Übernahmeverschulden?', options: ['Man übernimmt eine Aufgabe, die man nicht sicher beherrscht', 'Die Ärztin delegiert an die falsche Person', 'Der Patient willigt nicht ein', 'Eine Leistung wird nicht abgerechnet'], correct: 0, explanation: 'Wer eine Aufgabe übernimmt, obwohl er sie nicht beherrscht, kann dafür haften.' }
  ],
  'lf01/leistungen-gkv': [
    { q: 'Wie hoch ist das Krankengeld?', options: ['100 % des Nettoentgelts', '70 % des Bruttoentgelts, höchstens 90 % des Nettoentgelts', '60 % des Bruttoentgelts', '50 % des Nettoentgelts'], correct: 1, explanation: 'Krankengeld: 70 % vom Brutto, aber nicht mehr als 90 % vom Netto.' },
    { q: 'Ab wann zahlt die Krankenkasse Krankengeld?', options: ['Ab dem 1. Krankheitstag', 'Nach 3 Tagen', 'Nach Ende der Entgeltfortzahlung (6 Wochen)', 'Nach 78 Wochen'], correct: 2, explanation: 'Die ersten 6 Wochen zahlt der Arbeitgeber, danach die Krankenkasse.' },
    { q: 'Wie viele Pflegegrade gibt es?', options: ['3', '4', '5', '6'], correct: 2, explanation: 'Der Medizinische Dienst ordnet einen von 5 Pflegegraden zu.' }
  ],
  // ---------------------------------------------------------------- LF 2
  'lf02/kommunikation': [
    { q: '„Ich warte schon seit einer Stunde!“ Welche Seite nach Schulz von Thun ist „Nehmt mich endlich dran!“?', options: ['Sachinhalt', 'Selbstoffenbarung', 'Beziehung', 'Appell'], correct: 3, explanation: 'Der Appell ist das, wozu der Sender den Empfänger veranlassen möchte.' },
    { q: 'Welche Frage ist eine offene Frage?', options: ['Haben Sie Fieber?', 'Wie geht es Ihnen damit?', 'Nehmen Sie Medikamente?', 'Sind Sie allergisch?'], correct: 1, explanation: 'Offene W-Fragen laden zum Erzählen ein; geschlossene erlauben nur Ja/Nein.' },
    { q: 'Was gehört zur paraverbalen Kommunikation?', options: ['Mimik', 'Gestik', 'Tonfall und Sprechtempo', 'Der Inhalt der Worte'], correct: 2, explanation: 'Paraverbal ist die Art des Sprechens: Lautstärke, Tempo, Tonfall.' }
  ],
  'lf02/aufnahme': [
    { q: 'Wie oft wird die eGK eingelesen?', options: ['Bei jedem Besuch', 'In jedem Quartal beim ersten Kontakt', 'Einmal im Jahr', 'Nur bei Neupatienten'], correct: 1, explanation: 'Die eGK wird in jedem Quartal beim ersten Arzt-Patienten-Kontakt eingelesen.' },
    { q: 'Was für ein Vertrag ist der Behandlungsvertrag?', options: ['Werkvertrag – die Praxis schuldet den Heilerfolg', 'Dienstvertrag – die Praxis schuldet fachgerechte Behandlung', 'Kaufvertrag', 'Mietvertrag'], correct: 1, explanation: 'Nach § 630a BGB ein Dienstvertrag: Behandlung nach Standard, aber kein Heilerfolg.' },
    { q: 'Ein 5-jähriges Kind ist …', options: ['voll geschäftsfähig', 'beschränkt geschäftsfähig', 'geschäftsunfähig', 'einsichtsfähig für jede Behandlung'], correct: 2, explanation: 'Unter 7 Jahren ist man geschäftsunfähig; die Eltern schließen den Vertrag.' }
  ],
  'lf02/formulare': [
    { q: 'Welches Muster ist der Überweisungsschein?', options: ['Muster 1', 'Muster 2', 'Muster 6', 'Muster 13'], correct: 2, explanation: 'Muster 6 = Überweisung, Muster 1 = AU, Muster 2 = Krankenhauseinweisung, Muster 13 = Heilmittel.' },
    { q: 'Welche Farbe hat das BtM-Rezept?', options: ['Rosa', 'Grün', 'Blau', 'Gelb'], correct: 3, explanation: 'Das BtM-Rezept ist gelb und dreiteilig.' },
    { q: 'Innerhalb welcher Frist muss ein BtM-Rezept in der Apotheke vorgelegt werden?', options: ['3 Tage', '7 Tage nach dem Ausstellungsdatum', '28 Tage', '3 Monate'], correct: 1, explanation: 'Innerhalb von 7 Tagen nach dem Ausstellungsdatum; der Ausstellungstag zählt nicht mit.' }
  ],
  'lf02/abrechnung': [
    { q: 'Wonach werden Leistungen für gesetzlich Versicherte abgerechnet?', options: ['GOÄ', 'EBM', 'GOZ', 'UV-GOÄ'], correct: 1, explanation: 'GKV: EBM. Privat und IGeL: GOÄ.' },
    { q: 'Was bedeutet das Zusatzkennzeichen „V“ bei einer ICD-10-Diagnose?', options: ['Gesichert', 'Verdacht', 'Zustand nach', 'Ausgeschlossen'], correct: 1, explanation: 'G = gesichert, V = Verdacht, A = ausgeschlossen, Z = Zustand nach.' },
    { q: 'Welcher Steigerungsfaktor ist bei persönlichen ärztlichen Leistungen der Regelhöchstsatz (Schwellenwert)?', options: ['1,15', '1,8', '2,3', '3,5'], correct: 2, explanation: 'Persönliche Leistungen: Schwellenwert 2,3, Höchstsatz 3,5. Darüber hinaus nur mit Begründung bzw. Vereinbarung.' }
  ],
  'lf02/gespraechssituationen': [
    { q: 'Was ist bei einer Beschwerde der erste Schritt?', options: ['Sofort rechtfertigen', 'Zuhören und ausreden lassen', 'Die Ärztin holen', 'Auf das QM verweisen'], correct: 1, explanation: 'Erst zuhören, dann Verständnis zeigen, klären, Lösung anbieten, bedanken und dokumentieren.' },
    { q: 'Wie sprichst du Menschen mit Demenz am besten an?', options: ['Von hinten, um sie nicht zu erschrecken', 'Mit vielen Informationen auf einmal', 'Von vorne, mit Blickkontakt und kurzen Sätzen', 'Indem du falsche Aussagen korrigierst'], correct: 2, explanation: 'Von vorne, mit Namen, kurze Sätze, eine Information nach der anderen, nicht diskutieren.' },
    { q: 'Wer teilt einem Patienten einen schlechten Befund mit?', options: ['Die MFA am Empfang', 'Immer die Ärztin/der Arzt', 'Das Labor', 'Die Krankenkasse'], correct: 1, explanation: 'Schlechte Befunde teilt immer die Ärztin/der Arzt mit.' }
  ],
  'lf02/ueberweisung': [
    { q: 'Welche Überweisungsart ist „Röntgen Thorax in 2 Ebenen“?', options: ['Auftragsleistung', 'Konsiliaruntersuchung', 'Mitbehandlung', 'Weiterbehandlung'], correct: 0, explanation: 'Eine genau definierte Leistung ist eine Auftragsleistung.' },
    { q: 'Welche Fachrichtung darf nur auf Überweisung tätig werden?', options: ['Augenheilkunde', 'Gynäkologie', 'Radiologie', 'Dermatologie'], correct: 2, explanation: 'Nur auf Überweisung: u. a. Labor, Radiologie, Nuklearmedizin, Pathologie.' },
    { q: 'Was ist ein Behandlungsfall?', options: ['Alle Leistungen eines Arztes im Jahr', 'Alle Leistungen bei einem Versicherten in einer Praxis im Quartal zulasten derselben Kasse', 'Das aktuelle und die drei folgenden Quartale', 'Jeder einzelne Besuch'], correct: 1, explanation: 'Behandlungsfall = Praxis + Quartal + Kasse. Der Krankheitsfall umfasst 4 Quartale.' }
  ],
  // ---------------------------------------------------------------- LF 3
  'lf03/mikrobiologie': [
    { q: 'Gegen welche Erreger wirken Antibiotika NICHT?', options: ['Staphylokokken', 'Streptokokken', 'Viren', 'E. coli'], correct: 2, explanation: 'Viren haben keinen eigenen Stoffwechsel; Antibiotika wirken nur gegen Bakterien.' },
    { q: 'Was ist der häufigste Übertragungsweg in der Praxis?', options: ['Aerogen', 'Die Hände (Kontaktinfektion)', 'Vektoren', 'Trinkwasser'], correct: 1, explanation: 'Hände sind der häufigste Übertragungsweg – darum ist Händedesinfektion so wichtig.' },
    { q: 'Wie heißt die Zeit zwischen Ansteckung und ersten Symptomen?', options: ['Prodromalstadium', 'Inkubationszeit', 'Virulenz', 'Latenz der Kolonisation'], correct: 1, explanation: 'Inkubationszeit → Prodromalstadium → Krankheitsausbruch.' }
  ],
  'lf03/haendehygiene': [
    { q: 'Wie lange ist die übliche Einwirkzeit bei der hygienischen Händedesinfektion?', options: ['10 Sekunden', '30 Sekunden', '3 Minuten', '5 Minuten'], correct: 1, explanation: 'Meist 30 Sekunden, Herstellerangabe beachten; die Hände bleiben die ganze Zeit feucht.' },
    { q: 'Wann sind die Hände zusätzlich zu waschen?', options: ['Vor jeder Injektion', 'Bei sichtbarer Verschmutzung und nach Kontakt mit Sporenbildnern', 'Nach jedem Patientenkontakt', 'Nie, Desinfektion reicht immer'], correct: 1, explanation: 'Alkohol tötet keine Sporen (z. B. C. difficile); sichtbarer Schmutz muss abgewaschen werden.' },
    { q: 'Welche Aussage zu Handschuhen stimmt?', options: ['Handschuhe ersetzen die Händedesinfektion', 'Vor dem Anziehen und nach dem Ausziehen wird desinfiziert', 'Handschuhe nur bei Infektionspatienten', 'Handschuhe werden zwischen Patienten nur desinfiziert'], correct: 1, explanation: 'Handschuhe ersetzen nicht die Händedesinfektion – davor und danach desinfizieren.' }
  ],
  'lf03/desinfektion': [
    { q: 'Was unterscheidet Sterilisation von Desinfektion?', options: ['Sterilisation tötet auch Sporen ab', 'Desinfektion ist gründlicher', 'Sterilisation entfernt nur Schmutz', 'Kein Unterschied'], correct: 0, explanation: 'Sterilisation tötet alle Mikroorganismen einschließlich Sporen ab.' },
    { q: 'Welches Wirkungsspektrum braucht ein Flächendesinfektionsmittel gegen Noroviren mindestens?', options: ['Bakterizid', 'Begrenzt viruzid', 'Begrenzt viruzid PLUS', 'Fungizid'], correct: 2, explanation: 'Begrenzt viruzid wirkt nur gegen behüllte Viren; PLUS erfasst zusätzlich Noro-, Rota- und Adenoviren.' },
    { q: 'Zu welcher Klasse gehört ein Skalpell?', options: ['Unkritisch', 'Semikritisch', 'Kritisch', 'Nicht eingeteilt'], correct: 2, explanation: 'Kritisch: durchdringt Haut/Schleimhaut – Reinigung, Desinfektion und Sterilisation.' }
  ],
  'lf03/arbeitsschutz': [
    { q: 'Was ist „Recapping“ und warum ist es verboten?', options: ['Kanüle zurück in die Schutzkappe stecken – Stichgefahr', 'Abwurfbehälter überfüllen', 'Handschuhe doppelt tragen', 'Desinfektionsmittel mischen'], correct: 0, explanation: 'Benutzte Kanülen nie zurück in die Kappe stecken: hohes Risiko für Stichverletzungen.' },
    { q: 'Was tust du direkt nach einer Nadelstichverletzung zuerst?', options: ['Wunde fest ausquetschen', 'Blutfluss fördern und dann intensiv antiseptisch behandeln', 'Sofort ein Pflaster kleben', 'Erst am Ende des Tages melden'], correct: 1, explanation: 'Bluten lassen (mind. 1 Minute), Antiseptik, Ärztin informieren, D-Arzt und Verbandbuch.' },
    { q: 'Innerhalb welcher Frist muss eine Meldung nach dem IfSG beim Gesundheitsamt sein?', options: ['Sofort, spätestens 24 Stunden', '72 Stunden', '1 Woche', 'Bis Quartalsende'], correct: 0, explanation: 'Namentliche Meldung spätestens 24 Stunden nach Kenntnis.' }
  ],
  'lf03/infektionskrankheiten': [
    { q: 'Wie lange soll Personal nach einer Norovirus-Erkrankung nicht arbeiten?', options: ['Bis das Fieber weg ist', 'Bis 48 Stunden nach Symptomende', '1 Woche', 'Gar nicht, mit Maske ist es erlaubt'], correct: 1, explanation: 'Erkranktes Personal bleibt bis 48 Stunden nach Symptomende zu Hause.' },
    { q: 'Ab welchem Anti-HBs-Wert gilt die Hepatitis-B-Impfung als erfolgreich?', options: ['≥ 10 IE/l', '≥ 50 IE/l', '≥ 100 IE/l', '≥ 1000 IE/l'], correct: 2, explanation: 'Erfolgskontrolle: Anti-HBs ≥ 100 IE/l.' },
    { q: 'Was bedeutet Kolonisation bei MRSA?', options: ['Der Patient ist schwer krank', 'Der Keim ist vorhanden, macht aber nicht krank', 'Der Keim ist ausgerottet', 'Der Keim ist gegen nichts resistent'], correct: 1, explanation: 'Besiedlung ohne Krankheitszeichen = Kolonisation; mit Symptomen = Infektion.' }
  ],
  'lf03/injektionshygiene': [
    { q: 'Was gilt nach der Hautantiseptik vor einer Injektion?', options: ['Die Stelle nochmals ertasten', 'Die Stelle nicht mehr berühren', 'Trockenreiben', 'Sofort einstechen, ohne Einwirkzeit'], correct: 1, explanation: 'Einwirkzeit abwarten, dann nicht mehr nachtasten (nur mit sterilem Handschuh oder erneuter Antiseptik).' },
    { q: 'Was muss auf einem angebrochenen Mehrdosisbehältnis stehen?', options: ['Name der Patientin', 'Anbruchdatum und Uhrzeit', 'Nur die Chargennummer', 'Nichts'], correct: 1, explanation: 'Mehrdosisbehältnisse werden mit Anbruchdatum und Uhrzeit beschriftet.' },
    { q: 'Wo dürfen Lebensmittel in der Praxis aufbewahrt werden?', options: ['Im Medikamentenkühlschrank', 'Im Labor', 'Nur im Sozialraum', 'Am Empfang'], correct: 2, explanation: 'Nach TRBA 250 keine Lebensmittel in Arbeitsbereichen mit Infektionsgefahr; nie im Medikamentenkühlschrank.' }
  ],
  // ---------------------------------------------------------------- LF 4
  'lf04/skelett': [
    { q: 'Wie viele Wirbel hat die Halswirbelsäule?', options: ['5', '7', '12', '4'], correct: 1, explanation: 'HWS 7, BWS 12, LWS 5 Wirbel.' },
    { q: 'Welches Gelenk ist ein Kugelgelenk?', options: ['Ellenbogen', 'Hüftgelenk', 'Daumensattelgelenk', 'Fingerendgelenk'], correct: 1, explanation: 'Schulter- und Hüftgelenk sind Kugelgelenke mit 3 Bewegungsachsen.' },
    { q: 'Wie heißt die Krümmung der Brustwirbelsäule nach hinten?', options: ['Lordose', 'Skoliose', 'Kyphose', 'Prolaps'], correct: 2, explanation: 'HWS und LWS: Lordose, BWS: Kyphose.' }
  ],
  'lf04/muskeln': [
    { q: 'Welche Muskulatur arbeitet unwillkürlich und ist quergestreift?', options: ['Skelettmuskulatur', 'Glatte Muskulatur', 'Herzmuskulatur', 'Darmmuskulatur'], correct: 2, explanation: 'Herzmuskulatur ist quergestreift, aber unwillkürlich gesteuert.' },
    { q: 'Was bedeutet Abduktion?', options: ['Beugen', 'Abspreizen vom Körper', 'Heranführen', 'Einwärtsdrehen'], correct: 1, explanation: 'Abduktion = abspreizen, Adduktion = heranführen.' },
    { q: 'Welcher Muskel ist der Injektionsort bei Säuglingen?', options: ['M. deltoideus', 'M. gluteus maximus', 'M. vastus lateralis', 'M. biceps'], correct: 2, explanation: 'Bei Säuglingen wird in den M. vastus lateralis (Oberschenkel außen) injiziert.' }
  ],
  'lf04/erkrankungen': [
    { q: 'Was ist ein sicheres Frakturzeichen?', options: ['Schmerz', 'Schwellung', 'Abnorme Beweglichkeit', 'Hämatom'], correct: 2, explanation: 'Sicher: Fehlstellung, abnorme Beweglichkeit, Krepitation, sichtbare Knochenteile.' },
    { q: 'Wofür steht das E in der PECH-Regel?', options: ['Erste Hilfe', 'Eis', 'Elevation', 'Entlastung'], correct: 1, explanation: 'Pause, Eis, Compression, Hochlagern.' },
    { q: 'Welches Warnzeichen macht einen Bandscheibenvorfall zum Notfall?', options: ['Rückenschmerzen beim Bücken', 'Blasen- und Mastdarmstörungen', 'Verspannung im Nacken', 'Schmerz bei Wetterwechsel'], correct: 1, explanation: 'Lähmungen und Blasen-/Mastdarmstörungen sind Notfälle.' }
  ],
  'lf04/diagnostik': [
    { q: 'Welches bildgebende Verfahren arbeitet OHNE ionisierende Strahlung?', options: ['Röntgen', 'CT', 'MRT', 'Szintigrafie'], correct: 2, explanation: 'MRT (Magnetfeld) und Sonografie (Schall) kommen ohne ionisierende Strahlung aus.' },
    { q: 'Wer stellt die rechtfertigende Indikation beim Röntgen?', options: ['Die MFA', 'Die Ärztin/der Arzt mit Fachkunde', 'Die Patientin', 'Die Krankenkasse'], correct: 1, explanation: 'Die rechtfertigende Indikation stellt immer die Ärztin/der Arzt mit Fachkunde.' },
    { q: 'Welche Injektion wirkt am schnellsten?', options: ['i.c.', 's.c.', 'i.m.', 'i.v.'], correct: 3, explanation: 'Intravenös wirkt sofort, s.c. langsam, i.m. mittel.' }
  ],
  'lf04/heilmittel': [
    { q: 'Welches ist ein Hilfsmittel (kein Heilmittel)?', options: ['Physiotherapie', 'Logopädie', 'Rollator', 'Ergotherapie'], correct: 2, explanation: 'Hilfsmittel sind Gegenstände, Heilmittel sind Dienstleistungen von Therapeuten.' },
    { q: 'Auf welchem Muster werden Heilmittel verordnet?', options: ['Muster 6', 'Muster 13', 'Muster 16', 'Muster 1'], correct: 1, explanation: 'Heilmittelverordnung = Muster 13.' },
    { q: 'Wer ist bei Erwerbstätigen meist Kostenträger der medizinischen Reha?', options: ['Krankenkasse', 'Rentenversicherung', 'Pflegekasse', 'Arbeitgeber'], correct: 1, explanation: '„Reha vor Rente“: Bei Erwerbstätigen zahlt meist die Rentenversicherung.' }
  ],
  'lf04/injektionstechnik': [
    { q: 'Welcher i.m.-Injektionsort eignet sich für größere Volumina?', options: ['M. deltoideus', 'Ventrogluteal nach von Hochstetter', 'Unterarm', 'Bauchdecke'], correct: 1, explanation: 'Ventrogluteal ist sicher für größere Volumina; der Deltamuskel nur bis ca. 2 ml.' },
    { q: 'Wie weit vom Nabel entfernt soll eine s.c.-Injektion am Bauch mindestens sein?', options: ['1 cm', 'ca. 5 cm', '15 cm', 'Direkt am Nabel'], correct: 1, explanation: 'Nicht im Umkreis von ca. 5 cm um den Nabel injizieren.' },
    { q: 'Was wird bei einer Impfung zusätzlich dokumentiert?', options: ['Die Chargennummer', 'Die Blutgruppe', 'Der Arbeitgeber', 'Die Körpergröße'], correct: 0, explanation: 'Bei Impfstoffen und biologischen Präparaten wird die Chargennummer dokumentiert.' }
  ]
});
Object.assign(window.MFA_KURZ, {
  // ---------------------------------------------------------------- LF 5
  'lf05/herz-kreislauf': [
    { q: 'Welche Herzklappe liegt zwischen linkem Vorhof und linker Kammer?', options: ['Trikuspidalklappe', 'Mitralklappe', 'Aortenklappe', 'Pulmonalklappe'], correct: 1, explanation: 'Links: Mitralklappe (Segelklappe). Rechts: Trikuspidalklappe.' },
    { q: 'Welcher Puls gilt beim Erwachsenen in Ruhe als Tachykardie?', options: ['Unter 60/min', '60–100/min', 'Über 100/min', 'Genau 80/min'], correct: 2, explanation: 'Normal 60–100/min; darunter Bradykardie, darüber Tachykardie.' },
    { q: 'Was markiert bei der Blutdruckmessung den systolischen Wert?', options: ['Das Verschwinden der Töne', 'Der erste hörbare Ton', 'Der lauteste Ton', 'Der Puls am Handgelenk nach dem Ablassen'], correct: 1, explanation: 'Erster Korotkow-Ton = systolisch, Verschwinden der Töne = diastolisch.' }
  ],
  'lf05/rettungskette': [
    { q: 'Welche Nummer hat der ärztliche Bereitschaftsdienst?', options: ['110', '112', '116 117', '19 222'], correct: 2, explanation: '116 117 für dringende, aber nicht lebensbedrohliche Fälle; 112 bei Lebensgefahr.' },
    { q: 'Wie lange prüfst du bei einer bewusstlosen Person höchstens die Atmung?', options: ['5 Sekunden', '10 Sekunden', '30 Sekunden', '1 Minute'], correct: 1, explanation: 'Höchstens 10 Sekunden sehen, hören, fühlen.' },
    { q: 'Bewusstlos mit Schnappatmung – was tust du?', options: ['Stabile Seitenlage', 'Schocklage', 'Herz-Lungen-Wiederbelebung', 'Abwarten und beobachten'], correct: 2, explanation: 'Schnappatmung ist keine normale Atmung → sofort Reanimation.' }
  ],
  'lf05/reanimation': [
    { q: 'Wie tief drückst du bei der Herzdruckmassage eines Erwachsenen?', options: ['2–3 cm', '5–6 cm', '8–10 cm', 'So tief wie möglich'], correct: 1, explanation: '5–6 cm tief, 100–120 pro Minute, Brustkorb vollständig entlasten.' },
    { q: 'Welches Verhältnis gilt beim Erwachsenen?', options: ['15 : 2', '30 : 2', '5 : 1', '30 : 5'], correct: 1, explanation: 'Erwachsene 30 : 2. Kinder (professionelle Helfer): 5 initiale Beatmungen, dann 15 : 2.' },
    { q: 'Was tust du, während der AED den Rhythmus analysiert?', options: ['Weiter drücken', 'Beatmen', 'Den Patienten nicht berühren', 'Elektroden wechseln'], correct: 2, explanation: 'Während Analyse und Schock darf niemand den Patienten berühren.' }
  ],
  'lf05/notfaelle': [
    { q: 'Wie lagerst du einen Patienten mit Atemnot?', options: ['Schocklage', 'Oberkörperhochlage', 'Flach auf dem Rücken', 'Bauchlage'], correct: 1, explanation: 'Oberkörper hoch bei Atemnot, Herzinfarkt, Herzinsuffizienz und Schlaganfall.' },
    { q: 'Puls 120, systolischer Blutdruck 100 mmHg – wie hoch ist der Schockindex?', options: ['0,8', '1,0', '1,2', '2,2'], correct: 2, explanation: 'Schockindex = Puls ÷ systolischer RR = 120 ÷ 100 = 1,2 → drohender Schock.' },
    { q: 'Was tust du bei einem Krampfanfall NICHT?', options: ['Vor Verletzungen schützen', 'Die Zeit messen', 'Etwas zwischen die Zähne schieben', 'Danach in Seitenlage bringen'], correct: 2, explanation: 'Nichts zwischen die Zähne und nicht festhalten.' }
  ],
  'lf05/ekg': [
    { q: 'Welche Farbe hat die Elektrode am linken Arm?', options: ['Rot', 'Gelb', 'Grün', 'Schwarz'], correct: 1, explanation: 'Ampel: rechter Arm rot, linker Arm gelb, linkes Bein grün, rechtes Bein schwarz.' },
    { q: 'Wo liegt V1?', options: ['4. ICR rechts neben dem Brustbein', '4. ICR links neben dem Brustbein', '5. ICR links in der Medioklavikularlinie', 'Mittlere Axillarlinie'], correct: 0, explanation: 'V1 4. ICR rechts, V2 4. ICR links parasternal, V4 5. ICR links medioklavikulär.' },
    { q: 'Was zeigt der QRS-Komplex?', options: ['Erregung der Vorhöfe', 'Erregung der Kammern', 'Erregungsrückbildung', 'Überleitung zu den Kammern'], correct: 1, explanation: 'P = Vorhöfe, PQ = Überleitung, QRS = Kammererregung, ST/T = Rückbildung.' }
  ],
  'lf05/erkrankungen-herz-lunge': [
    { q: 'Ab welchem Praxiswert spricht man von Hypertonie Grad 1?', options: ['130/85 mmHg', '140/90 mmHg', '160/100 mmHg', '180/110 mmHg'], correct: 1, explanation: 'Grad 1 ab 140/90, Grad 2 ab 160/100, Grad 3 ab 180/110 mmHg.' },
    { q: 'Was ist typisch für eine Rechtsherzinsuffizienz?', options: ['Beinödeme und Nykturie', 'Plötzlicher Brustschmerz', 'Hängender Mundwinkel', 'Giemen'], correct: 0, explanation: 'Rechtsherz: Ödeme, Gewichtszunahme, Nykturie. Linksherz: Atemnot, Husten.' },
    { q: 'Welche Aussage passt zur COPD?', options: ['Beginn meist in der Kindheit', 'Atemnot vollständig reversibel', 'Hauptursache Rauchen, fortschreitender Verlauf', 'Immer allergisch bedingt'], correct: 2, explanation: 'COPD: meist ab 40, Rauchen, nicht vollständig reversibel – „AHA“: Auswurf, Husten, Atemnot.' }
  ],
  // ---------------------------------------------------------------- LF 6
  'lf06/beschaffung': [
    { q: 'Was ist rechtlich KEIN Angebot?', options: ['Ein schriftliches Angebot eines Lieferers', 'Ein Katalog', 'Ein telefonisches Angebot', 'Ein Angebot per E-Mail an die Praxis'], correct: 1, explanation: 'Kataloge, Werbung und Preislisten sind nur eine Aufforderung zur Abgabe eines Angebots.' },
    { q: 'Welche Reihenfolge stimmt bei der Bezugskalkulation?', options: ['Listenpreis – Skonto – Rabatt + Bezugskosten', 'Listenpreis – Rabatt – Skonto + Bezugskosten', 'Listenpreis + Bezugskosten – Rabatt – Skonto', 'Listenpreis – Bezugskosten – Rabatt'], correct: 1, explanation: 'Erst Rabatt (→ Zieleinkaufspreis), dann Skonto (→ Bareinkaufspreis), dann Bezugskosten (→ Bezugspreis).' },
    { q: 'Was bewirkt die Klausel „freibleibend“?', options: ['Das Angebot ist unverbindlich', 'Die Lieferung ist kostenlos', 'Die Ware ist versichert', 'Es gibt Skonto'], correct: 0, explanation: 'Freizeichnungsklauseln wie „freibleibend“ machen das Angebot unverbindlich.' }
  ],
  'lf06/kaufvertrag': [
    { q: 'Welches Recht hat der Käufer bei mangelhafter Ware vorrangig?', options: ['Sofortiger Rücktritt', 'Nacherfüllung', 'Schadensersatz', 'Minderung'], correct: 1, explanation: 'Zuerst Nacherfüllung (Reparatur oder Ersatz); erst wenn diese fehlschlägt, Rücktritt oder Minderung.' },
    { q: 'Wann verjährt eine Privatrechnung vom 10.05.2025?', options: ['10.05.2028', '31.12.2027', '31.12.2028', '31.12.2025'], correct: 2, explanation: '3 Jahre ab Ende des Jahres, in dem der Anspruch entstand: 31.12.2025 + 3 Jahre.' },
    { q: 'Wie lange ist die gesetzliche Gewährleistungsfrist?', options: ['6 Monate', '1 Jahr', '2 Jahre', '3 Jahre'], correct: 2, explanation: 'Die gesetzliche Gewährleistung beträgt 2 Jahre.' }
  ],
  'lf06/lager': [
    { q: 'Tagesverbrauch 4, Lieferzeit 5 Tage, Mindestbestand 10 – wie hoch ist der Meldebestand?', options: ['19', '20', '30', '40'], correct: 2, explanation: 'Meldebestand = 4 × 5 + 10 = 30.' },
    { q: 'Bei welcher Temperatur werden Impfstoffe gelagert?', options: ['−18 °C', '0 bis +2 °C', '+2 bis +8 °C', 'Raumtemperatur'], correct: 2, explanation: 'Kühlpflichtige Arzneimittel und Impfstoffe bei +2 bis +8 °C, nicht in der Tür.' },
    { q: 'Was bedeutet FEFO?', options: ['First expired, first out', 'First entered, first ordered', 'Fast entry, fast output', 'Free entry, free out'], correct: 0, explanation: 'Was zuerst verfällt, wird zuerst verbraucht.' }
  ],
  'lf06/medizinprodukte': [
    { q: 'Was bedeutet eine durchgestrichene 2 auf der Verpackung?', options: ['Zweimal verwendbar', 'Nicht wiederverwenden', 'Haltbar 2 Jahre', 'Zwei Stück pro Packung'], correct: 1, explanation: 'Durchgestrichene 2 = Einmalprodukt.' },
    { q: 'Wie oft sind sicherheitstechnische Kontrollen ohne Herstellerangabe spätestens fällig?', options: ['Jährlich', 'Alle 2 Jahre', 'Alle 5 Jahre', 'Nie'], correct: 1, explanation: 'STK nach Herstellerangabe, sonst spätestens alle 2 Jahre.' },
    { q: 'Wem werden Vorkommnisse mit Medizinprodukten gemeldet?', options: ['Dem Gesundheitsamt', 'Dem BfArM', 'Der Krankenkasse', 'Der Polizei'], correct: 1, explanation: 'Fehlfunktionen mit Gefährdung werden dem BfArM gemeldet.' }
  ],
  'lf06/arzneimittel': [
    { q: 'Was bedeutet ein gesetztes Aut-idem-Kreuz?', options: ['Die Apotheke muss das günstigste Präparat abgeben', 'Der Austausch gegen ein anderes Präparat ist ausgeschlossen', 'Das Rezept ist ungültig', 'Der Patient zahlt keine Zuzahlung'], correct: 1, explanation: 'Mit Kreuz darf die Apotheke nicht gegen ein wirkstoffgleiches Präparat austauschen.' },
    { q: 'Was darf man mit Retardtabletten NICHT tun?', options: ['Mit Wasser einnehmen', 'Teilen oder zermörsern', 'Zum Essen einnehmen', 'Im Schrank lagern'], correct: 1, explanation: 'Die verzögerte Freisetzung geht beim Teilen oder Zermörsern verloren.' },
    { q: 'Welcher Applikationsweg ist parenteral?', options: ['Oral', 'Rektal', 'Sublingual', 'Subkutan'], correct: 3, explanation: 'Parenteral = unter Umgehung des Darms (i.v., i.m., s.c., i.c.).' }
  ],
  'lf06/zahlungsverkehr': [
    { q: 'Wie lange kann einer SEPA-Basis-Lastschrift ohne Begründung widersprochen werden?', options: ['2 Wochen', '30 Tage', '8 Wochen', '13 Monate'], correct: 2, explanation: 'Innerhalb von 8 Wochen ohne Begründung.' },
    { q: 'Ab welchem Betrag muss einer GOÄ-Rechnung für eine Auslage ein Beleg beigefügt werden?', options: ['Über 10 €', 'Über 25,56 €', 'Über 50 €', 'Immer'], correct: 1, explanation: 'Übersteigt eine Auslage 25,56 €, ist ein Beleg beizufügen.' },
    { q: 'Was darf ein Mahnschreiben auf keinen Fall für Dritte erkennbar machen?', options: ['Den Rechnungsbetrag', 'Die Diagnose', 'Das Rechnungsdatum', 'Die Zahlungsfrist'], correct: 1, explanation: 'Auch beim Mahnen gilt die Schweigepflicht.' }
  ],
  // ---------------------------------------------------------------- LF 7
  'lf07/termine': [
    { q: 'In welches Feld der Eisenhower-Matrix gehört „wichtig, aber nicht dringend“?', options: ['A: sofort erledigen', 'B: terminieren', 'C: delegieren', 'D: Papierkorb'], correct: 1, explanation: 'Wichtig und nicht dringend → planen und terminieren.' },
    { q: 'Wann legst du Nüchtern-Termine?', options: ['Früh morgens', 'Mittags', 'Am späten Nachmittag', 'Egal'], correct: 0, explanation: 'Nüchtern-Blutentnahme und Oberbauch-Sonografie früh morgens.' },
    { q: 'Was ist ein Nachteil des reinen Bestellsystems?', options: ['Lange Wartezeiten', 'Ausfälle durch nicht erschienene Patienten', 'Volles Wartezimmer', 'Keine Planbarkeit'], correct: 1, explanation: 'Das Bestellsystem ist planbar, aber weniger flexibel; Ausfälle reißen Lücken.' }
  ],
  'lf07/team': [
    { q: 'In welcher Teamphase gibt es Konflikte und Machtkämpfe?', options: ['Forming', 'Storming', 'Norming', 'Performing'], correct: 1, explanation: 'Storming: Rollen werden ausgehandelt, Konflikte entstehen.' },
    { q: 'Wie wird gutes Feedback gegeben?', options: ['Wertend und allgemein', 'Zeitnah, konkret und beschreibend', 'Vor dem ganzen Team', 'Erst nach Monaten'], correct: 1, explanation: 'Zeitnah, konkret, beschreibend, in Ich-Botschaften, mit Verbesserungsvorschlag.' },
    { q: 'Bei welcher Konfliktlösung gewinnen beide Seiten?', options: ['Kompromiss', 'Durchsetzung', 'Win-win (Konsens)', 'Flucht'], correct: 2, explanation: 'Beim Konsens gewinnen beide; beim Kompromiss geben beide nach.' }
  ],
  'lf07/qm': [
    { q: 'Wofür steht das C im PDCA-Zyklus?', options: ['Change', 'Check', 'Control', 'Create'], correct: 1, explanation: 'Plan – Do – Check – Act.' },
    { q: 'Zu welcher Qualitätsdimension gehört die Qualifikation des Personals?', options: ['Strukturqualität', 'Prozessqualität', 'Ergebnisqualität', 'Servicequalität'], correct: 0, explanation: 'Struktur: Räume, Geräte, Personal. Prozess: Abläufe. Ergebnis: Behandlungserfolg.' },
    { q: 'Ist eine QM-Zertifizierung für Vertragsarztpraxen Pflicht?', options: ['Ja, nach ISO 9001', 'Ja, nach QEP', 'Nein, QM ist Pflicht, die Zertifizierung freiwillig', 'Nein, QM ist ganz freiwillig'], correct: 2, explanation: 'QM einzuführen ist nach der G-BA-Richtlinie Pflicht; die Zertifizierung ist freiwillig.' }
  ],
  'lf07/arbeitsschutz': [
    { q: 'Was steht im STOP-Prinzip an erster Stelle?', options: ['Persönliche Schutzausrüstung', 'Organisatorische Maßnahmen', 'Substitution', 'Technische Maßnahmen'], correct: 2, explanation: 'Substitution vor Technik vor Organisation vor PSA.' },
    { q: 'Wie lang muss die Ruhezeit zwischen zwei Arbeitstagen mindestens sein?', options: ['8 Stunden', '10 Stunden', '11 Stunden', '12 Stunden'], correct: 2, explanation: 'Nach dem Arbeitszeitgesetz mindestens 11 Stunden.' },
    { q: 'Wie lange gilt die Mutterschutzfrist nach einer normalen Entbindung?', options: ['6 Wochen', '8 Wochen', '12 Wochen', '4 Monate'], correct: 1, explanation: '6 Wochen vor und 8 Wochen nach der Entbindung (Früh-/Mehrlingsgeburt 12 Wochen).' }
  ],
  'lf07/praxiskommunikation': [
    { q: 'Was gehört in die Meldeformel am Telefon?', options: ['Nur „Hallo?“', 'Praxisname, eigener Name, Gruß', 'Nur der eigene Vorname', 'Die Sprechzeiten'], correct: 1, explanation: 'Zum Beispiel: „Praxis Dr. Weber, Sie sprechen mit Frau Kaya, guten Morgen.“' },
    { q: 'Wie werden Arztbriefe heute sicher elektronisch übermittelt?', options: ['Normale E-Mail', 'KIM', 'Messenger-App', 'SMS'], correct: 1, explanation: 'KIM (Kommunikation im Medizinwesen) ist sicher und verschlüsselt.' },
    { q: 'Wann dürfen Befunde in die Patientenakte eingepflegt werden?', options: ['Sofort nach Posteingang', 'Erst nach Sichtung durch die Ärztin/den Arzt', 'Nach Rücksprache mit dem Patienten', 'Am Quartalsende'], correct: 1, explanation: 'Befunde erst der Ärztin vorlegen; nach Sichtung (Kürzel) einpflegen.' }
  ],
  'lf07/it-sicherheit': [
    { q: 'Was ist Phishing?', options: ['Ein Virenschutzprogramm', 'Gefälschte E-Mails, die zur Eingabe von Passwörtern verleiten', 'Eine Datensicherung', 'Ein Update'], correct: 1, explanation: 'Phishing-Mails locken auf gefälschte Seiten oder zu schädlichen Anhängen.' },
    { q: 'Was besagt die 3-2-1-Regel beim Backup?', options: ['3 Passwörter, 2 Nutzer, 1 Admin', '3 Kopien, 2 Speichermedien, 1 Kopie außer Haus', '3 Tage, 2 Wochen, 1 Monat', '3 Rechner, 2 Server, 1 Cloud'], correct: 1, explanation: '3 Kopien, 2 verschiedene Medien, 1 Kopie außer Haus.' },
    { q: 'Ein unbekannter USB-Stick liegt im Wartezimmer. Was tust du?', options: ['Am Praxisrechner prüfen, wem er gehört', 'Nicht anschließen und der Praxisleitung geben', 'Formatieren und behalten', 'Am Patienten-WLAN testen'], correct: 1, explanation: 'Keine fremden USB-Sticks an Praxisrechnern – Gefahr von Schadsoftware.' }
  ],
  // ---------------------------------------------------------------- LF 8
  'lf08/niere': [
    { q: 'Wie heißt die kleinste Funktionseinheit der Niere?', options: ['Glomerulus', 'Nephron', 'Ureter', 'Nierenbecken'], correct: 1, explanation: 'Das Nephron besteht aus Nierenkörperchen (Glomerulus + Bowman-Kapsel) und Tubulussystem.' },
    { q: 'Wie viel Endharn bildet ein Erwachsener etwa pro Tag?', options: ['0,5 Liter', '1,5 Liter', '5 Liter', '180 Liter'], correct: 1, explanation: 'Ca. 180 l Primärharn, nach Rückresorption ca. 1,5 l Endharn.' },
    { q: 'Welches Hormon bildet die Niere für die Blutbildung?', options: ['Insulin', 'Erythropoetin', 'Adrenalin', 'TSH'], correct: 1, explanation: 'Erythropoetin (EPO) regt die Bildung roter Blutkörperchen an.' }
  ],
  'lf08/urin': [
    { q: 'Welcher Urin ist der Standard in der Praxis?', options: ['Sammelurin', 'Mittelstrahlurin', 'Katheterurin', 'Erste Portion'], correct: 1, explanation: 'Erste Portion verwerfen, mittlere auffangen.' },
    { q: 'Ein positiver Nitrit-Test weist hin auf …', options: ['Diabetes', 'Bakterien (z. B. E. coli)', 'Nierensteine', 'Lebererkrankung'], correct: 1, explanation: 'Bestimmte Bakterien wandeln Nitrat in Nitrit um.' },
    { q: 'Was bedeutet Pollakisurie?', options: ['Nächtliches Wasserlassen', 'Häufiges Wasserlassen kleiner Mengen', 'Blut im Urin', 'Keine Harnbildung'], correct: 1, explanation: 'Nykturie = nachts, Hämaturie = Blut, Anurie = unter 100 ml/Tag.' }
  ],
  'lf08/erkrankungen': [
    { q: 'Welche Zeichen sprechen für eine Pyelonephritis statt einer einfachen Zystitis?', options: ['Brennen beim Wasserlassen', 'Fieber und Flankenschmerz', 'Häufiger Harndrang', 'Trüber Urin'], correct: 1, explanation: 'Fieber, Flanken- und Klopfschmerz über dem Nierenlager deuten auf eine Nierenbeckenentzündung.' },
    { q: 'Wo hängt der Urinbeutel bei einem Blasenkatheter?', options: ['Oberhalb der Blase', 'Auf Blasenhöhe', 'Immer unterhalb des Blasenniveaus', 'Egal'], correct: 2, explanation: 'Unterhalb des Blasenniveaus, um Rückfluss zu verhindern.' },
    { q: 'Was sind die Hauptursachen einer chronischen Niereninsuffizienz?', options: ['Diabetes und Bluthochdruck', 'Harnwegsinfekte', 'Zu viel Trinken', 'Prostatavergrößerung'], correct: 0, explanation: 'Vor allem Diabetes mellitus und arterielle Hypertonie.' }
  ],
  'lf08/genital': [
    { q: 'Welches Hormon weist ein Schwangerschaftstest nach?', options: ['LH', 'FSH', 'hCG', 'Progesteron'], correct: 2, explanation: 'Der Test weist hCG im Urin oder Blut nach.' },
    { q: 'Letzte Regel am 10.03.2026 – wann ist der Entbindungstermin nach Naegele?', options: ['17.12.2026', '10.12.2026', '03.12.2026', '17.01.2027'], correct: 0, explanation: '+7 Tage → 17.03., −3 Monate → 17.12., +1 Jahr → 17.12.2026.' },
    { q: 'Wodurch wird der Eisprung ausgelöst?', options: ['Progesteronabfall', 'LH-Anstieg', 'Östrogenabfall', 'hCG'], correct: 1, explanation: 'Der Eisprung um den 14. Zyklustag wird durch einen LH-Anstieg ausgelöst.' }
  ],
  'lf08/verhuetung': [
    { q: 'Was gibt der Pearl-Index an?', options: ['Den Preis der Methode', 'Schwangerschaften bei 100 Frauen in einem Jahr', 'Die Zahl der Nebenwirkungen', 'Das Thromboserisiko'], correct: 1, explanation: 'Je niedriger der Pearl-Index, desto sicherer die Methode.' },
    { q: 'Bis wie viele Stunden nach dem Verkehr wirkt Ulipristalacetat als „Pille danach“?', options: ['24 Stunden', '48 Stunden', '72 Stunden', '120 Stunden'], correct: 3, explanation: 'Levonorgestrel bis 72 Std., Ulipristalacetat bis 120 Std. – je früher, desto besser.' },
    { q: 'Bis zu welchem Alter zahlt die GKV verschreibungspflichtige Verhütungsmittel?', options: ['Bis 18', 'Bis zum vollendeten 22. Lebensjahr', 'Bis 25', 'Immer'], correct: 1, explanation: 'Bis zum vollendeten 22. Lebensjahr, ab 18 mit Zuzahlung.' }
  ],
  'lf08/hormone': [
    { q: 'Wie verhält sich TSH bei einer Schilddrüsenüberfunktion?', options: ['TSH steigt', 'TSH sinkt', 'TSH bleibt gleich', 'TSH ist nicht messbar wichtig'], correct: 1, explanation: 'Negative Rückkopplung: viel Schilddrüsenhormon → TSH niedrig.' },
    { q: 'Welches Hormon senkt den Blutzucker?', options: ['Glukagon', 'Cortisol', 'Insulin', 'Adrenalin'], correct: 2, explanation: 'Insulin senkt, Glukagon, Cortisol und Adrenalin erhöhen den Blutzucker.' },
    { q: 'Wie wird L-Thyroxin eingenommen?', options: ['Abends zum Essen', 'Morgens nüchtern, ca. 30 Min. vor dem Frühstück', 'Mit Milch', 'Nur bei Beschwerden'], correct: 1, explanation: 'Morgens nüchtern etwa 30 Minuten vor dem Frühstück.' }
  ]
});
Object.assign(window.MFA_KURZ, {
  // ---------------------------------------------------------------- LF 9
  'lf09/verdauung': [
    { q: 'Wo findet der Hauptteil der Verdauung und Resorption statt?', options: ['Magen', 'Dünndarm', 'Dickdarm', 'Speiseröhre'], correct: 1, explanation: 'Im Dünndarm (Jejunum, Ileum) über Zotten und Mikrovilli.' },
    { q: 'Welches Enzym der Bauchspeicheldrüse spaltet Fette?', options: ['Amylase', 'Lipase', 'Trypsin', 'Pepsin'], correct: 1, explanation: 'Amylase → Kohlenhydrate, Lipase → Fette, Trypsin → Eiweiße.' },
    { q: 'Wie viel Energie liefert 1 g Fett etwa?', options: ['4 kcal', '7 kcal', '9 kcal', '12 kcal'], correct: 2, explanation: 'Fett ca. 9 kcal/g, Kohlenhydrate und Eiweiß je ca. 4 kcal/g.' }
  ],
  'lf09/erkrankungen': [
    { q: 'Was ist Melaena?', options: ['Bluterbrechen', 'Teerstuhl', 'Gelbsucht', 'Blähungen'], correct: 1, explanation: 'Melaena = Teerstuhl, z. B. bei Magenblutung. Hämatemesis = Bluterbrechen.' },
    { q: 'Wie lange soll ein Patient vor einer Oberbauch-Sonografie nüchtern sein?', options: ['1 Stunde', 'Mindestens 6 Stunden', '24 Stunden', 'Gar nicht'], correct: 1, explanation: 'Mind. 6 Std. nüchtern: Gallenblase gefüllt, weniger Luft im Darm.' },
    { q: 'Wo beginnt der Schmerz typischerweise bei einer Appendizitis?', options: ['Rechter Oberbauch', 'Um den Nabel', 'Linker Unterbauch', 'Im Rücken'], correct: 1, explanation: 'Beginn um den Nabel, dann Wanderung in den rechten Unterbauch.' }
  ],
  'lf09/diabetes': [
    { q: 'Ab welchem HbA1c-Wert gilt ein Diabetes als gesichert?', options: ['≥ 5,7 %', '≥ 6,0 %', '≥ 6,5 %', '≥ 8,0 %'], correct: 2, explanation: 'HbA1c ≥ 6,5 % ist ein Diagnosekriterium.' },
    { q: 'Was ist die Ursache von Typ-1-Diabetes?', options: ['Übergewicht', 'Autoimmune Zerstörung der B-Zellen', 'Zu viel Zucker im Essen', 'Insulinresistenz'], correct: 1, explanation: 'Typ 1: absoluter Insulinmangel durch Autoimmunreaktion; Therapie immer Insulin.' },
    { q: 'Warum werden Insulin-Injektionsstellen regelmäßig gewechselt?', options: ['Um Lipohypertrophien zu vermeiden', 'Damit Insulin schneller wirkt', 'Wegen der Kühlkette', 'Um die Nadel zu schonen'], correct: 0, explanation: 'Wechselnde Stellen verhindern Fettgewebsverhärtungen, die die Aufnahme stören.' }
  ],
  'lf09/labor': [
    { q: 'Welches Röhrchen kommt vor dem EDTA-Röhrchen?', options: ['Fluorid', 'Citrat (Gerinnung)', 'Keines, EDTA ist zuerst', 'Glukose'], correct: 1, explanation: 'Reihenfolge: Blutkultur, Citrat, Serum, Heparin, EDTA, Fluorid.' },
    { q: 'Wie lange darf höchstens gestaut werden?', options: ['10 Sekunden', 'Max. 1 Minute', '3 Minuten', '5 Minuten'], correct: 1, explanation: 'Zu langes Stauen verfälscht Werte wie Kalium, Eiweiß und Hämatokrit.' },
    { q: 'Was erhöht eine Hämolyse vor allem?', options: ['Glukose', 'Kalium', 'Natrium', 'HbA1c'], correct: 1, explanation: 'Beim Zerfall roter Blutkörperchen werden Kalium und LDH freigesetzt.' }
  ],
  'lf09/ernaehrung': [
    { q: 'Wie viel Salz pro Tag empfiehlt die DGE höchstens?', options: ['ca. 2 g', 'ca. 6 g', 'ca. 12 g', 'ca. 20 g'], correct: 1, explanation: 'Maximal ca. 6 g Salz pro Tag.' },
    { q: 'Welche Kost ist bei Zöliakie nötig?', options: ['Purinarm', 'Laktosearm', 'Lebenslang glutenfrei', 'Eiweißarm'], correct: 2, explanation: 'Kein Weizen, Roggen, Gerste, Dinkel – lebenslang.' },
    { q: 'Was unterscheidet eine Lebensmittelallergie von einer Intoleranz?', options: ['Bei der Allergie reagiert das Immunsystem', 'Bei der Intoleranz reagiert das Immunsystem', 'Es gibt keinen Unterschied', 'Allergien sind immer mengenabhängig'], correct: 0, explanation: 'Allergie: Immunreaktion, schon kleinste Mengen. Intoleranz: meist Enzymmangel, mengenabhängig.' }
  ],
  'lf09/blutbild': [
    { q: 'Welche Leukozyten sind bei bakteriellen Infektionen typischerweise erhöht?', options: ['Lymphozyten', 'Neutrophile Granulozyten', 'Eosinophile', 'Basophile'], correct: 1, explanation: 'Neutrophile ↑ bei Bakterien, Lymphozyten ↑ bei Viren, Eosinophile ↑ bei Allergien/Würmern.' },
    { q: 'Wie ist eine Eisenmangelanämie gekennzeichnet?', options: ['MCV erhöht', 'MCV erniedrigt, Ferritin erniedrigt', 'Thrombozyten erhöht', 'Leukozyten erniedrigt'], correct: 1, explanation: 'Mikrozytär und hypochrom: MCV ↓, Ferritin ↓.' },
    { q: 'Welcher Wert überwacht eine Therapie mit Phenprocoumon?', options: ['aPTT', 'D-Dimere', 'Quick/INR', 'CRP'], correct: 2, explanation: 'Vitamin-K-Antagonisten werden über Quick/INR überwacht, Heparin über die aPTT.' }
  ],
  // ---------------------------------------------------------------- LF 10
  'lf10/haut-wunden': [
    { q: 'Welche Hautschicht enthält keine Blutgefäße?', options: ['Epidermis', 'Dermis', 'Subcutis', 'Alle enthalten Gefäße'], correct: 0, explanation: 'Die Oberhaut (Epidermis) ist gefäßfrei.' },
    { q: 'Welche Wunde hat die höchste Infektionsgefahr?', options: ['Schnittwunde', 'Bisswunde', 'Schürfwunde', 'Platzwunde'], correct: 1, explanation: 'Bisswunden sind durch die Mundflora stark keimbelastet und werden meist offen behandelt.' },
    { q: 'Wie heilt eine glatte, genähte Schnittwunde?', options: ['Primär (per primam)', 'Sekundär (per secundam)', 'Gar nicht ohne Antibiotika', 'Nur über Granulation von unten'], correct: 0, explanation: 'Aneinanderliegende glatte Ränder heilen primär – schnell und mit feiner Narbe.' }
  ],
  'lf10/versorgung': [
    { q: 'Drei Tetanusimpfungen, letzte vor 7 Jahren, tiefe verschmutzte Wunde – was ist nötig?', options: ['Nichts', 'Auffrischimpfung', 'Impfung + Immunglobulin', 'Nur Immunglobulin'], correct: 1, explanation: 'Bei ≥ 3 Impfungen und nicht sauberer Wunde: Impfung, wenn die letzte Dosis > 5 Jahre her ist.' },
    { q: 'In welche Richtung wird ein Kompressionsverband gewickelt?', options: ['Von proximal nach distal', 'Von distal nach proximal', 'Egal', 'Nur im Kreisgang'], correct: 1, explanation: 'Immer von körperfern (distal) nach körpernah (proximal).' },
    { q: 'Wann werden Fäden im Gesicht etwa gezogen?', options: ['Nach 4–6 Tagen', 'Nach 10–12 Tagen', 'Nach 12–14 Tagen', 'Nach 3 Wochen'], correct: 0, explanation: 'Gesicht/Hals ca. 4–6 Tage; Beine, Rücken, über Gelenken ca. 12–14 Tage.' }
  ],
  'lf10/eingriffe': [
    { q: 'Welche Pinzette hat Zähnchen an der Spitze?', options: ['Anatomische Pinzette', 'Chirurgische Pinzette', 'Splitterpinzette', 'Keine'], correct: 1, explanation: 'Chirurgisch = mit Zähnchen zum festen Greifen; anatomisch = geriffelt, schonend.' },
    { q: 'Welcher Faden ist dünner?', options: ['3-0', '6-0', 'Beide gleich', '2-0'], correct: 1, explanation: 'Je mehr Nullen, desto dünner: 6-0 ist dünner als 3-0.' },
    { q: 'Was gilt beim sterilen Arbeiten im Zweifel?', options: ['Es gilt als steril', 'Es gilt als unsteril', 'Kurz desinfizieren reicht', 'Die Ärztin entscheidet später'], correct: 1, explanation: 'Im Zweifel gilt etwas als unsteril.' }
  ],
  'lf10/verbrennungen': [
    { q: 'Welcher Verbrennungsgrad ist schmerzlos, weil die Nerven zerstört sind?', options: ['Grad 1', 'Grad 2a', 'Grad 2b', 'Grad 3'], correct: 3, explanation: 'Grad 3: weiß-graue, lederartige Haut, schmerzlos.' },
    { q: 'Wie viel Prozent der Körperoberfläche hat ein Bein nach der Neunerregel?', options: ['9 %', '18 %', '27 %', '1 %'], correct: 1, explanation: 'Jedes Bein 18 %, jeder Arm 9 %, Kopf 9 %, Rumpf vorn und hinten je 18 %.' },
    { q: 'Wie kühlst du eine kleine Verbrennung?', options: ['Mit Eiswasser', 'Kurz mit handwarmem Wasser (ca. 20 °C)', 'Mit Mehl oder Öl', 'Gar nicht'], correct: 1, explanation: 'Kein Eiswasser und keine Hausmittel; großflächige Verbrennungen nicht kühlen.' }
  ],
  'lf10/chronische-wunden': [
    { q: 'Ab wann gilt eine Wunde als chronisch?', options: ['Nach 1 Woche', 'Nach ca. 8 Wochen ohne Abheilung', 'Nach 6 Monaten', 'Sofort bei Infektion'], correct: 1, explanation: 'Nach etwa 8 Wochen trotz Behandlung nicht abgeheilt.' },
    { q: 'Bei welchem Ulcus ist eine Kompression verboten?', options: ['Ulcus cruris venosum', 'Ulcus cruris arteriosum', 'Dekubitus', 'Bei keinem'], correct: 1, explanation: 'Beim arteriellen Ulcus (pAVK) würde Kompression die Durchblutung weiter verschlechtern.' },
    { q: 'Eine nicht wegdrückbare Rötung bei intakter Haut ist ein Dekubitus der Kategorie …', options: ['1', '2', '3', '4'], correct: 0, explanation: 'Kategorie 1: Rötung bleibt beim Fingertest bestehen.' }
  ],
  'lf10/hauterkrankungen': [
    { q: 'Was ist eine Vesikel?', options: ['Fleck', 'Knötchen', 'Bläschen', 'Quaddel'], correct: 2, explanation: 'Makula = Fleck, Papel = Knötchen, Vesikel = Bläschen, Urtika = Quaddel.' },
    { q: 'Wofür steht das D in der ABCDE-Regel bei Muttermalen?', options: ['Dicke', 'Durchmesser > 5 mm', 'Dunkelfärbung', 'Dauer'], correct: 1, explanation: 'Asymmetrie, Begrenzung, Colour, Durchmesser > 5 mm, Entwicklung.' },
    { q: 'Welche Hauterkrankung zeigt honiggelbe Krusten?', options: ['Psoriasis', 'Impetigo contagiosa', 'Neurodermitis', 'Herpes zoster'], correct: 1, explanation: 'Impetigo ist eine ansteckende bakterielle Hautinfektion, v. a. bei Kindern.' }
  ],
  // ---------------------------------------------------------------- LF 11
  'lf11/praevention': [
    { q: 'Zu welcher Präventionsebene gehört die Krebsfrüherkennung?', options: ['Primärprävention', 'Sekundärprävention', 'Tertiärprävention', 'Quartäre Prävention'], correct: 1, explanation: 'Sekundär = früh erkennen. Primär = verhindern, tertiär = Folgen begrenzen.' },
    { q: 'Ein Rauchverbot in Gaststätten ist …', options: ['Verhaltensprävention', 'Verhältnisprävention', 'Tertiärprävention', 'Keine Prävention'], correct: 1, explanation: 'Verhältnisprävention verändert Lebens- und Arbeitsbedingungen.' },
    { q: 'Wie viel moderate Ausdaueraktivität empfiehlt die WHO pro Woche mindestens?', options: ['30 Minuten', '75 Minuten', '150 Minuten', '300 Minuten'], correct: 2, explanation: 'Mindestens 150 Minuten pro Woche plus Muskelkräftigung an 2 Tagen.' }
  ],
  'lf11/impfen': [
    { q: 'Was wird bei einer passiven Immunisierung gegeben?', options: ['Abgeschwächte Erreger', 'Fertige Antikörper', 'Toxoide', 'mRNA'], correct: 1, explanation: 'Passiv = Immunglobuline: Schutz sofort, aber nur kurz.' },
    { q: 'Welcher Impfstoff ist ein Lebendimpfstoff?', options: ['Tetanus', 'Influenza', 'MMR', 'Hepatitis B'], correct: 2, explanation: 'Lebendimpfstoffe: MMR, Varizellen, Rotaviren, Gelbfieber – nicht in der Schwangerschaft.' },
    { q: 'Wie lange wird ein Patient nach einer Impfung etwa nachbeobachtet?', options: ['Gar nicht', 'ca. 15–30 Minuten', '2 Stunden', 'Bis zum Abend'], correct: 1, explanation: 'Ca. 15–30 Minuten wegen möglicher Anaphylaxie.' }
  ],
  'lf11/frueherkennung': [
    { q: 'Wie oft haben Versicherte ab 35 Anspruch auf den Check-up?', options: ['Jährlich', 'Alle 2 Jahre', 'Alle 3 Jahre', 'Alle 5 Jahre'], correct: 2, explanation: 'Ab 35 alle 3 Jahre; 18–34 Jahre einmalig.' },
    { q: 'Ab welchem Alter gibt es das Hautkrebs-Screening?', options: ['Ab 18', 'Ab 35, alle 2 Jahre', 'Ab 50', 'Ab 65'], correct: 1, explanation: 'Hautkrebs-Screening ab 35 Jahren alle 2 Jahre.' },
    { q: 'In welchem Zeitraum findet die U3 statt?', options: ['Direkt nach der Geburt', '3.–10. Lebenstag', '4.–5. Lebenswoche', '6.–7. Lebensmonat'], correct: 2, explanation: 'U3 in der 4.–5. Lebenswoche, u. a. mit Hüftsonografie.' }
  ],
  'lf11/impfkalender': [
    { q: 'Wann wird die 6-fach-Impfung nach dem 2+1-Schema gegeben?', options: ['2, 3 und 4 Monate', '2, 4 und 11 Monate', '6, 12 und 18 Monate', '11 und 15 Monate'], correct: 1, explanation: 'Reifgeborene 2, 4 und 11 Monate; Frühgeborene 3+1 (2, 3, 4, 11 Monate).' },
    { q: 'Wann wird gegen Masern, Mumps, Röteln und Varizellen geimpft?', options: ['Mit 2 und 4 Monaten', 'Mit 11 und 15 Monaten', 'Mit 5–6 Jahren', 'Mit 9–14 Jahren'], correct: 1, explanation: 'MMRV mit 11 und 15 Monaten.' },
    { q: 'Wann sollte eine reisemedizinische Beratung möglichst stattfinden?', options: ['Am Tag vor der Abreise', '4–8 Wochen vor Abreise', 'Nach der Rückkehr', '1 Jahr vorher'], correct: 1, explanation: 'Möglichst 4–8 Wochen vorher, damit Impfserien rechtzeitig wirken.' }
  ],
  'lf11/sucht': [
    { q: 'Wie viele der 6 ICD-10-Kriterien müssen für eine Abhängigkeit erfüllt sein?', options: ['Mindestens 1', 'Mindestens 2', 'Mindestens 3 innerhalb von 12 Monaten', 'Alle 6'], correct: 2, explanation: 'Mindestens 3 von 6 Kriterien gleichzeitig innerhalb der letzten 12 Monate.' },
    { q: 'Wofür steht das erste A im 5-A-Modell der Rauchberatung?', options: ['Advise', 'Ask – Rauchstatus erfragen', 'Assist', 'Arrange'], correct: 1, explanation: 'Ask – Advise – Assess – Assist – Arrange.' },
    { q: 'Welcher Laborwert ist typischerweise bei Alkoholmissbrauch erhöht?', options: ['γ-GT', 'TSH', 'Ferritin erniedrigt', 'INR'], correct: 0, explanation: 'Hinweise: γ-GT ↑, MCV ↑, CDT.' }
  ],
  // ---------------------------------------------------------------- LF 12
  'lf12/arbeitsvertrag': [
    { q: 'Wie viele Arbeitstage Mindesturlaub gibt es bei einer 5-Tage-Woche?', options: ['18', '20', '24', '30'], correct: 1, explanation: '24 Werktage bei 6-Tage-Woche = 20 Arbeitstage bei 5-Tage-Woche.' },
    { q: 'Wie lange darf ein Vertrag ohne sachlichen Grund befristet werden?', options: ['6 Monate', '1 Jahr', 'Bis zu 2 Jahre', '5 Jahre'], correct: 2, explanation: 'Bis zu 2 Jahre, dabei höchstens dreimal verlängerbar.' },
    { q: 'Wer verhandelt auf Arbeitnehmerseite den MFA-Tarifvertrag?', options: ['Die Ärztekammer', 'Der Verband medizinischer Fachberufe (vmf)', 'Die KV', 'Die AAA'], correct: 1, explanation: 'Arbeitnehmerseite: vmf. Arbeitgeberseite: AAA.' }
  ],
  'lf12/kuendigung': [
    { q: 'Wie lang ist die Grundkündigungsfrist?', options: ['2 Wochen', '4 Wochen zum 15. oder Monatsende', '1 Monat zum Quartalsende', '3 Monate'], correct: 1, explanation: '§ 622 BGB: 4 Wochen zum 15. oder zum Ende eines Kalendermonats.' },
    { q: 'Innerhalb welcher Frist muss eine Kündigungsschutzklage erhoben werden?', options: ['1 Woche', '2 Wochen', '3 Wochen', '1 Monat'], correct: 2, explanation: 'Innerhalb von 3 Wochen nach Zugang der Kündigung beim Arbeitsgericht.' },
    { q: 'Welche Form ist für eine Kündigung ausreichend?', options: ['E-Mail', 'WhatsApp', 'Schriftlich mit eigenhändiger Unterschrift', 'Mündlich vor Zeugen'], correct: 2, explanation: 'Nur schriftlich mit eigenhändiger Unterschrift.' }
  ],
  'lf12/lohn': [
    { q: 'Welche Steuerklasse haben Alleinerziehende?', options: ['I', 'II', 'III', 'V'], correct: 1, explanation: 'Klasse II mit Entlastungsbetrag für Alleinerziehende.' },
    { q: 'Wovon wird die Kirchensteuer berechnet?', options: ['Vom Bruttogehalt', 'Von der Lohnsteuer (8 bzw. 9 %)', 'Vom Nettogehalt', 'Pauschal 20 €'], correct: 1, explanation: 'Kirchensteuer = 8 % bzw. 9 % der Lohnsteuer.' },
    { q: 'Welche Versicherung zahlt der Arbeitgeber allein?', options: ['Krankenversicherung', 'Rentenversicherung', 'Unfallversicherung', 'Pflegeversicherung'], correct: 2, explanation: 'Die Unfallversicherung trägt allein der Arbeitgeber.' }
  ],
  'lf12/zukunft': [
    { q: 'Welche Note bedeutet „stets zu unserer vollen Zufriedenheit“?', options: ['Sehr gut', 'Gut', 'Befriedigend', 'Ausreichend'], correct: 1, explanation: '„stets … vollsten“ = sehr gut, „stets … vollen“ = gut, „zu unserer vollen“ = befriedigend.' },
    { q: 'Was enthält ein qualifiziertes Arbeitszeugnis zusätzlich?', options: ['Nur Art und Dauer der Tätigkeit', 'Bewertung von Leistung und Verhalten', 'Das Gehalt', 'Krankheitstage'], correct: 1, explanation: 'Das einfache Zeugnis nennt Art und Dauer; das qualifizierte bewertet Leistung und Verhalten.' },
    { q: 'Welche Aufstiegsfortbildung legen MFA vor der Ärztekammer ab?', options: ['Physician Assistant', 'Fachwirt/-in für ambulante medizinische Versorgung', 'Meister/-in', 'Bachelor Pflege'], correct: 1, explanation: 'Die Fachwirtin für ambulante medizinische Versorgung wird vor der Ärztekammer geprüft.' }
  ],
  'lf12/mitbestimmung': [
    { q: 'Ab wie vielen ständigen wahlberechtigten Arbeitnehmern kann ein Betriebsrat gewählt werden?', options: ['3', '5', '10', '20'], correct: 1, explanation: 'Mindestens 5 ständige wahlberechtigte Arbeitnehmer, davon 3 wählbar.' },
    { q: 'Welches Gericht ist bei Streit mit der Krankenkasse zuständig?', options: ['Arbeitsgericht', 'Amtsgericht', 'Sozialgericht', 'Verwaltungsgericht'], correct: 2, explanation: 'Streit mit Sozialversicherungsträgern → Sozialgericht, nach vorherigem Widerspruch.' },
    { q: 'Nach welchem Verfahren wird die gesetzliche Rente finanziert?', options: ['Kapitaldeckungsverfahren', 'Umlageverfahren', 'Riester-Verfahren', 'Steuerfinanzierung allein'], correct: 1, explanation: 'Umlageverfahren („Generationenvertrag“): Heutige Beitragszahler finanzieren heutige Renten.' }
  ],
  'lf12/pruefungsvorbereitung': [
    { q: 'Welche Lernmethode ist laut Lernforschung am wirksamsten?', options: ['Mehrfach durchlesen', 'Aktiv abrufen und verteilt wiederholen', 'Eine lange Nacht vor der Prüfung', 'Markieren'], correct: 1, explanation: 'Selbst abfragen und über Wochen verteilt lernen schlägt Pauken und Durchlesen.' },
    { q: 'Wie gehst du in der Prüfung mit schwierigen Aufgaben um?', options: ['Sofort lange daran arbeiten', 'Markieren und später bearbeiten', 'Leer lassen', 'Raten und nie wieder ansehen'], correct: 1, explanation: 'Erst die sicheren Aufgaben lösen, schwierige markieren, keine unbeantwortet lassen.' },
    { q: 'Was hilft gegen Prüfungsangst?', options: ['Die Nacht durchlernen', 'Prüfung simulieren und langsam ausatmen', 'Ohne Frühstück starten', 'Erst kurz vor Beginn anreisen'], correct: 1, explanation: 'Gute Vorbereitung, Simulation, Atemübungen, Schlaf, Frühstück und frühe Anreise.' }
  ]
});
