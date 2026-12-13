window.MFA = window.MFA || { lernfelder: [], glossary: [] };
window.MFA.lernfelder.push({
  id: 'lf12',
  nr: 12,
  title: 'Berufliche Perspektiven entwickeln',
  short: 'Berufliche Perspektiven',
  color: '#475569',
  summary: 'Arbeitsvertrag und Tarifvertrag, Kündigung und Kündigungsschutz, Lohnabrechnung, Arbeitszeugnis, Bewerbung sowie Fort- und Weiterbildung.',
  lessons: [
    {
      id: 'arbeitsvertrag',
      title: 'Arbeitsvertrag und Tarifvertrag',
      content: `
<h3>Der Arbeitsvertrag</h3>
<p>Ein Arbeitsvertrag kann formfrei geschlossen werden. Nach dem <strong>Nachweisgesetz</strong> muss der Arbeitgeber die wesentlichen Bedingungen aber <strong>schriftlich</strong> aushändigen (Name und Anschrift der Vertragsparteien, Beginn, ggf. Befristung, Arbeitsort, Tätigkeit, Vergütung, Arbeitszeit, Urlaub, Kündigungsfristen, Probezeit, Hinweis auf Tarifverträge).</p>
<table>
  <thead><tr><th>Pflichten der Arbeitnehmerin</th><th>Pflichten des Arbeitgebers</th></tr></thead>
  <tbody>
    <tr><td>Arbeitspflicht, Weisungen befolgen</td><td>Vergütungspflicht</td></tr>
    <tr><td>Treuepflicht, Verschwiegenheit</td><td>Fürsorgepflicht (Arbeitsschutz, Gesundheit)</td></tr>
    <tr><td>Kein Wettbewerb während des Arbeitsverhältnisses</td><td>Urlaubsgewährung, Zeugniserteilung</td></tr>
  </tbody>
</table>
<p><strong>Gesetzlicher Mindesturlaub</strong> (Bundesurlaubsgesetz): 24 Werktage bei einer 6-Tage-Woche, also <strong>20 Arbeitstage</strong> bei einer 5-Tage-Woche. Tarifverträge sehen oft mehr vor.</p>
<p><strong>Entgeltfortzahlung im Krankheitsfall:</strong> bis zu <strong>6 Wochen</strong> durch den Arbeitgeber, danach Krankengeld von der Krankenkasse. Anspruch besteht nach 4 Wochen ununterbrochener Beschäftigung.</p>

<h3>Befristete Verträge</h3>
<p>Ohne sachlichen Grund ist eine Befristung bis zu <strong>2 Jahre</strong> möglich (höchstens dreimal verlängerbar). Die Befristung muss <strong>schriftlich</strong> vor Arbeitsbeginn vereinbart werden.</p>

<h3>Tarifvertrag für MFA</h3>
<p>Tarifverträge werden von den <strong>Tarifpartnern</strong> ausgehandelt. Für MFA sind das die <strong>Arbeitsgemeinschaft zur Regelung der Arbeitsbedingungen der Arzthelferinnen/Medizinischen Fachangestellten (AAA)</strong> auf Arbeitgeberseite und der <strong>Verband medizinischer Fachberufe (vmf)</strong> auf Arbeitnehmerseite.</p>
<ul>
  <li><strong>Manteltarifvertrag:</strong> Arbeitszeit, Urlaub, Kündigungsfristen, Zuschläge</li>
  <li><strong>Gehaltstarifvertrag:</strong> Höhe der Gehälter nach Tätigkeitsgruppen und Berufsjahren, Ausbildungsvergütung</li>
</ul>
<p>Tarifverträge gelten verbindlich, wenn beide Seiten tarifgebunden sind (Arbeitgeber Mitglied der AAA bzw. vertragliche Bezugnahme, Arbeitnehmerin Mitglied im vmf). In vielen Praxen werden sie freiwillig angewendet. Während der Laufzeit herrscht <strong>Friedenspflicht</strong> (keine Streiks).</p>
<p>Der gesetzliche <strong>Mindestlohn</strong> darf nie unterschritten werden; für Auszubildende gilt die <strong>Mindestausbildungsvergütung</strong> nach dem BBiG.</p>
`
    },
    {
      id: 'kuendigung',
      title: 'Kündigung und Kündigungsschutz',
      content: `
<h3>Arten der Beendigung</h3>
<ul>
  <li><strong>Ordentliche Kündigung</strong> – unter Einhaltung der Kündigungsfrist</li>
  <li><strong>Außerordentliche (fristlose) Kündigung</strong> – aus wichtigem Grund (z. B. Diebstahl, grobe Verletzung der Schweigepflicht), innerhalb von 2 Wochen nach Kenntnis</li>
  <li><strong>Aufhebungsvertrag</strong> – einvernehmliche Beendigung (Achtung: mögliche Sperrzeit beim Arbeitslosengeld)</li>
  <li>Ablauf einer Befristung, Renteneintritt</li>
</ul>
<p>Jede Kündigung muss <strong>schriftlich</strong> erfolgen (eigenhändige Unterschrift; E-Mail, Fax oder WhatsApp reichen nicht).</p>

<h3>Gesetzliche Kündigungsfristen (§ 622 BGB)</h3>
<ul>
  <li>Während einer vereinbarten Probezeit (max. 6 Monate): <strong>2 Wochen</strong></li>
  <li>Grundkündigungsfrist: <strong>4 Wochen zum 15. oder zum Ende eines Kalendermonats</strong></li>
  <li>Für Kündigungen <strong>durch den Arbeitgeber</strong> verlängert sich die Frist mit der Betriebszugehörigkeit:</li>
</ul>
<table>
  <thead><tr><th>Betriebszugehörigkeit</th><th>Frist (jeweils zum Monatsende)</th></tr></thead>
  <tbody>
    <tr><td>2 Jahre</td><td>1 Monat</td></tr>
    <tr><td>5 Jahre</td><td>2 Monate</td></tr>
    <tr><td>8 Jahre</td><td>3 Monate</td></tr>
    <tr><td>10 Jahre</td><td>4 Monate</td></tr>
    <tr><td>12 Jahre</td><td>5 Monate</td></tr>
    <tr><td>15 Jahre</td><td>6 Monate</td></tr>
    <tr><td>20 Jahre</td><td>7 Monate</td></tr>
  </tbody>
</table>
<p>Tarif- oder Arbeitsverträge können abweichende Fristen enthalten.</p>

<h3>Kündigungsschutzgesetz (KSchG)</h3>
<p>Das KSchG gilt, wenn der Betrieb <strong>mehr als 10 Arbeitnehmer</strong> beschäftigt (Teilzeitkräfte anteilig) und das Arbeitsverhältnis <strong>länger als 6 Monate</strong> besteht. Dann muss eine Kündigung <strong>sozial gerechtfertigt</strong> sein – sie ist nur zulässig aus Gründen in der <strong>Person</strong> (z. B. lange Krankheit), im <strong>Verhalten</strong> (meist nach Abmahnung) oder aus <strong>betrieblichen</strong> Gründen (mit Sozialauswahl).</p>
<p>Kündigungsschutzklage beim Arbeitsgericht innerhalb von <strong>3 Wochen</strong> nach Zugang der Kündigung.</p>

<h3>Besonderer Kündigungsschutz</h3>
<p>Schwangere und Mütter bis 4 Monate nach der Entbindung, Beschäftigte in Elternzeit, schwerbehinderte Menschen (Zustimmung des Integrationsamtes), Betriebsratsmitglieder, Auszubildende nach der Probezeit.</p>

<h3>Abmahnung</h3>
<p>Vor einer verhaltensbedingten Kündigung ist in der Regel eine <strong>Abmahnung</strong> nötig. Sie benennt das konkrete Fehlverhalten, fordert zur Änderung auf und droht arbeitsrechtliche Konsequenzen an.</p>
`
    },
    {
      id: 'lohn',
      title: 'Lohnabrechnung und Steuern',
      content: `
<h3>Vom Brutto zum Netto</h3>
<table>
  <tbody>
    <tr><td></td><td><strong>Bruttogehalt</strong></td></tr>
    <tr><td>–</td><td>Lohnsteuer (abhängig von der Steuerklasse)</td></tr>
    <tr><td>–</td><td>Solidaritätszuschlag (für die meisten Arbeitnehmer inzwischen entfallen)</td></tr>
    <tr><td>–</td><td>Kirchensteuer (8 % bzw. 9 % der Lohnsteuer, nur für Kirchenmitglieder)</td></tr>
    <tr><td>–</td><td>Arbeitnehmeranteil zur Sozialversicherung (Kranken-, Pflege-, Renten-, Arbeitslosenversicherung)</td></tr>
    <tr><td>=</td><td><strong>Nettogehalt</strong></td></tr>
    <tr><td>–</td><td>ggf. vermögenswirksame Leistungen (Sparbetrag), Vorschüsse</td></tr>
    <tr><td>=</td><td><strong>Auszahlungsbetrag</strong></td></tr>
  </tbody>
</table>
<p>Der Arbeitgeber zahlt zusätzlich seinen <strong>Arbeitgeberanteil</strong> zur Sozialversicherung sowie allein die Unfallversicherung und Umlagen.</p>

<h3>Steuerklassen</h3>
<table>
  <thead><tr><th>Klasse</th><th>Für wen?</th></tr></thead>
  <tbody>
    <tr><td>I</td><td>Ledige, Geschiedene</td></tr>
    <tr><td>II</td><td>Alleinerziehende (Entlastungsbetrag)</td></tr>
    <tr><td>III</td><td>Verheiratete – Partner mit höherem Einkommen (anderer Partner Klasse V)</td></tr>
    <tr><td>IV</td><td>Verheiratete mit ähnlichem Einkommen</td></tr>
    <tr><td>V</td><td>Verheiratete – Partner mit geringerem Einkommen (anderer in III)</td></tr>
    <tr><td>VI</td><td>Zweit- und Nebenjobs</td></tr>
  </tbody>
</table>

<h3>Minijob und Midijob</h3>
<ul>
  <li><strong>Minijob</strong> (geringfügige Beschäftigung): Verdienstgrenze dynamisch an den Mindestlohn gekoppelt; für Arbeitnehmer i. d. R. steuer- und sozialabgabenfrei bis auf die Rentenversicherung (Befreiung auf Antrag möglich).</li>
  <li><strong>Midijob</strong> (Übergangsbereich): reduzierte Arbeitnehmerbeiträge zur Sozialversicherung.</li>
</ul>

<h3>Einkommensteuererklärung</h3>
<p>Mit der Steuererklärung können u. a. <strong>Werbungskosten</strong> (z. B. Entfernungspauschale, Fortbildungskosten, Arbeitsmittel) geltend gemacht werden, soweit sie über der Arbeitnehmer-Pauschbetrag hinausgehen. Häufig führt das zu einer Erstattung.</p>
`
    },
    {
      id: 'zukunft',
      title: 'Bewerbung, Zeugnis und Weiterbildung',
      content: `
<h3>Bewerbungsunterlagen</h3>
<ul>
  <li><strong>Anschreiben</strong> – Bezug zur Stelle, Motivation, Stärken mit Beispielen, max. 1 Seite</li>
  <li><strong>Lebenslauf</strong> – tabellarisch, meist umgekehrt chronologisch, lückenlos</li>
  <li><strong>Zeugnisse</strong> – Schulabschluss, Prüfungszeugnis der Ärztekammer, Arbeitszeugnisse, Fortbildungsnachweise</li>
</ul>
<p>Im <strong>Vorstellungsgespräch</strong>: pünktlich, gepflegt, gut vorbereitet (Infos über die Praxis), eigene Fragen stellen. Unzulässige Fragen (z. B. nach Schwangerschaft, Religion, Parteizugehörigkeit) dürfen unwahr beantwortet werden.</p>

<h3>Arbeitszeugnis</h3>
<p>Beim Ausscheiden besteht Anspruch auf ein schriftliches Zeugnis:</p>
<ul>
  <li><strong>Einfaches Zeugnis:</strong> Art und Dauer der Tätigkeit</li>
  <li><strong>Qualifiziertes Zeugnis</strong> (auf Verlangen): zusätzlich Bewertung von <strong>Leistung und Verhalten</strong></li>
</ul>
<p>Das Zeugnis muss <strong>wahr</strong> und <strong>wohlwollend</strong> formuliert sein. Daher hat sich eine Zeugnissprache entwickelt:</p>
<table>
  <thead><tr><th>Formulierung</th><th>Note</th></tr></thead>
  <tbody>
    <tr><td>„stets zu unserer vollsten Zufriedenheit"</td><td>sehr gut</td></tr>
    <tr><td>„stets zu unserer vollen Zufriedenheit"</td><td>gut</td></tr>
    <tr><td>„zu unserer vollen Zufriedenheit"</td><td>befriedigend</td></tr>
    <tr><td>„zu unserer Zufriedenheit"</td><td>ausreichend</td></tr>
    <tr><td>„im Großen und Ganzen zu unserer Zufriedenheit"</td><td>mangelhaft</td></tr>
  </tbody>
</table>

<h3>Fort- und Weiterbildung für MFA</h3>
<ul>
  <li><strong>Fortbildungscurricula der Bundesärztekammer</strong>, z. B. Ambulante Versorgung älterer Menschen, Patientenbegleitung und Koordination, Ernährungsmedizin, Onkologie, Prävention, Wundversorgung</li>
  <li><strong>VERAH</strong> (Versorgungsassistentin in der Hausarztpraxis) und <strong>NäPa</strong> (Nichtärztliche Praxisassistentin) – Hausbesuche, Case-Management, Delegation ärztlicher Leistungen</li>
  <li><strong>Fachwirt/-in für ambulante medizinische Versorgung</strong> – Aufstiegsfortbildung (Prüfung vor der Ärztekammer), Führungs- und Managementaufgaben</li>
  <li><strong>Praxismanager/-in</strong>, Qualitätsmanagement-Beauftragte, Hygienebeauftragte</li>
  <li><strong>Studium:</strong> z. B. Physician Assistant, Gesundheitsmanagement, Pflege- oder Gesundheitspädagogik – teilweise auch ohne Abitur mit Berufserfahrung</li>
</ul>
<p>Finanzielle Förderung z. B. über das <strong>Aufstiegs-BAföG</strong> (Aufstiegsfortbildungsförderungsgesetz) oder Weiterbildungsstipendien.</p>

<h3>Lebenslanges Lernen</h3>
<p>Medizin entwickelt sich ständig weiter. Regelmäßige Fortbildungen sichern die Qualität der Versorgung und die eigenen Karrierechancen. Ein Teil der Pflichtunterweisungen (Hygiene, Strahlenschutz, Arbeitsschutz, Notfall) muss in festen Abständen wiederholt werden.</p>
`
    }
    ,{
      id: 'mitbestimmung',
      title: 'Interessenvertretung, Mitbestimmung und Gerichte',
      content: `
<h3>Betriebsrat</h3>
<ul>
  <li>Kann in Betrieben mit mindestens <strong>5 ständigen wahlberechtigten Arbeitnehmern</strong> gewählt werden, von denen 3 wählbar sind (Betriebsverfassungsgesetz).</li>
  <li><strong>Wahlberechtigt</strong>: alle Arbeitnehmer ab 16 Jahren; <strong>wählbar</strong>: ab 18 Jahren und mind. 6 Monate im Betrieb.</li>
  <li>Amtszeit 4 Jahre.</li>
</ul>
<table>
  <thead><tr><th>Beteiligungsrecht</th><th>Beispiele</th></tr></thead>
  <tbody>
    <tr><td><strong>Mitbestimmung</strong> (Zustimmung nötig)</td><td>Arbeitszeitregelungen, Urlaubsplanung, Einführung technischer Überwachung, Betriebsordnung</td></tr>
    <tr><td><strong>Mitwirkung</strong> (Anhörung/Beratung)</td><td>Kündigungen (Anhörung vor jeder Kündigung), Personalplanung, Einstellungen</td></tr>
    <tr><td><strong>Information</strong></td><td>Wirtschaftliche Lage, geplante Baumaßnahmen</td></tr>
  </tbody>
</table>
<p>Die meisten Arztpraxen sind klein; dort gibt es selten einen Betriebsrat. Umso wichtiger sind direkte Gespräche, Teambesprechungen und klare Absprachen.</p>

<h3>Jugend- und Auszubildendenvertretung (JAV)</h3>
<p>Kann gewählt werden, wenn ein Betriebsrat existiert und mindestens <strong>5 Arbeitnehmer unter 18 Jahren</strong> oder <strong>Auszubildende unter 25 Jahren</strong> beschäftigt sind. Sie vertritt deren Interessen gegenüber dem Betriebsrat.</p>

<h3>Gewerkschaften und Verbände</h3>
<p>Arbeitnehmer können sich in <strong>Gewerkschaften</strong> bzw. Berufsverbänden zusammenschließen (für MFA v. a. der <strong>vmf</strong>). Diese verhandeln Tarifverträge, beraten in Arbeitsrechtsfragen und bieten Rechtsschutz. Das Recht dazu sichert die <strong>Koalitionsfreiheit</strong> (Art. 9 Grundgesetz). Ein <strong>Streik</strong> ist nur nach Ablauf der Friedenspflicht und auf Aufruf einer Gewerkschaft zulässig.</p>

<h3>Gerichtsbarkeit</h3>
<table>
  <thead><tr><th>Gericht</th><th>Zuständig für</th><th>Instanzen</th></tr></thead>
  <tbody>
    <tr><td><strong>Arbeitsgericht</strong></td><td>Streit aus dem Arbeits- und Ausbildungsverhältnis (Kündigung, Lohn, Zeugnis)</td><td>Arbeitsgericht → Landesarbeitsgericht → Bundesarbeitsgericht</td></tr>
    <tr><td><strong>Sozialgericht</strong></td><td>Streit mit Sozialversicherungsträgern (Krankenkasse, Rentenversicherung, Pflegekasse, BG, Arbeitsagentur)</td><td>Sozialgericht → Landessozialgericht → Bundessozialgericht</td></tr>
  </tbody>
</table>
<ul>
  <li>Beim Arbeitsgericht besteht in der 1. Instanz <strong>kein Anwaltszwang</strong>; jede Partei trägt dort ihre Anwaltskosten selbst, auch wenn sie gewinnt. Am Anfang steht ein <strong>Gütetermin</strong> (Einigungsversuch).</li>
  <li>Vor einer Ausbildungsstreitigkeit muss häufig zuerst der <strong>Schlichtungsausschuss</strong> der Kammer angerufen werden.</li>
  <li>Vor einer Klage beim Sozialgericht muss in der Regel ein <strong>Widerspruch</strong> beim Leistungsträger eingelegt werden – Frist meist <strong>1 Monat</strong> nach Bekanntgabe des Bescheids.</li>
</ul>

<h3>Altersvorsorge – Drei-Säulen-Modell</h3>
<ol>
  <li><strong>Gesetzliche Rentenversicherung</strong> – Umlageverfahren („Generationenvertrag"): Die heutigen Beitragszahler finanzieren die heutigen Renten</li>
  <li><strong>Betriebliche Altersvorsorge</strong> – z. B. Entgeltumwandlung, oft mit Arbeitgeberzuschuss</li>
  <li><strong>Private Vorsorge</strong> – z. B. Sparpläne, private Rentenversicherung, staatlich gefördert über Riester-Zulagen oder vermögenswirksame Leistungen</li>
</ol>
`
    },
    {
      id: 'pruefungsvorbereitung',
      title: 'Lernstrategien und Prüfungsvorbereitung',
      content: `
<h3>Lernen, das bleibt</h3>
<ul>
  <li><strong>Verteilt lernen statt Pauken:</strong> Viele kurze Einheiten über Wochen sind wirksamer als eine lange Nacht vor der Prüfung. Die Vergessenskurve (Ebbinghaus) zeigt: Ohne Wiederholung ist ein Großteil nach wenigen Tagen vergessen.</li>
  <li><strong>Aktiv abrufen:</strong> Sich selbst abfragen (Karteikarten, Quiz) bringt mehr als mehrfaches Durchlesen.</li>
  <li><strong>Erklären:</strong> Inhalte in eigenen Worten jemand anderem erklären – Lücken fallen sofort auf.</li>
  <li><strong>Verknüpfen:</strong> Theorie mit Praxisfällen aus dem Betrieb verbinden („Wann habe ich das schon erlebt?").</li>
  <li><strong>Pausen und Schlaf:</strong> Nach 45–60 Minuten kurze Pause; im Schlaf wird Gelerntes gefestigt.</li>
</ul>
<div class="merke"><strong>Tipp für MediDesk:</strong> Täglich die fälligen Karteikarten wiederholen, pro Woche ein bis zwei Lernfelder-Quiz und alle zwei Wochen eine Prüfungssimulation. Den Fehlerkorb regelmäßig leeren.</div>

<h3>Lernplan erstellen</h3>
<ol>
  <li>Prüfungstermin und Prüfungsbereiche notieren</li>
  <li>Stoff in Themenblöcke aufteilen und auf die verbleibenden Wochen verteilen</li>
  <li>Feste Lernzeiten einplanen (z. B. 30–60 Minuten an 5 Tagen pro Woche)</li>
  <li>Wiederholungsphasen und Puffer einplanen, besonders die letzten 2 Wochen</li>
  <li>Fortschritt kontrollieren und den Plan anpassen</li>
</ol>

<h3>Die schriftliche Prüfung</h3>
<p>Die Abschlussprüfung vor der Ärztekammer umfasst schriftlich die Bereiche <strong>Behandlungsassistenz</strong>, <strong>Betriebsorganisation und -verwaltung</strong> sowie <strong>Wirtschafts- und Sozialkunde</strong> – mit gebundenen (Multiple Choice) und teils ungebundenen Aufgaben. Hinzu kommt eine <strong>praktische Prüfung</strong> mit Fallaufgabe und Fachgespräch.</p>
<ul>
  <li>Aufgabenstellung <strong>genau lesen</strong>: Achtung bei „nicht", „falsch", „zwei Antworten"</li>
  <li>Zuerst die sicheren Aufgaben lösen, schwierige markieren und später bearbeiten</li>
  <li>Zeit im Blick behalten; keine Aufgabe unbeantwortet lassen</li>
  <li>Bei Rechenaufgaben (Zuzahlung, Bezugspreis, BMI, Fristen) Rechenweg notieren und Ergebnis auf Plausibilität prüfen</li>
  <li>Antworten sorgfältig auf den Lösungsbogen übertragen</li>
</ul>

<h3>Die praktische Prüfung</h3>
<p>Typisch ist ein komplexer Fall: z. B. Patientin mit Bauchschmerzen – Empfang, Vorbereitung der Untersuchung, Blutentnahme, Hygiene, Dokumentation, Abrechnung, Kommunikation. Wichtig: laut mitdenken und begründen, Hygiene und Patientenkommunikation nie vergessen.</p>

<h3>Prüfungsangst</h3>
<p>Etwas Aufregung steigert die Leistung. Helfen können: gute Vorbereitung, Prüfungssituation üben (Simulation unter Zeitdruck), Atemübungen (langsam ausatmen), ausreichend Schlaf, ein normales Frühstück und frühzeitige Anreise. Bei starker Angst frühzeitig Unterstützung suchen (Lehrkräfte, Beratungsstellen).</p>
`
    }
  ],
  cards: [
    { q: 'Was regelt das Nachweisgesetz?', a: 'Der Arbeitgeber muss die wesentlichen Vertragsbedingungen schriftlich aushändigen.' },
    { q: 'Wie hoch ist der gesetzliche Mindesturlaub bei einer 5-Tage-Woche?', a: '20 Arbeitstage (24 Werktage bei 6-Tage-Woche).' },
    { q: 'Wie lange zahlt der Arbeitgeber im Krankheitsfall das Gehalt weiter?', a: 'Bis zu 6 Wochen, danach Krankengeld der Krankenkasse.' },
    { q: 'Wer sind die Tarifpartner für MFA?', a: 'AAA (Arbeitgeberseite) und vmf – Verband medizinischer Fachberufe (Arbeitnehmerseite).' },
    { q: 'Gesetzliche Grundkündigungsfrist?', a: '4 Wochen zum 15. oder zum Ende eines Kalendermonats.' },
    { q: 'Kündigungsfrist in der Probezeit (Arbeitsverhältnis)?', a: '2 Wochen.' },
    { q: 'Wann gilt das Kündigungsschutzgesetz?', a: 'Betrieb mit mehr als 10 Arbeitnehmern und Arbeitsverhältnis länger als 6 Monate.' },
    { q: 'Frist für eine Kündigungsschutzklage?', a: '3 Wochen nach Zugang der Kündigung.' },
    { q: 'Wie muss eine Kündigung erfolgen?', a: 'Schriftlich mit eigenhändiger Unterschrift (keine E-Mail, kein Fax).' },
    { q: 'Welche Steuerklasse haben Alleinerziehende?', a: 'Steuerklasse II.' },
    { q: 'Unterschied einfaches und qualifiziertes Zeugnis?', a: 'Einfach: Art und Dauer der Tätigkeit. Qualifiziert: zusätzlich Leistung und Verhalten.' },
    { q: 'Welche Note bedeutet „stets zu unserer vollen Zufriedenheit"?', a: 'Gut.' },
    { q: 'Was ist VERAH?', a: 'Versorgungsassistentin in der Hausarztpraxis – Fortbildung u. a. für Hausbesuche und Case-Management.' },
    { q: 'Welche Aufstiegsfortbildung gibt es für MFA vor der Ärztekammer?', a: 'Fachwirt/-in für ambulante medizinische Versorgung.' }
    ,{ q: 'Ab wie vielen Arbeitnehmern kann ein Betriebsrat gewählt werden?', a: 'Ab 5 ständigen wahlberechtigten Arbeitnehmern, von denen 3 wählbar sind.' }
    ,{ q: 'Welche Voraussetzungen gelten für eine JAV?', a: 'Betriebsrat vorhanden und mind. 5 Arbeitnehmer unter 18 oder Azubis unter 25 Jahren.' }
    ,{ q: 'Welches Gericht ist bei einem Streit um die Kündigung zuständig?', a: 'Das Arbeitsgericht.' }
    ,{ q: 'Welches Gericht ist bei Streit mit der Krankenkasse zuständig?', a: 'Das Sozialgericht – vorher meist Widerspruch beim Leistungsträger.' }
    ,{ q: 'Was ist der Generationenvertrag?', a: 'Umlageverfahren der Rentenversicherung: Heutige Beitragszahler finanzieren die heutigen Renten.' }
    ,{ q: 'Nenne die drei Säulen der Altersvorsorge.', a: 'Gesetzliche, betriebliche und private Altersvorsorge.' }
    ,{ q: 'Welche Lernmethode ist besonders wirksam?', a: 'Verteiltes Lernen mit aktivem Abrufen (z. B. Karteikarten, Quiz) statt mehrfachem Durchlesen.' }
    ,{ q: 'Welche Bereiche hat die schriftliche MFA-Abschlussprüfung?', a: 'Behandlungsassistenz, Betriebsorganisation und -verwaltung, Wirtschafts- und Sozialkunde.' }
  ],
  quiz: [
    {
      q: 'Eine MFA ist seit 6 Jahren in der Praxis beschäftigt. Mit welcher gesetzlichen Frist kann der Arbeitgeber ordentlich kündigen?',
      options: ['4 Wochen zum 15. oder Monatsende', '1 Monat zum Monatsende', '2 Monate zum Monatsende', '3 Monate zum Monatsende'],
      correct: 2,
      explanation: 'Ab 5 Jahren Betriebszugehörigkeit beträgt die Frist für den Arbeitgeber 2 Monate zum Monatsende (§ 622 BGB).'
    },
    {
      q: 'Welche Form ist für eine Kündigung vorgeschrieben?',
      options: ['Mündlich vor Zeugen', 'Per E-Mail', 'Schriftlich mit eigenhändiger Unterschrift', 'Per Messenger mit Lesebestätigung'],
      correct: 2,
      explanation: 'Nach § 623 BGB muss die Kündigung schriftlich erfolgen; die elektronische Form ist ausgeschlossen.'
    },
    {
      q: 'Welche Voraussetzungen müssen für den allgemeinen Kündigungsschutz nach KSchG erfüllt sein? (2 Antworten)',
      options: ['Mehr als 10 Arbeitnehmer im Betrieb', 'Arbeitsverhältnis besteht länger als 6 Monate', 'Arbeitnehmerin ist älter als 25 Jahre', 'Mitgliedschaft in einer Gewerkschaft'],
      correct: [0, 1],
      explanation: 'Das KSchG gilt in Betrieben mit mehr als 10 Arbeitnehmern bei einer Beschäftigungsdauer von mehr als 6 Monaten.'
    },
    {
      q: 'Was wird vom Bruttogehalt NICHT abgezogen?',
      options: ['Lohnsteuer', 'Arbeitnehmeranteil zur Rentenversicherung', 'Beitrag zur gesetzlichen Unfallversicherung', 'Arbeitnehmeranteil zur Krankenversicherung'],
      correct: 2,
      explanation: 'Die Unfallversicherung zahlt allein der Arbeitgeber.'
    },
    {
      q: 'Was bedeutet die Zeugnisformulierung „Sie erledigte die ihr übertragenen Aufgaben stets zu unserer vollsten Zufriedenheit"?',
      options: ['Sehr gut', 'Gut', 'Befriedigend', 'Ausreichend'],
      correct: 0,
      explanation: '„Stets zu unserer vollsten Zufriedenheit" entspricht der Note sehr gut.'
    },
    {
      q: 'Wie lange erhält eine erkrankte MFA Entgeltfortzahlung durch den Arbeitgeber?',
      options: ['2 Wochen', '6 Wochen', '3 Monate', '78 Wochen'],
      correct: 1,
      explanation: 'Bis zu 6 Wochen pro Erkrankung zahlt der Arbeitgeber, danach die Krankenkasse Krankengeld.'
    },
    {
      q: 'Welche Steuerklasse gilt für eine ledige MFA ohne Kinder?',
      options: ['I', 'II', 'III', 'V'],
      correct: 0,
      explanation: 'Ledige ohne Kinder sind in Steuerklasse I.'
    },
    {
      q: 'Welche Frage darf eine Bewerberin im Vorstellungsgespräch wahrheitswidrig beantworten?',
      options: ['Frage nach dem Berufsabschluss', 'Frage nach einer Schwangerschaft', 'Frage nach Erfahrungen mit der Praxissoftware', 'Frage nach dem frühesten Eintrittstermin'],
      correct: 1,
      explanation: 'Die Frage nach einer Schwangerschaft ist unzulässig; deshalb besteht ein „Recht zur Lüge".'
    },
    {
      q: 'Innerhalb welcher Frist muss eine Kündigungsschutzklage erhoben werden?',
      options: ['1 Woche', '2 Wochen', '3 Wochen', '1 Monat'],
      correct: 2,
      explanation: 'Die Klage muss innerhalb von drei Wochen nach Zugang der schriftlichen Kündigung beim Arbeitsgericht eingehen.'
    }
    ,{
      q: 'Eine Krankenkasse lehnt eine Reha-Maßnahme ab. Was ist der erste Schritt, um sich dagegen zu wehren?',
      options: ['Klage beim Arbeitsgericht', 'Widerspruch bei der Krankenkasse', 'Beschwerde bei der Ärztekammer', 'Klage beim Bundessozialgericht'],
      correct: 1,
      explanation: 'Vor dem Sozialgericht steht in der Regel das Widerspruchsverfahren beim Leistungsträger (Frist meist 1 Monat).'
    }
    ,{
      q: 'Welche Aussagen zum Verfahren vor dem Arbeitsgericht (1. Instanz) sind richtig? (2 Antworten)',
      options: ['Es besteht Anwaltszwang', 'Es beginnt mit einem Gütetermin', 'Jede Partei trägt ihre Anwaltskosten selbst', 'Der Verlierer zahlt immer alle Anwaltskosten'],
      correct: [1, 2],
      explanation: 'In der 1. Instanz gibt es keinen Anwaltszwang, das Verfahren beginnt mit einem Gütetermin und jede Partei trägt ihre eigenen Anwaltskosten.'
    }
    ,{
      q: 'Bei welcher Angelegenheit hat der Betriebsrat ein echtes Mitbestimmungsrecht?',
      options: ['Wirtschaftliche Lage des Betriebs', 'Regelung von Beginn und Ende der täglichen Arbeitszeit', 'Kauf eines neuen Ultraschallgeräts', 'Höhe des Praxisgewinns'],
      correct: 1,
      explanation: 'Arbeitszeitregelungen gehören zu den mitbestimmungspflichtigen sozialen Angelegenheiten (§ 87 BetrVG).'
    }
    ,{
      q: 'Welche Lernstrategie ist für die Prüfungsvorbereitung am wirksamsten?',
      options: ['Den gesamten Stoff in der Nacht vor der Prüfung lesen', 'Regelmäßig über Wochen verteilt lernen und sich selbst abfragen', 'Nur Zusammenfassungen anderer durchlesen', 'Ausschließlich Texte markieren'],
      correct: 1,
      explanation: 'Verteiltes Lernen und aktives Abrufen festigen Wissen am besten im Langzeitgedächtnis.'
    }
    ,{
      q: 'Wie wird die gesetzliche Rente in Deutschland finanziert?',
      options: ['Kapitaldeckungsverfahren – jeder spart für sich selbst', 'Umlageverfahren – die Beiträge der Erwerbstätigen finanzieren die aktuellen Renten', 'Ausschließlich aus Steuern', 'Durch die Krankenkassen'],
      correct: 1,
      explanation: 'Die gesetzliche Rente beruht auf dem Umlageverfahren (Generationenvertrag), ergänzt durch einen Bundeszuschuss.'
    }
  ]
});
