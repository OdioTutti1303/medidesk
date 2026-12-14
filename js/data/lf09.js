window.MFA = window.MFA || { lernfelder: [], glossary: [] };
window.MFA.lernfelder.push({
  id: 'lf09',
  nr: 9,
  title: 'Patienten bei diagnostischen und therapeutischen Maßnahmen der Erkrankungen des Verdauungssystems begleiten',
  short: 'Verdauungssystem',
  color: '#c2410c',
  summary: 'Verdauungsorgane, Ernährung und Stoffwechsel, Erkrankungen und Endoskopie, Diabetes mellitus sowie Blutentnahme und Labor.',
  lessons: [
    {
      id: 'verdauung',
      title: 'Aufbau und Funktion des Verdauungssystems',
      content: `
<h3>Der Weg der Nahrung</h3>
<ol>
  <li><strong>Mundhöhle:</strong> Zerkleinern, Einspeicheln; Speichel-<strong>Amylase</strong> beginnt mit der Kohlenhydratverdauung.</li>
  <li><strong>Speiseröhre</strong> (Ösophagus, ca. 25 cm): Transport durch Peristaltik.</li>
  <li><strong>Magen</strong> (Gaster): Salzsäure (tötet Keime, aktiviert Pepsin), <strong>Pepsin</strong> spaltet Eiweiße; Bildung des Intrinsic Factor (für die Vitamin-B12-Aufnahme).</li>
  <li><strong>Dünndarm</strong> (ca. 3–5 m): Zwölffingerdarm (<strong>Duodenum</strong>) – Mündung von Gallengang und Bauchspeicheldrüsengang; Leerdarm (<strong>Jejunum</strong>) und Krummdarm (<strong>Ileum</strong>) – Hauptort der Verdauung und Resorption über Zotten und Mikrovilli.</li>
  <li><strong>Dickdarm</strong> (ca. 1,5 m): Blinddarm (<strong>Zäkum</strong>) mit Wurmfortsatz (<strong>Appendix</strong>), Grimmdarm (<strong>Kolon</strong>: aufsteigend, quer, absteigend, Sigma), Mastdarm (<strong>Rektum</strong>). Hier wird v. a. Wasser entzogen.</li>
  <li><strong>After</strong> (Anus) mit Schließmuskeln.</li>
</ol>
<figure class="fig"><svg role="img" aria-label="Schema des Verdauungstrakts von der Mundhöhle bis zum After" viewBox="0 0 600 540">
<rect x="246" y="18" width="88" height="34" rx="16" class="k-pink"/>
<path d="M290 52 C 290 90 300 120 318 150" class="tube-p"/>
<path d="M150 150 C 200 128 270 132 312 150 C 300 190 260 222 200 226 C 160 228 140 196 150 150 Z" class="k-brown"/>
<ellipse cx="250" cy="230" rx="15" ry="10" class="k-green"/>
<path d="M312 146 C 380 126 430 168 414 220 C 402 258 344 268 318 246 C 336 240 362 228 366 206 C 370 184 346 170 318 176 Z" class="k-pink"/>
<path d="M316 246 C 278 252 262 288 286 304 C 304 314 324 306 330 294" class="tube-o"/>
<path d="M300 280 C 330 268 380 266 404 276 C 398 290 350 296 304 296 Z" class="k-yellow"/>
<path d="M190 470 L190 332 L410 332 L410 450 C 410 476 360 470 330 476 C 310 480 300 488 300 500" class="tube-v"/>
<line x1="300" y1="500" x2="300" y2="524" class="tube-v"/>
<path d="M190 470 C 190 486 176 492 170 480" class="tube-v"/>
<path d="M176 486 L166 504" class="apx"/>
<path d="M330 296 C 360 310 370 340 340 350 C 300 362 230 340 220 370 C 212 396 380 380 380 404 C 380 430 230 410 230 432 C 230 452 320 446 340 448" class="tube-o"/>
<line x1="246" y1="34" x2="150" y2="34" class="lead"/><text x="144" y="38" class="t s b e">Mundhöhle</text>
<line x1="294" y1="96" x2="150" y2="96" class="lead"/><text x="144" y="92" class="t s b e">Speiseröhre</text><text x="144" y="108" class="t xs m e">Ösophagus</text>
<line x1="170" y1="170" x2="110" y2="170" class="lead"/><text x="104" y="166" class="t s b e">Leber</text><text x="104" y="182" class="t xs m e">Hepar</text>
<line x1="238" y1="234" x2="110" y2="234" class="lead"/><text x="104" y="238" class="t s b e">Gallenblase</text>
<line x1="270" y1="292" x2="110" y2="292" class="lead"/><text x="104" y="288" class="t s b e">Zwölffingerdarm</text><text x="104" y="304" class="t xs m e">Duodenum</text>
<line x1="190" y1="390" x2="110" y2="390" class="lead"/><text x="104" y="386" class="t s b e">Dickdarm</text><text x="104" y="402" class="t xs m e">Kolon (aufsteigend)</text>
<line x1="168" y1="500" x2="110" y2="500" class="lead"/><text x="104" y="496" class="t s b e">Blinddarm</text><text x="104" y="512" class="t xs m e">mit Wurmfortsatz</text>
<line x1="400" y1="190" x2="450" y2="190" class="lead"/><text x="456" y="186" class="t s b">Magen</text><text x="456" y="202" class="t xs m">Gaster</text>
<line x1="404" y1="282" x2="450" y2="282" class="lead"/><text x="456" y="278" class="t s b">Bauchspeicheldrüse</text><text x="456" y="294" class="t xs m">Pankreas</text>
<line x1="380" y1="404" x2="450" y2="404" class="lead"/><text x="456" y="400" class="t s b">Dünndarm</text><text x="456" y="416" class="t xs m">Jejunum, Ileum · 3–5 m</text>
<line x1="410" y1="340" x2="450" y2="340" class="lead"/><text x="456" y="344" class="t s b">Querkolon</text>
<line x1="304" y1="512" x2="450" y2="512" class="lead"/><text x="456" y="508" class="t s b">Mastdarm, After</text><text x="456" y="524" class="t xs m">Rektum, Anus</text>
</svg><figcaption>Schematische Darstellung des Verdauungstrakts (Ansicht von vorn, Lage vereinfacht).</figcaption></figure>

<h3>Verdauungsdrüsen</h3>
<ul>
  <li><strong>Leber</strong> (Hepar): größte Drüse; bildet Galle, entgiftet, speichert Glykogen und Vitamine, bildet Gerinnungsfaktoren und Albumin, baut Bilirubin ab.</li>
  <li><strong>Gallenblase:</strong> speichert und konzentriert die Galle. Galle emulgiert Fette.</li>
  <li><strong>Bauchspeicheldrüse</strong> (Pankreas):
    <ul>
      <li><strong>exokrin</strong> – Verdauungsenzyme ins Duodenum: Amylase (Kohlenhydrate), <strong>Lipase</strong> (Fette), Trypsin (Eiweiße)</li>
      <li><strong>endokrin</strong> – Langerhans-Inseln: <strong>Insulin</strong> (B-Zellen, senkt den Blutzucker) und <strong>Glukagon</strong> (A-Zellen, erhöht den Blutzucker)</li>
    </ul>
  </li>
</ul>

<h3>Nährstoffe</h3>
<table>
  <thead><tr><th>Nährstoff</th><th>Energie</th><th>Spaltprodukt</th></tr></thead>
  <tbody>
    <tr><td>Kohlenhydrate</td><td>ca. 4 kcal/g</td><td>Einfachzucker (Glukose)</td></tr>
    <tr><td>Eiweiße (Proteine)</td><td>ca. 4 kcal/g</td><td>Aminosäuren</td></tr>
    <tr><td>Fette</td><td>ca. 9 kcal/g</td><td>Glycerin und Fettsäuren</td></tr>
  </tbody>
</table>
<p>Daneben braucht der Körper Vitamine (fettlöslich: <strong>E, D, K, A</strong> – „EDEKA"), Mineralstoffe, Spurenelemente, Ballaststoffe und Wasser.</p>
`
    },
    {
      id: 'erkrankungen',
      title: 'Erkrankungen und Endoskopie',
      content: `
<h3>Häufige Erkrankungen</h3>
<table>
  <thead><tr><th>Erkrankung</th><th>Kennzeichen</th></tr></thead>
  <tbody>
    <tr><td><strong>Refluxkrankheit</strong></td><td>Sodbrennen durch Rückfluss von Magensäure in die Speiseröhre</td></tr>
    <tr><td><strong>Gastritis / Magengeschwür (Ulkus)</strong></td><td>Oberbauchschmerzen; häufige Ursachen: <strong>Helicobacter pylori</strong> und Schmerzmittel (NSAR). Komplikation: Blutung (Teerstuhl, Bluterbrechen)</td></tr>
    <tr><td><strong>Gallensteine</strong> (Cholelithiasis)</td><td>Koliken im rechten Oberbauch, oft nach fettem Essen</td></tr>
    <tr><td><strong>Appendizitis</strong></td><td>Schmerzbeginn um den Nabel, Wanderung in den rechten Unterbauch, Übelkeit, Fieber</td></tr>
    <tr><td><strong>Hepatitis</strong></td><td>Leberentzündung; A und E fäkal-oral, B, C, D über Blut/Sexualkontakt. Gelbsucht (Ikterus) möglich. Impfung gegen A und B.</td></tr>
    <tr><td><strong>Leberzirrhose</strong></td><td>Endstadium chronischer Lebererkrankungen (Alkohol, Hepatitis), Umbau zu Bindegewebe</td></tr>
    <tr><td><strong>Chronisch-entzündliche Darmerkrankungen</strong></td><td><strong>Morbus Crohn</strong> (kann den ganzen Verdauungstrakt befallen, abschnittsweise) und <strong>Colitis ulcerosa</strong> (nur Dickdarm, vom Rektum aus durchgehend)</td></tr>
    <tr><td><strong>Divertikulitis</strong></td><td>Entzündung von Darmwandausstülpungen, meist im Sigma („Linksappendizitis")</td></tr>
    <tr><td><strong>Kolorektales Karzinom</strong></td><td>Darmkrebs; Warnzeichen: Blut im Stuhl, veränderte Stuhlgewohnheiten, Gewichtsverlust</td></tr>
  </tbody>
</table>

<h3>Fachbegriffe</h3>
<p><strong>Diarrhö</strong> (Durchfall), <strong>Obstipation</strong> (Verstopfung), <strong>Emesis</strong> (Erbrechen), <strong>Nausea</strong> (Übelkeit), <strong>Meteorismus</strong> (Blähungen), <strong>Melaena</strong> (Teerstuhl), <strong>Hämatemesis</strong> (Bluterbrechen), <strong>Ikterus</strong> (Gelbsucht), <strong>Dysphagie</strong> (Schluckstörung), <strong>Aszites</strong> (Bauchwassersucht).</p>

<h3>Diagnostik</h3>
<ul>
  <li><strong>Sonografie des Abdomens</strong> – Patient sollte <strong>nüchtern</strong> sein (mind. 6 Std.), damit die Gallenblase gefüllt und weniger Luft im Darm ist.</li>
  <li><strong>Gastroskopie</strong> (Magenspiegelung) – nüchtern ab ca. 6 Std. vor der Untersuchung; nach Sedierung kein Autofahren für den Rest des Tages.</li>
  <li><strong>Koloskopie</strong> (Darmspiegelung) – mit Darmvorbereitung: einige Tage vorher keine körnerhaltige Kost, am Vortag leichte/flüssige Kost, Abführlösung nach Plan (oft aufgeteilt auf Vorabend und Untersuchungstag). Polypen können direkt entfernt werden.</li>
  <li><strong>Stuhltest auf Blut</strong> – immunologischer Test (<strong>iFOBT</strong>) zur Darmkrebsfrüherkennung.</li>
  <li><strong>Atemtest</strong> (<sup>13</sup>C-Harnstoff) auf Helicobacter pylori.</li>
</ul>
<div class="info"><strong>Darmkrebsfrüherkennung (GKV):</strong> ab 50 Jahren Anspruch auf Stuhltest bzw. Früherkennungs-Koloskopie (insgesamt zwei Koloskopien im Abstand von mind. 10 Jahren).</div>

<h3>Assistenz bei Endoskopien</h3>
<p>Patient aufklären lassen, Einwilligung prüfen, Nüchternheit und Gerinnungshemmer erfragen, Zahnprothese entfernen (Gastroskopie), Vitalparameter und SpO₂ überwachen (Sedierung!), Endoskope nach Gebrauch korrekt aufbereiten (semikritisch B bzw. kritisch).</p>
`
    },
    {
      id: 'diabetes',
      title: 'Diabetes mellitus und Stoffwechsel',
      content: `
<p>Diabetes mellitus ist eine chronische Stoffwechselerkrankung mit dauerhaft erhöhtem Blutzucker (<strong>Hyperglykämie</strong>).</p>
<table>
  <thead><tr><th></th><th>Typ 1</th><th>Typ 2</th></tr></thead>
  <tbody>
    <tr><td>Ursache</td><td>Autoimmune Zerstörung der B-Zellen → absoluter Insulinmangel</td><td>Insulinresistenz und nachlassende Insulinproduktion → relativer Mangel</td></tr>
    <tr><td>Beginn</td><td>meist Kindheit/Jugend, plötzlich</td><td>meist Erwachsene, schleichend</td></tr>
    <tr><td>Risikofaktoren</td><td>genetische Veranlagung</td><td>Übergewicht, Bewegungsmangel, Vererbung</td></tr>
    <tr><td>Therapie</td><td>immer Insulin</td><td>Lebensstil (Ernährung, Bewegung), Tabletten, ggf. Insulin</td></tr>
  </tbody>
</table>
<p>Weitere Form: <strong>Schwangerschaftsdiabetes</strong> (Gestationsdiabetes), Screening in der Schwangerschaft.</p>

<h3>Typische Symptome</h3>
<p>Starker Durst (Polydipsie), häufiges Wasserlassen (Polyurie), Müdigkeit, Gewichtsverlust (v. a. Typ 1), schlechte Wundheilung, Infektanfälligkeit.</p>

<h3>Diagnosekriterien</h3>
<ul>
  <li><strong>HbA1c ≥ 6,5 %</strong> (spiegelt den durchschnittlichen Blutzucker der letzten ca. 8–12 Wochen wider)</li>
  <li><strong>Nüchtern-Plasmaglukose ≥ 126 mg/dl</strong> (7,0 mmol/l)</li>
  <li><strong>Gelegenheits-Plasmaglukose ≥ 200 mg/dl</strong> (11,1 mmol/l) mit Symptomen</li>
  <li><strong>oGTT</strong> (oraler Glukosetoleranztest): 2-Stunden-Wert ≥ 200 mg/dl</li>
</ul>

<h3>Folgeerkrankungen</h3>
<ul>
  <li><strong>Makroangiopathie</strong>: Herzinfarkt, Schlaganfall, pAVK</li>
  <li><strong>Mikroangiopathie</strong>: Netzhautschäden (Retinopathie), Nierenschäden (Nephropathie)</li>
  <li><strong>Neuropathie</strong>: Nervenschäden, verminderte Schmerzempfindung</li>
  <li><strong>Diabetisches Fußsyndrom</strong>: tägliche Fußkontrolle, geeignetes Schuhwerk</li>
</ul>
<p>Für Diabetiker gibt es strukturierte Behandlungsprogramme (<strong>DMP</strong> – Disease-Management-Programme) mit regelmäßiger Dokumentation, Schulungen sowie jährlicher Augen- und Fußuntersuchung.</p>

<h3>Insulininjektion (s.c.)</h3>
<p>Injektionsorte: Bauch (schnellere Aufnahme), Oberschenkel, Gesäß. <strong>Stellen regelmäßig wechseln</strong>, um Lipohypertrophien (Fettgewebsverhärtungen) zu vermeiden. Pen vor Gebrauch: Nadel aufsetzen, Funktionskontrolle (2 Einheiten abgeben), Verzögerungsinsulin vorher schwenken. Nach der Injektion ca. 10 Sekunden warten.</p>

<h3>Body-Mass-Index (BMI)</h3>
<p><strong>BMI = Körpergewicht (kg) ÷ Körpergröße² (m²)</strong>. Normalgewicht 18,5–24,9; Übergewicht 25–29,9; Adipositas ab 30. Beispiel: 85 kg, 1,75 m → 85 ÷ 3,0625 ≈ <strong>27,8</strong> (Übergewicht).</p>
<figure class="fig"><svg role="img" aria-label="BMI-Skala mit den Gewichtsklassen und dem Beispielwert 27,8" viewBox="0 0 620 170">
<rect x="40" y="60" width="74" height="34" class="k-blue"/>
<rect x="116" y="60" width="138" height="34" class="k-green"/>
<rect x="256" y="60" width="106" height="34" class="k-amber"/>
<rect x="364" y="60" width="106" height="34" class="k-orange"/>
<rect x="472" y="60" width="108" height="34" class="k-red"/>
<g class="t xs c b"><text x="78" y="82">Untergew.</text><text x="185" y="82">Normalgewicht</text><text x="309" y="82">Übergewicht</text><text x="417" y="82">Adipositas I</text><text x="526" y="82">Adipositas II/III</text></g>
<g class="t xs c m"><text x="116" y="114">18,5</text><text x="256" y="114">25</text><text x="364" y="114">30</text><text x="472" y="114">35</text><text x="40" y="114">15</text></g>
<g class="ln"><line x1="116" y1="94" x2="116" y2="102"/><line x1="256" y1="94" x2="256" y2="102"/><line x1="364" y1="94" x2="364" y2="102"/><line x1="472" y1="94" x2="472" y2="102"/></g>
<path d="M318 30 L318 56" class="pin"/><circle cx="318" cy="56" r="5" class="pinh"/>
<text x="318" y="22" class="t s b c">Beispiel: BMI 27,8</text>
<text x="310" y="150" class="t xs m c">BMI = Körpergewicht in kg ÷ (Körpergröße in m)²</text>
</svg><figcaption>Einteilung nach dem BMI für Erwachsene (WHO). Adipositas Grad II ab 35, Grad III ab 40.</figcaption></figure>
`
    },
    {
      id: 'labor',
      title: 'Blutentnahme und Labor',
      content: `
<h3>Zusammensetzung des Blutes</h3>
<p>Blut macht ca. 7–8 % des Körpergewichts aus (ca. 5–6 l). Es besteht aus <strong>Blutplasma</strong> (ca. 55 %) und <strong>Blutzellen</strong> (ca. 45 % = Hämatokrit).</p>
<table>
  <thead><tr><th>Zellen</th><th>Aufgabe</th><th>Normwert (Erwachsene, ca.)</th></tr></thead>
  <tbody>
    <tr><td><strong>Erythrozyten</strong> (rote Blutkörperchen)</td><td>Sauerstofftransport mit Hämoglobin</td><td>Frauen 4,1–5,1 Mio./µl, Männer 4,5–5,9 Mio./µl</td></tr>
    <tr><td><strong>Leukozyten</strong> (weiße Blutkörperchen)</td><td>Abwehr</td><td>4.000–10.000/µl</td></tr>
    <tr><td><strong>Thrombozyten</strong> (Blutplättchen)</td><td>Blutgerinnung</td><td>150.000–400.000/µl</td></tr>
  </tbody>
</table>
<p><strong>Serum</strong> = Plasma ohne Gerinnungsfaktoren (Blut ist geronnen). <strong>Plasma</strong> erhält man, wenn die Gerinnung durch Zusätze (EDTA, Citrat, Heparin) verhindert wird. Normwerte können je nach Labor abweichen.</p>

<h3>Venöse Blutentnahme – Ablauf</h3>
<ol>
  <li>Anforderung prüfen, Material vorbereiten, Röhrchen <strong>vor</strong> der Entnahme beschriften</li>
  <li>Patient identifizieren (Name, Geburtsdatum), nach Nüchternheit, Gerinnungshemmern, Kollapsneigung fragen</li>
  <li>Händedesinfektion, Handschuhe</li>
  <li>Stauen (ca. handbreit oberhalb der Punktionsstelle, Puls muss tastbar bleiben), Vene tasten</li>
  <li>Hautdesinfektion, Einwirkzeit abwarten, nicht nachtasten</li>
  <li>Punktion im flachen Winkel (ca. 30°), Schliff nach oben</li>
  <li>Röhrchen in der richtigen Reihenfolge füllen, <strong>Stauung nach max. 1 Minute lösen</strong> (spätestens vor dem Herausziehen der Kanüle)</li>
  <li>Kanüle herausziehen, sofort in den Abwurfbehälter, Tupfer aufdrücken (Arm gestreckt, nicht anwinkeln)</li>
  <li>Röhrchen mit Zusätzen vorsichtig schwenken, <strong>nicht schütteln</strong> (Hämolyse!)</li>
</ol>
<div class="achtung"><strong>Zu langes Stauen</strong> verfälscht Werte (z. B. Kalium, Eiweiß, Hämatokrit steigen). <strong>Hämolyse</strong> (Zerfall roter Blutkörperchen) durch Schütteln, zu dünne Kanülen oder zu starkes Ziehen erhöht v. a. den Kaliumwert und LDH.</div>

<h3>Reihenfolge der Röhrchen (Empfehlung)</h3>
<ol>
  <li>Blutkultur</li>
  <li>Citrat (Gerinnung)</li>
  <li>Serum (ohne Zusatz bzw. mit Gerinnungsaktivator)</li>
  <li>Heparin</li>
  <li>EDTA (Blutbild, HbA1c)</li>
  <li>Fluorid/Glukose</li>
</ol>
<p>Die <strong>Farben</strong> der Röhrchenkappen unterscheiden sich je nach Hersteller (z. B. EDTA: Sarstedt rot, BD/Greiner violett) – deshalb immer auf die Beschriftung und den Hausstandard achten.</p>

<h3>Kapillarblut</h3>
<p>Entnahme an der seitlichen Fingerbeere (Mittel- oder Ringfinger) oder am Ohrläppchen, bei Säuglingen an der Ferse. Ersten Blutstropfen abwischen (Gewebsflüssigkeit), nicht quetschen. Verwendung z. B. für Blutzucker, Hb, INR.</p>

<h3>Wichtige Laborwerte (Auswahl)</h3>
<ul>
  <li><strong>CRP</strong> – Entzündungswert; <strong>BSG</strong> – Blutsenkung</li>
  <li><strong>Leberwerte</strong>: GOT (AST), GPT (ALT), γ-GT, Bilirubin</li>
  <li><strong>Blutfette</strong>: Gesamtcholesterin, LDL, HDL, Triglyzeride (nüchtern)</li>
  <li><strong>Gerinnung</strong>: Quick/INR (Überwachung von Vitamin-K-Antagonisten wie Phenprocoumon), PTT</li>
  <li><strong>Schilddrüse</strong>: TSH</li>
  <li><strong>Pankreas</strong>: Lipase</li>
</ul>
<p>Labore müssen nach der <strong>Rili-BÄK</strong> (Richtlinie der Bundesärztekammer) eine interne Qualitätssicherung durchführen (Kontrollmessungen) und dokumentieren.</p>
`
    }
    ,{
      id: 'ernaehrung',
      title: 'Ernährungslehre und Kostformen',
      content: `
<h3>Ausgewogene Ernährung (Empfehlungen der DGE, vereinfacht)</h3>
<ul>
  <li>Vielfältig essen, überwiegend <strong>pflanzliche Lebensmittel</strong>: reichlich Gemüse, Hülsenfrüchte, Obst, Vollkornprodukte</li>
  <li>Milchprodukte täglich, Fisch ein- bis zweimal pro Woche, Fleisch und Wurst wenig</li>
  <li>Pflanzliche Öle (z. B. Rapsöl) bevorzugen, versteckte Fette, Zucker und Salz (max. ca. 6 g/Tag) sparen</li>
  <li>Etwa <strong>1,5 Liter</strong> pro Tag trinken, am besten Wasser oder ungesüßten Tee</li>
  <li>Ballaststoffe: mindestens ca. 30 g pro Tag (Verdauung, Sättigung, Blutzucker)</li>
</ul>

<h3>Energiebedarf</h3>
<p><strong>Grundumsatz</strong> (Energie in völliger Ruhe für Atmung, Herz, Körpertemperatur) + <strong>Leistungsumsatz</strong> (körperliche Aktivität) = <strong>Gesamtumsatz</strong>. Wer dauerhaft mehr Energie aufnimmt als verbraucht, nimmt zu.</p>

<h3>Kostformen bei Erkrankungen</h3>
<table>
  <thead><tr><th>Erkrankung</th><th>Kostform / Empfehlung</th></tr></thead>
  <tbody>
    <tr><td>Diabetes mellitus</td><td>Ausgewogene Mischkost, ballaststoffreich, wenig Zucker und schnell resorbierbare Kohlenhydrate, Gewichtsreduktion bei Übergewicht</td></tr>
    <tr><td>Bluthochdruck</td><td>Salzarm, viel Gemüse und Obst (DASH-Prinzip), wenig Alkohol</td></tr>
    <tr><td>Fettstoffwechselstörung</td><td>Wenig gesättigte Fette (Wurst, Butter), mehr ungesättigte Fette, Ballaststoffe</td></tr>
    <tr><td>Gicht</td><td><strong>Purinarm</strong>: wenig Innereien, Fleisch, Meeresfrüchte, kein Bier; viel trinken</td></tr>
    <tr><td>Zöliakie</td><td>Lebenslang <strong>glutenfrei</strong> (kein Weizen, Roggen, Gerste, Dinkel)</td></tr>
    <tr><td>Laktoseintoleranz</td><td>Laktosearm; Hartkäse und laktosefreie Produkte meist verträglich</td></tr>
    <tr><td>Chronische Niereninsuffizienz</td><td>Angepasste Eiweiß-, Kalium- und Phosphatzufuhr, Trinkmenge nach ärztlicher Vorgabe</td></tr>
    <tr><td>Magen-Darm-Beschwerden</td><td><strong>Leichte Vollkost</strong>: Verzicht auf schwer verträgliche Speisen (fett, stark gebraten, blähend, scharf)</td></tr>
  </tbody>
</table>

<h3>Mangelernährung</h3>
<p>Besonders bei älteren, chronisch kranken oder dementen Menschen. Warnzeichen: ungewollter Gewichtsverlust (z. B. &gt; 5 % in 3 Monaten), BMI unter 20 im Alter, nachlassender Appetit. Screening z. B. mit dem MNA (Mini Nutritional Assessment). Folgen: Infektanfälligkeit, Muskelabbau, Stürze, schlechte Wundheilung.</p>

<h3>Lebensmittelunverträglichkeit vs. Allergie</h3>
<p>Bei einer <strong>Allergie</strong> reagiert das Immunsystem (z. B. Erdnuss) – schon kleinste Mengen können eine Anaphylaxie auslösen. Bei einer <strong>Intoleranz</strong> fehlt meist ein Enzym (z. B. Laktase) – die Beschwerden sind mengenabhängig und betreffen vor allem den Darm.</p>
`
    },
    {
      id: 'blutbild',
      title: 'Blutbild und Gerinnung',
      content: `
<h3>Kleines und großes Blutbild</h3>
<p>Das <strong>kleine Blutbild</strong> (aus EDTA-Blut) umfasst Erythrozyten, Leukozyten, Thrombozyten, Hämoglobin, Hämatokrit und die Erythrozytenindizes (MCV, MCH, MCHC). Das <strong>große Blutbild</strong> enthält zusätzlich das <strong>Differenzialblutbild</strong> – die prozentuale Verteilung der Leukozyten.</p>

<table>
  <thead><tr><th>Wert</th><th>Normbereich (ca.)</th></tr></thead>
  <tbody>
    <tr><td>Hämoglobin (Hb)</td><td>Frauen 12–16 g/dl, Männer 13,5–17,5 g/dl</td></tr>
    <tr><td>Hämatokrit</td><td>Frauen 37–47 %, Männer 40–52 %</td></tr>
    <tr><td>MCV (mittleres Erythrozytenvolumen)</td><td>80–96 fl</td></tr>
  </tbody>
</table>

<h3>Differenzialblutbild – Leukozytenarten</h3>
<table>
  <thead><tr><th>Zellart</th><th>Anteil (ca.)</th><th>Erhöht bei</th></tr></thead>
  <tbody>
    <tr><td>Neutrophile Granulozyten</td><td>50–70 %</td><td>bakteriellen Infektionen</td></tr>
    <tr><td>Lymphozyten</td><td>20–40 %</td><td>Virusinfektionen</td></tr>
    <tr><td>Monozyten</td><td>2–8 %</td><td>chronischen Infektionen</td></tr>
    <tr><td>Eosinophile Granulozyten</td><td>1–4 %</td><td><strong>Allergien, Wurmbefall</strong></td></tr>
    <tr><td>Basophile Granulozyten</td><td>0–1 %</td><td>selten, z. B. bestimmte Blutkrankheiten</td></tr>
  </tbody>
</table>
<p><strong>Leukozytose</strong> = zu viele Leukozyten (Infektion, Entzündung, Leukämie). <strong>Leukopenie</strong> = zu wenige (z. B. unter Chemotherapie). <strong>Thrombozytopenie</strong> erhöht die Blutungsneigung.</p>

<h3>Anämie (Blutarmut)</h3>
<table>
  <thead><tr><th>Form</th><th>Kennzeichen</th><th>Ursache</th></tr></thead>
  <tbody>
    <tr><td><strong>Eisenmangelanämie</strong> (häufigste)</td><td>mikrozytär (MCV ↓), hypochrom; Ferritin ↓</td><td>Blutverluste (Menstruation, Magen-Darm), Mangelernährung, Schwangerschaft</td></tr>
    <tr><td>Vitamin-B12-/Folsäuremangel</td><td>makrozytär (MCV ↑)</td><td>vegane Ernährung ohne Ergänzung, Magenerkrankungen, Alkohol</td></tr>
    <tr><td>Blutungsanämie</td><td>akut nach Blutverlust</td><td>Unfall, Operation, Magenblutung</td></tr>
  </tbody>
</table>
<p>Symptome: Blässe, Müdigkeit, Leistungsschwäche, Kopfschmerz, Atemnot bei Belastung, Herzklopfen.</p>

<h3>Blutgerinnung (Hämostase)</h3>
<ol>
  <li><strong>Blutstillung:</strong> Gefäßverengung, Thrombozyten lagern sich an (Plättchenpfropf)</li>
  <li><strong>Blutgerinnung:</strong> Gerinnungsfaktoren bilden ein Fibrinnetz – das Gerinnsel wird stabil</li>
  <li><strong>Fibrinolyse:</strong> späterer Abbau des Gerinnsels</li>
</ol>
<table>
  <thead><tr><th>Laborwert</th><th>Bedeutung</th></tr></thead>
  <tbody>
    <tr><td><strong>Quick / INR</strong></td><td>Überwachung von Vitamin-K-Antagonisten (Phenprocoumon). Normal INR ≈ 1; therapeutisch meist <strong>2–3</strong> (je nach Indikation)</td></tr>
    <tr><td><strong>aPTT</strong></td><td>Überwachung einer Therapie mit unfraktioniertem Heparin</td></tr>
    <tr><td><strong>D-Dimere</strong></td><td>Spaltprodukte des Fibrins; erhöht z. B. bei Thrombose oder Lungenembolie</td></tr>
  </tbody>
</table>
<div class="achtung"><strong>Gerinnungshemmer erfragen!</strong> Vor Blutentnahmen, Injektionen und Eingriffen immer nach Antikoagulanzien fragen (z. B. Phenprocoumon, Apixaban, Rivaroxaban, ASS, Clopidogrel): längeres Abdrücken, ggf. keine i.m.-Injektion.</div>
<p>Für die Gerinnungsröhrchen (Citrat) ist das <strong>exakte Füllvolumen</strong> wichtig (Mischungsverhältnis 1 : 10 Citrat zu Blut).</p>
`
    }
  ],
  cards: [
    { q: 'Nenne die Abschnitte des Dünndarms.', a: 'Duodenum (Zwölffingerdarm), Jejunum (Leerdarm), Ileum (Krummdarm).' },
    { q: 'Welches Enzym spaltet Fette?', a: 'Lipase (v. a. aus der Bauchspeicheldrüse).' },
    { q: 'Welche Hormone bildet das Pankreas und wie wirken sie?', a: 'Insulin (B-Zellen) senkt, Glukagon (A-Zellen) erhöht den Blutzucker.' },
    { q: 'Welche Vitamine sind fettlöslich?', a: 'E, D, K, A („EDEKA").' },
    { q: 'Wie viele kcal liefert 1 g Fett?', a: 'Ca. 9 kcal (Kohlenhydrate und Eiweiß ca. 4 kcal/g).' },
    { q: 'Welches Bakterium verursacht häufig Magengeschwüre?', a: 'Helicobacter pylori.' },
    { q: 'Wie werden Hepatitis A und B übertragen?', a: 'A: fäkal-oral. B: über Blut und Sexualkontakt.' },
    { q: 'Was ist Melaena?', a: 'Teerstuhl – schwarzer Stuhl bei Blutung im oberen Verdauungstrakt.' },
    { q: 'Ab welchem HbA1c-Wert liegt ein Diabetes vor?', a: 'Ab 6,5 %.' },
    { q: 'Nüchtern-Blutzucker-Grenzwert für Diabetes?', a: '≥ 126 mg/dl (7,0 mmol/l).' },
    { q: 'Formel für den BMI?', a: 'Gewicht (kg) ÷ Größe² (m²).' },
    { q: 'Wie lange darf maximal gestaut werden?', a: 'Höchstens 1 Minute.' },
    { q: 'Reihenfolge der Blutentnahmeröhrchen?', a: 'Blutkultur → Citrat → Serum → Heparin → EDTA → Fluorid.' },
    { q: 'Unterschied Serum und Plasma?', a: 'Serum: aus geronnenem Blut, ohne Gerinnungsfaktoren. Plasma: aus ungerinnbar gemachtem Blut, mit Gerinnungsfaktoren.' },
    { q: 'Normwert Leukozyten?', a: 'Ca. 4.000–10.000 pro µl.' },
    { q: 'Was ist Hämolyse und was verursacht sie?', a: 'Zerfall roter Blutkörperchen – z. B. durch Schütteln, zu dünne Kanülen, zu starkes Ziehen. Erhöht v. a. Kalium.' }
    ,{ q: 'Wie viel sollte ein Erwachsener täglich trinken?', a: 'Etwa 1,5 Liter, am besten Wasser oder ungesüßten Tee.' }
    ,{ q: 'Was ist der Grundumsatz?', a: 'Energiebedarf in völliger Ruhe für lebenswichtige Funktionen.' }
    ,{ q: 'Welche Kost bei Gicht?', a: 'Purinarm: wenig Innereien, Fleisch, Meeresfrüchte, kein Bier; viel trinken.' }
    ,{ q: 'Welche Getreide sind bei Zöliakie verboten?', a: 'Glutenhaltige: Weizen, Roggen, Gerste, Dinkel.' }
    ,{ q: 'Unterschied kleines und großes Blutbild?', a: 'Großes Blutbild = kleines Blutbild plus Differenzialblutbild (Verteilung der Leukozyten).' }
    ,{ q: 'Wann sind eosinophile Granulozyten erhöht?', a: 'Bei Allergien und Wurmbefall.' }
    ,{ q: 'Woran erkennt man eine Eisenmangelanämie im Labor?', a: 'Hb ↓, MCV ↓ (mikrozytär), Ferritin ↓.' }
    ,{ q: 'Welcher INR-Zielbereich gilt häufig unter Phenprocoumon?', a: 'Meist 2–3, je nach Indikation.' }
    ,{ q: 'Mischungsverhältnis im Citratröhrchen?', a: '1 : 10 (Citrat : Blut) – deshalb exakt bis zur Markierung füllen.' }
  ],
  quiz: [
    {
      q: 'Wo münden Gallengang und Bauchspeicheldrüsengang?',
      options: ['In den Magen', 'In das Duodenum', 'In das Ileum', 'In das Kolon'],
      correct: 1,
      explanation: 'Beide münden gemeinsam an der Papilla Vateri in den Zwölffingerdarm (Duodenum).'
    },
    {
      q: 'Welches Hormon senkt den Blutzucker?',
      options: ['Glukagon', 'Adrenalin', 'Insulin', 'Cortisol'],
      correct: 2,
      explanation: 'Insulin aus den B-Zellen der Langerhans-Inseln senkt den Blutzucker. Glukagon, Adrenalin und Cortisol erhöhen ihn.'
    },
    {
      q: 'Welche Aussagen zum Diabetes mellitus Typ 2 sind richtig? (2 Antworten)',
      options: ['Er beruht auf einer autoimmunen Zerstörung der B-Zellen', 'Übergewicht und Bewegungsmangel sind Risikofaktoren', 'Er beginnt meist schleichend im Erwachsenenalter', 'Er muss immer von Anfang an mit Insulin behandelt werden'],
      correct: [1, 2],
      explanation: 'Typ 2 entwickelt sich schleichend auf dem Boden einer Insulinresistenz; Lebensstiländerung und Tabletten stehen am Anfang.'
    },
    {
      q: 'Eine Patientin wiegt 68 kg und ist 1,65 m groß. Wie hoch ist ihr BMI (gerundet)?',
      options: ['21', '25', '28', '41'],
      correct: 1,
      explanation: '68 ÷ (1,65 × 1,65) = 68 ÷ 2,7225 ≈ 25,0 – an der Grenze zum Übergewicht.'
    },
    {
      q: 'Welches Röhrchen wird nach der empfohlenen Reihenfolge vor dem EDTA-Röhrchen abgenommen?',
      options: ['Fluorid', 'Citrat', 'Keines – EDTA kommt immer zuerst', 'Blutkultur kommt nach EDTA'],
      correct: 1,
      explanation: 'Reihenfolge: Blutkultur → Citrat → Serum → Heparin → EDTA → Fluorid. Citrat kommt also vor EDTA.'
    },
    {
      q: 'Was kann bei der Blutentnahme zu einem falsch hohen Kaliumwert führen? (2 Antworten)',
      options: ['Zu langes Stauen', 'Kräftiges Schütteln des Röhrchens', 'Patient ist nüchtern', 'Röhrchen wurde vorher beschriftet'],
      correct: [0, 1],
      explanation: 'Langes Stauen und Hämolyse (z. B. durch Schütteln) erhöhen den Kaliumwert fälschlich.'
    },
    {
      q: 'Was muss ein Patient vor einer Oberbauchsonografie beachten?',
      options: ['Er sollte viel essen', 'Er sollte nüchtern sein', 'Er muss eine Abführlösung trinken', 'Er muss die Blase vollständig entleeren'],
      correct: 1,
      explanation: 'Nüchternheit sorgt dafür, dass die Gallenblase gefüllt ist und weniger Darmgas die Sicht stört.'
    },
    {
      q: 'Welche Erkrankung befällt ausschließlich den Dickdarm und breitet sich vom Rektum aus kontinuierlich aus?',
      options: ['Morbus Crohn', 'Colitis ulcerosa', 'Divertikulitis', 'Zöliakie'],
      correct: 1,
      explanation: 'Colitis ulcerosa beginnt im Rektum und breitet sich durchgehend aus. Morbus Crohn kann den gesamten Verdauungstrakt abschnittsweise befallen.'
    },
    {
      q: 'Welcher Laborwert dient zur Überwachung einer Therapie mit Phenprocoumon (Marcumar)?',
      options: ['TSH', 'CRP', 'INR (Quick)', 'HbA1c'],
      correct: 2,
      explanation: 'Vitamin-K-Antagonisten werden über den INR- bzw. Quick-Wert gesteuert.'
    },
    {
      q: 'Was spiegelt der HbA1c-Wert wider?',
      options: ['Den aktuellen Blutzucker', 'Den durchschnittlichen Blutzucker der letzten ca. 8–12 Wochen', 'Die Insulinproduktion', 'Den Blutzucker nach dem Essen'],
      correct: 1,
      explanation: 'HbA1c ist das „Blutzuckergedächtnis" der letzten 2–3 Monate.'
    }
    ,{
      q: 'Ein Patient mit Gicht fragt nach Ernährungstipps. Was ist richtig?',
      options: ['Viel Innereien und Bier', 'Purinarme Kost und reichlich trinken', 'Möglichst wenig trinken', 'Nur Fleisch, keine Kohlenhydrate'],
      correct: 1,
      explanation: 'Purine werden zu Harnsäure abgebaut. Purinarme Kost und viel Flüssigkeit senken den Harnsäurespiegel.'
    }
    ,{
      q: 'Welche Lebensmittel sind bei Zöliakie geeignet? (2 Antworten)',
      options: ['Reis', 'Dinkelbrot', 'Kartoffeln', 'Weizennudeln'],
      correct: [0, 2],
      explanation: 'Reis und Kartoffeln sind glutenfrei. Dinkel und Weizen enthalten Gluten.'
    }
    ,{
      q: 'Im Differenzialblutbild sind die Eosinophilen erhöht. Woran ist am ehesten zu denken?',
      options: ['Bakterielle Infektion', 'Allergie oder Wurmbefall', 'Eisenmangel', 'Dehydratation'],
      correct: 1,
      explanation: 'Eosinophile Granulozyten sind typisch bei Allergien und Parasiten erhöht.'
    }
    ,{
      q: 'Eine junge Frau hat starke Regelblutungen, ist müde und blass. Hb und MCV sind erniedrigt. Was liegt am wahrscheinlichsten vor?',
      options: ['Vitamin-B12-Mangelanämie', 'Eisenmangelanämie', 'Leukämie', 'Polyglobulie'],
      correct: 1,
      explanation: 'Eine mikrozytäre Anämie (MCV ↓) mit chronischem Blutverlust ist typisch für Eisenmangel.'
    }
    ,{
      q: 'Warum muss das Citratröhrchen genau bis zur Markierung gefüllt werden?',
      options: ['Damit das Labor weniger Arbeit hat', 'Weil das Mischungsverhältnis Citrat zu Blut (1 : 10) sonst nicht stimmt und die Gerinnungswerte verfälscht werden', 'Weil das Röhrchen sonst platzt', 'Das ist egal'],
      correct: 1,
      explanation: 'Unter- oder Überfüllung verändert das Verhältnis zum Antikoagulans und verfälscht Quick/INR und aPTT.'
    }
  ]
});
