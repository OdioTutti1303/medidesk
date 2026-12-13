window.MFA = window.MFA || { lernfelder: [], glossary: [] };
window.MFA.lernfelder.push({
  id: 'lf06',
  nr: 6,
  title: 'Waren beschaffen und verwalten',
  short: 'Waren & Material',
  color: '#7c3aed',
  summary: 'Bedarfsermittlung, Angebotsvergleich, Kaufvertrag und Vertragsstörungen, Lagerhaltung, Arzneimittel und Medizinprodukte.',
  lessons: [
    {
      id: 'beschaffung',
      title: 'Beschaffung und Angebotsvergleich',
      content: `
<h3>Ablauf der Beschaffung</h3>
<ol>
  <li><strong>Bedarfsermittlung</strong> – Was wird in welcher Menge wann gebraucht?</li>
  <li><strong>Bezugsquellenermittlung</strong> – Lieferantenkartei, Kataloge, Internet, Messen</li>
  <li><strong>Anfrage</strong> – unverbindlich, ohne rechtliche Wirkung</li>
  <li><strong>Angebotsvergleich</strong> – quantitativ (Preis) und qualitativ (Qualität, Lieferzeit, Service, Umwelt)</li>
  <li><strong>Bestellung</strong></li>
  <li><strong>Wareneingangskontrolle</strong> und Einlagerung</li>
  <li><strong>Rechnungsprüfung und Zahlung</strong></li>
</ol>

<h3>Das Angebot</h3>
<p>Ein Angebot ist grundsätzlich <strong>verbindlich</strong> – es sei denn, es enthält <strong>Freizeichnungsklauseln</strong> wie „freibleibend", „solange Vorrat reicht" oder „unverbindlich". Werbung, Kataloge und Preislisten sind keine Angebote, sondern nur eine Aufforderung zur Abgabe eines Angebots.</p>
<ul>
  <li>Angebot unter Anwesenden oder am Telefon: muss <strong>sofort</strong> angenommen werden.</li>
  <li>Schriftliches Angebot: Bindung so lange, wie unter normalen Umständen eine Antwort zu erwarten ist.</li>
</ul>

<h3>Quantitativer Angebotsvergleich (Bezugskalkulation)</h3>
<table>
  <tbody>
    <tr><td></td><td>Listeneinkaufspreis</td></tr>
    <tr><td>–</td><td>Liefererrabatt (z. B. Mengenrabatt)</td></tr>
    <tr><td>=</td><td><strong>Zieleinkaufspreis</strong></td></tr>
    <tr><td>–</td><td>Liefererskonto (bei Zahlung innerhalb der Skontofrist)</td></tr>
    <tr><td>=</td><td><strong>Bareinkaufspreis</strong></td></tr>
    <tr><td>+</td><td>Bezugskosten (Versand, Verpackung, Fracht)</td></tr>
    <tr><td>=</td><td><strong>Bezugspreis (Einstandspreis)</strong></td></tr>
  </tbody>
</table>
<div class="info"><strong>Rechenbeispiel:</strong> Listenpreis 200 €, 10 % Rabatt → 180 € Zieleinkaufspreis. 2 % Skonto → 176,40 € Bareinkaufspreis. + 8 € Versand → <strong>184,40 € Bezugspreis</strong>.</div>

<h3>Skonto lohnt sich fast immer</h3>
<p>Beispiel: „Zahlbar innerhalb von 30 Tagen netto, innerhalb von 10 Tagen mit 2 % Skonto." Wer 20 Tage früher zahlt, spart 2 % – das entspricht einem Jahreszins von rund 36 %. Ein Kontokorrentkredit ist fast immer günstiger.</p>
`
    },
    {
      id: 'kaufvertrag',
      title: 'Kaufvertrag und Kaufvertragsstörungen',
      content: `
<h3>Zustandekommen</h3>
<p>Ein Kaufvertrag entsteht durch zwei übereinstimmende <strong>Willenserklärungen</strong>: <strong>Antrag</strong> und <strong>Annahme</strong>. Beispiel: verbindliches Angebot des Lieferers (Antrag) + Bestellung der Praxis (Annahme).</p>
<table>
  <thead><tr><th>Pflichten des Verkäufers</th><th>Pflichten des Käufers</th></tr></thead>
  <tbody>
    <tr><td>Ware mangelfrei und rechtzeitig übergeben</td><td>Ware annehmen</td></tr>
    <tr><td>Eigentum verschaffen</td><td>Kaufpreis rechtzeitig zahlen</td></tr>
  </tbody>
</table>
<p><strong>Besitz</strong> = tatsächliche Herrschaft über eine Sache. <strong>Eigentum</strong> = rechtliche Herrschaft. Bei einem <strong>Eigentumsvorbehalt</strong> bleibt der Verkäufer Eigentümer, bis der Kaufpreis vollständig bezahlt ist.</p>

<h3>Mangelhafte Lieferung (Schlechtleistung)</h3>
<p>Arten von Mängeln: Sachmangel (z. B. beschädigte Ware), Falschlieferung (andere Ware), Mengenfehler (zu wenig), Montagemangel.</p>
<ul>
  <li>Ware bei Eingang sofort prüfen, Mängel unverzüglich und schriftlich anzeigen (<strong>Mängelrüge</strong>).</li>
  <li>Gesetzliche <strong>Gewährleistungsfrist: 2 Jahre</strong>.</li>
</ul>
<p><strong>Rechte des Käufers:</strong></p>
<ol>
  <li>Vorrangig <strong>Nacherfüllung</strong>: Nachbesserung (Reparatur) oder Ersatzlieferung</li>
  <li>Wenn die Nacherfüllung fehlschlägt: <strong>Rücktritt</strong> vom Vertrag oder <strong>Minderung</strong> (Preisnachlass)</li>
  <li>Bei Verschulden zusätzlich <strong>Schadensersatz</strong></li>
</ol>

<h3>Lieferungsverzug (Nicht-rechtzeitig-Lieferung)</h3>
<p>Voraussetzungen: Fälligkeit, Verschulden des Lieferers und in der Regel eine <strong>Mahnung</strong> mit Nachfrist. Keine Mahnung nötig bei kalendermäßig bestimmtem Liefertermin („Lieferung am 15.03."). Rechte: auf Lieferung bestehen, nach angemessener Nachfrist Rücktritt bzw. Schadensersatz.</p>

<h3>Annahmeverzug</h3>
<p>Der Käufer nimmt ordnungsgemäß gelieferte Ware nicht an. Der Verkäufer kann die Ware einlagern und auf Abnahme klagen oder sie nach Androhung versteigern lassen (Selbsthilfeverkauf).</p>

<h3>Zahlungsverzug</h3>
<p>Ein Schuldner kommt spätestens <strong>30 Tage</strong> nach Fälligkeit und Zugang einer Rechnung in Verzug (bei Verbrauchern nur, wenn darauf in der Rechnung hingewiesen wurde). Folgen: Verzugszinsen, Mahnkosten.</p>
<p><strong>Außergerichtliches Mahnverfahren:</strong> Zahlungserinnerung → Mahnungen. <strong>Gerichtliches Mahnverfahren:</strong> Antrag auf Mahnbescheid beim Amtsgericht → Mahnbescheid (Widerspruch innerhalb von 2 Wochen möglich) → Vollstreckungsbescheid (Einspruch innerhalb von 2 Wochen) → Zwangsvollstreckung.</p>

<h3>Verjährung</h3>
<p>Die <strong>regelmäßige Verjährungsfrist</strong> beträgt <strong>3 Jahre</strong> und beginnt am Ende des Jahres, in dem der Anspruch entstanden ist. Beispiel: Privatrechnung vom 10.05.2025 → Verjährung am 31.12.2028.</p>
`
    },
    {
      id: 'lager',
      title: 'Lagerhaltung und Arzneimittel',
      content: `
<h3>Lagerkennzahlen</h3>
<ul>
  <li><strong>Mindestbestand (eiserne Reserve):</strong> Sicherheitsbestand für unvorhergesehene Fälle.</li>
  <li><strong>Meldebestand:</strong> Bei Erreichen wird bestellt.<br><code>Meldebestand = Tagesverbrauch × Lieferzeit (Tage) + Mindestbestand</code></li>
  <li><strong>Höchstbestand:</strong> maximal sinnvolle Lagermenge (Platz, Kapital, Verfallsdaten).</li>
</ul>
<div class="info"><strong>Beispiel:</strong> Tagesverbrauch 4 Packungen Einmalhandschuhe, Lieferzeit 5 Tage, Mindestbestand 10 → Meldebestand = 4 × 5 + 10 = <strong>30 Packungen</strong>.</div>

<h3>Lagergrundsätze</h3>
<ul>
  <li><strong>FIFO / FEFO:</strong> „First in, first out" bzw. „First expired, first out" – Ware mit kürzestem Verfallsdatum zuerst verbrauchen, neue Ware nach hinten.</li>
  <li>Übersichtlich, sauber, trocken, lichtgeschützt; Lagerhinweise der Hersteller beachten.</li>
  <li>Regelmäßige Kontrolle der <strong>Verfallsdaten</strong> und Bestände (Inventur).</li>
</ul>

<h3>Lagerung von Arzneimitteln und Impfstoffen</h3>
<ul>
  <li>Kühlpflichtige Arzneimittel und Impfstoffe bei <strong>+2 bis +8 °C</strong> in einem geeigneten Medikamentenkühlschrank (keine Lebensmittel!), nicht an der Rückwand, nicht in der Tür.</li>
  <li><strong>Temperatur täglich kontrollieren und dokumentieren</strong> (Min-/Max-Thermometer oder Datenlogger). Die <strong>Kühlkette</strong> darf nicht unterbrochen werden.</li>
  <li>Arzneimittel für Dritte unzugänglich lagern.</li>
</ul>

<h3>Betäubungsmittel (BtM)</h3>
<ul>
  <li>Rechtsgrundlage: <strong>Betäubungsmittelgesetz (BtMG)</strong> und <strong>BtM-Verschreibungsverordnung (BtMVV)</strong>.</li>
  <li>Lagerung in einem gesonderten, <strong>gegen unbefugte Entnahme gesicherten</strong> (zertifizierten) Schrank.</li>
  <li>Jeder Zu- und Abgang wird lückenlos dokumentiert (Karteikarten oder BtM-Buch); Prüfung durch den Arzt mindestens monatlich.</li>
  <li>Nachweise <strong>3 Jahre</strong> aufbewahren.</li>
</ul>

<h3>Sprechstundenbedarf (SSB)</h3>
<p>Mittel, die für mehrere GKV-Patienten verwendet oder in Notfällen sofort benötigt werden (z. B. Lokalanästhetika, Verbandmaterial, Notfallmedikamente), werden als <strong>Sprechstundenbedarf</strong> auf Kassenkosten bezogen. Was dazu zählt, regeln regionale SSB-Vereinbarungen. <strong>Praxisbedarf</strong> (z. B. Einmalhandschuhe, Desinfektionsmittel, Büromaterial) zahlt die Praxis selbst.</p>
`
    },
    {
      id: 'medizinprodukte',
      title: 'Medizinprodukte und Gerätesicherheit',
      content: `
<p><strong>Medizinprodukte</strong> sind Produkte für medizinische Zwecke, deren Hauptwirkung – anders als bei Arzneimitteln – nicht pharmakologisch, sondern meist physikalisch ist. Beispiele: Spritzen, Verbandmaterial, Instrumente, EKG-Gerät, Blutdruckmessgerät, Autoklav.</p>

<h3>Rechtsgrundlagen</h3>
<ul>
  <li>EU-Medizinprodukteverordnung (<strong>MDR</strong>) und Medizinprodukterecht-Durchführungsgesetz (<strong>MPDG</strong>)</li>
  <li><strong>Medizinprodukte-Betreiberverordnung (MPBetreibV)</strong> – Pflichten der Praxis als Betreiber</li>
</ul>

<h3>Pflichten des Betreibers (Praxis)</h3>
<ul>
  <li>Geräte dürfen nur von Personen angewendet werden, die die nötige Ausbildung bzw. Kenntnis haben und <strong>eingewiesen</strong> sind.</li>
  <li><strong>Bestandsverzeichnis</strong> für alle aktiven, nichtimplantierbaren Medizinprodukte führen.</li>
  <li><strong>Medizinproduktebuch</strong> für Geräte der Anlagen 1 und 2 MPBetreibV (z. B. Defibrillator, Messgeräte): Einweisungen, Kontrollen, Störungen.</li>
  <li><strong>Sicherheitstechnische Kontrollen (STK)</strong> nach Herstellerangabe, sonst spätestens alle <strong>2 Jahre</strong>.</li>
  <li><strong>Messtechnische Kontrollen (MTK)</strong> z. B. für nichtinvasive Blutdruckmessgeräte und medizinische Thermometer (Fristen nach Anlage 2, häufig 2 Jahre).</li>
  <li>Vorkommnisse (Fehlfunktionen mit Gefährdung) an das <strong>BfArM</strong> melden.</li>
</ul>

<h3>Wichtige Symbole auf Verpackungen</h3>
<ul>
  <li><strong>CE-Kennzeichen</strong> – Übereinstimmung mit den EU-Anforderungen</li>
  <li><strong>Durchgestrichene 2</strong> – nicht wiederverwenden (Einmalprodukt)</li>
  <li><strong>Sanduhr</strong> – verwendbar bis (Verfallsdatum)</li>
  <li><strong>STERILE</strong> (ggf. mit Verfahren, z. B. STERILE EO) – steril</li>
  <li><strong>LOT</strong> – Chargenbezeichnung, <strong>REF</strong> – Bestellnummer</li>
</ul>
`
    }
    ,{
      id: 'arzneimittel',
      title: 'Arzneimittelkunde',
      content: `
<p>Arzneimittel sind Stoffe, die Krankheiten heilen, lindern, verhüten oder erkennen sollen. Rechtsgrundlage ist das <strong>Arzneimittelgesetz (AMG)</strong>.</p>

<h3>Abgabestatus</h3>
<table>
  <thead><tr><th>Kategorie</th><th>Bezug</th><th>Beispiel</th></tr></thead>
  <tbody>
    <tr><td><strong>Verschreibungspflichtig</strong> (Rx)</td><td>nur mit ärztlicher Verordnung in der Apotheke</td><td>Antibiotika, Blutdruckmittel</td></tr>
    <tr><td><strong>Apothekenpflichtig</strong></td><td>ohne Rezept, nur in der Apotheke</td><td>Ibuprofen 400 mg in kleinen Packungen, Nasenspray</td></tr>
    <tr><td><strong>Freiverkäuflich</strong></td><td>auch im Drogeriemarkt</td><td>bestimmte Tees, Vitaminpräparate</td></tr>
    <tr><td><strong>Betäubungsmittel</strong></td><td>BtM-Rezept, besondere Dokumentation</td><td>Morphin, Fentanyl, Methylphenidat</td></tr>
  </tbody>
</table>
<p>Nicht verschreibungspflichtige Arzneimittel zahlt die GKV für Erwachsene grundsätzlich nicht (Ausnahmen: Kinder unter 12, Jugendliche mit Entwicklungsstörungen bis 18, Ausnahmeliste).</p>

<h3>Begriffe</h3>
<ul>
  <li><strong>Wirkstoff</strong> – der wirksame Bestandteil (z. B. Ibuprofen); <strong>Handelsname</strong> – Markenname des Herstellers</li>
  <li><strong>Generikum</strong> – Nachahmerpräparat mit gleichem Wirkstoff nach Ablauf des Patentschutzes, meist günstiger</li>
  <li><strong>Aut-idem</strong> („oder das Gleiche"): Die Apotheke darf ein wirkstoffgleiches, günstigeres Präparat (z. B. Rabattvertrag der Kasse) abgeben. Setzt die Ärztin das <strong>Aut-idem-Kreuz</strong>, ist der Austausch ausgeschlossen.</li>
  <li><strong>Indikation</strong> – Anwendungsgebiet; <strong>Kontraindikation</strong> – Gegenanzeige</li>
  <li><strong>Nebenwirkung</strong> – unerwünschte Wirkung; <strong>Wechselwirkung</strong> – gegenseitige Beeinflussung mehrerer Mittel</li>
  <li><strong>Pharmakokinetik</strong>: was der Körper mit dem Arzneimittel macht (Aufnahme, Verteilung, Abbau, Ausscheidung); <strong>Pharmakodynamik</strong>: was das Arzneimittel im Körper bewirkt</li>
</ul>

<h3>Packungsgrößen</h3>
<p>Normgrößen nach Behandlungsdauer: <strong>N1</strong> (kurze Behandlung, ca. 10 Tage), <strong>N2</strong> (mittlere, ca. 30 Tage), <strong>N3</strong> (Dauertherapie, ca. 100 Tage).</p>

<h3>Arzneiformen und Applikationswege</h3>
<ul>
  <li><strong>Fest:</strong> Tabletten, Dragees, Kapseln, Retardtabletten (verzögerte Freisetzung – nicht teilen oder zermörsern!), Zäpfchen (Suppositorien)</li>
  <li><strong>Halbfest:</strong> Salben, Cremes, Gele, Pasten</li>
  <li><strong>Flüssig:</strong> Tropfen, Säfte, Injektions- und Infusionslösungen</li>
  <li><strong>Gasförmig:</strong> Sprays, Dosieraerosole, Inhalate</li>
  <li><strong>Transdermale Pflaster</strong> (Wirkstoffaufnahme über die Haut)</li>
</ul>
<p>Wege: <strong>enteral</strong> (über den Verdauungstrakt: oral, sublingual, rektal) und <strong>parenteral</strong> (unter Umgehung des Darms: i.v., i.m., s.c., i.c.), außerdem lokal auf Haut und Schleimhäute oder inhalativ.</p>

<h3>Patienten beraten</h3>
<ul>
  <li>Einnahmezeitpunkt: <strong>nüchtern</strong> (ca. 30–60 Min. vor dem Essen), <strong>zum</strong> Essen oder <strong>nach</strong> dem Essen</li>
  <li>Mit ausreichend Wasser einnehmen (nicht mit Milch, Grapefruitsaft oder Alkohol, wenn Wechselwirkungen bekannt)</li>
  <li>Bundeseinheitlicher <strong>Medikationsplan</strong> für Patienten mit mindestens 3 dauerhaft verordneten Arzneimitteln</li>
  <li>Verdacht auf Nebenwirkungen an die Ärztin weitergeben; Meldung an das BfArM bzw. die Arzneimittelkommission</li>
</ul>
`
    },
    {
      id: 'zahlungsverkehr',
      title: 'Zahlungsverkehr und Privatliquidation',
      content: `
<h3>Zahlungsarten</h3>
<table>
  <thead><tr><th>Art</th><th>Beispiele</th></tr></thead>
  <tbody>
    <tr><td><strong>Barzahlung</strong></td><td>Bargeld gegen Quittung (z. B. IGeL, Atteste)</td></tr>
    <tr><td><strong>Halbbare Zahlung</strong></td><td>Einzahlung von Bargeld auf ein Konto</td></tr>
    <tr><td><strong>Unbare Zahlung</strong></td><td>SEPA-Überweisung, Dauerauftrag, Lastschrift, Kartenzahlung (girocard, Kreditkarte), Online-Bezahldienste</td></tr>
  </tbody>
</table>
<ul>
  <li><strong>SEPA-Überweisung:</strong> Angaben Empfänger, IBAN, Betrag, Verwendungszweck (z. B. Rechnungsnummer)</li>
  <li><strong>Dauerauftrag:</strong> regelmäßige Zahlungen in gleicher Höhe (z. B. Praxismiete)</li>
  <li><strong>SEPA-Lastschrift:</strong> Der Zahlungsempfänger zieht den Betrag ein, wenn ein <strong>Mandat</strong> erteilt wurde (für wechselnde Beträge, z. B. Telefon, Strom). Bei der Basis-Lastschrift kann der Zahler innerhalb von <strong>8 Wochen</strong> ohne Begründung widersprechen.</li>
  <li>Die <strong>Quittung</strong> enthält Betrag (in Ziffern und Worten), Zahlungsgrund, Name des Zahlers, Ort, Datum, Unterschrift des Empfängers.</li>
</ul>

<h3>Die Privatliquidation</h3>
<p>Eine Rechnung nach GOÄ wird erst <strong>fällig</strong>, wenn sie den Anforderungen von <strong>§ 12 GOÄ</strong> entspricht. Sie muss enthalten:</p>
<ul>
  <li>Datum der Leistungserbringung</li>
  <li><strong>Nummer und Bezeichnung</strong> der Leistung nach GOÄ</li>
  <li>Betrag und <strong>Steigerungssatz</strong></li>
  <li>Bei Überschreiten des Schwellenwerts eine verständliche <strong>Begründung</strong></li>
  <li>Bei Auslagen (z. B. Material) Art und Betrag; übersteigt eine Auslage 25,56 €, ist ein Beleg beizufügen</li>
  <li>Die <strong>Diagnose</strong> und Name des Patienten</li>
</ul>
<p>Häufig übernehmen <strong>privatärztliche Verrechnungsstellen (PVS)</strong> gegen Gebühr die Abrechnung und das Mahnwesen. Dafür ist die Einwilligung der Patienten zur Datenweitergabe nötig.</p>

<h3>Mahnwesen in der Praxis</h3>
<ol>
  <li>Freundliche Zahlungserinnerung (oft nach ca. 30 Tagen)</li>
  <li>1. und ggf. 2. Mahnung mit Fristsetzung und Hinweis auf Verzugszinsen</li>
  <li>Gerichtliches Mahnverfahren (Mahnbescheid) oder Inkassobüro</li>
</ol>
<p>Achtung: Das Mahnschreiben darf keine Diagnosen für Dritte erkennbar machen; Schweigepflicht beachten.</p>

<h3>Kassenbuch und Belege</h3>
<p>Bareinnahmen und -ausgaben werden täglich im <strong>Kassenbuch</strong> erfasst. Grundsatz: <strong>Keine Buchung ohne Beleg</strong>. Belege und Bücher müssen in der Regel 8–10 Jahre aufbewahrt werden (steuerrechtliche Aufbewahrungsfristen).</p>
`
    }
  ],
  cards: [
    { q: 'Wie entsteht ein Kaufvertrag?', a: 'Durch zwei übereinstimmende Willenserklärungen: Antrag und Annahme.' },
    { q: 'Ist ein Katalog ein verbindliches Angebot?', a: 'Nein, nur eine Aufforderung zur Abgabe eines Angebots.' },
    { q: 'Schema der Bezugskalkulation?', a: 'Listenpreis − Rabatt = Zieleinkaufspreis − Skonto = Bareinkaufspreis + Bezugskosten = Bezugspreis.' },
    { q: 'Welche Rechte hat der Käufer bei mangelhafter Lieferung zuerst?', a: 'Nacherfüllung: Nachbesserung oder Ersatzlieferung.' },
    { q: 'Wie lange ist die gesetzliche Gewährleistungsfrist?', a: '2 Jahre.' },
    { q: 'Wie lange ist die regelmäßige Verjährungsfrist?', a: '3 Jahre, beginnend am Ende des Jahres, in dem der Anspruch entstanden ist.' },
    { q: 'Formel für den Meldebestand?', a: 'Tagesverbrauch × Lieferzeit + Mindestbestand.' },
    { q: 'Was bedeutet FEFO?', a: 'First expired, first out – zuerst verbrauchen, was zuerst abläuft.' },
    { q: 'Bei welcher Temperatur werden Impfstoffe gelagert?', a: '+2 bis +8 °C, Temperatur täglich dokumentieren.' },
    { q: 'Wie lange werden BtM-Nachweise aufbewahrt?', a: '3 Jahre.' },
    { q: 'Was ist Sprechstundenbedarf?', a: 'Mittel, die für mehrere GKV-Patienten oder im Notfall benötigt werden und auf Kassenkosten bezogen werden.' },
    { q: 'Wie oft müssen sicherheitstechnische Kontrollen (STK) mindestens erfolgen?', a: 'Nach Herstellerangabe, sonst spätestens alle 2 Jahre.' },
    { q: 'Was bedeutet das Symbol „durchgestrichene 2"?', a: 'Nicht wiederverwenden – Einmalprodukt.' },
    { q: 'Unterschied Besitz und Eigentum?', a: 'Besitz: tatsächliche Herrschaft über eine Sache. Eigentum: rechtliche Herrschaft.' }
    ,{ q: 'Was ist ein Generikum?', a: 'Ein Nachahmerpräparat mit gleichem Wirkstoff nach Ablauf des Patents, meist günstiger.' }
    ,{ q: 'Was bedeutet das Aut-idem-Kreuz auf dem Rezept?', a: 'Die Apotheke darf das verordnete Präparat nicht gegen ein wirkstoffgleiches austauschen.' }
    ,{ q: 'Was bedeuten N1, N2, N3?', a: 'Packungsgrößen: N1 ca. 10 Tage, N2 ca. 30 Tage, N3 ca. 100 Tage Therapiedauer.' }
    ,{ q: 'Unterschied enteral und parenteral?', a: 'Enteral: über den Verdauungstrakt (oral, rektal). Parenteral: unter Umgehung des Darms (i.v., i.m., s.c.).' }
    ,{ q: 'Warum dürfen Retardtabletten nicht zermörsert werden?', a: 'Die verzögerte Freisetzung geht verloren – Gefahr der Überdosierung.' }
    ,{ q: 'Wer hat Anspruch auf einen bundeseinheitlichen Medikationsplan?', a: 'Patienten mit mindestens 3 dauerhaft verordneten, systemisch wirkenden Arzneimitteln.' }
    ,{ q: 'Wie lange kann einer SEPA-Basislastschrift widersprochen werden?', a: '8 Wochen ohne Angabe von Gründen.' }
    ,{ q: 'Wann wird eine Privatrechnung fällig?', a: 'Wenn sie den Anforderungen des § 12 GOÄ entspricht und dem Patienten zugegangen ist.' }
  ],
  quiz: [
    {
      q: 'Ein Lieferer bietet Spritzen an: Listenpreis 500 €, 10 % Rabatt, 2 % Skonto, Versand 15 €. Wie hoch ist der Bezugspreis?',
      options: ['450,00 €', '471,00 €', '456,00 €', '465,00 €'],
      correct: 2,
      explanation: '500 € − 10 % = 450 € Zieleinkaufspreis; − 2 % Skonto (9 €) = 441 € Bareinkaufspreis; + 15 € = 456 € Bezugspreis.'
    },
    {
      q: 'Was ist bei mangelhafter Lieferung das vorrangige Recht des Käufers?',
      options: ['Sofortiger Rücktritt', 'Minderung', 'Nacherfüllung', 'Schadensersatz'],
      correct: 2,
      explanation: 'Zunächst muss der Verkäufer die Möglichkeit zur Nacherfüllung (Reparatur oder Ersatzlieferung) erhalten.'
    },
    {
      q: 'Wann verjährt die Forderung aus einer Privatliquidation vom 20.08.2024?',
      options: ['20.08.2027', '31.12.2026', '31.12.2027', '31.12.2029'],
      correct: 2,
      explanation: 'Regelmäßige Verjährung 3 Jahre ab Ende des Entstehungsjahres: 31.12.2024 + 3 Jahre = 31.12.2027.'
    },
    {
      q: 'Tagesverbrauch 6 Stück, Lieferzeit 4 Tage, Mindestbestand 12 Stück. Wie hoch ist der Meldebestand?',
      options: ['24', '36', '22', '48'],
      correct: 1,
      explanation: '6 × 4 + 12 = 36 Stück.'
    },
    {
      q: 'Welche Aussagen zur Lagerung von Impfstoffen sind richtig? (2 Antworten)',
      options: ['Lagerung bei +2 bis +8 °C', 'Lagerung im Gefrierfach ist besonders sicher', 'Die Temperatur wird regelmäßig dokumentiert', 'Lagerung in der Kühlschranktür ist ideal'],
      correct: [0, 2],
      explanation: 'Impfstoffe +2 bis +8 °C, nicht einfrieren, nicht in der Tür (Temperaturschwankungen), Temperatur dokumentieren.'
    },
    {
      q: 'Wann gerät ein Lieferer ohne Mahnung in Lieferungsverzug?',
      options: ['Nie', 'Wenn ein kalendermäßig bestimmter Liefertermin vereinbart war', 'Wenn „Lieferung baldmöglichst" vereinbart war', 'Nur bei Lieferung ins Ausland'],
      correct: 1,
      explanation: 'Bei einem kalendermäßig bestimmten Termin („am 15.03.") ist keine Mahnung erforderlich.'
    },
    {
      q: 'Welche Formulierung macht ein Angebot unverbindlich?',
      options: ['„Lieferung frei Haus"', '„Solange Vorrat reicht"', '„Zahlbar in 30 Tagen"', '„Preise inkl. MwSt."'],
      correct: 1,
      explanation: 'Freizeichnungsklauseln wie „solange Vorrat reicht" oder „freibleibend" schränken die Bindung ein.'
    },
    {
      q: 'Wohin müssen schwerwiegende Vorkommnisse mit Medizinprodukten gemeldet werden?',
      options: ['Gesundheitsamt', 'BfArM', 'Kassenärztliche Vereinigung', 'Ärztekammer'],
      correct: 1,
      explanation: 'Zuständig ist das Bundesinstitut für Arzneimittel und Medizinprodukte (BfArM).'
    },
    {
      q: 'Wie müssen Betäubungsmittel in der Praxis gelagert werden?',
      options: ['Im normalen Medikamentenschrank', 'In einem gesicherten, gesonderten BtM-Schrank', 'Im Kühlschrank', 'Am Empfang, damit sie schnell griffbereit sind'],
      correct: 1,
      explanation: 'BtM müssen gegen unbefugte Entnahme gesichert in einem gesonderten Schrank aufbewahrt werden; Zu- und Abgänge werden dokumentiert.'
    },
    {
      q: 'Welcher Gegenstand gehört typischerweise zum Praxisbedarf (nicht Sprechstundenbedarf)?',
      options: ['Lokalanästhetikum', 'Notfallmedikament', 'Einmalhandschuhe', 'Verbandmaterial für die Wundversorgung'],
      correct: 2,
      explanation: 'Einmalhandschuhe gehören in der Regel zum Praxisbedarf, den die Praxis selbst bezahlt. Regionale SSB-Vereinbarungen beachten.'
    }
    ,{
      q: 'Die Ärztin setzt auf dem Rezept das Aut-idem-Kreuz. Was bedeutet das?',
      options: ['Die Apotheke soll das günstigste Präparat abgeben', 'Ein Austausch gegen ein wirkstoffgleiches Präparat ist ausgeschlossen', 'Das Rezept ist ungültig', 'Der Patient muss keine Zuzahlung leisten'],
      correct: 1,
      explanation: 'Mit dem Aut-idem-Kreuz schließt die Ärztin den Austausch aus, z. B. aus medizinischen Gründen.'
    }
    ,{
      q: 'Welche Applikationswege sind parenteral? (2 Antworten)',
      options: ['Subkutan', 'Rektal', 'Intravenös', 'Sublingual'],
      correct: [0, 2],
      explanation: 'Parenteral = unter Umgehung des Verdauungstrakts, z. B. s.c., i.m., i.v. Rektal und sublingual sind enteral.'
    }
    ,{
      q: 'Welche Angabe ist auf einer Privatliquidation nach § 12 GOÄ zwingend?',
      options: ['Der Arbeitgeber des Patienten', 'Die Nummer und Bezeichnung der Leistung nach GOÄ', 'Die Blutgruppe', 'Der Name der Krankenkasse'],
      correct: 1,
      explanation: 'Die Rechnung muss u. a. Datum, GOÄ-Nummer, Bezeichnung, Steigerungssatz, Betrag und Diagnose enthalten.'
    }
    ,{
      q: 'Für welche Zahlungen eignet sich eine Lastschrift besonders?',
      options: ['Einmalige Barzahlungen', 'Regelmäßige Zahlungen in wechselnder Höhe', 'Zahlungen ohne Konto', 'Spenden in bar'],
      correct: 1,
      explanation: 'Bei wechselnden Beträgen (z. B. Telefon, Strom) zieht der Empfänger per Mandat ein. Für gleichbleibende Beträge eignet sich der Dauerauftrag.'
    }
    ,{
      q: 'Welche Packungsgröße wird für eine Dauertherapie (ca. 100 Tage) verordnet?',
      options: ['N1', 'N2', 'N3', 'N4'],
      correct: 2,
      explanation: 'N3 ist für die Dauertherapie vorgesehen.'
    }
  ]
});
