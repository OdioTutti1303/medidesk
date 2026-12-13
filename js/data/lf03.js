window.MFA = window.MFA || { lernfelder: [], glossary: [] };
window.MFA.lernfelder.push({
  id: 'lf03',
  nr: 3,
  title: 'Praxishygiene und Schutz vor Infektionskrankheiten organisieren',
  short: 'Praxishygiene',
  color: '#15803d',
  summary: 'Mikroorganismen, Infektionskette, Händehygiene, Desinfektion, Sterilisation, Aufbereitung von Medizinprodukten, Arbeitsschutz und Meldepflichten.',
  lessons: [
    {
      id: 'mikrobiologie',
      title: 'Krankheitserreger und Infektionskette',
      content: `
<h3>Arten von Krankheitserregern</h3>
<table>
  <thead><tr><th>Erreger</th><th>Merkmale</th><th>Beispiele</th></tr></thead>
  <tbody>
    <tr><td><strong>Bakterien</strong></td><td>Einzeller ohne Zellkern, eigener Stoffwechsel; manche bilden widerstandsfähige <strong>Sporen</strong>. Behandlung mit Antibiotika.</td><td>Staphylokokken, Streptokokken, E. coli, Clostridien, Tuberkulosebakterien</td></tr>
    <tr><td><strong>Viren</strong></td><td>Kein eigener Stoffwechsel, vermehren sich nur in Wirtszellen. Antibiotika wirken <strong>nicht</strong>.</td><td>Influenza, Hepatitis B/C, HIV, Noroviren, SARS-CoV-2</td></tr>
    <tr><td><strong>Pilze</strong></td><td>Hefen, Schimmel- und Fadenpilze</td><td>Candida albicans, Fußpilz (Tinea pedis)</td></tr>
    <tr><td><strong>Parasiten</strong></td><td>Leben auf oder in einem Wirt</td><td>Läuse, Krätzmilben, Würmer, Plasmodien (Malaria)</td></tr>
    <tr><td><strong>Prionen</strong></td><td>Fehlgefaltete Eiweiße, extrem widerstandsfähig</td><td>Creutzfeldt-Jakob-Krankheit</td></tr>
  </tbody>
</table>
<p><strong>Pathogen</strong> = krankmachend, <strong>apathogen</strong> = nicht krankmachend. <strong>Fakultativ pathogene</strong> Keime (z. B. Hautflora) machen nur unter bestimmten Bedingungen krank, etwa bei Abwehrschwäche. Die <strong>Virulenz</strong> beschreibt den Grad der Krankmachung.</p>

<h3>Die Infektionskette</h3>
<p>Eine Infektion entsteht nur, wenn alle Glieder der Kette vorhanden sind. Hygienemaßnahmen setzen an einem oder mehreren Gliedern an, um die Kette zu <strong>unterbrechen</strong>.</p>
<ol>
  <li><strong>Erreger</strong></li>
  <li><strong>Infektionsquelle / Reservoir</strong> (Mensch, Tier, Gegenstand, Wasser)</li>
  <li><strong>Übertragungsweg</strong></li>
  <li><strong>Eintrittspforte</strong> (Haut, Schleimhäute, Wunden, Atemwege)</li>
  <li><strong>Empfänglicher Wirt</strong> (Abwehrlage)</li>
</ol>

<figure class="fig"><svg role="img" aria-label="Die fünf Glieder der Infektionskette mit Gegenmaßnahmen" viewBox="0 0 700 150"><defs><marker id="ikr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#dc2626"/></marker><marker id="ikb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#2563eb"/></marker><marker id="ikk" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="fk"/></marker></defs><rect x="10" y="14" width="118" height="62" rx="14" class="box"/><text x="69" y="50" class="t c s b">Erreger</text><line x1="69" y1="80" x2="69" y2="104" class="dash"/><text x="69" y="122" class="t c xs m">Desinfektion,</text><text x="69" y="138" class="t c xs m">Sterilisation</text><line x1="130" y1="45" x2="146" y2="45" class="ak" marker-end="url(#ikk)"/><rect x="148" y="14" width="118" height="62" rx="14" class="box"/><text x="207" y="42" class="t c s b">Infektions-</text><text x="207" y="60" class="t c s b">quelle</text><line x1="207" y1="80" x2="207" y2="104" class="dash"/><text x="207" y="122" class="t c xs m">Behandlung,</text><text x="207" y="138" class="t c xs m">Isolierung</text><line x1="268" y1="45" x2="284" y2="45" class="ak" marker-end="url(#ikk)"/><rect x="286" y="14" width="118" height="62" rx="14" class="box"/><text x="345" y="42" class="t c s b">Übertragungs-</text><text x="345" y="60" class="t c s b">weg</text><line x1="345" y1="80" x2="345" y2="104" class="dash"/><text x="345" y="122" class="t c xs m">Händedesinfektion,</text><text x="345" y="138" class="t c xs m">Abstand</text><line x1="406" y1="45" x2="422" y2="45" class="ak" marker-end="url(#ikk)"/><rect x="424" y="14" width="118" height="62" rx="14" class="box"/><text x="483" y="42" class="t c s b">Eintritts-</text><text x="483" y="60" class="t c s b">pforte</text><line x1="483" y1="80" x2="483" y2="104" class="dash"/><text x="483" y="122" class="t c xs m">Handschuhe, Maske,</text><text x="483" y="138" class="t c xs m">Wundabdeckung</text><line x1="544" y1="45" x2="560" y2="45" class="ak" marker-end="url(#ikk)"/><rect x="562" y="14" width="118" height="62" rx="14" class="box"/><text x="621" y="42" class="t c s b">Empfänglicher</text><text x="621" y="60" class="t c s b">Wirt</text><line x1="621" y1="80" x2="621" y2="104" class="dash"/><text x="621" y="122" class="t c xs m">Impfung,</text><text x="621" y="138" class="t c xs m">gute Abwehr</text></svg><figcaption>Die Infektionskette mit Beispielen, wie sie an jedem Glied unterbrochen werden kann (untere Zeile).</figcaption></figure>

<h3>Übertragungswege</h3>
<ul>
  <li><strong>Kontaktinfektion</strong> – direkt (Hände, Haut) oder indirekt über Gegenstände (Türklinke, Stethoskop). <em>Hände sind der häufigste Übertragungsweg in der Praxis!</em></li>
  <li><strong>Tröpfcheninfektion</strong> – beim Sprechen, Husten, Niesen (Reichweite ca. 1–2 m), z. B. Influenza</li>
  <li><strong>Aerogene Übertragung</strong> – über feinste Tröpfchenkerne (Aerosole) auch über größere Distanzen, z. B. Masern, Windpocken, Tuberkulose</li>
  <li><strong>Fäkal-orale Übertragung</strong> – Schmierinfektion über Stuhl, Lebensmittel, Wasser, z. B. Noroviren, Hepatitis A</li>
  <li><strong>Parenterale Übertragung</strong> – über Blut, z. B. Nadelstichverletzung (Hepatitis B, C, HIV)</li>
  <li><strong>Vektoren</strong> – Übertragung durch Tiere, z. B. Zecken (Borreliose, FSME), Mücken (Malaria)</li>
</ul>

<h3>Ablauf einer Infektionskrankheit</h3>
<p><strong>Inkubationszeit</strong> (Zeit zwischen Ansteckung und ersten Symptomen) → Prodromalstadium (unspezifische Vorzeichen) → Krankheitsausbruch → Genesung oder Komplikationen. <strong>Nosokomiale Infektionen</strong> sind Infektionen, die im Zusammenhang mit einer medizinischen Maßnahme erworben werden.</p>
`
    },
    {
      id: 'haendehygiene',
      title: 'Händehygiene und persönliche Schutzausrüstung',
      content: `
<p>Die <strong>hygienische Händedesinfektion</strong> ist die wichtigste Einzelmaßnahme zur Verhütung von Infektionen.</p>

<h3>Voraussetzungen (TRBA 250)</h3>
<ul>
  <li><strong>Kein Schmuck</strong> an Händen und Unterarmen – auch keine Ringe, Uhren, Freundschaftsbänder</li>
  <li>Fingernägel <strong>kurz</strong> und rund geschnitten, <strong>keine künstlichen Nägel</strong>, kein Nagellack</li>
  <li>Hautpflege, denn rissige Haut ist eine Eintrittspforte und lässt sich schlecht desinfizieren</li>
</ul>

<h3>Die 5 Momente der Händedesinfektion (WHO)</h3>
<ol>
  <li><strong>Vor</strong> Patientenkontakt</li>
  <li><strong>Vor</strong> aseptischen Tätigkeiten (z. B. Injektion, Verbandwechsel)</li>
  <li><strong>Nach</strong> Kontakt mit potenziell infektiösem Material (Blut, Sekrete, Ausscheidungen)</li>
  <li><strong>Nach</strong> Patientenkontakt</li>
  <li><strong>Nach</strong> Kontakt mit der unmittelbaren Patientenumgebung</li>
</ol>

<h3>Durchführung</h3>
<ul>
  <li>Ausreichend Desinfektionsmittel (ca. 3–5 ml, „eine hohle Hand voll") auf die trockenen Hände geben.</li>
  <li><strong>Einwirkzeit meist 30 Sekunden</strong> (Herstellerangabe beachten); die Hände müssen während der gesamten Zeit feucht bleiben.</li>
  <li>Eigenverantwortliche Einreibemethode: alle Hautpartien erfassen, besonders <strong>Fingerkuppen, Daumen, Fingerzwischenräume</strong> (häufige Benetzungslücken).</li>
</ul>
<div class="merke"><strong>Desinfizieren statt waschen:</strong> Händewaschen entfernt Keime viel weniger effektiv und strapaziert die Haut. Waschen nur bei sichtbarer Verschmutzung, vor Dienstbeginn und nach dem Toilettengang. Bei <strong>Sporenbildnern</strong> (z. B. Clostridioides difficile) zusätzlich waschen, da alkoholische Mittel Sporen nicht abtöten.</div>

<h3>Chirurgische Händedesinfektion</h3>
<p>Vor operativen Eingriffen: zuvor Hände und Unterarme waschen (bei Dienstbeginn), dann Hände und Unterarme bis zum Ellenbogen nach Herstellerangabe (meist <strong>1,5 bis 3 Minuten</strong>) desinfizieren, anschließend sterile Handschuhe anziehen.</p>

<h3>Persönliche Schutzausrüstung (PSA)</h3>
<ul>
  <li><strong>Medizinische Einmalhandschuhe</strong> bei möglichem Kontakt mit Blut, Sekreten, Ausscheidungen. Handschuhe ersetzen nicht die Händedesinfektion – vor dem Anziehen und nach dem Ausziehen desinfizieren.</li>
  <li><strong>Schutzkittel/Schürze</strong> bei Kontaminationsgefahr der Kleidung</li>
  <li><strong>Mund-Nasen-Schutz</strong> bzw. <strong>FFP2-Maske</strong> bei Infektionsgefahr über die Luft</li>
  <li><strong>Schutzbrille</strong> bei Gefahr von Spritzern</li>
</ul>
<p>Die Arbeitskleidung wird vom Arbeitgeber gestellt bzw. gewaschen, wenn sie kontaminiert sein kann (Schutzkleidung). Sie darf nicht mit nach Hause genommen werden.</p>
`
    },
    {
      id: 'desinfektion',
      title: 'Reinigung, Desinfektion und Sterilisation',
      content: `
<h3>Begriffe</h3>
<table>
  <thead><tr><th>Begriff</th><th>Bedeutung</th></tr></thead>
  <tbody>
    <tr><td><strong>Reinigung</strong></td><td>Entfernen von Schmutz und organischem Material; reduziert auch Keime</td></tr>
    <tr><td><strong>Desinfektion</strong></td><td>Gezielte Abtötung bzw. Inaktivierung krankmachender Keime, sodass sie <strong>nicht mehr infizieren können</strong>. Sporen werden meist nicht sicher erfasst.</td></tr>
    <tr><td><strong>Sterilisation</strong></td><td>Abtötung <strong>aller</strong> Mikroorganismen einschließlich Sporen; das Produkt ist keimfrei.</td></tr>
    <tr><td><strong>Antiseptik</strong></td><td>Keimreduktion auf Haut, Schleimhaut und Wunden</td></tr>
    <tr><td><strong>Asepsis</strong></td><td>Arbeitsweise, die eine Keimübertragung von vornherein verhindert</td></tr>
  </tbody>
</table>

<h3>Desinfektionsverfahren</h3>
<ul>
  <li><strong>Thermisch:</strong> Hitze, z. B. im Reinigungs- und Desinfektionsgerät (RDG). Zuverlässig und umweltfreundlich.</li>
  <li><strong>Chemisch:</strong> Desinfektionsmittel als Wisch- oder Tauchdesinfektion. Nur Mittel aus der <strong>VAH-Liste</strong> (bzw. RKI-Liste bei behördlich angeordneten Maßnahmen) verwenden.</li>
</ul>
<div class="achtung"><strong>Dosierung und Einwirkzeit einhalten!</strong> Desinfektionslösungen mit kaltem Wasser ansetzen (erst Wasser, dann Konzentrat), Handschuhe tragen, Standzeit der Lösung beachten, nicht mischen. Flächen <strong>wischen, nicht sprühen</strong> (Aerosolbildung, schlechtere Benetzung).</div>

<h3>Wirkungsspektrum</h3>
<p>Auf der Packung angegeben: <strong>bakterizid</strong> (Bakterien), <strong>fungizid/levurozid</strong> (Pilze/Hefen), <strong>tuberkulozid</strong>, <strong>sporizid</strong>, <strong>begrenzt viruzid</strong> (nur behüllte Viren wie Influenza, HIV, HBV), <strong>begrenzt viruzid PLUS</strong> (zusätzlich Noro-, Rota-, Adenoviren), <strong>viruzid</strong> (alle Viren).</p>

<h3>Sterilisation</h3>
<ul>
  <li>Standardverfahren in der Praxis: <strong>Dampfsterilisation (Autoklav)</strong> mit gesättigtem, gespanntem Wasserdampf – z. B. <strong>134 °C</strong> (ca. 3 bar) mit mind. 3 Minuten Haltezeit oder <strong>121 °C</strong> (ca. 2 bar) mit mind. 15 Minuten Haltezeit, je nach Programm.</li>
  <li>Ablauf: Entlüftung → Sterilisation (Haltezeit) → Trocknung.</li>
  <li>Kontrolle: Chargendokumentation, <strong>Behandlungsindikatoren</strong> (Farbumschlag zeigt nur, dass das Gut den Prozess durchlaufen hat), Bowie-Dick-Test (Dampfdurchdringung), regelmäßige Validierung.</li>
  <li>Sterilgut lagern: staub- und lichtgeschützt, trocken, in geschlossenen Schränken; Lagerfrist abhängig von Verpackung.</li>
</ul>

<h3>Einteilung der Medizinprodukte (KRINKO/BfArM)</h3>
<table>
  <thead><tr><th>Klasse</th><th>Kontakt</th><th>Beispiel</th><th>Aufbereitung</th></tr></thead>
  <tbody>
    <tr><td><strong>Unkritisch</strong></td><td>nur intakte Haut</td><td>Stethoskop, Blutdruckmanschette</td><td>Reinigung/Desinfektion</td></tr>
    <tr><td><strong>Semikritisch</strong></td><td>Schleimhaut oder krankhaft veränderte Haut</td><td>Spekulum, Ohrtrichter, Gastroskop</td><td>Reinigung und Desinfektion (mind. bakterizid, fungizid, viruzid)</td></tr>
    <tr><td><strong>Kritisch</strong></td><td>durchdringen Haut/Schleimhaut, Kontakt mit Blut, Gewebe, Wunden</td><td>Skalpell, Wundinstrumente, Nadelhalter</td><td>Reinigung, Desinfektion <strong>und Sterilisation</strong></td></tr>
  </tbody>
</table>
<p>Semikritische und kritische Produkte werden weiter in A, B (und C) unterteilt, je nachdem wie schwierig die Aufbereitung ist (z. B. Hohlräume, Gelenke).</p>
<h3>Ablauf der Instrumentenaufbereitung</h3>
<p>Vorbereitung (Entsorgen, ggf. Vorreinigung) → Reinigung und Desinfektion (bevorzugt maschinell im RDG) → Spülen und Trocknen → Kontrolle und Pflege (Sichtprüfung, Funktionsprüfung) → Verpacken → Sterilisieren → Freigabe und Dokumentation → Lagerung.</p>
`
    },
    {
      id: 'arbeitsschutz',
      title: 'Arbeitsschutz, Abfall und Meldepflichten',
      content: `
<h3>Hygieneplan</h3>
<p>Jede Praxis muss einen <strong>Hygieneplan</strong> erstellen (Infektionsschutzgesetz, TRBA 250). Er legt fest: <strong>was</strong> (z. B. Flächen, Instrumente, Hände), <strong>wann</strong>, <strong>womit</strong> (Mittel, Konzentration, Einwirkzeit), <strong>wie</strong> und <strong>wer</strong> desinfiziert bzw. reinigt. Mitarbeitende müssen regelmäßig unterwiesen werden.</p>

<h3>Schutz vor Stich- und Schnittverletzungen (TRBA 250)</h3>
<ul>
  <li><strong>Sicherheitsprodukte</strong> verwenden (z. B. Kanülen mit Schutzmechanismus).</li>
  <li><strong>Kein Recapping</strong> – benutzte Kanülen nicht in die Schutzkappe zurückstecken.</li>
  <li>Spitze und scharfe Gegenstände sofort in <strong>durchstichsichere Abwurfbehälter</strong>; diese höchstens bis zur Markierung (ca. ⅔–¾) füllen.</li>
</ul>

<h3>Verhalten nach einer Nadelstichverletzung</h3>
<ol>
  <li><strong>Blutfluss fördern</strong> (Wunde nicht ausquetschen, aber bluten lassen, mind. 1 Minute).</li>
  <li><strong>Intensive Antiseptik</strong> mit Hautantiseptikum (alkoholisch).</li>
  <li>Ärztin/Arzt informieren, <strong>Durchgangsarzt (D-Arzt)</strong> aufsuchen; Unfall ins <strong>Verbandbuch</strong> eintragen und der BG melden.</li>
  <li>Infektionsstatus der Indexperson klären (HBV, HCV, HIV – mit Einverständnis).</li>
  <li>Ggf. <strong>Postexpositionsprophylaxe</strong>: bei HIV möglichst innerhalb von 2 Stunden beginnen; Hepatitis-B-Impfschutz prüfen.</li>
</ol>

<h3>Arbeitsmedizinische Vorsorge</h3>
<p>Beschäftigte mit Kontakt zu Blut und Körperflüssigkeiten erhalten Vorsorge nach <strong>ArbMedVV</strong>. Der Arbeitgeber muss eine <strong>Hepatitis-B-Impfung</strong> kostenlos anbieten.</p>

<h3>Abfallentsorgung (Auswahl, LAGA-Vollzugshilfe)</h3>
<table>
  <thead><tr><th>Abfallschlüssel</th><th>Art</th><th>Beispiel</th></tr></thead>
  <tbody>
    <tr><td>AS 18 01 01</td><td>Spitze und scharfe Gegenstände</td><td>Kanülen, Skalpelle – in Abwurfbehältern</td></tr>
    <tr><td>AS 18 01 02</td><td>Körperteile, Organe</td><td>Gewebe – gesonderte Beseitigung</td></tr>
    <tr><td>AS 18 01 03*</td><td>Infektiöse Abfälle (gefährlich)</td><td>Abfälle mit meldepflichtigen Erregern, z. B. offene Tuberkulose</td></tr>
    <tr><td>AS 18 01 04</td><td>Nicht infektiöse, „hausmüllähnliche" Praxisabfälle</td><td>Tupfer, Verbände, Handschuhe, Einmalwäsche</td></tr>
  </tbody>
</table>
<p>Altmedikamente, Chemikalien und Batterien werden getrennt entsorgt.</p>

<h3>Meldepflichten nach dem Infektionsschutzgesetz (IfSG)</h3>
<ul>
  <li><strong>§ 6 IfSG – meldepflichtige Krankheiten:</strong> Die feststellende Ärztin/der Arzt meldet Verdacht, Erkrankung oder Tod (z. B. Masern, Tuberkulose, akute Virushepatitis, Meningokokken-Meningitis).</li>
  <li><strong>§ 7 IfSG – meldepflichtige Erregernachweise:</strong> Das Labor meldet den Nachweis.</li>
  <li>Meldung <strong>namentlich</strong> an das zuständige <strong>Gesundheitsamt</strong>, spätestens <strong>24 Stunden</strong> nach Kenntnis.</li>
</ul>
`
    }
    ,{
      id: 'infektionskrankheiten',
      title: 'Wichtige Infektionskrankheiten in der Praxis',
      content: `
<table>
  <thead><tr><th>Erkrankung</th><th>Erreger / Übertragung</th><th>Wichtig für die Praxis</th></tr></thead>
  <tbody>
    <tr><td><strong>Influenza</strong></td><td>Influenzaviren; Tröpfchen, Kontakt</td><td>Plötzlicher Beginn mit hohem Fieber; jährliche Impfung für Personal und Risikogruppen</td></tr>
    <tr><td><strong>Norovirus-Gastroenteritis</strong></td><td>Noroviren; fäkal-oral, Erbrochenes (Aerosole), Flächen</td><td>Sehr ansteckend; Flächendesinfektion mind. „begrenzt viruzid PLUS"; erkranktes Personal bis 48 Std. nach Symptomende nicht arbeiten</td></tr>
    <tr><td><strong>Hepatitis B</strong></td><td>HBV; Blut, Sexualkontakt, Mutter-Kind</td><td>Impfung für alle Beschäftigten mit Blutkontakt; Erfolgskontrolle: Anti-HBs ≥ 100 IE/l</td></tr>
    <tr><td><strong>Hepatitis C</strong></td><td>HCV; Blut</td><td>Keine Impfung; oft chronisch, heute gut behandelbar</td></tr>
    <tr><td><strong>HIV</strong></td><td>Blut, Sexualkontakt, Mutter-Kind</td><td>Keine Übertragung durch normalen Alltagskontakt; nach Stichverletzung PEP möglichst innerhalb von 2 Std.</td></tr>
    <tr><td><strong>Tuberkulose</strong></td><td>Mycobacterium tuberculosis; aerogen</td><td>Husten &gt; 3 Wochen, Nachtschweiß, Gewichtsverlust; bei Verdacht FFP2-Maske, Patient separieren; meldepflichtig</td></tr>
    <tr><td><strong>Masern</strong></td><td>Masernvirus; aerogen, extrem ansteckend</td><td>Fieber, Schnupfen, Bindehautentzündung, dann Ausschlag; Impfnachweis für Personal (Masernschutzgesetz)</td></tr>
    <tr><td><strong>Windpocken / Gürtelrose</strong></td><td>Varizella-Zoster-Virus; aerogen bzw. Kontakt mit Bläscheninhalt</td><td>Gefährlich für Schwangere ohne Immunität und Immungeschwächte</td></tr>
    <tr><td><strong>COVID-19</strong></td><td>SARS-CoV-2; Tröpfchen, Aerosole</td><td>Masken, Lüften, Impfung nach STIKO</td></tr>
  </tbody>
</table>

<h3>Multiresistente Erreger (MRE)</h3>
<p>Bakterien, gegen die viele Antibiotika nicht mehr wirken. Häufige Gründe: unnötige oder zu kurze Antibiotikagaben, mangelnde Hygiene.</p>
<ul>
  <li><strong>MRSA</strong> – Methicillin-resistenter Staphylococcus aureus; besiedelt oft Nasenvorhof, Rachen, Leiste, Wunden</li>
  <li><strong>VRE</strong> – Vancomycin-resistente Enterokokken (Darm)</li>
  <li><strong>MRGN</strong> – multiresistente gramnegative Erreger (3MRGN, 4MRGN), z. B. E. coli, Klebsiellen</li>
</ul>
<p><strong>Besiedlung</strong> (Kolonisation) bedeutet: Der Keim ist vorhanden, macht aber nicht krank. Eine <strong>Infektion</strong> liegt vor, wenn er Krankheitszeichen auslöst.</p>
<div class="merke"><strong>MRE in der Praxis:</strong> Konsequente Basishygiene (Händedesinfektion!) reicht meist aus. Zusätzlich: Patient möglichst am Ende der Sprechstunde einbestellen, Schutzkittel und Handschuhe bei engem Kontakt, Flächen nach Kontakt wischdesinfizieren. MRSA-Sanierung z. B. mit antiseptischer Nasensalbe und Waschungen nach ärztlicher Anordnung.</div>

<h3>Infektionsschutz für Beschäftigte</h3>
<ul>
  <li>Empfohlene Impfungen für medizinisches Personal: Hepatitis A und B, Masern, Mumps, Röteln, Varizellen, Pertussis, Influenza (jährlich), COVID-19 nach STIKO</li>
  <li>Bei Infektionskrankheit mit Ansteckungsgefahr: nicht arbeiten, Ärztin/Arzt informieren</li>
  <li>Schwangere: Beschäftigungsverbote nach Gefährdungsbeurteilung (z. B. bei fehlender Immunität gegen Röteln, Varizellen)</li>
</ul>
`
    },
    {
      id: 'injektionshygiene',
      title: 'Hygiene bei Injektionen, Punktionen und Flächen',
      content: `
<h3>Vorbereitung von Injektionen</h3>
<ul>
  <li>Auf einer <strong>desinfizierten Arbeitsfläche</strong> unmittelbar vor der Anwendung vorbereiten</li>
  <li>Vorher hygienische Händedesinfektion</li>
  <li>Gummistopfen von Durchstechflaschen vor dem Einstechen desinfizieren und Einwirkzeit abwarten</li>
  <li>Für jede Entnahme neue sterile Kanüle und Spritze verwenden</li>
  <li>Mehrdosisbehältnisse mit <strong>Anbruchdatum und Uhrzeit</strong> beschriften; Haltbarkeit nach Herstellerangabe</li>
  <li><strong>Eine Spritze – ein Patient</strong>: Spritzen niemals bei mehreren Patienten verwenden</li>
</ul>

<h3>Hautantiseptik (Richtwerte nach KRINKO)</h3>
<table>
  <thead><tr><th>Maßnahme</th><th>Vorgehen</th></tr></thead>
  <tbody>
    <tr><td>s.c./i.m.-Injektion, Blutentnahme</td><td>Hautantiseptikum auftragen, Einwirkzeit (je nach Präparat meist 15–30 Sek. auf talgdrüsenarmer Haut) abwarten, nicht nachtasten</td></tr>
    <tr><td>Punktion von Gelenken, Körperhöhlen</td><td>Mehrfach auftragen, deutlich längere Einwirkzeit (mind. 1 Min. bzw. nach Herstellerangabe), sterile Handschuhe, ggf. steriles Lochtuch</td></tr>
    <tr><td>Talgdrüsenreiche Haut (z. B. Stirn, Rücken)</td><td>Deutlich längere Einwirkzeit, je nach Präparat bis zu 10 Minuten (Herstellerangabe)</td></tr>
  </tbody>
</table>
<p>Nach der Antiseptik die Punktionsstelle <strong>nicht mehr berühren</strong>; ist ein erneutes Tasten nötig, nur mit sterilem Handschuh oder erneuter Desinfektion.</p>

<h3>Flächenreinigung und -desinfektion</h3>
<ul>
  <li><strong>Patientennahe Flächen</strong> (Liege, Blutentnahmestuhl, Arbeitsflächen) nach jedem Patienten bzw. arbeitstäglich und bei sichtbarer Kontamination desinfizieren.</li>
  <li><strong>Sichtbare Verschmutzung</strong> mit Blut: zuerst mit desinfektionsmittelgetränktem Tuch aufnehmen, dann Fläche wischdesinfizieren.</li>
  <li>Fußböden in Behandlungsräumen: tägliche Reinigung, Desinfektion je nach Hygieneplan.</li>
  <li>Einwirkzeit einhalten; Fläche kann nach dem Antrocknen wieder benutzt werden, wenn der Hersteller das erlaubt.</li>
  <li>Reinigungstücher und Mopps nach Gebrauch aufbereiten (maschinell) oder verwerfen.</li>
</ul>

<h3>Wäsche und Kleidung</h3>
<p>Berufs- und Schutzkleidung täglich bzw. bei Verschmutzung wechseln. Kontaminierte Wäsche in geschlossenen Säcken sammeln und mit einem <strong>desinfizierenden Waschverfahren</strong> (z. B. 60 °C mit geeignetem Mittel oder 90 °C) waschen.</p>

<h3>Lebensmittel und Pausen</h3>
<p>In Arbeitsbereichen mit Infektionsgefahr dürfen keine Nahrungsmittel gegessen oder aufbewahrt werden (TRBA 250). Pausen im Sozialraum, vorher Händedesinfektion. Medikamentenkühlschrank niemals für Lebensmittel nutzen.</p>
`
    }
  ],
  cards: [
    { q: 'Nenne die Glieder der Infektionskette.', a: 'Erreger → Infektionsquelle → Übertragungsweg → Eintrittspforte → empfänglicher Wirt.' },
    { q: 'Was ist der häufigste Übertragungsweg in der Arztpraxis?', a: 'Die Kontaktinfektion über die Hände.' },
    { q: 'Unterschied Desinfektion und Sterilisation?', a: 'Desinfektion: krankmachende Keime werden so reduziert, dass sie nicht mehr infizieren können. Sterilisation: alle Mikroorganismen inkl. Sporen werden abgetötet.' },
    { q: 'Wie lange dauert eine hygienische Händedesinfektion meist?', a: '30 Sekunden (Herstellerangabe beachten); Hände müssen die ganze Zeit feucht sein.' },
    { q: 'Nenne die 5 Momente der Händedesinfektion.', a: 'Vor Patientenkontakt, vor aseptischen Tätigkeiten, nach Kontakt mit infektiösem Material, nach Patientenkontakt, nach Kontakt mit der Patientenumgebung.' },
    { q: 'Was bedeutet „Recapping" und warum ist es verboten?', a: 'Zurückstecken der Schutzkappe auf eine benutzte Kanüle – hohes Risiko einer Nadelstichverletzung (TRBA 250).' },
    { q: 'Welche Viren erfasst ein „begrenzt viruzides" Mittel?', a: 'Nur behüllte Viren (z. B. Influenza, HIV, HBV, HCV).' },
    { q: 'Was sind kritische Medizinprodukte?', a: 'Produkte, die Haut/Schleimhaut durchdringen oder Kontakt mit Blut, Gewebe, Wunden haben – müssen sterilisiert werden.' },
    { q: 'Beispiel für ein semikritisches Medizinprodukt?', a: 'Vaginalspekulum, Ohrtrichter, Gastroskop (Kontakt mit Schleimhaut).' },
    { q: 'Standardprogramm Dampfsterilisation?', a: '134 °C (ca. 3 bar) mit mind. 3 Min. Haltezeit oder 121 °C (ca. 2 bar) mit mind. 15 Min.' },
    { q: 'Wie schnell muss eine meldepflichtige Krankheit dem Gesundheitsamt gemeldet werden?', a: 'Spätestens 24 Stunden nach Kenntnis, namentlich.' },
    { q: 'Erste Maßnahmen bei Nadelstichverletzung?', a: 'Blutung fördern, intensiv antiseptisch behandeln, Arzt informieren, D-Arzt, Verbandbuch, ggf. PEP.' },
    { q: 'Welche Abfälle gehören zu AS 18 01 04?', a: 'Nicht infektiöse Praxisabfälle wie Tupfer, Verbände, Handschuhe.' },
    { q: 'Was ist eine nosokomiale Infektion?', a: 'Eine Infektion, die im Zusammenhang mit einer medizinischen Maßnahme (Praxis, Krankenhaus) erworben wird.' },
    { q: 'Was ist die Inkubationszeit?', a: 'Zeit zwischen Ansteckung und dem Auftreten der ersten Krankheitszeichen.' }
    ,{ q: 'Was ist MRSA?', a: 'Methicillin-resistenter Staphylococcus aureus – ein multiresistenter Erreger, oft im Nasenvorhof.' }
    ,{ q: 'Unterschied Besiedlung und Infektion?', a: 'Besiedlung: Erreger vorhanden, ohne Krankheitszeichen. Infektion: Erreger löst Krankheitszeichen aus.' }
    ,{ q: 'Welcher Anti-HBs-Wert zeigt einen ausreichenden Hepatitis-B-Impfschutz an?', a: '≥ 100 IE/l.' }
    ,{ q: 'Welche Warnzeichen sprechen für Tuberkulose?', a: 'Husten länger als 3 Wochen, Nachtschweiß, Gewichtsverlust, Fieber.' }
    ,{ q: 'Wie lange sollte Personal nach einer Norovirus-Erkrankung nicht arbeiten?', a: 'Bis mindestens 48 Stunden nach Ende der Symptome.' }
    ,{ q: 'Was ist bei Mehrdosisbehältnissen zu beachten?', a: 'Mit Anbruchdatum und Uhrzeit beschriften, Haltbarkeit nach Hersteller, Stopfen vor jeder Entnahme desinfizieren, jede Entnahme mit neuer Kanüle.' }
    ,{ q: 'Einwirkzeit der Hautantiseptik vor einer i.m.-Injektion (talgdrüsenarme Haut)?', a: 'Je nach Präparat meist 15–30 Sekunden – maßgeblich ist die Herstellerangabe.' }
  ],
  quiz: [
    {
      q: 'Welche Erreger besitzen keinen eigenen Stoffwechsel und können sich nur in Wirtszellen vermehren?',
      options: ['Bakterien', 'Pilze', 'Viren', 'Parasiten'],
      correct: 2,
      explanation: 'Viren nutzen den Stoffwechsel der Wirtszelle. Deshalb wirken Antibiotika gegen Viren nicht.'
    },
    {
      q: 'Wie wird Hepatitis A hauptsächlich übertragen?',
      options: ['Fäkal-oral', 'Über Blut', 'Durch Zeckenstiche', 'Aerogen'],
      correct: 0,
      explanation: 'Hepatitis A (und E) wird fäkal-oral übertragen, z. B. über verunreinigte Lebensmittel oder Wasser. Hepatitis B, C und D werden parenteral (Blut) übertragen.'
    },
    {
      q: 'Welche Voraussetzungen gelten für die hygienische Händedesinfektion? (2 Antworten)',
      options: ['Eheringe dürfen getragen werden', 'Die Hände müssen während der Einwirkzeit feucht bleiben', 'Fingernägel müssen kurz und unlackiert sein', 'Die Hände sollten vorher nass sein'],
      correct: [1, 2],
      explanation: 'Kein Schmuck (auch kein Ehering), kurze unlackierte Nägel. Das Mittel wird auf trockene Hände gegeben und muss die gesamte Einwirkzeit feucht halten.'
    },
    {
      q: 'Bei einem Patienten mit Noroviren-Gastroenteritis muss die Fläche desinfiziert werden. Welches Wirkungsspektrum ist mindestens nötig?',
      options: ['Begrenzt viruzid', 'Begrenzt viruzid PLUS', 'Fungizid', 'Bakterizid'],
      correct: 1,
      explanation: 'Noroviren sind unbehüllt. „Begrenzt viruzid PLUS" erfasst zusätzlich Noro-, Rota- und Adenoviren; „begrenzt viruzid" nur behüllte Viren.'
    },
    {
      q: 'Ein Vaginalspekulum gehört nach KRINKO/BfArM zu welcher Gruppe?',
      options: ['Unkritisch', 'Semikritisch', 'Kritisch', 'Nicht einstufbar'],
      correct: 1,
      explanation: 'Es hat Kontakt mit Schleimhaut, durchdringt sie aber nicht – also semikritisch.'
    },
    {
      q: 'Was zeigt ein Behandlungsindikator (Farbumschlag) auf einer Sterilgutverpackung an?',
      options: ['Dass das Gut steril ist', 'Dass das Gut den Sterilisationsprozess durchlaufen hat', 'Dass das Haltbarkeitsdatum noch nicht überschritten ist', 'Dass die Verpackung dicht ist'],
      correct: 1,
      explanation: 'Behandlungsindikatoren unterscheiden nur behandelte von unbehandelten Gütern. Sie beweisen keine Sterilität.'
    },
    {
      q: 'Was ist nach einer Nadelstichverletzung zu tun? (2 Antworten)',
      options: ['Wunde sofort mit einem Pflaster abkleben und weiterarbeiten', 'Blutfluss fördern und Wunde antiseptisch behandeln', 'Unfall dokumentieren und den Durchgangsarzt aufsuchen', 'Die Kanüle sofort recappen'],
      correct: [1, 2],
      explanation: 'Blutung fördern, intensive Antiseptik, ärztliche Abklärung über den D-Arzt sowie Eintrag ins Verbandbuch und Meldung an die BG.'
    },
    {
      q: 'Wer meldet nach § 6 IfSG den Verdacht auf Masern?',
      options: ['Das Labor', 'Die feststellende Ärztin bzw. der feststellende Arzt', 'Die Krankenkasse', 'Der Patient selbst'],
      correct: 1,
      explanation: '§ 6 IfSG regelt die Meldepflicht für Krankheiten durch die feststellende Ärztin/den feststellenden Arzt. Erregernachweise (§ 7) meldet das Labor.'
    },
    {
      q: 'Wie werden Desinfektionslösungen richtig angesetzt?',
      options: ['Erst Konzentrat, dann heißes Wasser', 'Erst kaltes Wasser, dann Konzentrat', 'Konzentrat ohne Verdünnung verwenden', 'Mit anderem Reiniger mischen, um die Wirkung zu verstärken'],
      correct: 1,
      explanation: 'Erst kaltes Wasser, dann das Konzentrat zugeben – verhindert Schaumbildung und Dämpfe. Niemals mit anderen Mitteln mischen.'
    },
    {
      q: 'Welche Maßnahme unterbricht die Infektionskette am Glied „empfänglicher Wirt"?',
      options: ['Händedesinfektion', 'Schutzimpfung', 'Flächendesinfektion', 'Sterilisation der Instrumente'],
      correct: 1,
      explanation: 'Eine Impfung macht den Wirt immun und damit nicht mehr empfänglich. Die anderen Maßnahmen setzen am Übertragungsweg bzw. Erreger an.'
    }
    ,{
      q: 'Ein Patient hustet seit 5 Wochen, hat Nachtschweiß und hat abgenommen. Was ist am Empfang sinnvoll?',
      options: ['Ins volle Wartezimmer setzen', 'Patient eine Maske geben und möglichst separat warten lassen, Ärztin informieren', 'Ohne Termin wieder nach Hause schicken', 'Sofort Antibiotika aus dem Sprechstundenbedarf geben'],
      correct: 1,
      explanation: 'Die Symptome passen zu einer Tuberkulose (aerogene Übertragung). Andere Patienten schützen, Arzt informieren.'
    }
    ,{
      q: 'Welche Maßnahmen gelten bei einem MRSA-besiedelten Patienten in der Arztpraxis? (2 Antworten)',
      options: ['Konsequente Händedesinfektion', 'Behandlung grundsätzlich verweigern', 'Kontaktflächen nach der Behandlung wischdesinfizieren', 'Den Patienten im Wartezimmer laut als MRSA-Träger ankündigen'],
      correct: [0, 2],
      explanation: 'Basishygiene mit Händedesinfektion und Flächendesinfektion ist entscheidend. Diskretion und Schweigepflicht gelten auch hier.'
    }
    ,{
      q: 'Wie wird ein Mehrdosisbehältnis korrekt verwendet?',
      options: ['Eine Kanüle bleibt dauerhaft im Stopfen stecken', 'Für jede Entnahme neue sterile Kanüle und Spritze, Stopfen vorher desinfizieren', 'Die Spritze wird für mehrere Patienten verwendet, wenn die Kanüle gewechselt wird', 'Ein Anbruchdatum ist nicht nötig'],
      correct: 1,
      explanation: 'Jede Entnahme erfolgt mit neuem sterilen Material; Anbruchdatum dokumentieren.'
    }
    ,{
      q: 'Welche Infektionskrankheit wird aerogen übertragen und ist extrem ansteckend?',
      options: ['Hepatitis C', 'Masern', 'Hepatitis A', 'HIV'],
      correct: 1,
      explanation: 'Masern werden über die Luft übertragen; fast jeder ungeschützte Kontakt führt zur Erkrankung.'
    }
    ,{
      q: 'Was ist richtig, wenn eine Fläche mit Blut verschmutzt ist?',
      options: ['Direkt mit Desinfektionsspray einsprühen und trocknen lassen', 'Blut zuerst mit einem desinfektionsmittelgetränkten Tuch aufnehmen, dann die Fläche wischdesinfizieren', 'Mit warmem Wasser abwaschen', 'Bis zum Feierabend liegen lassen'],
      correct: 1,
      explanation: 'Grobe Verschmutzungen werden zuerst aufgenommen, danach erfolgt die Wischdesinfektion mit korrekter Einwirkzeit.'
    }
  ]
});
