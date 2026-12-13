window.MFA = window.MFA || { lernfelder: [], glossary: [] };
window.MFA.lernfelder.push({
  id: 'lf07',
  nr: 7,
  title: 'Praxisabläufe im Team organisieren',
  short: 'Praxisorganisation',
  color: '#0e7490',
  summary: 'Terminplanung, Zeitmanagement, Teamarbeit und Konflikte, Qualitätsmanagement, Arbeitsschutz und Praxiskommunikation.',
  lessons: [
    {
      id: 'termine',
      title: 'Terminplanung und Zeitmanagement',
      content: `
<h3>Sprechstundensysteme</h3>
<table>
  <thead><tr><th>System</th><th>Vorteile</th><th>Nachteile</th></tr></thead>
  <tbody>
    <tr><td><strong>Offene Sprechstunde</strong> (ohne Termin)</td><td>flexibel, schnell erreichbar, gut für Akutfälle</td><td>lange, unkalkulierbare Wartezeiten, volles Wartezimmer</td></tr>
    <tr><td><strong>Bestellsystem</strong> (mit Termin)</td><td>planbar, kurze Wartezeiten, gleichmäßige Auslastung</td><td>weniger flexibel, Ausfälle durch nicht erschienene Patienten</td></tr>
    <tr><td><strong>Kombiniertes System</strong></td><td>Termine plus Akutsprechstunde bzw. Pufferzeiten</td><td>höherer Planungsaufwand</td></tr>
  </tbody>
</table>

<h3>Grundsätze guter Terminplanung</h3>
<ul>
  <li><strong>Behandlungsdauer realistisch</strong> einplanen (Erstvorstellung, Kontrolle, Vorsorge, Eingriffe).</li>
  <li><strong>Pufferzeiten</strong> für Notfälle und Akutpatienten freihalten.</li>
  <li>Ressourcen berücksichtigen: Räume, Geräte (z. B. Ultraschall, Langzeit-EKG), Personal.</li>
  <li><strong>Nüchtern-Termine</strong> (Blutentnahme, Sonografie des Oberbauchs) früh morgens legen.</li>
  <li>Termine bestätigen und an Patienten erinnern (z. B. per SMS), Ausfälle dokumentieren.</li>
  <li><strong>Dringlichkeit</strong> am Telefon einschätzen: Notfall → sofort/112, dringend → heute, Routine → Termin.</li>
</ul>

<h3>Methoden des Zeitmanagements</h3>
<p><strong>Eisenhower-Prinzip</strong> – Aufgaben nach Wichtigkeit und Dringlichkeit ordnen:</p>
<table>
  <thead><tr><th></th><th>dringend</th><th>nicht dringend</th></tr></thead>
  <tbody>
    <tr><td><strong>wichtig</strong></td><td>A: sofort selbst erledigen</td><td>B: terminieren, planen</td></tr>
    <tr><td><strong>nicht wichtig</strong></td><td>C: delegieren</td><td>D: nicht bearbeiten („Papierkorb")</td></tr>
  </tbody>
</table>
<p><strong>ALPEN-Methode</strong> für die Tagesplanung: <strong>A</strong>ufgaben notieren, <strong>L</strong>änge schätzen, <strong>P</strong>ufferzeiten einplanen (ca. 40 % frei lassen), <strong>E</strong>ntscheidungen treffen (Prioritäten), <strong>N</strong>achkontrolle.</p>
<p><strong>Pareto-Prinzip (80/20-Regel):</strong> Mit 20 % des Aufwands erreicht man oft 80 % des Ergebnisses.</p>
`
    },
    {
      id: 'team',
      title: 'Teamarbeit und Konfliktmanagement',
      content: `
<h3>Phasen der Teamentwicklung (Tuckman)</h3>
<ol>
  <li><strong>Forming</strong> – Orientierung, Kennenlernen, Unsicherheit</li>
  <li><strong>Storming</strong> – Konflikte, Machtkämpfe, Rollen werden ausgehandelt</li>
  <li><strong>Norming</strong> – Regeln und Normen entstehen, Zusammenhalt wächst</li>
  <li><strong>Performing</strong> – produktive Zusammenarbeit, Aufgabe im Fokus</li>
  <li><strong>Adjourning</strong> – Auflösung des Teams (z. B. nach Projektende)</li>
</ol>

<h3>Merkmale eines guten Teams</h3>
<p>Gemeinsame Ziele, klare Aufgabenverteilung (Organigramm, Stellenbeschreibungen), offene Kommunikation, gegenseitige Unterstützung, regelmäßige <strong>Teambesprechungen</strong> mit Protokoll.</p>

<h3>Feedback geben und nehmen</h3>
<ul>
  <li><strong>Geben:</strong> zeitnah, konkret, beschreibend statt wertend, in <strong>Ich-Botschaften</strong>, mit Positivem beginnen, Verbesserungsvorschlag machen.</li>
  <li><strong>Nehmen:</strong> zuhören, nicht rechtfertigen, nachfragen, bedanken, dann entscheiden, was man annimmt.</li>
</ul>

<h3>Konflikte</h3>
<p>Konflikte entstehen z. B. durch unterschiedliche Interessen (Urlaub, Arbeitszeiten), unklare Zuständigkeiten, Kommunikationsfehler oder persönliche Abneigungen. Ungelöste Konflikte eskalieren und belasten das Praxisklima.</p>
<p><strong>Konfliktlösung in Schritten:</strong></p>
<ol>
  <li>Konflikt ansprechen – zeitnah, unter vier Augen, in ruhiger Atmosphäre</li>
  <li>Sichtweisen beider Seiten anhören (aktives Zuhören)</li>
  <li>Gemeinsame Interessen herausarbeiten</li>
  <li>Lösungen sammeln und bewerten</li>
  <li>Vereinbarung treffen und später überprüfen</li>
</ol>
<div class="info"><strong>Win-win-Lösung (Konsens):</strong> Beide Seiten gewinnen. Gegensätze: Kompromiss (beide geben nach), Durchsetzung (einer gewinnt), Flucht/Vermeidung (Konflikt bleibt bestehen). Bei festgefahrenen Konflikten hilft eine neutrale Person (Mediation).</div>

<h3>Mobbing</h3>
<p>Systematisches, wiederholtes Schikanieren über einen längeren Zeitraum. Betroffene sollten Vorfälle dokumentieren (Mobbing-Tagebuch), Vertrauenspersonen und die Praxisleitung einbeziehen. Arbeitgeber haben eine <strong>Fürsorgepflicht</strong>.</p>
`
    },
    {
      id: 'qm',
      title: 'Qualitätsmanagement',
      content: `
<p>Nach der <strong>QM-Richtlinie des Gemeinsamen Bundesausschusses</strong> sind alle Vertragsarztpraxen verpflichtet, ein einrichtungsinternes Qualitätsmanagement einzuführen und weiterzuentwickeln.</p>

<h3>Qualitätsdimensionen (nach Donabedian)</h3>
<ul>
  <li><strong>Strukturqualität</strong> – Rahmenbedingungen: Räume, Geräte, Personal, Qualifikation</li>
  <li><strong>Prozessqualität</strong> – Abläufe: Terminvergabe, Hygiene, Behandlungsabläufe</li>
  <li><strong>Ergebnisqualität</strong> – Ergebnis: Behandlungserfolg, Patientenzufriedenheit</li>
</ul>

<h3>Der PDCA-Zyklus (Deming-Kreis)</h3>
<ol>
  <li><strong>Plan</strong> – Ziel festlegen, Maßnahmen planen</li>
  <li><strong>Do</strong> – Maßnahmen umsetzen</li>
  <li><strong>Check</strong> – Ergebnisse überprüfen</li>
  <li><strong>Act</strong> – Verbesserungen dauerhaft einführen bzw. nachsteuern; dann beginnt der Zyklus erneut</li>
</ol>

<h3>QM-Instrumente in der Praxis</h3>
<ul>
  <li><strong>Prozessbeschreibungen</strong>, Checklisten und Verfahrensanweisungen (z. B. Notfall, Hygiene, Aufbereitung)</li>
  <li><strong>Organigramm</strong> und Zuständigkeiten</li>
  <li><strong>Patientenbefragungen</strong> und <strong>Beschwerdemanagement</strong></li>
  <li><strong>Fehlermanagement</strong> und Risikomanagement, z. B. anonymes Berichtssystem (CIRS – Critical Incident Reporting System)</li>
  <li><strong>Teambesprechungen</strong> und Fortbildungen</li>
  <li>Notfallmanagement, Hygienemanagement, Arzneimitteltherapiesicherheit</li>
</ul>

<h3>QM-Systeme</h3>
<p>Die Praxis kann ein System frei wählen, z. B. <strong>QEP</strong> (Qualität und Entwicklung in Praxen – von KVen und KBV), <strong>DIN EN ISO 9001</strong> oder <strong>EPA</strong> (Europäisches Praxisassessment). Eine Zertifizierung ist freiwillig.</p>

<div class="merke"><strong>Fehlerkultur:</strong> Fehler sind Chancen zur Verbesserung. Ziel ist nicht die Suche nach Schuldigen, sondern das Erkennen und Beseitigen von Ursachen.</div>
`
    },
    {
      id: 'arbeitsschutz',
      title: 'Arbeitsschutz und Ergonomie',
      content: `
<h3>Arbeitsschutzgesetz und Gefährdungsbeurteilung</h3>
<p>Der Arbeitgeber muss nach dem <strong>Arbeitsschutzgesetz</strong> eine <strong>Gefährdungsbeurteilung</strong> für alle Arbeitsplätze erstellen und Schutzmaßnahmen festlegen. Reihenfolge der Maßnahmen nach dem <strong>STOP-Prinzip</strong>:</p>
<ol>
  <li><strong>S</strong>ubstitution – Gefahrenquelle ersetzen (z. B. Sicherheitskanülen)</li>
  <li><strong>T</strong>echnische Maßnahmen (z. B. Abwurfbehälter, Abzug)</li>
  <li><strong>O</strong>rganisatorische Maßnahmen (z. B. Unterweisung, Hygieneplan)</li>
  <li><strong>P</strong>ersönliche Schutzausrüstung (Handschuhe, Schutzbrille)</li>
</ol>

<h3>Arbeitszeitgesetz (Erwachsene)</h3>
<ul>
  <li>Werktägliche Arbeitszeit höchstens <strong>8 Stunden</strong>, Verlängerung auf 10 Stunden möglich, wenn im Durchschnitt von 6 Monaten 8 Stunden nicht überschritten werden.</li>
  <li>Ruhepausen: <strong>30 Minuten</strong> bei mehr als 6 bis 9 Stunden, <strong>45 Minuten</strong> bei mehr als 9 Stunden.</li>
  <li>Ruhezeit zwischen zwei Arbeitstagen mindestens <strong>11 Stunden</strong>.</li>
</ul>

<h3>Mutterschutz</h3>
<ul>
  <li>Schwangere sollen ihre Schwangerschaft mitteilen, sobald sie davon wissen, damit Schutzmaßnahmen greifen können.</li>
  <li>Schutzfrist <strong>6 Wochen vor</strong> und <strong>8 Wochen nach</strong> der Entbindung (bei Früh- und Mehrlingsgeburten 12 Wochen).</li>
  <li>Beschäftigungsverbote bei Infektionsgefahr, z. B. Umgang mit spitzen/scharfen Instrumenten, Kontakt zu Patienten mit bestimmten Infektionen – nach Gefährdungsbeurteilung.</li>
  <li>Kündigungsschutz während der Schwangerschaft und bis 4 Monate nach der Entbindung.</li>
  <li>Seit 1.6.2025 gilt Mutterschutz auch nach einer <strong>Fehlgeburt ab der 13. Schwangerschaftswoche</strong>: 2 Wochen (ab 13. SSW), 6 Wochen (ab 17. SSW), 8 Wochen (ab 20. SSW). Die Frau kann darauf verzichten.</li>
</ul>

<h3>Ergonomie am Arbeitsplatz</h3>
<ul>
  <li>Bildschirm: Oberkante auf oder leicht unter Augenhöhe, Abstand ca. 50–70 cm, blendfrei seitlich zum Fenster.</li>
  <li>Stuhl: Füße flach auf dem Boden, Ober- und Unterschenkel ca. im rechten Winkel, Rückenlehne nutzen.</li>
  <li>Rückengerechtes Heben: in die Knie gehen, Last nah am Körper, Rücken gerade, nicht verdrehen.</li>
</ul>
`
    }
    ,{
      id: 'praxiskommunikation',
      title: 'Telefon, Post und Schriftverkehr',
      content: `
<h3>Professionell telefonieren</h3>
<ol>
  <li><strong>Meldeformel:</strong> Praxisname, eigener Name, Gruß – z. B. „Praxis Dr. Weber, Sie sprechen mit Frau Kaya, guten Morgen."</li>
  <li><strong>Anliegen erfassen:</strong> zuhören, nachfragen, Notizen machen (Name, Geburtsdatum, Rückrufnummer, Anliegen)</li>
  <li><strong>Dringlichkeit einschätzen:</strong> Warnzeichen wie Brustschmerz, Atemnot, Lähmungen, starke Blutung → 112 bzw. sofort Ärztin informieren</li>
  <li><strong>Lösung anbieten:</strong> Termin, Rückruf, Weiterleitung</li>
  <li><strong>Zusammenfassen und verabschieden</strong></li>
</ol>
<ul>
  <li>Lächeln hört man – freundliche Stimme, deutliche Aussprache</li>
  <li>Rückrufe zuverlässig erledigen und dokumentieren</li>
  <li>Datenschutz: Keine Gespräche mit Namen und Diagnosen, die Wartende mithören können; keine Auskünfte an Unbekannte</li>
  <li>Anrufbeantworter außerhalb der Sprechzeiten mit Sprechzeiten, Bereitschaftsdienst <strong>116 117</strong> und Notruf <strong>112</strong></li>
</ul>

<h3>Posteingang</h3>
<ol>
  <li>Post öffnen (außer als „persönlich/vertraulich" gekennzeichnet), mit <strong>Eingangsstempel</strong> versehen</li>
  <li>Sortieren: Befunde und Arztbriefe, Rechnungen, Anfragen von Kassen/Behörden, Werbung</li>
  <li>Befunde der Ärztin/dem Arzt <strong>vorlegen</strong> – erst nach Sichtung (Kürzel) in die Patientenakte einpflegen bzw. scannen</li>
  <li>Fristen (z. B. Anfragen von Krankenkassen, MD, Versorgungsämtern) notieren</li>
</ol>
<p>Elektronisch eingehende Arztbriefe kommen heute oft über <strong>KIM</strong> (Kommunikation im Medizinwesen) – sicher und verschlüsselt. Normale E-Mail ist für Patientendaten ungeeignet.</p>

<h3>Postausgang</h3>
<p>Briefe mit Patientendaten nur im verschlossenen Umschlag, korrekt adressiert. Bei Faxversand Empfängernummer genau prüfen (Fehlversand = Datenschutzverstoß). Wichtige Versandarten: Standardbrief, Einschreiben (mit Nachweis), Einschreiben Rückschein (Empfang wird bestätigt).</p>

<h3>Geschäftsbriefe nach DIN 5008</h3>
<ul>
  <li>Aufbau: Briefkopf, Anschriftfeld, Informationsblock (Datum, Zeichen), Betreff (ohne das Wort „Betreff"), Anrede, Text, Gruß, Unterschrift, Anlagenvermerk</li>
  <li>Datum numerisch: <strong>2026-03-15</strong> oder <strong>15.03.2026</strong></li>
  <li>Klare, freundliche Sprache, Absätze, kurze Sätze; Fachbegriffe für Patienten erklären</li>
</ul>

<h3>Praxis-Ablage und Archiv</h3>
<p>Ordnungssysteme: alphabetisch, numerisch, chronologisch oder nach Sachgebieten. Akten von Verstorbenen oder abgeschlossene Fälle werden bis zum Ende der Aufbewahrungsfrist datenschutzgerecht archiviert und anschließend vernichtet (Aktenvernichter mit geeigneter Sicherheitsstufe oder zertifizierter Entsorger).</p>
`
    },
    {
      id: 'it-sicherheit',
      title: 'IT-Sicherheit und Datenschutz im Praxisalltag',
      content: `
<p>Arztpraxen verarbeiten hochsensible Daten und sind ein Ziel für Cyberangriffe. Seit 2021 gilt die <strong>IT-Sicherheitsrichtlinie der KBV</strong> (§ 390 SGB V), die je nach Praxisgröße verbindliche Mindestanforderungen festlegt.</p>

<h3>Typische Gefahren</h3>
<ul>
  <li><strong>Phishing:</strong> gefälschte E-Mails, die zu Klicks auf Links oder zur Eingabe von Passwörtern verleiten</li>
  <li><strong>Schadsoftware/Ransomware:</strong> verschlüsselt Daten und erpresst Lösegeld – die Praxis ist dann nicht mehr arbeitsfähig</li>
  <li>Unsichere Passwörter, nicht aktualisierte Software, fremde USB-Sticks</li>
  <li>„Social Engineering": Anrufer geben sich als Techniker, Krankenkasse oder Polizei aus</li>
</ul>

<h3>Schutzmaßnahmen</h3>
<ul>
  <li><strong>Starke Passwörter</strong> (lang, nicht wiederverwenden), nicht notieren oder weitergeben; eigene Zugänge für jede Person</li>
  <li><strong>Bildschirmsperre</strong> beim Verlassen des Arbeitsplatzes (Windows: Windows-Taste + L)</li>
  <li><strong>Updates</strong> von Betriebssystem und Programmen zeitnah einspielen, Virenschutz aktuell halten</li>
  <li><strong>Datensicherung (Backup)</strong> regelmäßig, verschlüsselt und getrennt vom Praxisnetz aufbewahren; Wiederherstellung testen. Faustregel 3-2-1: 3 Kopien, 2 Speichermedien, 1 außer Haus</li>
  <li>E-Mail-Anhänge und Links unbekannter Absender nicht öffnen; im Zweifel nachfragen</li>
  <li>Keine privaten Geräte oder USB-Sticks an Praxisrechnern</li>
  <li>WLAN für Patienten vom Praxisnetz trennen</li>
</ul>

<h3>Datenschutz am Empfang</h3>
<ul>
  <li>Diskretionszone am Tresen, Bildschirm vom Patienten abgewandt</li>
  <li>Patienten im Wartezimmer nicht mit Diagnose aufrufen</li>
  <li>Befunde, Rezepte und Überweisungen nicht offen liegen lassen</li>
  <li>Rezeptabholung durch Dritte nur mit Vollmacht bzw. nach Absprache</li>
</ul>

<h3>Wenn etwas passiert ist</h3>
<p>Verdacht auf Datenpanne oder Angriff (z. B. Fehlversand, verlorener Stick, verdächtige Bildschirmmeldung): <strong>sofort</strong> der Praxisleitung bzw. dem Datenschutzbeauftragten melden, Rechner vom Netz trennen, nichts verschweigen. Meldepflichtige Datenschutzverletzungen müssen innerhalb von <strong>72 Stunden</strong> der Aufsichtsbehörde gemeldet werden.</p>
`
    }
  ],
  cards: [
    { q: 'Vor- und Nachteile des Bestellsystems?', a: 'Vorteile: planbar, kurze Wartezeiten. Nachteile: weniger flexibel, Ausfälle durch nicht erschienene Patienten.' },
    { q: 'Was bedeutet das Eisenhower-Prinzip?', a: 'Aufgaben nach Wichtigkeit und Dringlichkeit einteilen: A sofort, B planen, C delegieren, D nicht bearbeiten.' },
    { q: 'Wofür steht ALPEN?', a: 'Aufgaben notieren, Länge schätzen, Pufferzeiten einplanen, Entscheidungen treffen, Nachkontrolle.' },
    { q: 'Nenne die Phasen der Teamentwicklung nach Tuckman.', a: 'Forming, Storming, Norming, Performing, Adjourning.' },
    { q: 'Wofür steht PDCA?', a: 'Plan, Do, Check, Act – Zyklus der kontinuierlichen Verbesserung.' },
    { q: 'Was sind Struktur-, Prozess- und Ergebnisqualität?', a: 'Struktur: Rahmenbedingungen. Prozess: Abläufe. Ergebnis: Behandlungserfolg, Zufriedenheit.' },
    { q: 'Was ist CIRS?', a: 'Critical Incident Reporting System – anonymes Berichtssystem für Fehler und Beinahe-Fehler.' },
    { q: 'Ist QM für Vertragsarztpraxen Pflicht?', a: 'Ja, nach der QM-Richtlinie des G-BA. Eine Zertifizierung ist freiwillig.' },
    { q: 'Was bedeutet das STOP-Prinzip?', a: 'Substitution, Technische, Organisatorische, Persönliche Schutzmaßnahmen – in dieser Reihenfolge.' },
    { q: 'Ruhepausen für Erwachsene nach dem Arbeitszeitgesetz?', a: '30 Min. bei mehr als 6 Std., 45 Min. bei mehr als 9 Std.' },
    { q: 'Mindestruhezeit zwischen zwei Arbeitstagen?', a: '11 Stunden.' },
    { q: 'Mutterschutzfristen?', a: '6 Wochen vor und 8 Wochen nach der Entbindung (12 Wochen bei Früh-/Mehrlingsgeburt).' },
    { q: 'Gilt Mutterschutz auch nach einer Fehlgeburt?', a: 'Ja, seit Juni 2025 ab der 13. SSW: 2 Wochen (ab 13. SSW), 6 Wochen (ab 17.), 8 Wochen (ab 20.); Verzicht möglich.' },
    { q: 'Was ist eine Win-win-Lösung?', a: 'Eine Konfliktlösung, bei der beide Seiten ihre Interessen verwirklicht sehen (Konsens).' }
    ,{ q: 'Was gehört zur Meldeformel am Telefon?', a: 'Praxisname, eigener Name und Gruß.' }
    ,{ q: 'Was passiert mit eingehenden Befunden?', a: 'Eingangsstempel, der Ärztin/dem Arzt vorlegen, erst nach Sichtung in die Akte einpflegen.' }
    ,{ q: 'Was ist KIM?', a: 'Kommunikation im Medizinwesen – sicherer, verschlüsselter E-Mail-Dienst der Telematikinfrastruktur.' }
    ,{ q: 'Wie wird das Datum nach DIN 5008 numerisch geschrieben?', a: '2026-03-15 oder 15.03.2026.' }
    ,{ q: 'Was ist Phishing?', a: 'Gefälschte Nachrichten, die zu Klicks oder Passworteingaben verleiten sollen.' }
    ,{ q: 'Was besagt die 3-2-1-Regel für Backups?', a: '3 Kopien der Daten, auf 2 verschiedenen Medien, 1 Kopie außer Haus.' }
    ,{ q: 'Welche Richtlinie regelt die IT-Sicherheit in Arztpraxen?', a: 'Die IT-Sicherheitsrichtlinie der KBV (§ 390 SGB V).' }
  ],
  quiz: [
    {
      q: 'Welche Aufgabe gehört nach dem Eisenhower-Prinzip in den Quadranten „wichtig, aber nicht dringend"?',
      options: ['Ein Notfallpatient steht an der Anmeldung', 'Das Hygieneplan-Update für das nächste Quartal', 'Werbeprospekte sortieren', 'Ein klingelndes Telefon'],
      correct: 1,
      explanation: 'Wichtige, nicht dringende Aufgaben werden terminiert und geplant (B-Aufgaben).'
    },
    {
      q: 'In welcher Phase der Teamentwicklung treten typischerweise Konflikte um Rollen auf?',
      options: ['Forming', 'Storming', 'Norming', 'Performing'],
      correct: 1,
      explanation: 'In der Storming-Phase werden Rollen und Machtverhältnisse ausgehandelt – Konflikte sind typisch.'
    },
    {
      q: 'Welcher Schritt des PDCA-Zyklus überprüft, ob eine Maßnahme gewirkt hat?',
      options: ['Plan', 'Do', 'Check', 'Act'],
      correct: 2,
      explanation: 'In der Check-Phase werden die Ergebnisse überprüft und mit dem Ziel verglichen.'
    },
    {
      q: 'Welche Untersuchung sollte bevorzugt früh morgens terminiert werden?',
      options: ['Impfung', 'Nüchtern-Blutentnahme', 'Verbandwechsel', 'Beratungsgespräch'],
      correct: 1,
      explanation: 'Nüchtern-Untersuchungen (Blutentnahme, Oberbauchsonografie) werden früh gelegt, damit Patienten nicht lange hungern müssen.'
    },
    {
      q: 'Welche Aussagen zum Qualitätsmanagement in Arztpraxen sind richtig? (2 Antworten)',
      options: ['QM ist nach G-BA-Richtlinie verpflichtend', 'Jede Praxis muss nach ISO 9001 zertifiziert sein', 'Ein Beschwerdemanagement gehört zu den QM-Instrumenten', 'QM ist nur für Krankenhäuser vorgeschrieben'],
      correct: [0, 2],
      explanation: 'QM ist Pflicht, das System ist frei wählbar und eine Zertifizierung freiwillig. Beschwerdemanagement ist ein typisches Instrument.'
    },
    {
      q: 'Eine Kollegin kritisiert Sie: „Du räumst nie den Behandlungsraum auf!" Welche Formulierung wäre ein besseres Feedback?',
      options: ['„Du bist echt unordentlich."', '„Mir ist aufgefallen, dass heute nach der Blutentnahme Tupfer liegen geblieben sind. Kannst du darauf achten?"', '„Alle beschweren sich über dich."', '„Mach einfach deinen Job."'],
      correct: 1,
      explanation: 'Gutes Feedback ist konkret, beschreibend, in Ich-Form und enthält einen Verbesserungsvorschlag.'
    },
    {
      q: 'Welche Schutzmaßnahme hat nach dem STOP-Prinzip Vorrang?',
      options: ['Schutzhandschuhe tragen', 'Unterweisung der Mitarbeitenden', 'Einsatz von Sicherheitskanülen statt herkömmlicher Kanülen', 'Schutzbrille tragen'],
      correct: 2,
      explanation: 'Substitution bzw. technische Maßnahmen haben Vorrang vor organisatorischen und persönlichen Maßnahmen.'
    },
    {
      q: 'Eine MFA arbeitet 9,5 Stunden. Wie lange müssen ihre Ruhepausen mindestens sein?',
      options: ['15 Minuten', '30 Minuten', '45 Minuten', '60 Minuten'],
      correct: 2,
      explanation: 'Nach dem Arbeitszeitgesetz: mehr als 9 Stunden Arbeitszeit → mindestens 45 Minuten Pause.'
    },
    {
      q: 'Zu welcher Qualitätsdimension gehört die Qualifikation des Personals?',
      options: ['Strukturqualität', 'Prozessqualität', 'Ergebnisqualität', 'Servicequalität'],
      correct: 0,
      explanation: 'Personal, Räume und Ausstattung gehören zur Strukturqualität.'
    }
    ,{
      q: 'Eine Anruferin schildert starke Brustschmerzen seit 20 Minuten. Was ist richtig?',
      options: ['Termin für morgen früh vergeben', 'Sofort Notruf 112 empfehlen bzw. auslösen und die Ärztin informieren', 'Auf die offene Sprechstunde verweisen', 'Bitten, in einer Stunde nochmal anzurufen'],
      correct: 1,
      explanation: 'Brustschmerz über 5 Minuten ist ein Warnzeichen für einen Herzinfarkt – sofort Rettungsdienst.'
    }
    ,{
      q: 'Wie wird mit einem eingehenden Laborbefund richtig umgegangen?',
      options: ['Direkt dem Patienten per normaler E-Mail schicken', 'Mit Eingangsstempel versehen und der Ärztin zur Sichtung vorlegen', 'Ungelesen in die Akte heften', 'Am Empfang auslegen, bis der Patient kommt'],
      correct: 1,
      explanation: 'Befunde muss die Ärztin sichten, bevor sie abgelegt oder mitgeteilt werden.'
    }
    ,{
      q: 'Welche Maßnahmen schützen die Praxis-IT? (2 Antworten)',
      options: ['Ein gemeinsames Passwort für alle Mitarbeitenden', 'Regelmäßige, getrennt aufbewahrte Backups', 'Bildschirmsperre beim Verlassen des Arbeitsplatzes', 'Unbekannte USB-Sticks ausprobieren'],
      correct: [1, 2],
      explanation: 'Getrennte Backups und Bildschirmsperren sind Grundmaßnahmen. Gemeinsame Passwörter und fremde USB-Sticks sind Risiken.'
    }
    ,{
      q: 'Eine MFA hat versehentlich einen Arztbrief an die falsche Faxnummer gesendet. Was tut sie?',
      options: ['Nichts, es merkt ja niemand', 'Sofort der Praxisleitung bzw. dem Datenschutzbeauftragten melden', 'Den Brief nochmal an dieselbe Nummer senden', 'Den Patienten anrufen und ihn bitten, es nicht zu melden'],
      correct: 1,
      explanation: 'Ein Fehlversand ist eine Datenpanne; sie muss intern gemeldet und ggf. innerhalb von 72 Stunden der Aufsichtsbehörde gemeldet werden.'
    }
    ,{
      q: 'Welche Nummer gehört auf den Anrufbeantworter außerhalb der Sprechzeiten für dringende, nicht lebensbedrohliche Fälle?',
      options: ['110', '116 117', '19222', '115'],
      correct: 1,
      explanation: '116 117 ist der ärztliche Bereitschaftsdienst der KVen.'
    }
  ]
});
