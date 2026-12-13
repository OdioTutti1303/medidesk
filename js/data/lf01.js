window.MFA = window.MFA || { lernfelder: [], glossary: [] };
window.MFA.lernfelder.push({
  id: 'lf01',
  nr: 1,
  title: 'Im Beruf und Gesundheitswesen orientieren',
  short: 'Beruf & Gesundheitswesen',
  color: '#0f766e',
  summary: 'Duale Ausbildung, Rechte und Pflichten, Aufbau des Gesundheitswesens, Sozialversicherung, Schweigepflicht und Datenschutz.',
  lessons: [
    {
      id: 'ausbildung',
      title: 'Die duale Ausbildung zur MFA',
      content: `
<p>Die Ausbildung zur <strong>Medizinischen Fachangestellten (MFA)</strong> ist eine <strong>duale Ausbildung</strong>: Sie findet an zwei Lernorten statt – im <strong>Ausbildungsbetrieb</strong> (Arztpraxis, MVZ, Klinikambulanz) und in der <strong>Berufsschule</strong>. Sie dauert in der Regel <strong>3 Jahre</strong> und kann bei guten Leistungen verkürzt werden.</p>

<h3>Rechtliche Grundlagen</h3>
<ul>
  <li><strong>Berufsbildungsgesetz (BBiG)</strong> – regelt Ausbildungsvertrag, Probezeit, Kündigung, Rechte und Pflichten.</li>
  <li><strong>Ausbildungsverordnung</strong> – legt die Inhalte für den Betrieb fest (Ausbildungsrahmenplan).</li>
  <li><strong>Rahmenlehrplan</strong> der Kultusministerkonferenz – legt die Inhalte für die Berufsschule fest (12 Lernfelder).</li>
  <li><strong>Jugendarbeitsschutzgesetz (JArbSchG)</strong> – gilt für Auszubildende unter 18 Jahren.</li>
</ul>
<p><strong>Zuständige Stelle</strong> für die MFA-Ausbildung ist die <strong>Landesärztekammer</strong>. Sie trägt den Vertrag in das Verzeichnis der Ausbildungsverhältnisse ein, überwacht die Ausbildung und nimmt die Prüfungen ab.</p>

<h3>Der Ausbildungsvertrag</h3>
<p>Der Vertrag muss <strong>vor Beginn</strong> der Ausbildung geschlossen werden. Er enthält u. a. Art und Ziel der Ausbildung, Beginn und Dauer, Ausbildungsstätte, tägliche Arbeitszeit, Dauer der Probezeit, Höhe der Vergütung, Urlaub und Kündigungsvoraussetzungen.</p>
<ul>
  <li><strong>Probezeit:</strong> mindestens 1, höchstens 4 Monate. In dieser Zeit können beide Seiten <strong>jederzeit ohne Frist</strong> kündigen.</li>
  <li><strong>Nach der Probezeit:</strong> Der Ausbildende kann nur noch <strong>fristlos aus wichtigem Grund</strong> kündigen. Die/der Auszubildende kann zusätzlich mit einer Frist von <strong>4 Wochen</strong> kündigen, wenn sie/er die Ausbildung aufgeben oder einen anderen Beruf erlernen will.</li>
  <li>Eine Kündigung muss immer <strong>schriftlich</strong> erfolgen, nach der Probezeit mit Angabe der Gründe.</li>
</ul>

<h3>Pflichten im Ausbildungsverhältnis</h3>
<table>
  <thead><tr><th>Pflichten der/des Auszubildenden</th><th>Pflichten der/des Ausbildenden</th></tr></thead>
  <tbody>
    <tr><td>Lernpflicht – sich bemühen, die Fähigkeiten zu erwerben</td><td>Ausbildungspflicht – Inhalte planmäßig vermitteln</td></tr>
    <tr><td>Berufsschulpflicht, Teilnahme an Prüfungen</td><td>Freistellung für Berufsschule und Prüfungen</td></tr>
    <tr><td>Weisungen befolgen, Ordnung beachten</td><td>Nur ausbildungsbezogene Tätigkeiten übertragen</td></tr>
    <tr><td>Schweigepflicht</td><td>Vergütung zahlen, Ausbildungsmittel kostenlos stellen</td></tr>
    <tr><td>Ausbildungsnachweis führen</td><td>Ausbildungsnachweis prüfen, Zeugnis ausstellen</td></tr>
  </tbody>
</table>

<h3>Jugendarbeitsschutz (unter 18 Jahren)</h3>
<ul>
  <li>Höchstens <strong>8 Stunden täglich</strong> und <strong>40 Stunden wöchentlich</strong>, 5-Tage-Woche.</li>
  <li>Ruhepausen: <strong>30 Minuten</strong> bei mehr als 4,5 bis 6 Stunden, <strong>60 Minuten</strong> bei mehr als 6 Stunden Arbeitszeit.</li>
  <li>Ein Berufsschultag mit mehr als 5 Unterrichtsstunden (à 45 Min.) wird einmal pro Woche mit 8 Stunden angerechnet.</li>
  <li>Urlaub: mind. 30 Werktage (unter 16), 27 Werktage (unter 17), 25 Werktage (unter 18).</li>
  <li>Erstuntersuchung durch eine Ärztin/einen Arzt vor Beginn; Nachuntersuchung nach einem Jahr.</li>
</ul>

<div class="merke"><strong>Merke:</strong> Probezeit 1–4 Monate. Danach ist das Ausbildungsverhältnis für den Betrieb praktisch nur noch fristlos aus wichtigem Grund kündbar.</div>

<h3>Die Abschlussprüfung</h3>
<p>Die Prüfung wird vor der Landesärztekammer abgelegt. Sie besteht aus einem <strong>schriftlichen</strong> Teil (Behandlungsassistenz, Betriebsorganisation und -verwaltung, Wirtschafts- und Sozialkunde) und einem <strong>praktischen</strong> Teil. Vorher findet eine <strong>Zwischenprüfung</strong> statt. Bestanden ist in der Regel ab <strong>50 von 100 Punkten</strong>.</p>
`
    },
    {
      id: 'gesundheitswesen',
      title: 'Aufbau des Gesundheitswesens',
      content: `
<p>Das deutsche Gesundheitswesen beruht auf dem Prinzip der <strong>Selbstverwaltung</strong>: Der Staat setzt den gesetzlichen Rahmen (v. a. das <strong>Sozialgesetzbuch V</strong>), die Details regeln Ärzteschaft und Krankenkassen gemeinsam.</p>

<h3>Wichtige Institutionen</h3>
<table>
  <thead><tr><th>Institution</th><th>Aufgabe</th></tr></thead>
  <tbody>
    <tr><td><strong>Bundesministerium für Gesundheit (BMG)</strong></td><td>Gesetzgebung und Rechtsaufsicht</td></tr>
    <tr><td><strong>Gemeinsamer Bundesausschuss (G-BA)</strong></td><td>Oberstes Gremium der Selbstverwaltung; legt in Richtlinien fest, welche Leistungen die GKV bezahlt</td></tr>
    <tr><td><strong>Kassenärztliche Vereinigung (KV)</strong></td><td>Vertritt die Vertragsärzte eines Bundeslandes, verteilt das Honorar, stellt den Sicherstellungsauftrag (ambulante Versorgung, Bereitschaftsdienst 116 117) sicher</td></tr>
    <tr><td><strong>Kassenärztliche Bundesvereinigung (KBV)</strong></td><td>Dachorganisation der KVen; verhandelt u. a. den EBM</td></tr>
    <tr><td><strong>Landesärztekammer</strong></td><td>Berufsständische Vertretung <em>aller</em> Ärztinnen und Ärzte; Berufsordnung, Weiterbildung, zuständige Stelle für die MFA-Ausbildung</td></tr>
    <tr><td><strong>Gesundheitsamt</strong></td><td>Öffentlicher Gesundheitsdienst: Infektionsschutz, Meldewesen, Hygieneüberwachung</td></tr>
  </tbody>
</table>

<div class="info"><strong>Unterschied KV und Ärztekammer:</strong> Mitglied der KV sind nur Ärzte, die gesetzlich Versicherte behandeln (Vertragsärzte). Mitglied der Ärztekammer ist <em>jede</em> approbierte Ärztin bzw. jeder approbierte Arzt (Pflichtmitgliedschaft).</div>

<h3>Versorgungsbereiche</h3>
<ul>
  <li><strong>Ambulante Versorgung:</strong> Haus- und Facharztpraxen, Medizinische Versorgungszentren (MVZ)</li>
  <li><strong>Stationäre Versorgung:</strong> Krankenhäuser</li>
  <li><strong>Rehabilitation:</strong> Reha-Kliniken, ambulante Reha</li>
  <li><strong>Pflege:</strong> ambulante Pflegedienste, Pflegeheime</li>
</ul>

<h3>Praxisformen</h3>
<ul>
  <li><strong>Einzelpraxis</strong> – eine Ärztin/ein Arzt</li>
  <li><strong>Berufsausübungsgemeinschaft (BAG)</strong>, früher Gemeinschaftspraxis – gemeinsame Patientenkartei und Abrechnung</li>
  <li><strong>Praxisgemeinschaft</strong> – nur Räume, Geräte und Personal werden geteilt; getrennte Patienten und Abrechnung</li>
  <li><strong>Medizinisches Versorgungszentrum (MVZ)</strong> – ärztlich geleitete Einrichtung, Ärzte oft angestellt</li>
</ul>

<h3>Das Hausarztprinzip</h3>
<p>Die Hausärztin/der Hausarzt ist die erste Anlaufstelle („Lotse") und koordiniert die Behandlung. Bei der <strong>hausarztzentrierten Versorgung (HzV)</strong> verpflichten sich Versicherte, immer zuerst ihre Hausarztpraxis aufzusuchen.</p>
`
    },
    {
      id: 'sozialversicherung',
      title: 'Die Sozialversicherung',
      content: `
<p>Die Sozialversicherung schützt gegen die großen Lebensrisiken. Sie beruht auf dem <strong>Solidaritätsprinzip</strong>: Beiträge richten sich nach dem Einkommen, Leistungen nach dem Bedarf.</p>

<h3>Die fünf Säulen</h3>
<table>
  <thead><tr><th>Zweig</th><th>Seit</th><th>Träger</th><th>Beiträge</th></tr></thead>
  <tbody>
    <tr><td>Krankenversicherung (SGB V)</td><td>1883</td><td>Krankenkassen (AOK, Ersatzkassen, BKK, IKK …)</td><td>Arbeitnehmer und Arbeitgeber je zur Hälfte (allg. Satz 14,6 % + kassenindividueller Zusatzbeitrag)</td></tr>
    <tr><td>Unfallversicherung (SGB VII)</td><td>1884</td><td>Berufsgenossenschaften (für Praxen: BGW), Unfallkassen</td><td><strong>Nur Arbeitgeber</strong></td></tr>
    <tr><td>Rentenversicherung (SGB VI)</td><td>1889</td><td>Deutsche Rentenversicherung</td><td>je zur Hälfte</td></tr>
    <tr><td>Arbeitslosenversicherung (SGB III)</td><td>1927</td><td>Bundesagentur für Arbeit</td><td>je zur Hälfte</td></tr>
    <tr><td>Pflegeversicherung (SGB XI)</td><td>1995</td><td>Pflegekassen (bei den Krankenkassen)</td><td>je zur Hälfte (Ausnahme Sachsen; Zuschlag für Kinderlose trägt AN)</td></tr>
  </tbody>
</table>

<div class="merke"><strong>Merke:</strong> Die gesetzliche Unfallversicherung zahlt <strong>allein der Arbeitgeber</strong>. Sie greift bei Arbeitsunfällen, Wegeunfällen und Berufskrankheiten – Abrechnung über den <strong>Durchgangsarzt (D-Arzt)</strong> nach UV-GOÄ.</div>

<h3>Gesetzliche (GKV) und private Krankenversicherung (PKV)</h3>
<table>
  <thead><tr><th></th><th>GKV</th><th>PKV</th></tr></thead>
  <tbody>
    <tr><td>Beitrag</td><td>einkommensabhängig</td><td>risikoabhängig (Alter, Gesundheitszustand, Tarif)</td></tr>
    <tr><td>Familie</td><td>Familienversicherung beitragsfrei möglich</td><td>jede Person eigener Vertrag</td></tr>
    <tr><td>Prinzip</td><td>Sachleistungsprinzip – Arzt rechnet mit der KV ab</td><td>Kostenerstattungsprinzip – Patient erhält Rechnung</td></tr>
    <tr><td>Gebührenordnung</td><td>EBM</td><td>GOÄ</td></tr>
  </tbody>
</table>

<h3>Personenkreise in der GKV</h3>
<ul>
  <li><strong>Pflichtversicherte:</strong> Arbeitnehmer unterhalb der Versicherungspflichtgrenze, Auszubildende, Rentner, Studierende, Arbeitslose</li>
  <li><strong>Freiwillig Versicherte:</strong> z. B. Arbeitnehmer über der Versicherungspflichtgrenze, Selbstständige</li>
  <li><strong>Familienversicherte:</strong> Ehepartner und Kinder ohne oder mit geringem eigenen Einkommen</li>
</ul>

<h3>Sonstige Kostenträger</h3>
<p>Neben GKV und PKV gibt es weitere Kostenträger, z. B. die <strong>Unfallversicherung</strong> (BG), die <strong>Bundeswehr</strong>/<strong>Bundespolizei</strong> (freie Heilfürsorge), die <strong>Sozialämter</strong> und Beihilfestellen für Beamte.</p>
`
    },
    {
      id: 'schweigepflicht',
      title: 'Schweigepflicht und Datenschutz',
      content: `
<p>Patientinnen und Patienten vertrauen der Praxis sehr persönliche Informationen an. Deshalb sind Schweigepflicht und Datenschutz zentrale Pflichten jeder MFA.</p>

<h3>Ärztliche Schweigepflicht</h3>
<ul>
  <li>Geregelt in <strong>§ 203 Strafgesetzbuch (StGB)</strong> und in der Berufsordnung.</li>
  <li>Sie gilt auch für die <strong>berufsmäßig tätigen Gehilfen</strong> – also MFA und Auszubildende.</li>
  <li>Verstoß: <strong>Freiheitsstrafe bis zu einem Jahr oder Geldstrafe</strong>; zusätzlich arbeitsrechtliche Folgen (Abmahnung, Kündigung).</li>
  <li>Die Schweigepflicht gilt gegenüber <strong>allen Dritten</strong>: auch Angehörigen, Arbeitgebern, anderen Ärzten, Behörden – und sie gilt <strong>über den Tod</strong> der Patienten hinaus.</li>
</ul>

<h3>Wann darf Auskunft gegeben werden?</h3>
<ul>
  <li><strong>Einwilligung</strong> der Patientin/des Patienten (Schweigepflichtentbindung)</li>
  <li><strong>Gesetzliche Offenbarungspflicht</strong>, z. B. Meldepflicht nach dem Infektionsschutzgesetz, Auskunft an Krankenkassen und MD (Medizinischer Dienst), Berufsgenossenschaft</li>
  <li><strong>Rechtfertigender Notstand</strong> (§ 34 StGB) – zur Abwendung einer gegenwärtigen Gefahr für Leib und Leben, z. B. bei Verdacht auf Kindesmisshandlung</li>
</ul>

<div class="achtung"><strong>Praxisalltag:</strong> Keine Befunde am Telefon an unbekannte Anrufer! Bei Rückfragen Identität prüfen (z. B. Geburtsdatum) und im Zweifel zurückrufen. Patientennamen nicht im Wartezimmer mit Diagnose nennen; Bildschirme und Akten nicht einsehbar lassen.</div>

<h3>Datenschutz (DSGVO und BDSG)</h3>
<p>Gesundheitsdaten sind nach <strong>Art. 9 DSGVO</strong> „besondere Kategorien personenbezogener Daten" und besonders geschützt. Die Verarbeitung ist erlaubt, soweit sie für die Behandlung erforderlich ist.</p>
<ul>
  <li><strong>Rechte der Patienten:</strong> Auskunft, Berichtigung, Löschung (soweit keine Aufbewahrungspflicht), Einsicht in die Patientenakte (§ 630g BGB), Kopie gegen Kostenerstattung.</li>
  <li><strong>Technisch-organisatorische Maßnahmen:</strong> Passwörter, Bildschirmsperre, Zugriffsrechte, Verschlüsselung, abschließbare Schränke, datenschutzgerechte Vernichtung (Aktenvernichter).</li>
  <li>Ab 20 Personen, die ständig mit der automatisierten Verarbeitung personenbezogener Daten beschäftigt sind, muss eine Praxis einen <strong>Datenschutzbeauftragten</strong> benennen.</li>
  <li>Datenpannen müssen der Aufsichtsbehörde innerhalb von <strong>72 Stunden</strong> gemeldet werden.</li>
</ul>

<h3>Aufbewahrungsfristen (Auswahl)</h3>
<table>
  <thead><tr><th>Unterlage</th><th>Frist</th></tr></thead>
  <tbody>
    <tr><td>Patientenakte / ärztliche Dokumentation (§ 630f BGB)</td><td>10 Jahre nach Abschluss der Behandlung</td></tr>
    <tr><td>Röntgenaufnahmen und -aufzeichnungen bei Erwachsenen</td><td>10 Jahre</td></tr>
    <tr><td>Röntgenaufnahmen bei Minderjährigen</td><td>bis zur Vollendung des 28. Lebensjahres</td></tr>
    <tr><td>Betäubungsmittel-Nachweise</td><td>3 Jahre</td></tr>
    <tr><td>Arbeitsunfähigkeitsbescheinigung (Praxis-Durchschrift)</td><td>1 Jahr</td></tr>
  </tbody>
</table>
`
    }
    ,{
      id: 'berufsbild',
      title: 'Berufsbild, Delegation und Patientenrechte',
      content: `
<h3>Aufgaben der MFA</h3>
<p>MFA arbeiten an der Schnittstelle zwischen Patienten, Ärztinnen/Ärzten und Verwaltung. Typische Aufgabenbereiche sind:</p>
<ul>
  <li><strong>Empfang und Organisation:</strong> Patientenaufnahme, Terminvergabe, Telefon, Praxisorganisation</li>
  <li><strong>Behandlungsassistenz:</strong> Vorbereitung von Untersuchungen, Blutentnahme, Injektionen, EKG, Lungenfunktion, Verbände, Assistenz bei Eingriffen</li>
  <li><strong>Verwaltung und Abrechnung:</strong> Dokumentation, Abrechnung nach EBM und GOÄ, Schriftverkehr</li>
  <li><strong>Hygiene und Qualitätsmanagement:</strong> Aufbereitung von Medizinprodukten, Hygieneplan, QM-Dokumentation</li>
  <li><strong>Beratung und Betreuung:</strong> Patienten informieren, anleiten, Prävention unterstützen</li>
</ul>

<h3>Delegation ärztlicher Leistungen</h3>
<p>Die Ärztin/der Arzt darf bestimmte Leistungen an qualifizierte Mitarbeitende <strong>delegieren</strong>. Dabei gilt eine geteilte Verantwortung:</p>
<table>
  <thead><tr><th>Verantwortung</th><th>Wer?</th><th>Inhalt</th></tr></thead>
  <tbody>
    <tr><td><strong>Anordnungsverantwortung</strong></td><td>Ärztin/Arzt</td><td>Richtige Auswahl der Leistung und der Person, Anleitung, Überwachung</td></tr>
    <tr><td><strong>Durchführungsverantwortung</strong></td><td>MFA</td><td>Fachgerechte Ausführung; Pflicht, Bedenken zu äußern und Aufgaben abzulehnen, die man nicht beherrscht</td></tr>
  </tbody>
</table>
<p><strong>Nicht delegierbar</strong> sind Kernleistungen der Ärztin/des Arztes, z. B. Anamnese mit Diagnosestellung, Aufklärung, Therapieentscheidung, invasive Eingriffe und die rechtfertigende Indikation beim Röntgen.</p>
<div class="merke"><strong>Merke:</strong> Wer eine delegierte Aufgabe übernimmt, obwohl sie/er sie nicht sicher beherrscht, handelt mit <strong>Übernahmeverschulden</strong> und kann dafür haften.</div>

<h3>Patientenrechtegesetz (§§ 630a–630h BGB)</h3>
<ul>
  <li><strong>Information</strong> über Diagnose, Therapie und – bei bekannten Behandlungsfehlern auf Nachfrage – über Fehler</li>
  <li><strong>Wirtschaftliche Information:</strong> Hinweis in Textform, wenn Kosten voraussichtlich nicht übernommen werden (z. B. IGeL)</li>
  <li><strong>Aufklärung</strong> mündlich und so rechtzeitig, dass die Patientin/der Patient wohlüberlegt entscheiden kann; Kopien unterschriebener Unterlagen aushändigen</li>
  <li><strong>Einwilligung</strong> vor jeder Maßnahme</li>
  <li><strong>Dokumentation</strong> in zeitlichem Zusammenhang; Änderungen müssen erkennbar bleiben</li>
  <li><strong>Einsichtsrecht</strong> in die vollständige Patientenakte</li>
  <li><strong>Beweislastumkehr</strong> bei groben Behandlungsfehlern</li>
</ul>

<h3>Ethische Grundsätze</h3>
<p>Respekt vor der <strong>Selbstbestimmung</strong> (Autonomie) der Patienten, <strong>Nicht-Schaden</strong>, <strong>Fürsorge</strong> und <strong>Gerechtigkeit</strong> (alle Patienten gleich behandeln, unabhängig von Herkunft, Religion, Versicherungsstatus). Auch Patientenverfügung, Vorsorgevollmacht und Betreuung dienen der Selbstbestimmung, wenn ein Mensch nicht mehr selbst entscheiden kann.</p>
`
    },
    {
      id: 'leistungen-gkv',
      title: 'Leistungen von Kranken- und Pflegeversicherung',
      content: `
<h3>Leistungen der gesetzlichen Krankenversicherung (Auswahl)</h3>
<ul>
  <li>Ärztliche und zahnärztliche Behandlung, Krankenhausbehandlung</li>
  <li>Arznei-, Verband-, Heil- und Hilfsmittel</li>
  <li>Früherkennungsuntersuchungen und Schutzimpfungen</li>
  <li>Medizinische Rehabilitation, häusliche Krankenpflege, Haushaltshilfe</li>
  <li>Leistungen bei Schwangerschaft und Mutterschaft</li>
  <li><strong>Krankengeld</strong> und Kinderkrankengeld</li>
</ul>
<p>Alle Leistungen müssen nach dem <strong>Wirtschaftlichkeitsgebot</strong> (§ 12 SGB V) <strong>ausreichend, zweckmäßig und wirtschaftlich</strong> sein und dürfen das Maß des Notwendigen nicht überschreiten.</p>

<h3>Krankengeld</h3>
<ul>
  <li>Beginnt, wenn die <strong>Entgeltfortzahlung</strong> des Arbeitgebers (6 Wochen) endet.</li>
  <li>Höhe: <strong>70 % des Bruttoentgelts</strong>, höchstens <strong>90 % des Nettoentgelts</strong>.</li>
  <li>Dauer: höchstens <strong>78 Wochen innerhalb von 3 Jahren</strong> wegen derselben Krankheit.</li>
  <li><strong>Kinderkrankengeld</strong>: wenn ein erkranktes Kind unter 12 Jahren betreut werden muss – für eine begrenzte Zahl von Arbeitstagen pro Kind und Jahr.</li>
</ul>

<h3>Zuzahlungen (Erwachsene)</h3>
<table>
  <thead><tr><th>Leistung</th><th>Zuzahlung</th></tr></thead>
  <tbody>
    <tr><td>Arznei- und Verbandmittel, Hilfsmittel</td><td>10 %, mind. 7,50 €, max. 15 € (bis Ende 2026: mind. 5 €, max. 10 €)</td></tr>
    <tr><td>Heilmittel (z. B. Physiotherapie)</td><td>10 % der Kosten + 10 € je Verordnung</td></tr>
    <tr><td>Krankenhaus, stationäre Reha</td><td>15 € pro Tag (bis Ende 2026: 10 €), höchstens 28 Tage im Jahr</td></tr>
    <tr><td>Häusliche Krankenpflege</td><td>10 % der Kosten (max. 28 Tage) + 10 € je Verordnung</td></tr>
  </tbody>
</table>
<p>Wer die <strong>Belastungsgrenze</strong> (2 %, chronisch Kranke 1 % der Bruttoeinnahmen) erreicht, kann sich bei der Krankenkasse für den Rest des Jahres befreien lassen.</p>
<div class="info"><strong>Neu ab 1. Januar 2027:</strong> Mit dem GKV-Beitragssatzstabilisierungsgesetz (2026) steigen die Zuzahlungen bei Arzneimitteln auf mind. 7,50 € und max. 15 € sowie im Krankenhaus auf 15 € pro Tag. Die Belastungsgrenze bleibt gleich. Für Heilmittel und häusliche Krankenpflege den aktuellen Stand in den Schulunterlagen prüfen.</div>

<h3>Pflegeversicherung</h3>
<p>Pflegebedürftig ist, wer wegen gesundheitlicher Einschränkungen voraussichtlich mindestens <strong>6 Monate</strong> Hilfe braucht. Der <strong>Medizinische Dienst (MD)</strong> begutachtet die Selbstständigkeit in sechs Bereichen (Mobilität, Kognition und Kommunikation, Verhalten, Selbstversorgung, Umgang mit krankheitsbedingten Anforderungen, Alltagsleben) und ordnet einen von <strong>5 Pflegegraden</strong> zu.</p>
<ul>
  <li><strong>Pflegegeld</strong> bei Pflege durch Angehörige</li>
  <li><strong>Pflegesachleistungen</strong> durch ambulante Pflegedienste</li>
  <li>Teilstationäre Pflege (Tages-/Nachtpflege), Kurzzeit- und Verhinderungspflege, vollstationäre Pflege</li>
  <li>Pflegehilfsmittel und Zuschüsse zur Wohnraumanpassung</li>
</ul>
<div class="info"><strong>Rehabilitation vor Pflege:</strong> Bevor Pflegeleistungen greifen, soll geprüft werden, ob Reha-Maßnahmen Pflegebedürftigkeit vermeiden oder verringern können.</div>
`
    }
  ],
  cards: [
    { q: 'Was bedeutet „duale Ausbildung"?', a: 'Ausbildung an zwei Lernorten: Betrieb (Praxis) und Berufsschule.' },
    { q: 'Wie lange darf die Probezeit in der Ausbildung dauern?', a: 'Mindestens 1 Monat, höchstens 4 Monate (BBiG).' },
    { q: 'Wer ist die zuständige Stelle für die MFA-Ausbildung?', a: 'Die Landesärztekammer.' },
    { q: 'Wie lange darf ein Jugendlicher täglich höchstens arbeiten?', a: '8 Stunden täglich, 40 Stunden wöchentlich (JArbSchG).' },
    { q: 'Welche Ruhepausen stehen Jugendlichen zu?', a: '30 Min. bei mehr als 4,5 bis 6 Std., 60 Min. bei mehr als 6 Std. Arbeitszeit.' },
    { q: 'Nenne die fünf Zweige der Sozialversicherung.', a: 'Kranken-, Unfall-, Renten-, Arbeitslosen- und Pflegeversicherung.' },
    { q: 'Wer zahlt die Beiträge zur gesetzlichen Unfallversicherung?', a: 'Allein der Arbeitgeber.' },
    { q: 'Welche Berufsgenossenschaft ist für Arztpraxen zuständig?', a: 'Die BGW – Berufsgenossenschaft für Gesundheitsdienst und Wohlfahrtspflege.' },
    { q: 'Was ist der G-BA?', a: 'Gemeinsamer Bundesausschuss – oberstes Gremium der Selbstverwaltung; bestimmt per Richtlinie den Leistungskatalog der GKV.' },
    { q: 'Wo ist die Schweigepflicht strafrechtlich geregelt?', a: '§ 203 StGB. Strafe: Freiheitsstrafe bis 1 Jahr oder Geldstrafe.' },
    { q: 'Wie lange muss die Patientenakte aufbewahrt werden?', a: '10 Jahre nach Abschluss der Behandlung (§ 630f BGB).' },
    { q: 'Unterschied Sachleistungs- und Kostenerstattungsprinzip?', a: 'Sachleistung (GKV): Patient erhält Leistung, Arzt rechnet mit KV ab. Kostenerstattung (PKV): Patient bekommt Rechnung und lässt sie sich erstatten.' },
    { q: 'Unterschied Berufsausübungsgemeinschaft und Praxisgemeinschaft?', a: 'BAG: gemeinsame Patienten und Abrechnung. Praxisgemeinschaft: nur Räume/Geräte/Personal geteilt, getrennte Abrechnung.' },
    { q: 'Was regelt Art. 9 DSGVO?', a: 'Besondere Kategorien personenbezogener Daten – u. a. Gesundheitsdaten – mit besonderem Schutz.' }
    ,{ q: 'Was ist die Anordnungsverantwortung?', a: 'Verantwortung der Ärztin/des Arztes für die richtige Auswahl der Leistung und der Person, Anleitung und Überwachung bei Delegation.' }
    ,{ q: 'Was ist Übernahmeverschulden?', a: 'Wer eine Aufgabe übernimmt, die er nicht sicher beherrscht, handelt schuldhaft und kann haften.' }
    ,{ q: 'Nenne zwei nicht delegierbare ärztliche Leistungen.', a: 'Z. B. Diagnosestellung, Aufklärung, Therapieentscheidung, invasive Eingriffe.' }
    ,{ q: 'Wie hoch ist das Krankengeld?', a: '70 % des Bruttoentgelts, höchstens 90 % des Nettoentgelts.' }
    ,{ q: 'Wie lange wird Krankengeld höchstens gezahlt?', a: '78 Wochen innerhalb von 3 Jahren wegen derselben Krankheit.' }
    ,{ q: 'Wie hoch ist die Zuzahlung im Krankenhaus?', a: 'Ab 2027 15 € pro Tag (bis Ende 2026: 10 €), höchstens 28 Tage pro Kalenderjahr.' }
    ,{ q: 'Wie viele Pflegegrade gibt es und wer begutachtet?', a: '5 Pflegegrade; Begutachtung durch den Medizinischen Dienst (MD).' }
    ,{ q: 'Was besagt das Wirtschaftlichkeitsgebot?', a: 'Leistungen müssen ausreichend, zweckmäßig und wirtschaftlich sein und dürfen das Notwendige nicht überschreiten (§ 12 SGB V).' }
  ],
  quiz: [
    {
      q: 'Wie lange dauert die Probezeit in einem Berufsausbildungsverhältnis?',
      options: ['Mindestens 1 Monat, höchstens 4 Monate', 'Genau 6 Monate', 'Mindestens 3, höchstens 6 Monate', 'Sie ist frei vereinbar'],
      correct: 0,
      explanation: 'Nach § 20 BBiG beträgt die Probezeit mindestens einen Monat und höchstens vier Monate.'
    },
    {
      q: 'Eine Auszubildende möchte nach der Probezeit die Ausbildung abbrechen, um Erzieherin zu werden. Was gilt?',
      options: ['Sie kann gar nicht mehr kündigen', 'Sie kann mit einer Frist von 4 Wochen schriftlich kündigen', 'Sie kann jederzeit mündlich kündigen', 'Sie braucht die Zustimmung der Ärztekammer'],
      correct: 1,
      explanation: 'Auszubildende können nach der Probezeit mit einer Frist von vier Wochen kündigen, wenn sie die Ausbildung aufgeben oder einen anderen Beruf erlernen wollen – schriftlich und mit Angabe des Grundes.'
    },
    {
      q: 'Wer zahlt die Beiträge zur gesetzlichen Unfallversicherung?',
      options: ['Arbeitnehmer allein', 'Arbeitnehmer und Arbeitgeber je zur Hälfte', 'Der Arbeitgeber allein', 'Der Staat aus Steuermitteln'],
      correct: 2,
      explanation: 'Die Beiträge zur Berufsgenossenschaft trägt allein der Arbeitgeber.'
    },
    {
      q: 'Welche Aussagen zur ärztlichen Schweigepflicht sind richtig? (2 Antworten)',
      options: ['Sie gilt auch für Auszubildende', 'Sie endet mit dem Tod des Patienten', 'Sie gilt auch gegenüber Ehepartnern des Patienten', 'Sie gilt nicht gegenüber anderen Ärzten'],
      correct: [0, 2],
      explanation: 'Die Schweigepflicht (§ 203 StGB) gilt für alle Mitarbeitenden einschließlich Auszubildender, gegenüber allen Dritten – auch Angehörigen und anderen Ärzten – und über den Tod hinaus.'
    },
    {
      q: 'Welche Institution verteilt das Honorar an die Vertragsärzte?',
      options: ['Die Landesärztekammer', 'Die Kassenärztliche Vereinigung', 'Das Gesundheitsamt', 'Der Gemeinsame Bundesausschuss'],
      correct: 1,
      explanation: 'Die Krankenkassen zahlen eine Gesamtvergütung an die KV, die das Honorar an die Vertragsärzte verteilt.'
    },
    {
      q: 'Ein 16-jähriger Auszubildender arbeitet 7 Stunden. Wie lang müssen seine Ruhepausen insgesamt mindestens sein?',
      options: ['15 Minuten', '30 Minuten', '45 Minuten', '60 Minuten'],
      correct: 3,
      explanation: 'Nach JArbSchG: bei mehr als 6 Stunden Arbeitszeit mindestens 60 Minuten Ruhepausen.'
    },
    {
      q: 'Wie lange müssen Röntgenaufnahmen einer 12-jährigen Patientin aufbewahrt werden?',
      options: ['5 Jahre', '10 Jahre', 'Bis zur Vollendung ihres 28. Lebensjahres', '30 Jahre'],
      correct: 2,
      explanation: 'Bei Minderjährigen sind Röntgenaufzeichnungen bis zur Vollendung des 28. Lebensjahres aufzubewahren.'
    },
    {
      q: 'Welches Prinzip gilt in der privaten Krankenversicherung?',
      options: ['Sachleistungsprinzip', 'Kostenerstattungsprinzip', 'Solidaritätsprinzip', 'Umlageprinzip'],
      correct: 1,
      explanation: 'Privatpatienten erhalten eine Rechnung nach GOÄ und reichen diese bei ihrer Versicherung zur Erstattung ein.'
    },
    {
      q: 'In welchem Fall darf eine Praxis Patientendaten ohne Einwilligung weitergeben?',
      options: ['Der Arbeitgeber fragt nach der Diagnose', 'Meldepflichtige Erkrankung nach dem Infektionsschutzgesetz', 'Die Nachbarin erkundigt sich nach dem Befinden', 'Die Ehefrau möchte den Laborbefund abholen'],
      correct: 1,
      explanation: 'Eine gesetzliche Meldepflicht (z. B. IfSG) ist eine Offenbarungsbefugnis. In allen anderen Fällen ist eine Schweigepflichtentbindung nötig.'
    },
    {
      q: 'Welche Aussage zur Praxisgemeinschaft ist richtig?',
      options: ['Die Ärzte rechnen gemeinsam ab', 'Es gibt eine gemeinsame Patientenkartei', 'Die Ärzte teilen Räume und Geräte, rechnen aber getrennt ab', 'Sie ist nur für Fachärzte erlaubt'],
      correct: 2,
      explanation: 'In der Praxisgemeinschaft werden nur Ressourcen geteilt; jede Ärztin/jeder Arzt hat eigene Patienten und rechnet getrennt ab.'
    }
    ,{
      q: 'Eine MFA soll eine i.v.-Injektion geben, die sie noch nie geübt hat. Wie verhält sie sich richtig?',
      options: ['Sie führt die Injektion trotzdem aus, die Ärztin trägt die Verantwortung', 'Sie äußert ihre Bedenken und lehnt die Durchführung ab, bis sie angeleitet wurde', 'Sie lässt die Auszubildende die Injektion geben', 'Sie gibt das Medikament stattdessen i.m.'],
      correct: 1,
      explanation: 'MFA tragen die Durchführungsverantwortung. Wer eine Aufgabe nicht sicher beherrscht, muss das sagen – sonst liegt Übernahmeverschulden vor.'
    }
    ,{
      q: 'Welche Leistungen darf die Ärztin NICHT an eine MFA delegieren? (2 Antworten)',
      options: ['Blutdruckmessung', 'Aufklärung vor einem Eingriff', 'Stellung der Diagnose', 'Anlegen eines EKG'],
      correct: [1, 2],
      explanation: 'Aufklärung und Diagnosestellung gehören zu den ärztlichen Kernleistungen. Blutdruckmessung und EKG werden regelmäßig delegiert.'
    }
    ,{
      q: 'Ein Arbeitnehmer verdient 3.000 € brutto (2.000 € netto). Wie hoch ist sein Krankengeld vereinfacht gerechnet pro Monat?',
      options: ['1.400 € (70 % von 2.000 €)', '1.800 € (90 % von 2.000 €)', '2.100 € (70 % von 3.000 €)', '3.000 €'],
      correct: 1,
      explanation: '70 % von 3.000 € = 2.100 € liegt über der Grenze von 90 % des Nettos (1.800 €). Deshalb wird auf 1.800 € begrenzt (vor Abzug der Sozialversicherungsbeiträge auf das Krankengeld).'
    }
    ,{
      q: 'Wer stellt fest, ob und in welchem Pflegegrad eine Pflegebedürftigkeit vorliegt?',
      options: ['Die Hausärztin', 'Das Gesundheitsamt', 'Der Medizinische Dienst im Auftrag der Pflegekasse', 'Die Kassenärztliche Vereinigung'],
      correct: 2,
      explanation: 'Die Pflegekasse beauftragt den Medizinischen Dienst (MD) mit der Begutachtung.'
    }
    ,{
      q: 'Was muss eine Praxis nach dem Patientenrechtegesetz tun, wenn eine Leistung voraussichtlich nicht von der Krankenkasse bezahlt wird?',
      options: ['Nichts, das ist Sache des Patienten', 'Den Patienten vorher in Textform über die voraussichtlichen Kosten informieren', 'Die Leistung grundsätzlich verweigern', 'Die Krankenkasse um Genehmigung bitten'],
      correct: 1,
      explanation: 'Nach § 630c BGB besteht eine wirtschaftliche Informationspflicht in Textform.'
    }
  ]
});
