window.MFA = window.MFA || { lernfelder: [], glossary: [] };
window.MFA.lernfelder.push({
  id: 'lf11',
  nr: 11,
  title: 'Patienten bei der Prävention begleiten',
  short: 'Prävention',
  color: '#4d7c0f',
  summary: 'Präventionsebenen, Immunsystem und Impfungen, Früherkennungsuntersuchungen für Kinder und Erwachsene sowie gesunde Lebensführung.',
  lessons: [
    {
      id: 'praevention',
      title: 'Grundlagen der Prävention',
      content: `
<p><strong>Prävention</strong> (Vorbeugung) soll Krankheiten verhindern, früh erkennen oder ihre Folgen begrenzen. <strong>Gesundheitsförderung</strong> stärkt die Ressourcen der Menschen (z. B. Bewegung, Stressbewältigung).</p>

<h3>Präventionsebenen</h3>
<table>
  <thead><tr><th>Ebene</th><th>Ziel</th><th>Beispiele</th></tr></thead>
  <tbody>
    <tr><td><strong>Primärprävention</strong></td><td>Entstehung von Krankheiten verhindern (Gesunde)</td><td>Impfungen, gesunde Ernährung, Bewegung, Nichtrauchen, Kondome</td></tr>
    <tr><td><strong>Sekundärprävention</strong></td><td>Krankheiten <strong>früh erkennen</strong>, bevor Beschwerden auftreten</td><td>Check-up, Krebsfrüherkennung, Kinder-U-Untersuchungen, Blutdruckmessung</td></tr>
    <tr><td><strong>Tertiärprävention</strong></td><td>Folgeschäden und Rückfälle bei bestehender Krankheit verhindern</td><td>Rehabilitation, DMP, Diabetikerschulung, Herzsportgruppe</td></tr>
  </tbody>
</table>
<p>Manchmal wird zusätzlich die <strong>quartäre Prävention</strong> genannt: Schutz vor unnötiger oder schädlicher Medizin (Überdiagnostik, Übertherapie).</p>

<h3>Verhaltens- und Verhältnisprävention</h3>
<ul>
  <li><strong>Verhaltensprävention</strong> setzt beim Verhalten des Einzelnen an (z. B. Raucherentwöhnung, Ernährungsberatung).</li>
  <li><strong>Verhältnisprävention</strong> verändert die Lebens- und Arbeitsbedingungen (z. B. Rauchverbot in Gaststätten, ergonomische Arbeitsplätze, Trinkwasserhygiene).</li>
</ul>

<h3>Risikofaktoren für Herz-Kreislauf-Erkrankungen</h3>
<p>Rauchen, Bluthochdruck, erhöhte Blutfette (LDL), Diabetes mellitus, Übergewicht (besonders Bauchfett), Bewegungsmangel, Stress, familiäre Belastung, Alter, männliches Geschlecht.</p>

<h3>Gesunde Lebensführung (Empfehlungen)</h3>
<ul>
  <li><strong>Bewegung:</strong> mindestens <strong>150 Minuten</strong> moderate Ausdaueraktivität pro Woche (WHO) plus Muskelkräftigung an 2 Tagen.</li>
  <li><strong>Ernährung:</strong> pflanzenbetont, viel Gemüse, Obst und Vollkorn, wenig Zucker, Salz und rotes Fleisch, ausreichend trinken (ca. 1,5 l Wasser/Tag).</li>
  <li><strong>Alkohol:</strong> so wenig wie möglich – es gibt keine gesundheitlich unbedenkliche Menge.</li>
  <li><strong>Nichtrauchen</strong> und Schlafhygiene, Stressbewältigung.</li>
</ul>
<div class="info"><strong>Motivierende Gesprächsführung:</strong> Veränderungsbereitschaft verläuft in Stadien (z. B. Absichtslosigkeit → Absichtsbildung → Vorbereitung → Handlung → Aufrechterhaltung). MFA können Patienten in jeder Stufe passend unterstützen – ohne Druck und Vorwürfe.</div>
`
    },
    {
      id: 'impfen',
      title: 'Immunsystem und Impfungen',
      content: `
<h3>Das Immunsystem</h3>
<ul>
  <li><strong>Unspezifische (angeborene) Abwehr:</strong> Haut und Schleimhäute, Magensäure, Fresszellen (Granulozyten, Makrophagen), Fieber. Wirkt sofort gegen alle Erreger.</li>
  <li><strong>Spezifische (erworbene) Abwehr:</strong> <strong>B-Lymphozyten</strong> bilden <strong>Antikörper</strong> (humorale Abwehr), <strong>T-Lymphozyten</strong> zerstören infizierte Zellen und steuern die Abwehr (zelluläre Abwehr). Es entstehen <strong>Gedächtniszellen</strong> → Immunität.</li>
</ul>

<h3>Aktive und passive Immunisierung</h3>
<table>
  <thead><tr><th></th><th>Aktive Immunisierung</th><th>Passive Immunisierung</th></tr></thead>
  <tbody>
    <tr><td>Was wird gegeben?</td><td>Antigene (abgeschwächte/abgetötete Erreger oder Teile davon)</td><td>fertige Antikörper (Immunglobuline)</td></tr>
    <tr><td>Wirkungseintritt</td><td>nach Tagen bis Wochen</td><td>sofort</td></tr>
    <tr><td>Schutzdauer</td><td>lange (Jahre), Gedächtniszellen</td><td>kurz (Wochen bis Monate)</td></tr>
    <tr><td>Beispiel</td><td>Masernimpfung</td><td>Tetanus-Immunglobulin bei unklarem Impfstatus</td></tr>
  </tbody>
</table>
<p>Eine <strong>Simultanimpfung</strong> kombiniert beides (z. B. Tetanus-Impfstoff + Immunglobulin an unterschiedlichen Körperstellen).</p>

<h3>Impfstoffarten</h3>
<ul>
  <li><strong>Lebendimpfstoffe</strong> (abgeschwächte, vermehrungsfähige Erreger): <strong>Masern, Mumps, Röteln (MMR), Varizellen</strong>, Rotaviren (Schluckimpfung), Gelbfieber. Nicht in der Schwangerschaft und bei starker Immunschwäche. Zwischen zwei Lebendimpfungen mind. 4 Wochen Abstand, wenn nicht am selben Tag gegeben.</li>
  <li><strong>Totimpfstoffe</strong> (abgetötete Erreger, Teile oder Toxoide): Tetanus, Diphtherie, Pertussis, Polio (IPV), Hepatitis A und B, Influenza, Pneumokokken, HPV, FSME, Herpes zoster (Totimpfstoff).</li>
  <li><strong>mRNA-Impfstoffe</strong>: z. B. gegen COVID-19.</li>
</ul>

<h3>Ständige Impfkommission (STIKO)</h3>
<p>Die <strong>STIKO</strong> am Robert Koch-Institut veröffentlicht jährlich den <strong>Impfkalender</strong>. Auf Basis der STIKO-Empfehlungen legt der G-BA fest, welche Impfungen die Krankenkassen bezahlen (Schutzimpfungs-Richtlinie).</p>
<p>Auswahl an Standardimpfungen für Erwachsene:</p>
<ul>
  <li>Tetanus/Diphtherie alle 10 Jahre, einmalig mit Pertussis</li>
  <li>Masern: einmalig für nach 1970 Geborene mit unklarem Impfstatus oder nur einer Impfung in der Kindheit</li>
  <li>Ab 60 Jahren: jährlich <strong>Influenza</strong>, <strong>Pneumokokken</strong>, <strong>Herpes zoster</strong> (2 Dosen)</li>
  <li><strong>RSV</strong>: einmalig ab 75 Jahren; 60–74 Jahre bei schweren Grunderkrankungen oder in Pflegeeinrichtungen</li>
  <li>COVID-19 nach aktueller STIKO-Empfehlung (v. a. ältere Menschen und Risikogruppen)</li>
</ul>
<p>Masernschutzgesetz: Für Kinder in Kitas und Schulen sowie für Personal in medizinischen Einrichtungen (nach 1970 geboren) ist ein Nachweis über Masernimmunität Pflicht.</p>

<h3>Praxis des Impfens</h3>
<ul>
  <li>Aufklärung durch Arzt, Anamnese (akute Erkrankung mit Fieber über 38,5 °C, Allergien, Schwangerschaft, Immunschwäche)</li>
  <li>Kühlkette einhalten (+2 bis +8 °C), Impfstoff kurz vorher vorbereiten</li>
  <li>Meist <strong>intramuskulär</strong> in den M. deltoideus (bzw. Oberschenkel bei Säuglingen)</li>
  <li>Dokumentation im <strong>Impfausweis</strong> und in der Patientenakte: Datum, Impfstoff, <strong>Chargennummer</strong>, Name des Arztes</li>
  <li>Patient ca. 15–30 Minuten nachbeobachten bzw. darauf hinweisen (Anaphylaxie)</li>
</ul>
<div class="merke"><strong>Merke:</strong> Ein banaler Infekt ohne Fieber ist <strong>keine</strong> Kontraindikation. Lebendimpfstoffe sind in der Schwangerschaft kontraindiziert.</div>
`
    },
    {
      id: 'frueherkennung',
      title: 'Früherkennungsuntersuchungen',
      content: `
<h3>Kinder und Jugendliche</h3>
<p>Die <strong>Kinder-Untersuchungen U1 bis U9</strong> werden im gelben <strong>Kinderuntersuchungsheft</strong> dokumentiert:</p>
<table>
  <thead><tr><th>Untersuchung</th><th>Zeitpunkt (ca.)</th></tr></thead>
  <tbody>
    <tr><td>U1</td><td>direkt nach der Geburt</td></tr>
    <tr><td>U2</td><td>3.–10. Lebenstag (u. a. Neugeborenen-Screening auf Stoffwechselerkrankungen)</td></tr>
    <tr><td>U3</td><td>4.–5. Lebenswoche (u. a. Hüftsonografie)</td></tr>
    <tr><td>U4</td><td>3.–4. Lebensmonat</td></tr>
    <tr><td>U5</td><td>6.–7. Lebensmonat</td></tr>
    <tr><td>U6</td><td>10.–12. Lebensmonat</td></tr>
    <tr><td>U7</td><td>21.–24. Lebensmonat</td></tr>
    <tr><td>U7a</td><td>34.–36. Lebensmonat</td></tr>
    <tr><td>U8</td><td>46.–48. Lebensmonat</td></tr>
    <tr><td>U9</td><td>60.–64. Lebensmonat</td></tr>
    <tr><td><strong>J1</strong></td><td>12–14 Jahre (Jugendgesundheitsuntersuchung)</td></tr>
  </tbody>
</table>

<h3>Erwachsene (gesetzliche Leistungen, Auswahl)</h3>
<table>
  <thead><tr><th>Untersuchung</th><th>Wer / wie oft</th></tr></thead>
  <tbody>
    <tr><td><strong>Gesundheitsuntersuchung (Check-up)</strong></td><td>18–34 Jahre einmalig; ab 35 Jahren <strong>alle 3 Jahre</strong> (u. a. Anamnese, körperliche Untersuchung, Blutdruck, ab 35 Lipidprofil und Blutzucker, Urin)</td></tr>
    <tr><td><strong>Hautkrebs-Screening</strong></td><td>ab 35 Jahren alle 2 Jahre</td></tr>
    <tr><td><strong>Darmkrebs-Früherkennung</strong></td><td>ab 50 Jahren: Stuhltest (iFOBT) bzw. Koloskopie</td></tr>
    <tr><td><strong>Gebärmutterhalskrebs</strong></td><td>Frauen 20–34 Jahre jährlich Pap-Abstrich; ab 35 alle 3 Jahre Pap + HPV</td></tr>
    <tr><td><strong>Mammographie-Screening</strong></td><td>Frauen 50–75 Jahre alle 2 Jahre (Absenkung auf 45 Jahre 2026 beschlossen)</td></tr>
    <tr><td><strong>Lungenkrebs-Früherkennung</strong></td><td>Niedrigdosis-CT für langjährige starke (Ex-)Raucher von 50–75 Jahren, seit 2026</td></tr>
    <tr><td><strong>Prostata/Genitale</strong></td><td>Männer ab 45 Jahren jährlich</td></tr>
    <tr><td><strong>Bauchaortenaneurysma</strong></td><td>Männer ab 65 Jahren einmalig Ultraschall</td></tr>
    <tr><td>Screening auf Hepatitis B und C</td><td>einmalig ab 35 Jahren im Rahmen des Check-ups</td></tr>
  </tbody>
</table>
<p>Die genauen Altersgrenzen und Intervalle legt der G-BA in seinen Richtlinien fest; sie werden gelegentlich angepasst.</p>

<h3>Rolle der MFA</h3>
<p>Patienten aktiv auf fällige Vorsorgen ansprechen (Recall-System), Untersuchungen vorbereiten, Messungen durchführen (Größe, Gewicht, Taillenumfang, Blutdruck), Blut abnehmen, Befunde dokumentieren und Termine nachverfolgen.</p>
`
    }
    ,{
      id: 'impfkalender',
      title: 'Impfkalender für Kinder und Reisemedizin',
      content: `
<p>Die STIKO empfiehlt für Säuglinge, Kinder und Jugendliche einen festen Impfplan. Die Übersicht zeigt die wichtigsten Standardimpfungen (vereinfacht; maßgeblich ist der jeweils aktuelle STIKO-Impfkalender).</p>
<table>
  <thead><tr><th>Impfung</th><th>Zeitpunkte</th></tr></thead>
  <tbody>
    <tr><td><strong>Rotaviren</strong> (Schluckimpfung)</td><td>ab 6 Wochen, 2–3 Dosen; Serie früh abschließen</td></tr>
    <tr><td><strong>6-fach-Impfung</strong>: Tetanus, Diphtherie, Pertussis, Hib, Polio, Hepatitis B</td><td>2, 4 und 11 Monate (2+1-Schema)</td></tr>
    <tr><td><strong>Pneumokokken</strong></td><td>2, 4 und 11 Monate</td></tr>
    <tr><td><strong>Meningokokken B</strong></td><td>2, 4 und 12 Monate</td></tr>
    <tr><td><strong>Meningokokken ACWY</strong></td><td>12–14 Jahre (seit 2026; ersetzt die frühere MenC-Impfung mit 12 Monaten), Nachholen bis 25 Jahre</td></tr>
    <tr><td><strong>Masern, Mumps, Röteln, Varizellen</strong></td><td>11 und 15 Monate</td></tr>
    <tr><td>Auffrischung Tetanus, Diphtherie, Pertussis</td><td>5–6 Jahre; Tdap-IPV 9–16 Jahre</td></tr>
    <tr><td><strong>HPV</strong> (Jungen und Mädchen)</td><td>9–14 Jahre, 2 Dosen; Nachholen bis 17 Jahre</td></tr>
  </tbody>
</table>
<div class="info"><strong>Frühgeborene</strong> werden nach dem 3+1-Schema geimpft (2, 3, 4 und 11 Monate). Verpasste Impfungen werden nachgeholt – „jede Impfung zählt", eine begonnene Grundimmunisierung muss nicht neu begonnen werden.</div>

<h3>Impfungen in der Schwangerschaft</h3>
<p>Empfohlen sind u. a. <strong>Pertussis</strong> (zu Beginn des 3. Trimenons, schützt das Neugeborene), <strong>Influenza</strong> und COVID-19 nach STIKO. Lebendimpfstoffe sind kontraindiziert – deshalb Röteln- und Varizellen-Immunität idealerweise vor der Schwangerschaft prüfen.</p>

<h3>Reisemedizin</h3>
<p>Eine <strong>reisemedizinische Beratung</strong> sollte möglichst <strong>4–8 Wochen vor Abreise</strong> erfolgen. Sie umfasst Impfungen, Malariaprophylaxe, Reiseapotheke und Verhaltensregeln.</p>
<table>
  <thead><tr><th>Reiseimpfung</th><th>Hinweis</th></tr></thead>
  <tbody>
    <tr><td>Hepatitis A</td><td>Häufigste impfpräventable Reiseinfektion (fäkal-oral)</td></tr>
    <tr><td>Typhus</td><td>Bei Reisen in Länder mit schlechten Hygienebedingungen</td></tr>
    <tr><td>Tollwut</td><td>Bei Tierkontakt, Langzeitaufenthalten, abgelegenen Regionen</td></tr>
    <tr><td>Japanische Enzephalitis</td><td>Bestimmte Regionen Asiens</td></tr>
    <tr><td><strong>Gelbfieber</strong></td><td>Lebendimpfstoff; nur in zugelassenen <strong>Gelbfieberimpfstellen</strong>; für manche Länder Einreisepflicht</td></tr>
    <tr><td>FSME</td><td>Zecken-Risikogebiete, auch in Süddeutschland</td></tr>
  </tbody>
</table>
<p>Reiseimpfungen sind keine GKV-Regelleistung, viele Krankenkassen übernehmen sie aber als <strong>Satzungsleistung</strong>. Ansonsten Abrechnung nach GOÄ.</p>
<p><strong>Malaria</strong>: Mückenschutz (Repellentien, lange Kleidung, Moskitonetz) ist die wichtigste Maßnahme; je nach Region medikamentöse Prophylaxe oder Notfallmedikament. Fieber nach Tropenaufenthalt immer ärztlich abklären lassen!</p>
`
    },
    {
      id: 'sucht',
      title: 'Sucht und Abhängigkeit',
      content: `
<h3>Abhängigkeit nach ICD-10</h3>
<p>Eine Abhängigkeit liegt vor, wenn innerhalb der letzten 12 Monate mindestens <strong>3 von 6 Kriterien</strong> gleichzeitig erfüllt waren:</p>
<ol>
  <li>Starker Wunsch oder Zwang zu konsumieren (Craving)</li>
  <li>Verminderte Kontrolle über Beginn, Menge oder Ende des Konsums</li>
  <li>Körperliche Entzugserscheinungen</li>
  <li>Toleranzentwicklung (Dosissteigerung nötig)</li>
  <li>Vernachlässigung anderer Interessen und Pflichten</li>
  <li>Anhaltender Konsum trotz nachweislich schädlicher Folgen</li>
</ol>
<p>Man unterscheidet <strong>stoffgebundene</strong> Süchte (Alkohol, Nikotin, Medikamente, Drogen) und <strong>Verhaltenssüchte</strong> (z. B. Glücksspiel, Computerspiele).</p>

<h3>Tabak</h3>
<ul>
  <li>Rauchen ist das größte vermeidbare Gesundheitsrisiko: Lungenkrebs, COPD, Herzinfarkt, Schlaganfall, pAVK</li>
  <li>Abhängigkeitsgrad z. B. mit dem <strong>Fagerström-Test</strong></li>
  <li>Hilfen: Kurzberatung, Nikotinersatz (Pflaster, Kaugummi), Rauchfrei-Programme, ärztlich verordnete Medikamente</li>
</ul>
<div class="merke"><strong>Kurzintervention nach dem 5-A-Modell:</strong> <strong>A</strong>sk (Rauchstatus erfragen) – <strong>A</strong>dvise (zum Rauchstopp raten) – <strong>A</strong>ssess (Bereitschaft einschätzen) – <strong>A</strong>ssist (unterstützen) – <strong>A</strong>rrange (Nachbetreuung vereinbaren).</div>

<h3>Alkohol</h3>
<ul>
  <li>Folgen: Leberschäden (Fettleber, Hepatitis, Zirrhose), Bauchspeicheldrüsenentzündung, Krebs, Bluthochdruck, Nervenschäden, Unfälle, soziale Probleme</li>
  <li>Für Gesunde gilt: Weniger ist besser – es gibt keine risikofreie Menge. Schwangere und Stillende: kein Alkohol</li>
  <li>Screening-Fragebogen: z. B. <strong>AUDIT</strong> bzw. AUDIT-C</li>
  <li>Hinweise im Labor: erhöhte γ-GT, MCV ↑, CDT</li>
  <li>Entzugssymptome: Zittern, Schwitzen, Unruhe, Krampfanfälle, Delir – ein Alkoholentzug kann lebensgefährlich sein und gehört in ärztliche Begleitung</li>
</ul>

<h3>Medikamentenabhängigkeit</h3>
<p>Vor allem <strong>Schlaf- und Beruhigungsmittel</strong> (Benzodiazepine, „Z-Substanzen") und Schmerzmittel (Opioide). Hinweise: häufige Rezeptwünsche, Folgerezepte vor der Zeit, Rezepte von mehreren Ärzten. MFA sollten Auffälligkeiten der Ärztin mitteilen.</p>

<h3>Haltung in der Praxis</h3>
<p>Sucht ist eine <strong>Krankheit</strong>, keine Charakterschwäche. Wertschätzend und ohne Vorwürfe ansprechen, Hilfsangebote kennen (Suchtberatungsstellen, Selbsthilfegruppen, Entgiftung und Entwöhnung). Die Schweigepflicht gilt uneingeschränkt.</p>
`
    }
  ],
  cards: [
    { q: 'Was ist Primärprävention?', a: 'Verhindern, dass Krankheiten entstehen – z. B. Impfung, Bewegung, gesunde Ernährung.' },
    { q: 'Was ist Sekundärprävention?', a: 'Früherkennung von Krankheiten vor Beschwerdebeginn – z. B. Check-up, Krebsfrüherkennung.' },
    { q: 'Was ist Tertiärprävention?', a: 'Folgeschäden und Rückfälle bei bestehender Krankheit vermeiden – z. B. Reha, DMP.' },
    { q: 'Unterschied Verhaltens- und Verhältnisprävention?', a: 'Verhalten: setzt beim Einzelnen an. Verhältnis: verändert Lebens- und Arbeitsbedingungen.' },
    { q: 'Unterschied aktive und passive Immunisierung?', a: 'Aktiv: Antigene → Körper bildet selbst Antikörper, langer Schutz. Passiv: fertige Antikörper, sofortiger, kurzer Schutz.' },
    { q: 'Nenne vier Lebendimpfstoffe.', a: 'Masern, Mumps, Röteln, Varizellen (außerdem Rotaviren, Gelbfieber).' },
    { q: 'Was muss bei einer Impfung dokumentiert werden?', a: 'Datum, Impfstoff, Chargennummer, Name des impfenden Arztes – im Impfausweis und in der Akte.' },
    { q: 'Welche Impfungen empfiehlt die STIKO ab 60 Jahren standardmäßig?', a: 'Influenza (jährlich), Pneumokokken, Herpes zoster (2 Dosen), COVID-19 nach Empfehlung; RSV einmalig ab 75 (bzw. ab 60 bei Risiko).' },
    { q: 'Wer gibt die Impfempfehlungen in Deutschland heraus?', a: 'Die STIKO (Ständige Impfkommission) am Robert Koch-Institut.' },
    { q: 'Wann findet die U2 statt?', a: '3.–10. Lebenstag.' },
    { q: 'Was ist die J1?', a: 'Jugendgesundheitsuntersuchung mit 12–14 Jahren.' },
    { q: 'Wie oft haben Versicherte ab 35 Anspruch auf den Check-up?', a: 'Alle 3 Jahre.' },
    { q: 'Ab wann gibt es das Hautkrebs-Screening?', a: 'Ab 35 Jahren alle 2 Jahre.' },
    { q: 'Wie viel Bewegung empfiehlt die WHO für Erwachsene?', a: 'Mindestens 150 Minuten moderate Ausdaueraktivität pro Woche plus Muskelkräftigung an 2 Tagen.' }
    ,{ q: 'Wann wird die 6-fach-Impfung bei Säuglingen gegeben?', a: 'Mit 2, 4 und 11 Monaten (2+1-Schema).' }
    ,{ q: 'Wann werden Masern, Mumps, Röteln und Varizellen geimpft?', a: 'Mit 11 und 15 Monaten.' }
    ,{ q: 'In welchem Alter wird gegen HPV geimpft?', a: '9–14 Jahre (2 Dosen), Nachholen bis 17 Jahre – Mädchen und Jungen.' }
    ,{ q: 'Wann sollte eine reisemedizinische Beratung stattfinden?', a: 'Möglichst 4–8 Wochen vor der Abreise.' }
    ,{ q: 'Wo darf gegen Gelbfieber geimpft werden?', a: 'Nur in zugelassenen Gelbfieberimpfstellen.' }
    ,{ q: 'Wie viele Kriterien müssen für eine Abhängigkeit nach ICD-10 erfüllt sein?', a: 'Mindestens 3 von 6 innerhalb von 12 Monaten.' }
    ,{ q: 'Wofür steht das 5-A-Modell?', a: 'Ask, Advise, Assess, Assist, Arrange – Kurzintervention zur Tabakentwöhnung.' }
    ,{ q: 'Welche Laborwerte können auf chronischen Alkoholkonsum hinweisen?', a: 'γ-GT erhöht, MCV erhöht, CDT erhöht.' }
  ],
  quiz: [
    {
      q: 'Zu welcher Präventionsebene gehört das Hautkrebs-Screening?',
      options: ['Primärprävention', 'Sekundärprävention', 'Tertiärprävention', 'Verhältnisprävention'],
      correct: 1,
      explanation: 'Früherkennungsuntersuchungen gehören zur Sekundärprävention.'
    },
    {
      q: 'Ein Rauchverbot in Gaststätten ist ein Beispiel für …',
      options: ['Verhaltensprävention', 'Verhältnisprävention', 'Tertiärprävention', 'passive Immunisierung'],
      correct: 1,
      explanation: 'Es verändert die Rahmenbedingungen (Verhältnisse), nicht direkt das Verhalten des Einzelnen.'
    },
    {
      q: 'Welche Impfstoffe sind Lebendimpfstoffe? (2 Antworten)',
      options: ['Masern', 'Tetanus', 'Varizellen', 'Influenza (Injektion)'],
      correct: [0, 2],
      explanation: 'Masern- und Varizellenimpfstoffe enthalten abgeschwächte vermehrungsfähige Erreger. Tetanus und Injektions-Grippeimpfstoffe sind Totimpfstoffe.'
    },
    {
      q: 'Was ist das Kennzeichen einer passiven Immunisierung?',
      options: ['Lang anhaltender Schutz durch Gedächtniszellen', 'Sofortiger, aber zeitlich begrenzter Schutz durch fertige Antikörper', 'Der Körper bildet nach einigen Wochen selbst Antikörper', 'Sie wird nur bei Kindern angewendet'],
      correct: 1,
      explanation: 'Bei der passiven Immunisierung werden fertige Antikörper zugeführt – der Schutz wirkt sofort, hält aber nur Wochen bis Monate.'
    },
    {
      q: 'Welche Angabe ist bei der Impfdokumentation besonders wichtig, um bei Problemen den Impfstoff nachverfolgen zu können?',
      options: ['Uhrzeit', 'Chargennummer', 'Raumnummer', 'Name der MFA'],
      correct: 1,
      explanation: 'Über die Chargennummer lässt sich eine Impfstoffcharge eindeutig zurückverfolgen.'
    },
    {
      q: 'Was ist keine Kontraindikation für eine Impfung?',
      options: ['Akute Erkrankung mit Fieber über 38,5 °C', 'Leichter Schnupfen ohne Fieber', 'Schwangerschaft bei einem Lebendimpfstoff', 'Bekannte schwere Allergie gegen einen Impfstoffbestandteil'],
      correct: 1,
      explanation: 'Banale Infekte ohne Fieber sind kein Grund, eine Impfung zu verschieben.'
    },
    {
      q: 'Wie oft haben GKV-Versicherte ab 35 Jahren Anspruch auf die Gesundheitsuntersuchung (Check-up)?',
      options: ['Jährlich', 'Alle 2 Jahre', 'Alle 3 Jahre', 'Alle 5 Jahre'],
      correct: 2,
      explanation: 'Ab 35 Jahren alle drei Jahre; zwischen 18 und 34 einmalig.'
    },
    {
      q: 'In welchem Alter findet die J1 statt?',
      options: ['5–6 Jahre', '8–10 Jahre', '12–14 Jahre', '16–17 Jahre'],
      correct: 2,
      explanation: 'Die Jugendgesundheitsuntersuchung J1 ist für 12- bis 14-Jährige vorgesehen.'
    },
    {
      q: 'Eine Herzsportgruppe nach einem Herzinfarkt gehört zur …',
      options: ['Primärprävention', 'Sekundärprävention', 'Tertiärprävention', 'Gesundheitsuntersuchung'],
      correct: 2,
      explanation: 'Sie soll bei bestehender Krankheit Folgeschäden und erneute Ereignisse verhindern – Tertiärprävention.'
    }
    ,{
      q: 'Ein Säugling ist 2 Monate alt. Welche Impfungen stehen nach STIKO typischerweise an? (2 Antworten)',
      options: ['6-fach-Impfung', 'Masern-Mumps-Röteln', 'Pneumokokken', 'HPV'],
      correct: [0, 2],
      explanation: 'Mit 2 Monaten beginnen u. a. 6-fach-, Pneumokokken- und Meningokokken-B-Impfung (Rotaviren ab 6 Wochen). MMR folgt mit 11 Monaten, HPV ab 9 Jahren.'
    }
    ,{
      q: 'Welche Impfung wird Schwangeren zu Beginn des 3. Trimenons empfohlen, um das Neugeborene zu schützen?',
      options: ['Masern', 'Pertussis (Keuchhusten)', 'Gelbfieber', 'Varizellen'],
      correct: 1,
      explanation: 'Die mütterlichen Antikörper gegen Pertussis schützen das Neugeborene in den ersten Lebensmonaten. Lebendimpfungen sind in der Schwangerschaft kontraindiziert.'
    }
    ,{
      q: 'Ein Patient kommt 2 Wochen nach einer Reise nach Kenia mit hohem Fieber. Was ist richtig?',
      options: ['Abwarten, das ist sicher eine Grippe', 'Sofort ärztlich abklären lassen – an Malaria denken', 'Fiebersenkende Mittel und in einer Woche wiederkommen', 'Nur telefonisch beraten'],
      correct: 1,
      explanation: 'Fieber nach Tropenaufenthalt ist bis zum Beweis des Gegenteils malariaverdächtig und muss sofort abgeklärt werden.'
    }
    ,{
      q: 'Welches Kriterium gehört zur Abhängigkeit nach ICD-10?',
      options: ['Gelegentlicher Konsum am Wochenende', 'Toleranzentwicklung', 'Konsum nur in Gesellschaft', 'Genuss beim Konsum'],
      correct: 1,
      explanation: 'Toleranz (Dosissteigerung) ist eines der sechs Abhängigkeitskriterien.'
    }
    ,{
      q: 'Mit welcher Frage beginnt die Kurzintervention zur Rauchentwöhnung nach dem 5-A-Modell?',
      options: ['„Wann hören Sie endlich auf?"', 'Frage nach dem Rauchstatus (Ask)', 'Vereinbarung eines Folgetermins', 'Verschreibung von Medikamenten'],
      correct: 1,
      explanation: 'Am Anfang steht das Erfragen des Rauchstatus (Ask), dann folgen Advise, Assess, Assist, Arrange.'
    }
  ]
});
