window.MFA = window.MFA || { lernfelder: [], glossary: [] };
window.MFA.lernfelder.push({
  id: 'lf08',
  nr: 8,
  title: 'Patienten bei diagnostischen und therapeutischen Maßnahmen der Erkrankungen des Urogenitalsystems begleiten',
  short: 'Urogenitalsystem',
  color: '#a16207',
  summary: 'Niere und ableitende Harnwege, Urinuntersuchung, typische Erkrankungen, Geschlechtsorgane, Schwangerschaft und Früherkennung.',
  lessons: [
    {
      id: 'niere',
      title: 'Niere und ableitende Harnwege',
      content: `
<h3>Aufgaben der Nieren</h3>
<ul>
  <li>Ausscheidung harnpflichtiger Substanzen (Harnstoff, <strong>Kreatinin</strong>, Harnsäure) und Medikamente</li>
  <li>Regulation von Wasser- und Elektrolythaushalt sowie Säure-Basen-Haushalt</li>
  <li>Blutdruckregulation (Renin-Angiotensin-Aldosteron-System)</li>
  <li>Hormonbildung: <strong>Erythropoetin</strong> (Blutbildung), aktives Vitamin D</li>
</ul>

<h3>Aufbau</h3>
<p>Die beiden bohnenförmigen Nieren liegen hinter dem Bauchfell (<strong>retroperitoneal</strong>) in Höhe der unteren Brust- und oberen Lendenwirbel. Man unterscheidet <strong>Nierenrinde</strong>, <strong>Nierenmark</strong> und <strong>Nierenbecken</strong>.</p>
<p>Die kleinste Funktionseinheit ist das <strong>Nephron</strong> (ca. 1 Million pro Niere). Es besteht aus dem <strong>Nierenkörperchen</strong> (Glomerulus + Bowman-Kapsel) und dem <strong>Tubulussystem</strong>.</p>

<h3>Harnbildung</h3>
<ol>
  <li><strong>Filtration</strong> im Glomerulus: ca. <strong>180 Liter Primärharn</strong> pro Tag. Große Moleküle (Eiweiße) und Blutzellen werden zurückgehalten.</li>
  <li><strong>Rückresorption</strong> in den Tubuli: Wasser, Glukose, Elektrolyte werden zurückgewonnen.</li>
  <li><strong>Sekretion</strong>: zusätzliche Abgabe von Stoffen in den Harn.</li>
  <li>Ergebnis: ca. <strong>1,5 Liter Endharn</strong> pro Tag.</li>
</ol>

<h3>Ableitende Harnwege</h3>
<p>Nierenbecken → <strong>Harnleiter</strong> (Ureter, ca. 25–30 cm) → <strong>Harnblase</strong> (Vesica urinaria, Fassungsvermögen ca. 300–500 ml, Harndrang ab ca. 300 ml) → <strong>Harnröhre</strong> (Urethra). Die Harnröhre der Frau ist nur ca. 3–5 cm lang, die des Mannes ca. 20–25 cm – deshalb bekommen Frauen deutlich häufiger Harnwegsinfekte.</p>
<figure class="fig"><svg role="img" aria-label="Schema der Harnorgane: Nieren, Harnleiter, Harnblase und Harnröhre" viewBox="0 0 560 390">
<path d="M165 40 C 120 40 110 100 118 130 C 126 170 140 190 168 190 C 196 190 212 170 206 150 C 202 138 190 132 190 115 C 190 98 202 92 206 80 C 212 60 196 40 165 40 Z" class="k-red"/>
<path d="M162 62 C 136 62 132 100 136 125 C 140 150 150 168 166 168 C 180 168 186 158 184 148 L 178 115 L 184 84 C 186 72 178 62 162 62 Z" class="k-redd"/>
<path d="M198 106 L178 100 L178 130 L198 124 Z" class="k-amber"/>
<path d="M395 40 C 440 40 450 100 442 130 C 434 170 420 190 392 190 C 364 190 348 170 354 150 C 358 138 370 132 370 115 C 370 98 358 92 354 80 C 348 60 364 40 395 40 Z" class="k-red"/>
<path d="M398 62 C 424 62 428 100 424 125 C 420 150 410 168 394 168 C 380 168 374 158 376 148 L 382 115 L 376 84 C 374 72 382 62 398 62 Z" class="k-redd"/>
<path d="M362 106 L382 100 L382 130 L362 124 Z" class="k-amber"/>
<path d="M196 116 C 236 170 226 240 250 280" class="ureter"/>
<path d="M364 116 C 324 170 334 240 310 280" class="ureter"/>
<path d="M232 286 C 232 262 328 262 328 286 C 328 320 300 334 280 334 C 260 334 232 320 232 286 Z" class="k-amber"/>
<line x1="280" y1="334" x2="280" y2="374" class="ureter"/>
<line x1="126" y1="70" x2="70" y2="70" class="lead"/><text x="64" y="66" class="t s b e">Niere</text><text x="64" y="82" class="t xs m e">retroperitoneal</text>
<line x1="124" y1="156" x2="70" y2="160" class="lead"/><text x="64" y="158" class="t s e">Nierenrinde</text>
<line x1="150" y1="116" x2="70" y2="116" class="lead"/><text x="64" y="120" class="t s e">Nierenmark</text>
<line x1="188" y1="118" x2="212" y2="204" class="lead"/><text x="214" y="216" class="t s">Nierenbecken</text>
<line x1="336" y1="200" x2="420" y2="200" class="lead"/><text x="426" y="196" class="t s b">Harnleiter (Ureter)</text><text x="426" y="212" class="t xs m">ca. 25–30 cm</text>
<line x1="326" y1="300" x2="420" y2="300" class="lead"/><text x="426" y="296" class="t s b">Harnblase</text><text x="426" y="312" class="t xs m">ca. 300–500 ml</text>
<line x1="284" y1="360" x2="420" y2="360" class="lead"/><text x="426" y="356" class="t s b">Harnröhre (Urethra)</text><text x="426" y="372" class="t xs m">♀ 3–5 cm · ♂ 20–25 cm</text>
</svg><figcaption>Der Weg des Urins: Niere → Nierenbecken → Harnleiter → Harnblase → Harnröhre.</figcaption></figure>

<h3>Nierenfunktionswerte</h3>
<ul>
  <li><strong>Kreatinin</strong> im Serum – steigt bei eingeschränkter Nierenfunktion</li>
  <li><strong>eGFR</strong> (geschätzte glomeruläre Filtrationsrate) – normal &gt; 90 ml/min/1,73 m²; Grundlage für die Einteilung der chronischen Niereninsuffizienz</li>
  <li><strong>Harnstoff</strong>, Kalium, Albumin im Urin (Mikroalbuminurie als Frühzeichen, z. B. bei Diabetes)</li>
</ul>
`
    },
    {
      id: 'urin',
      title: 'Urinuntersuchung',
      content: `
<h3>Uringewinnung</h3>
<ul>
  <li><strong>Mittelstrahlurin</strong> (Standard): Genitalbereich reinigen, erste Portion in die Toilette, mittlere Portion auffangen, Rest in die Toilette.</li>
  <li><strong>Morgenurin</strong>: konzentriert, gut für Schwangerschaftstest und Nachweis von Bakterien/Nitrit (lange Verweilzeit in der Blase).</li>
  <li><strong>Sammelurin (24 Std.)</strong>: erste Morgenportion verwerfen, dann alles inkl. des nächsten Morgenurins sammeln.</li>
  <li><strong>Katheterurin</strong> oder <strong>Blasenpunktion</strong>: bei besonderen Fragestellungen, durch Arzt.</li>
</ul>
<div class="achtung">Urin möglichst innerhalb von <strong>2 Stunden</strong> untersuchen, sonst im Kühlschrank (2–8 °C) lagern. Bei längerem Stehen vermehren sich Bakterien, Zellen zerfallen, pH-Wert und Glukose verändern sich.</div>

<h3>Urin-Teststreifen</h3>
<table>
  <thead><tr><th>Parameter</th><th>Normal</th><th>Hinweis bei positivem Befund</th></tr></thead>
  <tbody>
    <tr><td>Leukozyten</td><td>negativ</td><td>Harnwegsinfekt, Entzündung</td></tr>
    <tr><td>Nitrit</td><td>negativ</td><td>Bakterien, die Nitrat zu Nitrit umwandeln (z. B. E. coli)</td></tr>
    <tr><td>pH-Wert</td><td>ca. 5–7 (schwach sauer)</td><td>alkalisch z. B. bei Infekt oder pflanzlicher Kost</td></tr>
    <tr><td>Eiweiß (Protein)</td><td>negativ</td><td>Nierenschädigung</td></tr>
    <tr><td>Glukose</td><td>negativ</td><td>Diabetes mellitus (Nierenschwelle ca. 160–180 mg/dl überschritten)</td></tr>
    <tr><td>Ketonkörper</td><td>negativ</td><td>Fasten, entgleister Diabetes</td></tr>
    <tr><td>Urobilinogen / Bilirubin</td><td>Urobilinogen normal, Bilirubin negativ</td><td>Leber- und Gallenwegserkrankungen</td></tr>
    <tr><td>Blut (Erythrozyten/Hb)</td><td>negativ</td><td>Steine, Entzündung, Tumor – Menstruation ausschließen</td></tr>
    <tr><td>Spezifisches Gewicht</td><td>ca. 1,015–1,025 g/ml</td><td>Konzentrationsfähigkeit der Niere</td></tr>
  </tbody>
</table>
<p>Teststreifen vollständig, aber nur kurz eintauchen, Ablesezeit genau einhalten, Dose sofort wieder verschließen (Feuchtigkeit!), Verfallsdatum beachten.</p>

<h3>Weitere Untersuchungen</h3>
<ul>
  <li><strong>Urinsediment</strong>: zentrifugierter Urin unter dem Mikroskop (Zellen, Zylinder, Kristalle, Bakterien)</li>
  <li><strong>Urinkultur (Uricult)</strong>: Nährboden-Eintauchkultur zum Bakteriennachweis, Bebrütung bei 37 °C, ggf. mit Antibiogramm</li>
</ul>

<h3>Fachbegriffe rund ums Wasserlassen</h3>
<ul>
  <li><strong>Dysurie</strong> – schmerzhaftes/erschwertes Wasserlassen; <strong>Pollakisurie</strong> – häufiges Wasserlassen kleiner Mengen</li>
  <li><strong>Nykturie</strong> – nächtliches Wasserlassen; <strong>Polyurie</strong> – vermehrte Harnmenge (&gt; ca. 2,5–3 l/Tag)</li>
  <li><strong>Oligurie</strong> – &lt; 500 ml/Tag; <strong>Anurie</strong> – &lt; 100 ml/Tag</li>
  <li><strong>Hämaturie</strong> – Blut im Urin; <strong>Proteinurie</strong> – Eiweiß im Urin; <strong>Glukosurie</strong> – Zucker im Urin</li>
  <li><strong>Inkontinenz</strong> – unfreiwilliger Harnverlust; <strong>Harnverhalt</strong> – Blase kann nicht entleert werden</li>
</ul>
`
    },
    {
      id: 'erkrankungen',
      title: 'Erkrankungen der Harnorgane',
      content: `
<table>
  <thead><tr><th>Erkrankung</th><th>Kennzeichen</th></tr></thead>
  <tbody>
    <tr><td><strong>Zystitis</strong> (Blasenentzündung)</td><td>Dysurie, Pollakisurie, Brennen; meist durch aufsteigende Darmbakterien (E. coli). Viel trinken.</td></tr>
    <tr><td><strong>Pyelonephritis</strong> (Nierenbeckenentzündung)</td><td>Fieber, Flankenschmerz, Klopfschmerz über dem Nierenlager, Krankheitsgefühl – Arzt!</td></tr>
    <tr><td><strong>Urolithiasis</strong> (Harnsteine)</td><td>Nierenkolik: wellenförmige, stärkste Schmerzen in Flanke mit Ausstrahlung in die Leiste, Hämaturie, Unruhe</td></tr>
    <tr><td><strong>Chronische Niereninsuffizienz</strong></td><td>Fortschreitender Funktionsverlust, Ursachen v. a. Diabetes und Bluthochdruck. Endstadium: Dialyse oder Transplantation.</td></tr>
    <tr><td><strong>Benigne Prostatahyperplasie (BPH)</strong></td><td>Gutartige Vergrößerung der Prostata bei älteren Männern: schwacher Harnstrahl, Nachträufeln, Nykturie, Restharn</td></tr>
    <tr><td><strong>Prostatakarzinom</strong></td><td>Häufigster Krebs des Mannes; anfangs symptomlos. Tastuntersuchung, PSA-Wert (IGeL)</td></tr>
  </tbody>
</table>

<h3>Diagnostik in der Urologie</h3>
<p>Urinuntersuchung, Blutwerte (Kreatinin, eGFR, PSA), <strong>Sonografie</strong> (Nieren, Blase, Restharn), Uroflowmetrie (Harnstrahlmessung), Zystoskopie (Blasenspiegelung), Röntgen/CT.</p>

<h3>Assistenz bei der Katheterisierung</h3>
<p>Das Legen eines Blasenkatheters erfolgt <strong>streng aseptisch</strong> (Infektionsgefahr der Harnwege!): sterile Handschuhe, sterile Abdeckung, Schleimhautantiseptikum, steriles Gleitmittel, geschlossenes Ableitungssystem. Der Urinbeutel hängt immer <strong>unterhalb des Blasenniveaus</strong>, um Rückfluss zu verhindern.</p>
`
    },
    {
      id: 'genital',
      title: 'Geschlechtsorgane, Schwangerschaft und Früherkennung',
      content: `
<h3>Weibliche Geschlechtsorgane</h3>
<p><strong>Innere:</strong> Eierstöcke (Ovarien), Eileiter (Tuben), Gebärmutter (Uterus) mit Gebärmutterhals (Cervix), Scheide (Vagina). <strong>Äußere:</strong> Vulva mit großen und kleinen Schamlippen, Klitoris.</p>
<h3>Der Menstruationszyklus (ca. 28 Tage)</h3>
<ul>
  <li><strong>Menstruation</strong> (Tag 1–4/5): Abstoßung der Gebärmutterschleimhaut</li>
  <li><strong>Follikelphase:</strong> Östrogen lässt die Schleimhaut aufbauen, Follikel reift</li>
  <li><strong>Eisprung</strong> (Ovulation) um den 14. Tag, ausgelöst durch einen LH-Anstieg</li>
  <li><strong>Lutealphase (Gelbkörperphase):</strong> Progesteron bereitet die Schleimhaut auf die Einnistung vor; ohne Befruchtung fällt der Hormonspiegel und die Blutung setzt ein</li>
</ul>

<h3>Männliche Geschlechtsorgane</h3>
<p>Hoden (Testes: Spermien- und Testosteronbildung), Nebenhoden, Samenleiter, Samenbläschen, <strong>Prostata</strong> (Vorsteherdrüse, umschließt die Harnröhre), Penis.</p>

<h3>Schwangerschaft</h3>
<ul>
  <li><strong>Schwangerschaftstest</strong> weist das Hormon <strong>hCG</strong> im Urin (oder Blut) nach.</li>
  <li><strong>Naegele-Regel</strong> zur Berechnung des Entbindungstermins: erster Tag der letzten Regel <strong>+ 7 Tage − 3 Monate + 1 Jahr</strong> (bei 28-Tage-Zyklus).</li>
  <li>Dauer ca. <strong>40 Wochen</strong> (280 Tage) ab dem ersten Tag der letzten Regel.</li>
  <li>Vorsorgeuntersuchungen nach den <strong>Mutterschafts-Richtlinien</strong>, Dokumentation im <strong>Mutterpass</strong>; u. a. drei Basis-Ultraschalluntersuchungen.</li>
</ul>
<div class="info"><strong>Beispiel Naegele:</strong> Letzte Regel am 10.03.2026 → 17.03. → minus 3 Monate: 17.12. → plus 1 Jahr: <strong>17.12.2026</strong>.</div>

<h3>Krebsfrüherkennung (gesetzlich, Auswahl)</h3>
<ul>
  <li><strong>Gebärmutterhalskrebs:</strong> Frauen 20–34 Jahre jährlich zytologischer Abstrich (Pap); ab 35 Jahren alle 3 Jahre Kombinationstest aus Pap-Abstrich und HPV-Test.</li>
  <li><strong>Brustkrebs:</strong> ab 30 Jahren jährliche Tastuntersuchung; <strong>Mammographie-Screening</strong> alle 2 Jahre für Frauen von 50 bis 75 Jahren. Der G-BA hat 2026 beschlossen, die Untergrenze auf <strong>45 Jahre</strong> zu senken (Start voraussichtlich 2027).</li>
  <li><strong>Prostatakrebs:</strong> Männer ab 45 Jahren jährlich Tastuntersuchung von Genitale und Prostata.</li>
</ul>

<h3>Sexuell übertragbare Infektionen (STI)</h3>
<p>Z. B. Chlamydien (häufigste bakterielle STI, oft symptomlos, Unfruchtbarkeit möglich), Gonorrhö, Syphilis, HPV, Herpes genitalis, HIV, Hepatitis B. Schutz: Kondome, HPV- und Hepatitis-B-Impfung. Frauen bis 25 Jahre haben Anspruch auf ein jährliches Chlamydien-Screening.</p>
`
    }
    ,{
      id: 'verhuetung',
      title: 'Empfängnisverhütung und Familienplanung',
      content: `
<h3>Der Pearl-Index</h3>
<p>Der <strong>Pearl-Index</strong> gibt die Sicherheit einer Verhütungsmethode an: Anzahl ungewollter Schwangerschaften, wenn <strong>100 Frauen ein Jahr lang</strong> mit dieser Methode verhüten. Je <strong>niedriger</strong> der Wert, desto sicherer.</p>
<table>
  <thead><tr><th>Methode</th><th>Prinzip</th><th>Pearl-Index (ca.)</th></tr></thead>
  <tbody>
    <tr><td>Kombinierte Pille</td><td>Östrogen + Gestagen; hemmt den Eisprung</td><td>0,1–0,9</td></tr>
    <tr><td>Hormonspirale</td><td>Gestagen lokal in der Gebärmutter</td><td>0,1–0,2</td></tr>
    <tr><td>Kupferspirale</td><td>Kupferionen hemmen Spermien und Einnistung</td><td>0,3–0,8</td></tr>
    <tr><td>Verhütungsring, -pflaster, Dreimonatsspritze, Implantat</td><td>hormonell</td><td>ca. 0,1–1</td></tr>
    <tr><td>Kondom</td><td>Barriere; <strong>schützt zusätzlich vor STI</strong></td><td>2–12</td></tr>
    <tr><td>Natürliche Familienplanung (symptothermal)</td><td>Temperatur + Zervixschleim beobachten</td><td>0,4–2,3 (bei korrekter Anwendung)</td></tr>
    <tr><td>Sterilisation</td><td>Unterbindung der Eileiter bzw. Samenleiter (Vasektomie)</td><td>sehr niedrig</td></tr>
  </tbody>
</table>
<div class="achtung"><strong>Pille und Wirksamkeit:</strong> Erbrechen oder Durchfall kurz nach der Einnahme sowie bestimmte Medikamente (z. B. manche Antiepileptika, Johanniskraut) können die Wirkung herabsetzen. Rauchen erhöht unter östrogenhaltiger Pille das Thromboserisiko.</div>

<h3>Notfallverhütung („Pille danach")</h3>
<ul>
  <li>Wirkstoffe: <strong>Levonorgestrel</strong> (bis 72 Std.) oder <strong>Ulipristalacetat</strong> (bis 120 Std.) nach dem ungeschützten Verkehr – je früher, desto wirksamer</li>
  <li>Rezeptfrei in der Apotheke erhältlich; für Versicherte bis 22 Jahre auf ärztliches Rezept zulasten der Krankenkasse</li>
  <li>Alternative: Einlage einer Kupferspirale innerhalb von 5 Tagen</li>
</ul>

<h3>Kostenübernahme</h3>
<p>Die GKV übernimmt verschreibungspflichtige Verhütungsmittel bis zum vollendeten <strong>22. Lebensjahr</strong> (ab 18 mit Zuzahlung). Danach zahlen Frauen selbst.</p>

<h3>Unerfüllter Kinderwunsch</h3>
<p>Von Unfruchtbarkeit (Sterilität) spricht man, wenn trotz regelmäßigem ungeschütztem Verkehr nach <strong>einem Jahr</strong> keine Schwangerschaft eintritt. Ursachen liegen etwa gleich häufig bei Frau und Mann. Untersuchungen: Zyklusmonitoring, Hormonstatus, Spermiogramm. Verfahren der künstlichen Befruchtung (z. B. IVF, ICSI) werden unter bestimmten Voraussetzungen von der GKV anteilig bezahlt.</p>

<h3>Schwangerschaftsvorsorge – Aufgaben der MFA</h3>
<ul>
  <li>Gewicht, Blutdruck, Urin (Eiweiß, Zucker, Nitrit, Blut) bei jeder Vorsorge</li>
  <li>Blutentnahmen nach Mutterschafts-Richtlinien (Blutgruppe, Antikörpersuchtest, Röteln-Immunität, Hb, Screening auf Infektionen, Glukosetoleranztest)</li>
  <li>Dokumentation im Mutterpass, Terminplanung (anfangs alle 4 Wochen, ab der 32. SSW alle 2 Wochen)</li>
</ul>
`
    },
    {
      id: 'hormone',
      title: 'Das Hormonsystem im Überblick',
      content: `
<p>Hormone sind Botenstoffe, die von <strong>endokrinen Drüsen</strong> direkt ins Blut abgegeben werden und an entfernten Zielorganen wirken.</p>

<h3>Steuerung und Regelkreis</h3>
<p>Der <strong>Hypothalamus</strong> (Zwischenhirn) steuert die <strong>Hypophyse</strong> (Hirnanhangsdrüse), die wiederum andere Drüsen steuert. Steigt der Hormonspiegel im Blut, wird die Ausschüttung gebremst – <strong>negative Rückkopplung</strong>. So bleiben die Werte im Gleichgewicht.</p>

<table>
  <thead><tr><th>Drüse</th><th>Hormon(e)</th><th>Wirkung</th></tr></thead>
  <tbody>
    <tr><td>Hypophyse</td><td>TSH, ACTH, FSH, LH, Wachstumshormon, Prolaktin, ADH, Oxytocin</td><td>Steuerung anderer Drüsen, Wachstum, Wasserhaushalt (ADH), Wehen und Milchfluss (Oxytocin)</td></tr>
    <tr><td><strong>Schilddrüse</strong></td><td>T3, T4 (jodhaltig), Calcitonin</td><td>Steigern Stoffwechsel, Wärmebildung, Herzfrequenz</td></tr>
    <tr><td>Nebenschilddrüsen</td><td>Parathormon</td><td>Erhöht den Calciumspiegel</td></tr>
    <tr><td><strong>Nebennierenrinde</strong></td><td>Cortisol, Aldosteron</td><td>Stresshormon, Entzündungshemmung, Blutzucker ↑; Natrium- und Wasserhaushalt</td></tr>
    <tr><td>Nebennierenmark</td><td>Adrenalin, Noradrenalin</td><td>Kampf-oder-Flucht-Reaktion: Puls ↑, Blutdruck ↑</td></tr>
    <tr><td>Pankreas</td><td>Insulin, Glukagon</td><td>Blutzucker ↓ bzw. ↑</td></tr>
    <tr><td>Eierstöcke / Hoden</td><td>Östrogen, Progesteron / Testosteron</td><td>Geschlechtsmerkmale, Zyklus, Fruchtbarkeit</td></tr>
  </tbody>
</table>

<h3>Schilddrüsenerkrankungen</h3>
<table>
  <thead><tr><th></th><th>Überfunktion (Hyperthyreose)</th><th>Unterfunktion (Hypothyreose)</th></tr></thead>
  <tbody>
    <tr><td>Symptome</td><td>Unruhe, Herzrasen, Schwitzen, Gewichtsverlust trotz Hunger, Durchfall, Zittern</td><td>Müdigkeit, Frieren, Gewichtszunahme, Verstopfung, trockene Haut, Antriebslosigkeit</td></tr>
    <tr><td>Labor</td><td>TSH ↓, fT3/fT4 ↑</td><td>TSH ↑, fT4 ↓</td></tr>
    <tr><td>Beispiel</td><td>Morbus Basedow</td><td>Hashimoto-Thyreoiditis</td></tr>
  </tbody>
</table>
<p>Eine Vergrößerung der Schilddrüse heißt <strong>Struma</strong> (Kropf), häufig durch Jodmangel. Diagnostik: TSH als Suchtest, Sonografie, ggf. Szintigrafie. L-Thyroxin wird morgens <strong>nüchtern</strong> etwa 30 Minuten vor dem Frühstück eingenommen.</p>
<div class="merke"><strong>Merke:</strong> TSH reagiert gegenläufig: Zu viel Schilddrüsenhormon → Hypophyse drosselt TSH (niedrig). Zu wenig → TSH steigt.</div>
`
    }
  ],
  cards: [
    { q: 'Was ist die kleinste Funktionseinheit der Niere?', a: 'Das Nephron (ca. 1 Million pro Niere).' },
    { q: 'Wie viel Primärharn und Endharn bildet ein Mensch täglich?', a: 'Ca. 180 l Primärharn, ca. 1,5 l Endharn.' },
    { q: 'Welches Hormon der Niere fördert die Blutbildung?', a: 'Erythropoetin (EPO).' },
    { q: 'Warum bekommen Frauen häufiger Blasenentzündungen?', a: 'Die Harnröhre ist kurz (3–5 cm) und liegt nahe am Darmausgang – Bakterien steigen leichter auf.' },
    { q: 'Wie wird Mittelstrahlurin gewonnen?', a: 'Genitalbereich reinigen, erste Portion verwerfen, mittlere Portion auffangen, Rest verwerfen.' },
    { q: 'Was zeigt ein positiver Nitrit-Test an?', a: 'Bakterien im Urin, die Nitrat zu Nitrit umwandeln (z. B. E. coli) – Hinweis auf Harnwegsinfekt.' },
    { q: 'Innerhalb welcher Zeit sollte Urin untersucht werden?', a: 'Innerhalb von 2 Stunden, sonst kühl lagern (2–8 °C).' },
    { q: 'Was bedeutet Oligurie / Anurie?', a: 'Oligurie: < 500 ml Urin/Tag. Anurie: < 100 ml Urin/Tag.' },
    { q: 'Was bedeutet Pollakisurie?', a: 'Häufiges Wasserlassen kleiner Mengen.' },
    { q: 'Welches Hormon weist der Schwangerschaftstest nach?', a: 'hCG (humanes Choriongonadotropin).' },
    { q: 'Wie lautet die Naegele-Regel?', a: '1. Tag der letzten Regel + 7 Tage − 3 Monate + 1 Jahr.' },
    { q: 'Für wen gibt es das Mammographie-Screening?', a: 'Frauen von 50 bis 75 Jahren, alle 2 Jahre.' },
    { q: 'Was ist eine BPH?', a: 'Benigne Prostatahyperplasie – gutartige Prostatavergrößerung.' },
    { q: 'Wo hängt der Urinbeutel bei einem Dauerkatheter?', a: 'Immer unterhalb des Blasenniveaus (Rückfluss vermeiden).' }
    ,{ q: 'Was gibt der Pearl-Index an?', a: 'Anzahl ungewollter Schwangerschaften bei 100 Frauen, die ein Jahr lang mit einer Methode verhüten. Niedriger = sicherer.' }
    ,{ q: 'Welches Verhütungsmittel schützt auch vor sexuell übertragbaren Infektionen?', a: 'Das Kondom.' }
    ,{ q: 'Bis wann kann die „Pille danach" eingenommen werden?', a: 'Levonorgestrel bis 72 Std., Ulipristalacetat bis 120 Std. – je früher, desto besser.' }
    ,{ q: 'Bis zu welchem Alter zahlt die GKV verschreibungspflichtige Verhütungsmittel?', a: 'Bis zum vollendeten 22. Lebensjahr.' }
    ,{ q: 'Was ist negative Rückkopplung?', a: 'Steigt der Hormonspiegel, wird die weitere Ausschüttung gebremst – Regelkreis hält Werte im Gleichgewicht.' }
    ,{ q: 'Welche Hormone bildet die Schilddrüse?', a: 'T3 und T4 (jodhaltig) sowie Calcitonin.' }
    ,{ q: 'Typische Symptome einer Hypothyreose?', a: 'Müdigkeit, Frieren, Gewichtszunahme, Verstopfung, trockene Haut.' }
    ,{ q: 'Wie ist der TSH-Wert bei Schilddrüsenüberfunktion?', a: 'Erniedrigt.' }
  ],
  quiz: [
    {
      q: 'Welche Aussage zur Harnbildung ist richtig?',
      options: ['Pro Tag entstehen ca. 1,5 l Primärharn', 'Im Glomerulus wird das Blut gefiltert', 'Eiweiße gelangen normalerweise in großer Menge in den Harn', 'Glukose wird normalerweise ausgeschieden'],
      correct: 1,
      explanation: 'Im Glomerulus wird das Blut gefiltert (ca. 180 l Primärharn/Tag). Eiweiße werden zurückgehalten, Glukose vollständig rückresorbiert.'
    },
    {
      q: 'Welche Teststreifenbefunde sprechen am ehesten für einen Harnwegsinfekt? (2 Antworten)',
      options: ['Leukozyten positiv', 'Nitrit positiv', 'Glukose positiv', 'Ketonkörper positiv'],
      correct: [0, 1],
      explanation: 'Leukozyten (Entzündung) und Nitrit (Bakterien) sind typische Hinweise auf einen Harnwegsinfekt.'
    },
    {
      q: 'Ein Patient gibt um 7 Uhr eine Urinprobe ab, die Untersuchung ist erst um 12 Uhr möglich. Was ist richtig?',
      options: ['Probe bei Raumtemperatur stehen lassen', 'Probe im Brutschrank lagern', 'Probe im Kühlschrank bei 2–8 °C lagern', 'Probe verwerfen und am nächsten Tag neu abgeben lassen'],
      correct: 2,
      explanation: 'Wenn die Untersuchung nicht innerhalb von 2 Stunden möglich ist, wird die Probe gekühlt gelagert.'
    },
    {
      q: 'Was bedeutet „Nykturie"?',
      options: ['Schmerzhaftes Wasserlassen', 'Nächtliches Wasserlassen', 'Fehlende Urinproduktion', 'Blut im Urin'],
      correct: 1,
      explanation: 'Nykturie = nächtliches Wasserlassen, z. B. bei Herzinsuffizienz oder Prostatavergrößerung.'
    },
    {
      q: 'Welche Symptome passen zu einer Nierenkolik?',
      options: ['Dumpfer Dauerschmerz in der Brust', 'Wellenförmige, sehr starke Flankenschmerzen mit Ausstrahlung in die Leiste', 'Juckreiz an den Beinen', 'Schmerzen in der Schulter beim Heben'],
      correct: 1,
      explanation: 'Typisch sind kolikartige Schmerzen in der Flanke mit Ausstrahlung in Leiste/Genitale, oft mit Hämaturie und motorischer Unruhe.'
    },
    {
      q: 'Erster Tag der letzten Regel: 01.06.2026. Wann ist der errechnete Entbindungstermin?',
      options: ['08.03.2027', '01.03.2027', '08.09.2026', '24.02.2027'],
      correct: 0,
      explanation: '01.06. + 7 Tage = 08.06. − 3 Monate = 08.03. + 1 Jahr → 08.03.2027.'
    },
    {
      q: 'Welche Untersuchung zur Krebsfrüherkennung erhalten Frauen ab 35 Jahren alle 3 Jahre?',
      options: ['Mammographie', 'Kombinationstest aus Pap-Abstrich und HPV-Test', 'Koloskopie', 'Hautkrebs-Screening'],
      correct: 1,
      explanation: 'Ab 35 Jahren wird alle drei Jahre ein Ko-Test (Zytologie + HPV) angeboten.'
    },
    {
      q: 'Welcher Laborwert ist besonders geeignet, um die Nierenfunktion abzuschätzen?',
      options: ['Bilirubin', 'Kreatinin bzw. eGFR', 'Cholesterin', 'Hämoglobin'],
      correct: 1,
      explanation: 'Kreatinin und die daraus berechnete eGFR sind die wichtigsten Nierenfunktionswerte.'
    },
    {
      q: 'Was ist beim Legen eines Blasenkatheters besonders wichtig?',
      options: ['Unsteriles Gleitgel verwenden', 'Streng aseptisches Vorgehen', 'Der Beutel muss oberhalb der Blase hängen', 'Der Katheter wird mit bloßen Händen eingeführt'],
      correct: 1,
      explanation: 'Katheter-assoziierte Harnwegsinfekte sind häufig – deshalb streng aseptisch arbeiten.'
    }
    ,{
      q: 'Methode A hat einen Pearl-Index von 0,3, Methode B von 8. Was ist richtig?',
      options: ['Methode B ist sicherer', 'Methode A ist sicherer', 'Beide sind gleich sicher', 'Der Pearl-Index sagt nichts über die Sicherheit aus'],
      correct: 1,
      explanation: 'Je niedriger der Pearl-Index, desto weniger ungewollte Schwangerschaften – also desto sicherer.'
    }
    ,{
      q: 'Welche Faktoren können die Wirkung der Pille herabsetzen? (2 Antworten)',
      options: ['Erbrechen kurz nach der Einnahme', 'Einnahme mit Wasser', 'Johanniskraut-Präparate', 'Regelmäßige Einnahme zur gleichen Zeit'],
      correct: [0, 2],
      explanation: 'Erbrechen/Durchfall und bestimmte Wechselwirkungen (z. B. Johanniskraut, manche Antiepileptika) können den Schutz aufheben.'
    }
    ,{
      q: 'Eine Patientin klagt über Herzrasen, Schwitzen, Zittern und Gewichtsverlust. Welcher Laborbefund passt?',
      options: ['TSH erhöht, fT4 erniedrigt', 'TSH erniedrigt, fT4 erhöht', 'TSH und fT4 normal', 'Nur Blutzucker erhöht'],
      correct: 1,
      explanation: 'Die Symptome passen zu einer Hyperthyreose: Zu viel Schilddrüsenhormon, die Hypophyse drosselt TSH.'
    }
    ,{
      q: 'Welches Hormon wird im Nebennierenmark gebildet?',
      options: ['Cortisol', 'Aldosteron', 'Adrenalin', 'Insulin'],
      correct: 2,
      explanation: 'Das Nebennierenmark bildet Adrenalin und Noradrenalin; die Rinde Cortisol und Aldosteron.'
    }
    ,{
      q: 'Wie wird L-Thyroxin richtig eingenommen?',
      options: ['Abends zum Essen', 'Morgens nüchtern ca. 30 Minuten vor dem Frühstück', 'Mit Milch zum Mittagessen', 'Nur bei Beschwerden'],
      correct: 1,
      explanation: 'Nüchtern eingenommen wird L-Thyroxin am besten aufgenommen.'
    }
  ]
});
