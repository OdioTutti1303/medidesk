window.MFA = window.MFA || { lernfelder: [], glossary: [] };
window.MFA.lernfelder.push({
  id: 'lf02',
  nr: 2,
  title: 'Patienten empfangen und begleiten',
  short: 'Patienten empfangen',
  color: '#0369a1',
  summary: 'Kommunikation, Patientenaufnahme mit eGK, Behandlungsvertrag, Formulare und Grundlagen der Abrechnung nach EBM und GOÄ.',
  lessons: [
    {
      id: 'kommunikation',
      title: 'Kommunikation mit Patienten',
      content: `
<p>Die Anmeldung ist die „Visitenkarte" der Praxis. Freundliche, klare Kommunikation schafft Vertrauen und beugt Konflikten vor.</p>

<h3>Kommunikationsmodelle</h3>
<ul>
  <li><strong>Sender-Empfänger-Modell:</strong> Ein Sender codiert eine Nachricht, ein Empfänger decodiert sie. Störungen (Lärm, Sprache, Emotionen) können die Verständigung behindern.</li>
  <li><strong>Watzlawick:</strong> „Man kann nicht nicht kommunizieren." Auch Schweigen, Mimik und Körperhaltung senden Botschaften.</li>
  <li><strong>Vier-Ohren-Modell (Schulz von Thun):</strong> Jede Nachricht hat vier Seiten:
    <ul>
      <li><strong>Sachinhalt</strong> – worüber ich informiere</li>
      <li><strong>Selbstoffenbarung</strong> – was ich von mir zeige</li>
      <li><strong>Beziehung</strong> – was ich von dir halte und wie wir zueinander stehen</li>
      <li><strong>Appell</strong> – wozu ich dich veranlassen möchte</li>
    </ul>
  </li>
</ul>
<div class="info"><strong>Beispiel:</strong> Ein Patient sagt: „Ich warte schon seit einer Stunde!" – Sachinhalt: Wartezeit 1 Std. · Selbstoffenbarung: Ich bin verärgert/ungeduldig · Beziehung: Ihr organisiert schlecht · Appell: Nehmt mich endlich dran!</div>

<h3>Verbale und nonverbale Kommunikation</h3>
<p><strong>Verbal</strong> ist das gesprochene Wort, <strong>paraverbal</strong> die Art des Sprechens (Lautstärke, Tempo, Tonfall), <strong>nonverbal</strong> sind Mimik, Gestik, Blickkontakt, Körperhaltung und Distanz.</p>

<h3>Gesprächstechniken</h3>
<ul>
  <li><strong>Aktives Zuhören:</strong> zugewandt sein, nachfragen, mit eigenen Worten zusammenfassen (Paraphrasieren), Gefühle ansprechen (Verbalisieren).</li>
  <li><strong>Offene Fragen</strong> (W-Fragen) laden zum Erzählen ein: „Wie geht es Ihnen damit?" – <strong>geschlossene Fragen</strong> ermöglichen nur Ja/Nein: „Haben Sie Fieber?"</li>
  <li><strong>Ich-Botschaften</strong> statt Du-Botschaften: „Ich kann Sie leider erst in 20 Minuten aufrufen" statt „Sie müssen eben warten".</li>
</ul>

<h3>Besondere Patientengruppen</h3>
<ul>
  <li><strong>Kinder:</strong> auf Augenhöhe gehen, einfache Sprache, Eltern einbeziehen.</li>
  <li><strong>Ältere/schwerhörige Menschen:</strong> langsam und deutlich sprechen, Blickkontakt, ggf. schriftlich ergänzen.</li>
  <li><strong>Fremdsprachige Patienten:</strong> einfache Sätze, Bildtafeln, Dolmetscher (keine Kinder als Dolmetscher für heikle Themen).</li>
  <li><strong>Aggressive Patienten:</strong> ruhig bleiben, Abstand halten, nicht provozieren lassen, Hilfe holen.</li>
</ul>
`
    },
    {
      id: 'aufnahme',
      title: 'Patientenaufnahme und Behandlungsvertrag',
      content: `
<h3>Die elektronische Gesundheitskarte (eGK)</h3>
<p>Gesetzlich Versicherte weisen sich mit der eGK aus. Sie wird <strong>in jedem Quartal</strong> beim ersten Kontakt eingelesen. Auf der Karte gespeichert sind die <strong>Versichertenstammdaten</strong>:</p>
<ul>
  <li>Name, Geburtsdatum, Geschlecht, Anschrift</li>
  <li>Krankenkasse und Institutionskennzeichen (IK)</li>
  <li>Versichertennummer (lebenslang gleichbleibend) und Versichertenstatus</li>
</ul>
<p>Ein <strong>Lichtbild</strong> ist ab dem 15. Lebensjahr vorgesehen (Ausnahmen z. B. für Pflegebedürftige). Beim Einlesen erfolgt über die <strong>Telematikinfrastruktur (TI)</strong> ein Online-Abgleich der Daten (Versichertenstammdatenmanagement, VSDM).</p>
<div class="achtung"><strong>Keine Karte dabei?</strong> Bei einem Notfall wird ein <strong>Ersatzverfahren</strong> durchgeführt (Daten aus anderen Quellen erfassen, Patient bestätigt per Unterschrift). Ansonsten kann die Karte innerhalb von 10 Tagen nachgereicht werden; danach darf eine Privatvergütung verlangt werden, die erstattet wird, wenn bis Quartalsende ein gültiger Nachweis vorgelegt wird.</div>

<h3>Weitere Anwendungen der TI</h3>
<ul>
  <li><strong>E-Rezept</strong> – seit 2024 Pflicht für verschreibungspflichtige Arzneimittel bei GKV-Versicherten</li>
  <li><strong>eAU</strong> – elektronische Arbeitsunfähigkeitsbescheinigung, die Krankenkasse leitet die Daten an den Arbeitgeber weiter</li>
  <li><strong>ePA</strong> – elektronische Patientenakte („ePA für alle", Widerspruchslösung)</li>
  <li><strong>KIM</strong> – Kommunikation im Medizinwesen (sicherer E-Mail-Dienst), <strong>eArztbrief</strong></li>
  <li><strong>Notfalldaten und elektronischer Medikationsplan</strong></li>
</ul>

<h3>Der Behandlungsvertrag</h3>
<p>Mit der Behandlung kommt ein <strong>Behandlungsvertrag (§ 630a BGB)</strong> zustande. Er ist ein <strong>Dienstvertrag</strong>: Die Praxis schuldet eine fachgerechte Behandlung, aber <strong>keinen Heilerfolg</strong>. Der Vertrag kann auch formlos (mündlich, durch schlüssiges Handeln) geschlossen werden.</p>
<ul>
  <li><strong>Pflichten der Praxis:</strong> Behandlung nach fachlichem Standard, Aufklärung (§ 630e BGB), Einwilligung einholen (§ 630d), Dokumentation (§ 630f), Einsichtsrecht gewähren (§ 630g), Schweigepflicht.</li>
  <li><strong>Pflichten des Patienten:</strong> Mitwirkung, Honorar (PKV) bzw. Vorlage der eGK (GKV), Termine einhalten bzw. rechtzeitig absagen.</li>
</ul>

<h3>Geschäftsfähigkeit</h3>
<table>
  <thead><tr><th>Alter</th><th>Geschäftsfähigkeit</th></tr></thead>
  <tbody>
    <tr><td>unter 7 Jahren</td><td>geschäftsunfähig – Eltern schließen den Vertrag</td></tr>
    <tr><td>7 bis unter 18 Jahre</td><td>beschränkt geschäftsfähig – Zustimmung der Eltern nötig (Ausnahme: Taschengeldparagraf)</td></tr>
    <tr><td>ab 18 Jahren</td><td>voll geschäftsfähig</td></tr>
  </tbody>
</table>
<p>Für die <strong>Einwilligung in eine Behandlung</strong> kommt es nicht auf die Geschäftsfähigkeit, sondern auf die <strong>Einsichtsfähigkeit</strong> an. Jugendliche ab 15 Jahren können als GKV-Versicherte selbst Leistungen in Anspruch nehmen (§ 36 SGB I).</p>
`
    },
    {
      id: 'formulare',
      title: 'Wichtige Formulare (Vordrucke)',
      content: `
<p>Für die vertragsärztliche Versorgung gibt es einheitliche Vordrucke, die mit „Muster" und einer Nummer bezeichnet werden. Viele davon werden heute elektronisch übermittelt.</p>
<table>
  <thead><tr><th>Muster</th><th>Bezeichnung</th><th>Hinweis</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>Arbeitsunfähigkeitsbescheinigung</td><td>heute als eAU; Ausdruck für Patienten</td></tr>
    <tr><td>2</td><td>Verordnung von Krankenhausbehandlung</td><td>Krankenhauseinweisung</td></tr>
    <tr><td>4</td><td>Verordnung einer Krankenbeförderung</td><td>Taxi, Krankentransport</td></tr>
    <tr><td>6</td><td>Überweisungsschein</td><td>zu Fachärzten, Kurativ/Präventiv</td></tr>
    <tr><td>10</td><td>Überweisung für Laboratoriumsuntersuchungen</td><td>Auftragsleistung an Laborgemeinschaft/Facharzt</td></tr>
    <tr><td>13</td><td>Heilmittelverordnung</td><td>Physiotherapie, Ergotherapie, Logopädie, Podologie</td></tr>
    <tr><td>16</td><td>Arzneiverordnungsblatt (rosa Rezept)</td><td>Ersatz, wenn E-Rezept technisch nicht möglich</td></tr>
  </tbody>
</table>

<h3>Rezeptarten</h3>
<table>
  <thead><tr><th>Rezept</th><th>Farbe</th><th>Verwendung</th></tr></thead>
  <tbody>
    <tr><td>E-Rezept / Kassenrezept</td><td>elektronisch / rosa</td><td>verschreibungspflichtige Arzneimittel für GKV-Versicherte</td></tr>
    <tr><td>Privatrezept</td><td>blau bzw. weiß</td><td>Privatpatienten oder Selbstzahler</td></tr>
    <tr><td>Grünes Rezept</td><td>grün</td><td>Empfehlung für nicht verschreibungspflichtige Arzneimittel</td></tr>
    <tr><td>BtM-Rezept</td><td>gelb (dreiteilig)</td><td>Betäubungsmittel, Vorlage in der Apotheke innerhalb von 7 Tagen</td></tr>
    <tr><td>T-Rezept</td><td>weiß (zweiteilig)</td><td>Arzneimittel mit Lenalidomid, Thalidomid, Pomalidomid</td></tr>
  </tbody>
</table>

<div class="merke"><strong>Merke:</strong> Kassenrezepte können bis <strong>28 Tage</strong> nach Ausstellung zulasten der Krankenkasse beliefert werden. BtM-Rezepte müssen innerhalb von <strong>7 Tagen</strong> nach dem Ausstellungsdatum in der Apotheke vorgelegt werden (der Ausstellungstag zählt nicht mit).</div>

<h3>Zuzahlungen</h3>
<p>Erwachsene GKV-Versicherte leisten bei Arzneimitteln eine Zuzahlung von <strong>10 % des Preises, mindestens 7,50 €, höchstens 15 €</strong> (gilt ab 1.1.2027; bis Ende 2026 mindestens 5 €, höchstens 10 €) – nie mehr als die Kosten des Mittels. Kinder und Jugendliche unter 18 sind befreit. Die <strong>Belastungsgrenze</strong> liegt bei 2 % der jährlichen Bruttoeinnahmen zum Lebensunterhalt, bei chronisch Kranken bei 1 %.</p>
`
    },
    {
      id: 'abrechnung',
      title: 'Grundlagen der Abrechnung: EBM und GOÄ',
      content: `
<h3>EBM – Einheitlicher Bewertungsmaßstab</h3>
<p>Mit dem EBM werden die Leistungen für <strong>gesetzlich Versicherte</strong> abgerechnet. Jede Leistung hat eine <strong>Gebührenordnungsposition (GOP)</strong> mit fünfstelliger Nummer und eine Bewertung in <strong>Punkten</strong>. Punkte × Orientierungspunktwert = Eurobetrag.</p>
<ul>
  <li>Abrechnungszeitraum ist das <strong>Quartal</strong>. Die Abrechnung wird quartalsweise elektronisch an die KV übermittelt.</li>
  <li><strong>Versicherten-/Grundpauschalen</strong> sind einmal im Behandlungsfall (Quartal) abrechenbar und decken die übliche Betreuung ab.</li>
  <li>Für Diagnosen wird der <strong>ICD-10-GM</strong> verwendet, mit Zusatzkennzeichen für die Diagnosesicherheit: <strong>G</strong> (gesichert), <strong>V</strong> (Verdacht), <strong>A</strong> (ausgeschlossen), <strong>Z</strong> (Zustand nach).</li>
  <li>Operationen und Prozeduren werden mit dem <strong>OPS</strong> verschlüsselt.</li>
</ul>
<div class="info"><strong>Begriffe:</strong> <em>Behandlungsfall</em> = Behandlung desselben Versicherten in derselben Praxis in einem Quartal zulasten derselben Kasse. <em>Arztfall</em> = alle Leistungen eines Arztes bei einem Patienten im Quartal.</div>

<h3>GOÄ – Gebührenordnung für Ärzte</h3>
<p>Mit der GOÄ werden <strong>Privatpatienten</strong> und Selbstzahler (z. B. IGeL-Leistungen) abgerechnet. Die Gebühr ergibt sich aus Punktzahl × Punktwert (5,82873 Cent) × <strong>Steigerungsfaktor</strong>.</p>
<table>
  <thead><tr><th>Leistungsart</th><th>Einfachsatz</th><th>Regelhöchstsatz (Schwellenwert)</th><th>Höchstsatz</th></tr></thead>
  <tbody>
    <tr><td>Persönliche ärztliche Leistungen</td><td>1,0</td><td>2,3</td><td>3,5</td></tr>
    <tr><td>Medizinisch-technische Leistungen</td><td>1,0</td><td>1,8</td><td>2,5</td></tr>
    <tr><td>Laborleistungen (Abschnitt M)</td><td>1,0</td><td>1,15</td><td>1,3</td></tr>
  </tbody>
</table>
<p>Wird der <strong>Schwellenwert überschritten</strong>, muss dies auf der Rechnung <strong>schriftlich begründet</strong> werden (z. B. besondere Schwierigkeit, Zeitaufwand). Über den Höchstsatz hinaus nur mit vorheriger schriftlicher Honorarvereinbarung.</p>

<figure class="fig"><svg role="img" aria-label="Abrechnungswege für gesetzlich und privat Versicherte" viewBox="0 0 640 400"><defs><marker id="abw" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="fk"/></marker></defs>
<text x="20" y="22" class="t s b">Gesetzlich versichert · Sachleistungsprinzip (EBM)</text>
<rect x="20" y="44" width="130" height="44" rx="10" class="box"/><text x="85" y="71" class="t s b c">Patient</text>
<rect x="255" y="44" width="130" height="44" rx="10" class="box"/><text x="320" y="71" class="t s b c">Praxis</text>
<rect x="490" y="44" width="130" height="44" rx="10" class="box"/><text x="555" y="64" class="t s b c">KV</text><text x="555" y="80" class="t xs m c">Kassenärztl. Vereinigung</text>
<rect x="490" y="150" width="130" height="44" rx="10" class="box"/><text x="555" y="177" class="t s b c">Krankenkasse</text>
<line x1="152" y1="60" x2="251" y2="60" class="arw" marker-end="url(#abw)"/><text x="202" y="52" class="t xs c">eGK, Behandlung</text>
<line x1="387" y1="60" x2="486" y2="60" class="arw" marker-end="url(#abw)"/><text x="436" y="52" class="t xs c">Quartalsabrechnung</text>
<line x1="488" y1="78" x2="389" y2="78" class="arw" marker-end="url(#abw)"/><text x="436" y="96" class="t xs c">Honorar</text>
<line x1="555" y1="148" x2="555" y2="92" class="arw" marker-end="url(#abw)"/><text x="562" y="124" class="t xs">Gesamtvergütung</text>
<path d="M85 90 L85 172 L486 172" class="arw" marker-end="url(#abw)"/><text x="280" y="166" class="t xs c">Beiträge (mit dem Arbeitgeber)</text>
<line x1="20" y1="222" x2="620" y2="222" class="dash"/>
<text x="20" y="250" class="t s b">Privat versichert · Kostenerstattungsprinzip (GOÄ)</text>
<rect x="20" y="272" width="130" height="44" rx="10" class="box"/><text x="85" y="299" class="t s b c">Patient</text>
<rect x="255" y="272" width="130" height="44" rx="10" class="box"/><text x="320" y="299" class="t s b c">Praxis</text>
<rect x="20" y="350" width="130" height="44" rx="10" class="box"/><text x="85" y="370" class="t s b c">PKV / Beihilfe</text>
<line x1="253" y1="286" x2="154" y2="286" class="arw" marker-end="url(#abw)"/><text x="202" y="278" class="t xs c">GOÄ-Rechnung</text>
<line x1="152" y1="304" x2="251" y2="304" class="arw" marker-end="url(#abw)"/><text x="202" y="322" class="t xs c">bezahlt</text>
<line x1="70" y1="318" x2="70" y2="346" class="arw" marker-end="url(#abw)"/><text x="62" y="337" class="t xs e">reicht ein</text>
<line x1="100" y1="348" x2="100" y2="320" class="arw" marker-end="url(#abw)"/><text x="108" y="337" class="t xs">erstattet</text>
<text x="420" y="300" class="t xs m">Der Behandlungsvertrag besteht</text><text x="420" y="315" class="t xs m">zwischen Praxis und Patient –</text><text x="420" y="330" class="t xs m">die Praxis hat keinen Vertrag</text><text x="420" y="345" class="t xs m">mit der PKV.</text>
</svg><figcaption>Wer bezahlt wen? Kassenpatienten zahlen nichts direkt an die Praxis, Privatpatienten bekommen eine Rechnung.</figcaption></figure>

<h3>IGeL – Individuelle Gesundheitsleistungen</h3>
<p>Leistungen, die nicht zum GKV-Leistungskatalog gehören (z. B. reisemedizinische Beratung, bestimmte Vorsorgeuntersuchungen). Vorher ist ein <strong>schriftlicher Behandlungsvertrag</strong> mit Kostenangabe nötig; die Abrechnung erfolgt nach GOÄ.</p>

<h3>Weitere Gebührenordnungen</h3>
<ul>
  <li><strong>UV-GOÄ</strong> – Abrechnung mit den Unfallversicherungsträgern (Arbeits- und Wegeunfälle)</li>
  <li><strong>GOZ</strong> – Gebührenordnung für Zahnärzte</li>
</ul>
`
    }
    ,{
      id: 'gespraechssituationen',
      title: 'Schwierige Gesprächssituationen',
      content: `
<p>Am Empfang treffen MFA auf Menschen in Ausnahmesituationen: Schmerzen, Angst, Zeitdruck oder schlechte Nachrichten. Professionelles Verhalten bedeutet, ruhig zu bleiben, die Person ernst zu nehmen und Grenzen zu wahren.</p>

<h3>Beschwerden annehmen</h3>
<ol>
  <li><strong>Zuhören</strong> und ausreden lassen – nicht unterbrechen, nicht rechtfertigen.</li>
  <li><strong>Verständnis zeigen:</strong> „Ich verstehe, dass Sie verärgert sind, weil …"</li>
  <li><strong>Sachverhalt klären</strong> durch Nachfragen.</li>
  <li><strong>Lösung anbieten</strong> oder das weitere Vorgehen erklären (z. B. Rücksprache mit der Ärztin).</li>
  <li><strong>Bedanken</strong> für den Hinweis und die Beschwerde im QM dokumentieren.</li>
</ol>
<div class="info"><strong>Beschwerden sind Chancen:</strong> Unzufriedene Patienten, die sich beschweren, geben der Praxis die Möglichkeit, Fehler zu erkennen. Viele Unzufriedene wechseln stattdessen still die Praxis.</div>

<h3>Ängstliche Patienten</h3>
<ul>
  <li>Abläufe vorher erklären („Sie spüren jetzt einen kleinen Pieks"), Zeit lassen</li>
  <li>Bei Spritzenangst: liegend Blut abnehmen (Kollapsgefahr), ablenken</li>
  <li>Kinder: ehrlich sein, nicht „tut gar nicht weh" versprechen, loben</li>
</ul>

<h3>Menschen mit Demenz</h3>
<ul>
  <li>Kurze, einfache Sätze, eine Information nach der anderen</li>
  <li>Von vorne ansprechen, Blickkontakt, mit Namen ansprechen</li>
  <li>Nicht korrigieren oder diskutieren, Geduld haben; Bezugspersonen einbeziehen</li>
  <li>Ruhige Umgebung, möglichst kurze Wartezeit</li>
</ul>

<h3>Aggressive oder alkoholisierte Patienten</h3>
<ul>
  <li>Ruhig und sachlich bleiben, nicht laut werden, Abstand halten</li>
  <li>Klare Grenzen setzen: „So kann ich nicht mit Ihnen sprechen."</li>
  <li>Nicht allein bleiben, Kollegen/Ärztin dazuholen; Fluchtweg frei halten</li>
  <li>Bei Gefahr: Notruf 110. Vorfall dokumentieren.</li>
</ul>

<h3>Trauernde und Überbringen schlechter Nachrichten</h3>
<p>Schlechte Befunde teilt immer die Ärztin/der Arzt mit. MFA können Raum und Zeit geben, Anteilnahme zeigen („Es tut mir leid"), nicht mit Floskeln trösten und praktische Hilfe anbieten (Getränk, ruhiger Raum, Angehörige anrufen).</p>

<h3>Telefonische Auskünfte</h3>
<p>Am Telefon gilt die Schweigepflicht genauso: keine Befunde an Dritte, Identität prüfen, im Zweifel Rückruf unter der hinterlegten Nummer. Befundmitteilungen nur nach ärztlicher Freigabe.</p>
`
    },
    {
      id: 'ueberweisung',
      title: 'Überweisungen, Behandlungsfälle und Sonderfälle der Abrechnung',
      content: `
<h3>Die Überweisung (Muster 6)</h3>
<p>Eine Überweisung enthält Angaben zum Patienten, zur überweisenden Praxis, die <strong>Diagnose/Verdachtsdiagnose</strong>, den <strong>Auftrag</strong> und ggf. Befunde. Man unterscheidet nach dem Zweck:</p>
<table>
  <thead><tr><th>Art</th><th>Bedeutung</th></tr></thead>
  <tbody>
    <tr><td><strong>Auftragsleistung</strong></td><td>Genau definierte Leistung, z. B. „Röntgen Thorax in 2 Ebenen"; die Empfängerpraxis führt nur diese aus</td></tr>
    <tr><td><strong>Konsiliaruntersuchung</strong></td><td>Ärztliche Meinung zu einer Frage, z. B. „Kardiologische Abklärung Brustschmerz"</td></tr>
    <tr><td><strong>Mitbehandlung</strong></td><td>Begleitende Behandlung durch einen Facharzt, Hausarzt bleibt zuständig</td></tr>
    <tr><td><strong>Weiterbehandlung</strong></td><td>Die Behandlung wird vollständig übertragen</td></tr>
  </tbody>
</table>
<p>Eine Überweisung gilt für das <strong>Quartal</strong>, in dem sie ausgestellt wurde. Wegen der <strong>freien Arztwahl</strong> können GKV-Versicherte die meisten Fachärzte auch ohne Überweisung aufsuchen. Nur auf Überweisung tätig werden u. a. <strong>Labormedizin, Radiologie, Nuklearmedizin, Pathologie, Mikrobiologie, Strahlentherapie und Transfusionsmedizin</strong> (Ausnahme: Mammographie-Screening). In der HzV oder bei bestimmten Facharztverträgen gelten eigene Regeln.</p>

<h3>Wichtige Abrechnungsbegriffe</h3>
<ul>
  <li><strong>Behandlungsfall:</strong> alle Leistungen bei einem Versicherten in einer Praxis im Quartal zulasten derselben Kasse</li>
  <li><strong>Krankheitsfall:</strong> das aktuelle Quartal und die drei folgenden Quartale bei derselben Diagnose (für bestimmte Höchstwerte im EBM)</li>
  <li><strong>Arzt-Patienten-Kontakt:</strong> persönlich, per Video oder telefonisch – je nach GOP unterschiedlich zu bewerten</li>
  <li><strong>Grundpauschale/Versichertenpauschale</strong> einmal im Behandlungsfall, abhängig vom Alter des Patienten</li>
</ul>

<h3>Sonderfälle</h3>
<ul>
  <li><strong>Notfall</strong> außerhalb der Sprechzeiten: Abrechnung über den Notfallschein bzw. Bereitschaftsdienst-Regelungen der KV</li>
  <li><strong>Urlaubsvertretung:</strong> Vertreterpraxis rechnet mit Vertreterkennzeichen ab</li>
  <li><strong>Asylbewerber:</strong> Behandlung nach dem Asylbewerberleistungsgesetz – Behandlungsschein des Sozialamts bzw. eGK je nach Bundesland</li>
  <li><strong>Patienten aus dem EU-Ausland:</strong> Europäische Krankenversicherungskarte (EHIC), Abrechnung über eine deutsche „aushelfende" Krankenkasse</li>
  <li><strong>Selbstzahler/IGeL:</strong> Rechnung nach GOÄ</li>
</ul>

<h3>Die Quartalsabrechnung</h3>
<ol>
  <li>Laufend: Leistungen und Diagnosen (ICD-10-GM) korrekt in der Praxissoftware erfassen</li>
  <li>Vor Quartalsende: Vollständigkeit prüfen (fehlende Diagnosen, Überweisungen, Plausibilität)</li>
  <li>Prüfmodul der KBV laufen lassen und Fehler korrigieren</li>
  <li>Abrechnung fristgerecht elektronisch an die KV übermitteln</li>
  <li>Die KV prüft (sachlich-rechnerisch, Plausibilität) und zahlt Abschläge bzw. das Honorar</li>
</ol>
`
    }
  ],
  cards: [
    { q: 'Nenne die vier Seiten einer Nachricht nach Schulz von Thun.', a: 'Sachinhalt, Selbstoffenbarung, Beziehung, Appell.' },
    { q: 'Was besagt Watzlawicks bekanntestes Axiom?', a: '„Man kann nicht nicht kommunizieren."' },
    { q: 'Was ist aktives Zuhören?', a: 'Zugewandt zuhören, nachfragen, das Gesagte mit eigenen Worten wiederholen (paraphrasieren) und Gefühle ansprechen (verbalisieren).' },
    { q: 'Wann muss die eGK eingelesen werden?', a: 'Einmal pro Quartal beim ersten Arzt-Patienten-Kontakt.' },
    { q: 'Welche Art Vertrag ist der Behandlungsvertrag?', a: 'Ein Dienstvertrag (§ 630a BGB) – geschuldet wird die fachgerechte Behandlung, kein Heilerfolg.' },
    { q: 'Was bedeutet Muster 6?', a: 'Überweisungsschein.' },
    { q: 'Was bedeutet Muster 2?', a: 'Verordnung von Krankenhausbehandlung (Krankenhauseinweisung).' },
    { q: 'Wie lange ist ein BtM-Rezept gültig?', a: 'Es muss innerhalb von 7 Tagen nach dem Ausstellungsdatum in der Apotheke vorgelegt werden.' },
    { q: 'Wie hoch ist die Arzneimittelzuzahlung in der GKV?', a: '10 % des Preises, ab 2027 mindestens 7,50 €, höchstens 15 € (bis Ende 2026: 5 € / 10 €) – nie mehr als der Preis des Mittels.' },
    { q: 'Was bedeuten die ICD-Zusatzkennzeichen G, V, A, Z?', a: 'G = gesichert, V = Verdacht, A = ausgeschlossen, Z = Zustand nach.' },
    { q: 'Welche Steigerungsfaktoren gelten in der GOÄ für persönliche Leistungen?', a: 'Regelhöchstsatz 2,3; Höchstsatz 3,5.' },
    { q: 'Welche Steigerungsfaktoren gelten in der GOÄ für Laborleistungen?', a: 'Regelhöchstsatz 1,15; Höchstsatz 1,3.' },
    { q: 'Was ist ein Behandlungsfall?', a: 'Behandlung desselben Versicherten in derselben Praxis in einem Quartal zulasten derselben Krankenkasse.' },
    { q: 'Was ist bei IGeL-Leistungen vorab nötig?', a: 'Ein schriftlicher Behandlungsvertrag mit Angabe der voraussichtlichen Kosten.' }
    ,{ q: 'Wie geht man bei einer Beschwerde vor?', a: 'Zuhören, Verständnis zeigen, Sachverhalt klären, Lösung anbieten, bedanken und dokumentieren.' }
    ,{ q: 'Drei Tipps für die Kommunikation mit Menschen mit Demenz?', a: 'Kurze Sätze, von vorne mit Namen ansprechen, nicht korrigieren/diskutieren, Geduld, Bezugspersonen einbeziehen.' }
    ,{ q: 'Was ist eine Auftragsleistung bei einer Überweisung?', a: 'Eine genau definierte Leistung, die die Empfängerpraxis ausführt, z. B. Röntgen Thorax.' }
    ,{ q: 'Unterschied Mitbehandlung und Weiterbehandlung?', a: 'Mitbehandlung: begleitend, Überweiser bleibt zuständig. Weiterbehandlung: Behandlung wird vollständig übertragen.' }
    ,{ q: 'Welche Fachgruppen arbeiten nur auf Überweisung?', a: 'U. a. Labormedizin, Radiologie, Nuklearmedizin, Pathologie, Mikrobiologie, Strahlentherapie, Transfusionsmedizin. Andere Fachärzte dürfen GKV-Patienten auch ohne Überweisung aufsuchen (freie Arztwahl).' }
    ,{ q: 'Was ist ein Krankheitsfall im EBM?', a: 'Das aktuelle und die drei folgenden Quartale bezogen auf dieselbe Erkrankung.' }
    ,{ q: 'Womit weisen sich Versicherte aus anderen EU-Ländern aus?', a: 'Mit der Europäischen Krankenversicherungskarte (EHIC).' }
  ],
  quiz: [
    {
      q: 'Ein Patient sagt verärgert: „Das Wartezimmer ist ja schon wieder voll!" Welche Seite der Nachricht betont die Aussage „Ihr organisiert die Termine schlecht"?',
      options: ['Sachinhalt', 'Selbstoffenbarung', 'Beziehungsseite', 'Appell'],
      correct: 2,
      explanation: 'Auf der Beziehungsseite zeigt der Sender, was er vom Empfänger hält – hier Kritik an der Organisation der Praxis.'
    },
    {
      q: 'Welche Frage ist eine offene Frage?',
      options: ['Haben Sie Schmerzen?', 'Seit wann haben Sie die Beschwerden?', 'Nehmen Sie Medikamente?', 'Sind Sie allergisch gegen Penicillin?'],
      correct: 1,
      explanation: 'Offene Fragen beginnen meist mit einem W-Wort und lassen sich nicht mit Ja/Nein beantworten.'
    },
    {
      q: 'Welche Daten sind auf der eGK als Versichertenstammdaten gespeichert? (2 Antworten)',
      options: ['Versichertennummer', 'Blutgruppe', 'Anschrift', 'Diagnosen des letzten Quartals'],
      correct: [0, 2],
      explanation: 'Gespeichert sind u. a. Name, Geburtsdatum, Anschrift, Geschlecht, Krankenkasse, Versichertennummer und Versichertenstatus – keine Diagnosen.'
    },
    {
      q: 'Was schuldet die Arztpraxis aus dem Behandlungsvertrag?',
      options: ['Den Heilerfolg', 'Eine fachgerechte Behandlung nach anerkanntem Standard', 'Eine Behandlung innerhalb von 24 Stunden', 'Kostenlose Zweitmeinungen'],
      correct: 1,
      explanation: 'Der Behandlungsvertrag ist ein Dienstvertrag. Geschuldet wird die sorgfältige Behandlung, nicht der Erfolg.'
    },
    {
      q: 'Welches Formular wird für eine Physiotherapie-Verordnung verwendet?',
      options: ['Muster 2', 'Muster 6', 'Muster 13', 'Muster 16'],
      correct: 2,
      explanation: 'Muster 13 ist die Heilmittelverordnung (Physio-, Ergotherapie, Logopädie, Podologie).'
    },
    {
      q: 'Ein Arzneimittel kostet 38 €. Wie hoch ist ab 2027 die Zuzahlung eines erwachsenen GKV-Versicherten?',
      options: ['3,80 €', '5,00 €', '7,50 €', '15,00 €'],
      correct: 2,
      explanation: '10 % von 38 € = 3,80 €. Die Mindestzuzahlung beträgt ab 2027 aber 7,50 € (bis Ende 2026: 5 €).'
    },
    {
      q: 'Eine Ärztin rechnet bei einem Privatpatienten eine persönliche Leistung mit Faktor 2,8 ab. Was ist erforderlich?',
      options: ['Nichts, das ist der Regelsatz', 'Eine schriftliche Begründung auf der Rechnung', 'Eine Genehmigung der Ärztekammer', 'Eine Honorarvereinbarung vor der Behandlung'],
      correct: 1,
      explanation: 'Der Schwellenwert für persönliche Leistungen liegt bei 2,3. Bis zum Höchstsatz 3,5 ist eine schriftliche Begründung nötig; erst darüber eine vorherige Honorarvereinbarung.'
    },
    {
      q: 'Mit welcher Gebührenordnung wird ein Arbeitsunfall abgerechnet?',
      options: ['EBM', 'GOÄ', 'UV-GOÄ', 'GOZ'],
      correct: 2,
      explanation: 'Für Arbeits- und Wegeunfälle gilt die UV-GOÄ (Abrechnung mit der Berufsgenossenschaft bzw. Unfallkasse).'
    },
    {
      q: 'Ein Arzt dokumentiert „Verdacht auf Pneumonie". Welches Zusatzkennzeichen erhält der ICD-10-Code?',
      options: ['G', 'V', 'A', 'Z'],
      correct: 1,
      explanation: 'V steht für Verdachtsdiagnose.'
    },
    {
      q: 'Wie lange ist ein Kassenrezept zulasten der GKV gültig?',
      options: ['7 Tage', '14 Tage', '28 Tage', '3 Monate'],
      correct: 2,
      explanation: 'Kassenrezepte (auch E-Rezepte) sind 28 Tage zulasten der Krankenkasse einlösbar.'
    }
    ,{
      q: 'Ein Patient beschwert sich lautstark über die lange Wartezeit. Welche Reaktion ist am professionellsten?',
      options: ['„Andere warten auch."', '„Ich verstehe Ihren Ärger. Wir hatten einen Notfall – Sie sind in etwa 15 Minuten dran."', 'Den Patienten ignorieren, bis er sich beruhigt', '„Dann suchen Sie sich doch eine andere Praxis."'],
      correct: 1,
      explanation: 'Verständnis zeigen, sachlich informieren und eine konkrete Perspektive geben entschärft die Situation.'
    }
    ,{
      q: 'Die Hausärztin überweist einen Patienten mit dem Auftrag „Sonografie Abdomen". Um welche Überweisungsart handelt es sich?',
      options: ['Konsiliaruntersuchung', 'Auftragsleistung', 'Mitbehandlung', 'Weiterbehandlung'],
      correct: 1,
      explanation: 'Eine genau bezeichnete Leistung ist eine Auftragsleistung.'
    }
    ,{
      q: 'Welche Aussagen zur Kommunikation mit Menschen mit Demenz sind richtig? (2 Antworten)',
      options: ['Von vorne und mit Namen ansprechen', 'Falsche Aussagen sofort korrigieren', 'Kurze, einfache Sätze verwenden', 'Möglichst viele Informationen auf einmal geben'],
      correct: [0, 2],
      explanation: 'Einfache Sprache, eine Information nach der anderen und eine zugewandte Ansprache helfen. Korrigieren führt eher zu Stress.'
    }
    ,{
      q: 'Eine Urlauberin aus Österreich kommt mit einer akuten Bronchitis in die Praxis. Welchen Nachweis legt sie vor?',
      options: ['Ihre eGK aus Deutschland', 'Die Europäische Krankenversicherungskarte (EHIC)', 'Einen Reisepass genügt', 'Sie muss immer privat bezahlen'],
      correct: 1,
      explanation: 'EU-Versicherte weisen sich mit der EHIC aus; abgerechnet wird über eine aushelfende deutsche Krankenkasse.'
    }
    ,{
      q: 'Wie lange ist eine Überweisung grundsätzlich gültig?',
      options: ['Eine Woche', 'Im Quartal der Ausstellung', 'Ein Jahr', 'Unbegrenzt'],
      correct: 1,
      explanation: 'Überweisungen gelten für das Quartal, in dem sie ausgestellt wurden.'
    }
  ]
});
