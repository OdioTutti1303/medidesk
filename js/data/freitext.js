// Freitextaufgaben (ungebundene Aufgaben) wie in der schriftlichen Prüfung.
// Format: { lf, q, need, keys: [[Erwartungspunkt, 'stichwort1|stichwort2']], tip }
// need = so viele Punkte werden verlangt (z. B. „Nennen Sie vier …“).
// Die Stichwörter (Kleinschreibung, Wortteile genügen) dienen nur als Vorschlag beim Abhaken.
window.MFA_FREITEXT = [
  // LF 1
  { lf: 1, q: 'Nennen Sie die fünf Zweige der gesetzlichen Sozialversicherung.', need: 5, keys: [
    ['Krankenversicherung', 'kranken'], ['Pflegeversicherung', 'pflege'], ['Rentenversicherung', 'rente'],
    ['Arbeitslosenversicherung', 'arbeitslos'], ['Unfallversicherung', 'unfall']
  ], tip: 'Die Unfallversicherung (Berufsgenossenschaft) zahlt allein der Arbeitgeber.' },
  { lf: 1, q: 'Nennen Sie vier Situationen, in denen die Schweigepflicht durchbrochen werden darf oder muss.', need: 4, keys: [
    ['Ausdrückliche Einwilligung bzw. Entbindung durch den Patienten', 'einwillig|entbind|zustimm'],
    ['Mutmaßliche Einwilligung (z. B. bewusstloser Patient)', 'mutmaßlich|bewusstlos'],
    ['Gesetzliche Meldepflicht, z. B. nach dem Infektionsschutzgesetz', 'infektionsschutz|ifsg|meldepflicht'],
    ['Auskunftspflicht gegenüber Krankenkasse, Medizinischem Dienst oder Berufsgenossenschaft', 'krankenkasse|medizinischer dienst|md|berufsgenossenschaft|bg'],
    ['Rechtfertigender Notstand bzw. Abwehr einer geplanten schweren Straftat', 'notstand|straftat|gefahr']
  ], tip: 'Die Schweigepflicht gilt auch gegenüber Angehörigen, Arbeitgebern und Kollegen anderer Praxen.' },
  { lf: 1, q: 'Erklären Sie den Unterschied zwischen Anordnungs- und Durchführungsverantwortung bei der Delegation ärztlicher Leistungen.', need: 2, keys: [
    ['Anordnungsverantwortung: Der Arzt trägt die Verantwortung dafür, dass er die Leistung an eine geeignete, qualifizierte Person überträgt und richtig anordnet', 'anordnung.*arzt|arzt.*anordn|auswahl|qualifi'],
    ['Durchführungsverantwortung: Die MFA ist verantwortlich für die fachgerechte Ausführung; sie muss ablehnen, wenn sie sich die Aufgabe nicht zutraut', 'durchführung|ausführ|ablehn']
  ], tip: 'Höchstpersönliche ärztliche Leistungen (z. B. Diagnose, Aufklärung, Therapieentscheidung) dürfen nicht delegiert werden.' },
  // LF 2
  { lf: 2, q: 'Nennen Sie vier Regeln des aktiven Zuhörens.', need: 4, keys: [
    ['Blickkontakt halten, zugewandte Körperhaltung', 'blick|zugewandt|körper'],
    ['Ausreden lassen, nicht unterbrechen', 'ausreden|unterbrech'],
    ['Paraphrasieren: mit eigenen Worten wiederholen', 'paraphras|eigenen worten|wiederhol'],
    ['Nachfragen bzw. offene Fragen stellen', 'nachfrag|offene frage'],
    ['Gefühle ansprechen (verbalisieren)', 'gefühl|verbalis'],
    ['Bestätigende Signale geben (Nicken, „mhm“)', 'nicken|signal|mhm']
  ] },
  { lf: 2, q: 'Ein Patient beschwert sich lautstark am Empfang über die lange Wartezeit. Beschreiben Sie vier sinnvolle Verhaltensweisen.', need: 4, keys: [
    ['Ruhig und freundlich bleiben, nicht persönlich nehmen', 'ruhig|freundlich|gelassen|persönlich'],
    ['Zuhören und ausreden lassen', 'zuhör|ausreden'],
    ['Verständnis zeigen bzw. Ärger anerkennen', 'verständnis|verstehe|ärger'],
    ['Gespräch an einen ruhigeren Ort verlegen (Diskretion)', 'ruhigeren|abseits|separat|raum|diskret'],
    ['Grund der Wartezeit erklären und voraussichtliche Dauer nennen', 'grund|erklär|notfall|dauer|voraussicht'],
    ['Lösung anbieten (z. B. neuer Termin, Getränk, kurz rausgehen)', 'lösung|termin|angebot|anbieten']
  ] },
  { lf: 2, q: 'Nennen Sie die Voraussetzungen für den Behandlungsvertrag und zwei Pflichten der Praxis daraus.', need: 3, keys: [
    ['Zwei übereinstimmende Willenserklärungen (Antrag und Annahme), auch stillschweigend durch schlüssiges Handeln', 'willenserklärung|antrag|annahme|schlüssig|stillschweig'],
    ['Pflicht zur sorgfältigen Behandlung nach dem anerkannten fachlichen Standard', 'sorgfalt|standard|behandl'],
    ['Aufklärungspflicht', 'aufklär'],
    ['Dokumentationspflicht', 'dokument'],
    ['Schweigepflicht', 'schweige']
  ], tip: 'Der Behandlungsvertrag ist ein Dienstvertrag (§§ 630a ff. BGB): geschuldet ist die sorgfältige Behandlung, kein Heilerfolg.' },
  // LF 3
  { lf: 3, q: 'Nennen Sie die fünf Momente der Händedesinfektion nach WHO.', need: 5, keys: [
    ['Vor Patientenkontakt', 'vor (dem )?patient|vor kontakt'],
    ['Vor aseptischen Tätigkeiten', 'vor aseptisch|aseptisch'],
    ['Nach Kontakt mit potenziell infektiösem Material', 'infektiös|körperflüssig|material'],
    ['Nach Patientenkontakt', 'nach (dem )?patient'],
    ['Nach Kontakt mit der unmittelbaren Patientenumgebung', 'umgebung']
  ] },
  { lf: 3, q: 'Beschreiben Sie das Vorgehen nach einer Nadelstichverletzung.', need: 4, keys: [
    ['Blutfluss fördern (bluten lassen, nicht quetschen)', 'blut|bluten'],
    ['Wunde mit einem Antiseptikum desinfizieren', 'desinfi|antisept'],
    ['Sofort Arzt bzw. Durchgangsarzt aufsuchen (ggf. Postexpositionsprophylaxe)', 'arzt|durchgang|prophylax|pep'],
    ['Serostatus von Indexpatient und Verletztem klären (HIV, Hepatitis B und C)', 'serostatus|hiv|hepatitis|blutprobe|indexpatient'],
    ['Unfall dokumentieren (Verbandbuch) und an die Berufsgenossenschaft melden', 'verbandbuch|bg|berufsgenossenschaft|unfallanzeige|dokument|meld']
  ] },
  { lf: 3, q: 'Nennen Sie die Glieder der Infektionskette.', need: 4, keys: [
    ['Infektionsquelle (Erregerreservoir)', 'quelle|reservoir'],
    ['Austrittspforte', 'austritt'],
    ['Übertragungsweg', 'übertragung'],
    ['Eintrittspforte', 'eintritt'],
    ['Empfänglicher Wirt', 'wirt|empfänglich|abwehr']
  ], tip: 'Hygiene setzt an jedem Glied an; am wirksamsten ist das Unterbrechen des Übertragungswegs, vor allem durch Händedesinfektion.' },
  // LF 4
  { lf: 4, q: 'Nennen Sie die Erste-Hilfe-Maßnahmen bei einer Sportverletzung (z. B. Umknicken) nach der PECH-Regel.', need: 4, keys: [
    ['P – Pause: Belastung sofort beenden', 'pause|ruhe|beenden'],
    ['E – Eis: kühlen (nicht direkt auf die Haut)', 'eis|kühl'],
    ['C – Compression: Druckverband', 'compression|kompression|druck'],
    ['H – Hochlagern', 'hoch']
  ] },
  { lf: 4, q: 'Nennen Sie vier Maßnahmen des Strahlenschutzes beim Röntgen.', need: 4, keys: [
    ['Rechtfertigende Indikation durch einen fachkundigen Arzt', 'indikation|rechtfertig'],
    ['Abstand halten (Abstandsquadratgesetz)', 'abstand'],
    ['Strahlenschutzkleidung, z. B. Bleischürze bzw. Gonadenschutz', 'blei|schürze|gonaden|schutzkleid'],
    ['Aufenthaltszeit im Kontrollbereich kurz halten', 'zeit|kurz'],
    ['Strahlenfeld einblenden (so klein wie möglich)', 'einblend|feld'],
    ['Frauen nach Schwangerschaft fragen', 'schwanger'],
    ['Dosimeter tragen bzw. Dosis dokumentieren', 'dosimeter|dosis|dokument']
  ] },
  { lf: 4, q: 'Nennen Sie fünf sichere oder unsichere Frakturzeichen.', need: 5, keys: [
    ['Fehlstellung (Achsenabweichung) – sicher', 'fehlstellung|achse'],
    ['Abnorme Beweglichkeit – sicher', 'beweglich'],
    ['Knochenreiben (Krepitation) – sicher', 'reiben|krepitation'],
    ['Sichtbare Knochenenden bei offener Fraktur – sicher', 'offen|knochenend|sichtbar'],
    ['Schmerz – unsicher', 'schmerz'],
    ['Schwellung bzw. Bluterguss – unsicher', 'schwell|bluterguss|hämatom'],
    ['Eingeschränkte Funktion – unsicher', 'funktion|eingeschränkt']
  ] },
  // LF 5
  { lf: 5, q: 'Nennen Sie die W-Fragen beim Notruf.', need: 5, keys: [
    ['Wo ist es passiert?', 'wo'],
    ['Was ist passiert?', 'was'],
    ['Wie viele Verletzte bzw. Betroffene?', 'wie viele|anzahl'],
    ['Welche Verletzungen bzw. Erkrankungen?', 'welche'],
    ['Warten auf Rückfragen', 'warten|rückfrage']
  ] },
  { lf: 5, q: 'Nennen Sie fünf typische Symptome eines Herzinfarkts und drei Sofortmaßnahmen.', need: 6, keys: [
    ['Starker, anhaltender Brustschmerz bzw. Engegefühl', 'brust|enge|druck'],
    ['Ausstrahlung in Arm, Hals, Kiefer oder Oberbauch', 'ausstrahl|arm|kiefer|hals'],
    ['Atemnot', 'atemnot|luftnot'],
    ['Übelkeit bzw. Erbrechen', 'übelkeit|erbrech'],
    ['Kaltschweißigkeit, Blässe', 'schweiß|blass|blässe'],
    ['Todesangst bzw. Unruhe', 'angst|unruh'],
    ['Notruf 112 und Arzt verständigen', '112|notruf|arzt'],
    ['Oberkörper hochlagern, beengende Kleidung öffnen, Patienten beruhigen', 'oberkörper|hoch|kleidung|beruhig'],
    ['Vitalzeichen überwachen, AED und Notfallkoffer bereitstellen', 'vital|aed|defi|notfallkoffer|überwach']
  ], tip: 'Bei Frauen, älteren Menschen und Diabetikern verläuft ein Herzinfarkt oft ohne typischen Brustschmerz.' },
  { lf: 5, q: 'Nennen Sie vier Fehlerquellen beim Schreiben eines EKGs.', need: 4, keys: [
    ['Muskelzittern (frierender oder angespannter Patient)', 'muskel|zitter|frier|angespannt'],
    ['Wechselstromeinstreuung (Handy, Geräte in der Nähe)', 'wechselstrom|handy|einstreu|gerät'],
    ['Schlechter Elektrodenkontakt (Fett, Haare, ausgetrocknetes Gel)', 'kontakt|fett|haar|gel'],
    ['Vertauschte Elektroden', 'vertausch|falsch angelegt|verwechs'],
    ['Patient bewegt sich oder spricht', 'beweg|spricht|sprechen']
  ] },
  // LF 6
  { lf: 6, q: 'Nennen Sie die vier Kaufvertragsstörungen.', need: 4, keys: [
    ['Mangelhafte Lieferung (Schlechtleistung)', 'mangel|schlecht'],
    ['Lieferungsverzug (Nicht-rechtzeitig-Lieferung)', 'lieferungsverzug|lieferverzug|nicht rechtzeitig'],
    ['Annahmeverzug', 'annahme'],
    ['Zahlungsverzug', 'zahlung']
  ] },
  { lf: 6, q: 'Welche Rechte hat die Praxis bei einer mangelhaften Lieferung? Nennen Sie die Rechte in der richtigen Reihenfolge.', need: 3, keys: [
    ['Vorrangig Nacherfüllung: Nachbesserung oder Ersatzlieferung', 'nacherfüll|nachbesser|ersatzlief'],
    ['Wenn die Nacherfüllung fehlschlägt: Rücktritt vom Vertrag', 'rücktritt'],
    ['oder Minderung (Preisnachlass)', 'minderung|preisnachlass'],
    ['Zusätzlich ggf. Schadensersatz', 'schadensersatz']
  ] },
  { lf: 6, q: 'Nennen Sie vier Regeln für die Lagerung von Arzneimitteln in der Praxis.', need: 4, keys: [
    ['Nach Herstellerangabe lagern, kühlpflichtige Mittel im Kühlschrank bei +2 bis +8 °C', 'kühl|temperatur|2 bis 8|herstell'],
    ['Kühlschranktemperatur täglich kontrollieren und dokumentieren', 'kontroll|dokument|thermometer'],
    ['First in – first out bzw. Verfallsdaten regelmäßig prüfen', 'first in|fifo|verfall'],
    ['Licht- und feuchtigkeitsgeschützt, für Unbefugte und Kinder unzugänglich', 'licht|feucht|unbefugt|kinder|verschlossen|abschließ'],
    ['Betäubungsmittel getrennt in einem gesicherten Tresor, Nachweis führen', 'betäubung|btm|tresor']
  ] },
  // LF 7
  { lf: 7, q: 'Nennen Sie die vier Phasen des PDCA-Zyklus im Qualitätsmanagement.', need: 4, keys: [
    ['Plan – planen', 'plan'], ['Do – umsetzen', 'do|umsetz|durchführ'], ['Check – überprüfen', 'check|prüf'], ['Act – verbessern bzw. Standard festlegen', 'act|verbesser|anpass|standard']
  ] },
  { lf: 7, q: 'Nennen Sie vier Vorteile einer gut organisierten Terminplanung (Bestellsystem) in der Praxis.', need: 4, keys: [
    ['Kürzere Wartezeiten für Patienten', 'wartezeit|warten'],
    ['Gleichmäßige Auslastung von Personal und Räumen', 'auslast|gleichmäßig|räume|personal'],
    ['Weniger Stress und bessere Planbarkeit für das Team', 'stress|planbar|team'],
    ['Höhere Patientenzufriedenheit', 'zufrieden'],
    ['Puffer für Notfälle und Akutpatienten', 'puffer|notfall|akut']
  ] },
  { lf: 7, q: 'Nennen Sie vier Maßnahmen, mit denen Sie Patientendaten am Computer schützen.', need: 4, keys: [
    ['Sichere Passwörter, nicht weitergeben', 'passw|kennw'],
    ['Bildschirm sperren beim Verlassen, Bildschirm nicht von Patienten einsehbar', 'sperr|bildschirm|einseh'],
    ['Regelmäßige Datensicherung (Backup)', 'backup|sicherung'],
    ['Updates und Virenschutz, Firewall', 'update|viren|firewall'],
    ['Keine unbekannten Anhänge oder Links öffnen (Phishing)', 'anhang|link|phishing|e-mail'],
    ['Zugriffsrechte nur so weit wie nötig vergeben', 'zugriff|rechte|berechtig']
  ] },
  // LF 8
  { lf: 8, q: 'Beschreiben Sie, wie eine Patientin Mittelstrahlurin gewinnt.', need: 4, keys: [
    ['Hände waschen, Genitalbereich mit Wasser reinigen', 'wasch|reinig'],
    ['Erste Urinportion in die Toilette', 'erste'],
    ['Mittlere Portion im sterilen Becher auffangen', 'mittlere|mitte|becher'],
    ['Rest in die Toilette', 'rest'],
    ['Innenseite von Becher und Deckel nicht berühren', 'nicht berühr|innenseite|deckel']
  ] },
  { lf: 8, q: 'Nennen Sie vier Parameter des Urin-Teststreifens und je eine mögliche Bedeutung bei positivem Befund.', need: 4, keys: [
    ['Nitrit – Hinweis auf Bakterien (Harnwegsinfekt)', 'nitrit'],
    ['Leukozyten – Entzündung bzw. Infekt', 'leukozyt'],
    ['Glukose – Diabetes mellitus', 'glukose|zucker'],
    ['Eiweiß (Protein) – Nierenschädigung', 'eiweiß|protein'],
    ['Blut (Erythrozyten) – Entzündung, Stein, Tumor', 'blut|erythro'],
    ['Ketone – Entgleisung bei Diabetes, Fasten', 'keton'],
    ['pH-Wert, spezifisches Gewicht, Bilirubin, Urobilinogen', 'ph|gewicht|bilirubin|urobilin']
  ] },
  { lf: 8, q: 'Nennen Sie vier Tipps zur Vorbeugung von Harnwegsinfekten.', need: 4, keys: [
    ['Viel trinken (ca. 1,5–2 Liter am Tag)', 'trink'],
    ['Blase regelmäßig und vollständig entleeren, Harndrang nicht unterdrücken', 'blase|entleer|harndrang'],
    ['Nach dem Stuhlgang von vorn nach hinten abwischen', 'vorn nach hinten|vorne nach hinten|abwisch'],
    ['Nach dem Geschlechtsverkehr Wasser lassen', 'geschlechtsverkehr|sex'],
    ['Unterkühlung vermeiden, warm halten', 'kälte|unterkühl|warm|kalt']
  ] },
  // LF 9
  { lf: 9, q: 'Nennen Sie vier Ursachen für verfälschte Laborwerte bei der Blutentnahme.', need: 4, keys: [
    ['Zu langes Stauen', 'stau'],
    ['Hämolyse durch Schütteln, zu dünne Kanüle oder starken Sog', 'hämolyse|schüttel|kanüle|sog'],
    ['Falsche Röhrchen-Reihenfolge oder falsches Röhrchen', 'reihenfolge|röhrchen'],
    ['Patient nicht nüchtern (z. B. Blutzucker, Triglyzeride)', 'nüchtern|gegessen'],
    ['Zu lange Lagerung oder falsche Temperatur bis zum Versand', 'lager|temperatur|zeit|versand'],
    ['Falsches Mischungsverhältnis (Röhrchen nicht voll)', 'misch|voll|füllung'],
    ['Pumpen mit der Faust', 'faust|pump']
  ] },
  { lf: 9, q: 'Nennen Sie fünf Symptome einer Unterzuckerung (Hypoglykämie).', need: 5, keys: [
    ['Zittern', 'zitter'], ['Schwitzen', 'schwitz|schweiß'], ['Heißhunger', 'hunger'],
    ['Unruhe, Herzrasen', 'unruh|herzrasen|herzklopf|tachy'], ['Verwirrtheit, Konzentrationsstörungen, Sehstörungen', 'verwirr|konzentr|seh'],
    ['Krampfanfall bis Bewusstlosigkeit', 'bewusst|krampf']
  ] },
  { lf: 9, q: 'Nennen Sie vier Empfehlungen für eine ausgewogene Ernährung.', need: 4, keys: [
    ['Viel Gemüse und Obst', 'gemüse|obst'],
    ['Vollkornprodukte bevorzugen', 'vollkorn'],
    ['Ausreichend trinken, vor allem Wasser', 'trink|wasser'],
    ['Wenig Zucker und Salz', 'zucker|salz'],
    ['Pflanzliche Fette bevorzugen, wenig tierische Fette', 'fett|öl'],
    ['Wenig rotes Fleisch und Wurst, Fisch 1–2-mal pro Woche', 'fleisch|wurst|fisch'],
    ['Hülsenfrüchte und Nüsse', 'hülsen|nüsse|nuss']
  ] },
  // LF 10
  { lf: 10, q: 'Nennen Sie die drei Phasen der Wundheilung mit ihrer ungefähren Dauer.', need: 3, keys: [
    ['Exsudationsphase (Entzündungs- bzw. Reinigungsphase), ca. 1.–3. Tag', 'exsudat|entzündung|reinigung'],
    ['Proliferations- bzw. Granulationsphase, ca. 2.–14. Tag', 'prolifer|granulation'],
    ['Reparations- bzw. Epithelisierungsphase, ab ca. 6.–10. Tag', 'repara|epithel|narbe']
  ] },
  { lf: 10, q: 'Nennen Sie fünf Faktoren, die die Wundheilung stören.', need: 5, keys: [
    ['Infektion', 'infekt'], ['Diabetes mellitus', 'diabet'], ['Durchblutungsstörungen', 'durchblut|pavk'],
    ['Rauchen', 'rauch|nikotin'], ['Hohes Alter', 'alter'], ['Mangelernährung', 'ernähr|eiweißmangel|mangel'],
    ['Medikamente (z. B. Kortison, Zytostatika)', 'kortison|cortison|zytostat|medikament'], ['Druck, Reibung, Bewegung der Wunde', 'druck|reibung|beweg'],
    ['Fremdkörper oder Nekrosen', 'fremdkörper|nekros']
  ] },
  { lf: 10, q: 'Nennen Sie die Erste-Hilfe-Maßnahmen bei einer Verbrennung.', need: 4, keys: [
    ['Brand löschen bzw. Hitzequelle entfernen, Eigenschutz', 'lösch|hitze|eigenschutz'],
    ['Kleine Verbrennungen ca. 10 Minuten mit handwarmem (nicht eiskaltem) Wasser kühlen', 'kühl|wasser'],
    ['Eingebrannte Kleidung nicht abreißen', 'kleidung|eingebrannt'],
    ['Steril bzw. keimarm abdecken (z. B. Metalline), keine Hausmittel', 'steril|abdeck|metalline|hausmittel'],
    ['Großflächige Verbrennung: Wärmeerhalt, Schockbekämpfung, Notruf', 'notruf|112|wärme|schock|unterkühl']
  ], tip: 'Großflächige Verbrennungen und Kinder nicht großflächig kühlen – Gefahr der Unterkühlung.' },
  // LF 11
  { lf: 11, q: 'Nennen Sie die drei Formen der Prävention und je ein Beispiel.', need: 3, keys: [
    ['Primärprävention: Krankheit verhindern, z. B. Impfung, gesunde Ernährung, Sport', 'primär'],
    ['Sekundärprävention: Krankheit früh erkennen, z. B. Früherkennungsuntersuchungen, Check-up', 'sekundär'],
    ['Tertiärprävention: Folgen und Rückfälle verhindern, z. B. Reha, Diabetikerschulung', 'tertiär']
  ] },
  { lf: 11, q: 'Was muss bei einer Impfung dokumentiert werden? Nennen Sie vier Angaben.', need: 4, keys: [
    ['Datum der Impfung', 'datum'], ['Name des Impfstoffs', 'impfstoff|präparat|name'], ['Chargennummer', 'charge'],
    ['Name und Unterschrift bzw. Stempel des impfenden Arztes', 'arzt|ärztin|unterschrift|stempel'], ['Bezeichnung der Krankheit, gegen die geimpft wurde', 'krankheit|gegen']
  ], tip: 'Dokumentiert wird im Impfausweis und in der Patientenakte.' },
  { lf: 11, q: 'Erklären Sie den Unterschied zwischen aktiver und passiver Immunisierung.', need: 2, keys: [
    ['Aktive Immunisierung: Gabe abgeschwächter bzw. abgetöteter Erreger oder Bestandteile – der Körper bildet selbst Antikörper und Gedächtniszellen; Schutz setzt verzögert ein, hält lange', 'aktiv|selbst|gedächtnis|lange'],
    ['Passive Immunisierung: Gabe fertiger Antikörper (Immunglobuline) – sofortiger Schutz, aber nur für wenige Wochen bis Monate', 'passiv|fertig|immunglobulin|sofort']
  ] },
  // LF 12
  { lf: 12, q: 'Nennen Sie vier Personengruppen mit besonderem Kündigungsschutz.', need: 4, keys: [
    ['Schwangere und Mütter bis 4 Monate nach der Entbindung', 'schwanger|mutter|mütter|entbindung'],
    ['Beschäftigte in Elternzeit', 'elternzeit'],
    ['Schwerbehinderte Menschen (Zustimmung des Integrationsamtes nötig)', 'schwerbehindert|behindert|integrationsamt'],
    ['Betriebsratsmitglieder', 'betriebsrat'],
    ['Auszubildende nach der Probezeit', 'auszubild|azubi']
  ] },
  { lf: 12, q: 'Nennen Sie vier Abzüge, die vom Bruttogehalt einer MFA abgezogen werden.', need: 4, keys: [
    ['Lohnsteuer', 'lohnsteuer'],
    ['Kirchensteuer (nur für Kirchenmitglieder)', 'kirche'],
    ['Krankenversicherung (Arbeitnehmeranteil inkl. Zusatzbeitrag)', 'kranken'],
    ['Pflegeversicherung', 'pflege'],
    ['Rentenversicherung', 'rente'],
    ['Arbeitslosenversicherung', 'arbeitslos'],
    ['Solidaritätszuschlag (für die meisten inzwischen entfallen)', 'soli']
  ], tip: 'Die Unfallversicherung zahlt allein der Arbeitgeber – sie taucht nicht als Abzug auf.' },
  { lf: 1, q: 'Nennen Sie vier Pflichten von Auszubildenden aus dem Berufsbildungsgesetz.', need: 4, keys: [
    ['Lernpflicht: sich bemühen, die Ausbildungsziele zu erreichen', 'lern|bemüh'],
    ['Berufsschulpflicht bzw. Teilnahme an Prüfungen', 'berufsschul|prüfung|teilnahme'],
    ['Weisungen befolgen', 'weisung'],
    ['Ausbildungsnachweis (Berichtsheft) führen', 'nachweis|berichtsheft'],
    ['Schweigepflicht bzw. Betriebsgeheimnisse wahren', 'schweige|geheim'],
    ['Ordnung beachten, Einrichtungen pfleglich behandeln', 'ordnung|pfleglich|einrichtung']
  ] },
  { lf: 12, q: 'Nennen Sie vier Pflichtangaben, die nach dem Nachweisgesetz schriftlich festgehalten werden müssen.', need: 4, keys: [
    ['Namen und Anschriften der Vertragsparteien', 'name|anschrift|partei'],
    ['Beginn und ggf. Dauer bzw. Befristung', 'beginn|befrist|dauer'],
    ['Arbeitsort', 'arbeitsort|einsatzort|ort'],
    ['Tätigkeitsbeschreibung', 'tätigkeit|beschreib'],
    ['Höhe und Zusammensetzung der Vergütung', 'vergütung|gehalt|lohn'],
    ['Arbeitszeit', 'arbeitszeit'],
    ['Urlaub', 'urlaub'],
    ['Kündigungsfristen', 'kündigung'],
    ['Probezeit', 'probezeit'],
    ['Hinweis auf Tarifverträge', 'tarif']
  ] },
  { lf: 6, q: 'Beschreiben Sie den Ablauf des gerichtlichen Mahnverfahrens.', need: 4, keys: [
    ['Antrag auf Mahnbescheid beim zuständigen Amtsgericht (Mahngericht)', 'antrag|amtsgericht|mahngericht'],
    ['Mahnbescheid – Widerspruch innerhalb von 2 Wochen möglich', 'mahnbescheid|widerspruch'],
    ['Vollstreckungsbescheid – Einspruch innerhalb von 2 Wochen möglich', 'vollstreckungsbescheid|einspruch'],
    ['Zwangsvollstreckung (Gerichtsvollzieher, Pfändung)', 'zwangsvollstreck|pfänd|gerichtsvollzieh']
  ], tip: 'Bei Widerspruch oder Einspruch geht das Verfahren in ein normales Gerichtsverfahren über.' }
];
