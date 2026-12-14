window.MFA = window.MFA || { lernfelder: [], glossary: [] };
window.MFA.lernfelder.push({
  id: 'lf10',
  nr: 10,
  title: 'Patienten bei kleinen chirurgischen Behandlungen begleiten und Wunden versorgen',
  short: 'Kleine Chirurgie & Wunden',
  color: '#be185d',
  summary: 'Haut, Wundarten und Wundheilung, Wundversorgung und Verbände, Tetanusschutz, Instrumente, Vorbereitung kleiner Eingriffe und Verbrennungen.',
  lessons: [
    {
      id: 'haut-wunden',
      title: 'Haut, Wundarten und Wundheilung',
      content: `
<h3>Aufbau der Haut</h3>
<ol>
  <li><strong>Oberhaut (Epidermis)</strong> – mehrschichtiges verhorntes Plattenepithel, ohne Blutgefäße, ständige Erneuerung</li>
  <li><strong>Lederhaut (Dermis/Corium)</strong> – Bindegewebe mit Blut- und Lymphgefäßen, Nerven, Haarwurzeln, Schweiß- und Talgdrüsen</li>
  <li><strong>Unterhaut (Subcutis)</strong> – Fettgewebe: Wärmeschutz, Energiespeicher, Polster</li>
</ol>
<p>Aufgaben: Schutz, Temperaturregulation, Sinnesorgan, Ausscheidung (Schweiß), Vitamin-D-Bildung.</p>
<figure class="fig"><svg role="img" aria-label="Querschnitt der Haut mit Oberhaut, Lederhaut und Unterhaut" viewBox="0 0 600 310">
<rect x="40" y="196" width="330" height="90" class="k-amber"/>
<rect x="40" y="86" width="330" height="110" class="k-pink"/>
<path d="M40 56 Q60 48 80 56 T120 56 T160 56 T200 56 T240 56 T280 56 T320 56 T360 56 L370 56 L370 86 Q350 94 330 86 T290 86 T250 86 T210 86 T170 86 T130 86 T90 86 T50 86 L40 86 Z" class="k-orange"/>
<g class="fatc"><circle cx="70" cy="226" r="16"/><circle cx="104" cy="250" r="15"/><circle cx="66" cy="264" r="13"/><circle cx="150" cy="232" r="17"/><circle cx="190" cy="262" r="15"/><circle cx="226" cy="228" r="14"/><circle cx="300" cy="240" r="17"/><circle cx="338" cy="266" r="13"/><circle cx="342" cy="220" r="12"/><circle cx="262" cy="268" r="12"/></g>
<path d="M40 182 Q120 172 200 184 T370 180" class="ar"/>
<path d="M40 191 Q120 181 200 193 T370 189" class="ab"/>
<path d="M214 184 C 212 132 228 122 232 102 C 236 122 248 132 246 186" class="ar thin"/>
<ellipse cx="122" cy="160" rx="11" ry="16" class="k-bone"/>
<line x1="122" y1="156" x2="96" y2="18" class="hair"/>
<ellipse cx="142" cy="120" rx="10" ry="15" class="k-yellow"/>
<path d="M296 170 q-13 -6 0 -12 q13 -6 0 -12 q-13 -6 0 -12" class="duct"/>
<path d="M296 134 C 290 112 302 86 298 58" class="duct"/>
<text x="96" y="14" class="t xs b c">Haar</text>
<text x="156" y="124" class="t xs">Talgdrüse</text>
<text x="310" y="146" class="t xs">Schweiß-</text><text x="310" y="158" class="t xs">drüse</text>
<text x="48" y="174" class="t xs">Blutgefäße</text>
<line x1="380" y1="56" x2="380" y2="86" class="brk"/><text x="392" y="66" class="t s b">Oberhaut (Epidermis)</text><text x="392" y="82" class="t xs m">verhornt, ohne Blutgefäße</text>
<line x1="380" y1="90" x2="380" y2="194" class="brk"/><text x="392" y="132" class="t s b">Lederhaut (Dermis)</text><text x="392" y="148" class="t xs m">Gefäße, Nerven, Drüsen,</text><text x="392" y="162" class="t xs m">Haarwurzeln</text>
<line x1="380" y1="198" x2="380" y2="286" class="brk"/><text x="392" y="236" class="t s b">Unterhaut (Subcutis)</text><text x="392" y="252" class="t xs m">Fettgewebe: Wärme, Polster,</text><text x="392" y="266" class="t xs m">Energiespeicher</text>
</svg><figcaption>Die drei Hautschichten. Je tiefer eine Wunde reicht, desto mehr Strukturen (Gefäße, Nerven, Drüsen) sind betroffen.</figcaption></figure>

<h3>Wundarten</h3>
<table>
  <thead><tr><th>Wunde</th><th>Kennzeichen</th></tr></thead>
  <tbody>
    <tr><td>Schnittwunde</td><td>glatte Wundränder, blutet stark, heilt gut</td></tr>
    <tr><td>Stichwunde</td><td>kleine Öffnung, aber tief – Gefahr verletzter tiefer Strukturen und Infektion</td></tr>
    <tr><td>Platzwunde</td><td>durch stumpfe Gewalt über Knochen (z. B. Kopf), unregelmäßige Ränder</td></tr>
    <tr><td>Risswunde</td><td>zerfetzte Wundränder</td></tr>
    <tr><td>Schürfwunde</td><td>oberflächlich, oft verschmutzt, schmerzhaft</td></tr>
    <tr><td>Bisswunde</td><td>hohe Infektionsgefahr (Mundflora), wird meist <strong>offen</strong> behandelt; Tollwutgefahr bedenken</td></tr>
    <tr><td>Quetschwunde</td><td>Gewebe zerstört, Schwellung</td></tr>
    <tr><td>Thermische/chemische Wunden</td><td>Verbrennung, Erfrierung, Verätzung</td></tr>
  </tbody>
</table>

<h3>Phasen der Wundheilung</h3>
<ol>
  <li><strong>Exsudationsphase (Entzündungsphase)</strong> – ca. 1.–3. Tag: Blutstillung, Entzündungsreaktion, Wundreinigung durch Abwehrzellen</li>
  <li><strong>Proliferationsphase (Granulationsphase)</strong> – ca. 2.–14. Tag: Bildung von <strong>Granulationsgewebe</strong> (neue Gefäße, Bindegewebe), Wunde füllt sich</li>
  <li><strong>Reparationsphase (Epithelisierung)</strong> – ab ca. 6.–10. Tag bis Wochen: Epithel wächst vom Rand ein, Narbe reift</li>
</ol>
<figure class="fig"><svg role="img" aria-label="Zeitstrahl der drei Wundheilungsphasen" viewBox="0 0 620 190"><defs><marker id="whp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="fk"/></marker></defs>
<rect x="40" y="22" width="80" height="34" rx="8" class="k-red"/><text x="47" y="44" class="t s b">Exsudation</text><text x="130" y="44" class="t xs m">Blutstillung, Entzündung, Reinigung</text>
<rect x="93" y="66" width="318" height="34" rx="8" class="k-orange"/><text x="103" y="88" class="t s b">Proliferation</text><text x="196" y="88" class="t xs">Granulationsgewebe füllt die Wunde</text>
<rect x="199" y="110" width="381" height="34" rx="8" class="k-green"/><text x="209" y="132" class="t s b">Reparation</text><text x="297" y="132" class="t xs">Epithel wächst ein, Narbe reift</text>
<line x1="580" y1="127" x2="612" y2="127" class="arw" marker-end="url(#whp)"/>
<line x1="40" y1="160" x2="600" y2="160" class="ln"/>
<g class="t xs m c"><text x="40" y="180">Tag 0</text><text x="120" y="180">3</text><text x="226" y="180">7</text><text x="411" y="180">14</text><text x="596" y="180">21</text></g>
<g class="ln"><line x1="40" y1="156" x2="40" y2="164"/><line x1="120" y1="156" x2="120" y2="164"/><line x1="226" y1="156" x2="226" y2="164"/><line x1="411" y1="156" x2="411" y2="164"/><line x1="596" y1="156" x2="596" y2="164"/></g>
</svg><figcaption>Die Phasen der Wundheilung gehen fließend ineinander über (Richtwerte bei primärer Wundheilung).</figcaption></figure>

<h3>Primäre und sekundäre Wundheilung</h3>
<ul>
  <li><strong>Primäre Wundheilung (p. p. – per primam intentionem):</strong> glatte, saubere Wundränder liegen aneinander (z. B. genähte Schnittwunde) → schnelle Heilung, feine Narbe.</li>
  <li><strong>Sekundäre Wundheilung (p. s. – per secundam intentionem):</strong> klaffende, infizierte oder stark verschmutzte Wunden heilen von unten über Granulationsgewebe zu → langsamer, breitere Narbe.</li>
</ul>

<h3>Störfaktoren der Wundheilung</h3>
<p>Infektion, Durchblutungsstörungen, Diabetes mellitus, hohes Alter, Mangelernährung, Rauchen, Kortison, Immunschwäche, mechanische Belastung.</p>

<div class="merke"><strong>Kardinalsymptome der Entzündung:</strong> Rubor (Rötung), Calor (Überwärmung), Dolor (Schmerz), Tumor (Schwellung), Functio laesa (gestörte Funktion).</div>
`
    },
    {
      id: 'versorgung',
      title: 'Wundversorgung, Verbände und Tetanusschutz',
      content: `
<h3>Grundsätze der Wundversorgung</h3>
<ul>
  <li>Eigenschutz: Handschuhe, ggf. Schutzbrille</li>
  <li>Blutung stillen (Druckverband, Hochlagern)</li>
  <li>Wunde inspizieren, reinigen und desinfizieren (Wundantiseptikum)</li>
  <li><strong>Primärer Wundverschluss</strong> klassisch innerhalb von ca. 6 Stunden (Friedrich'sche Regel), im Gesicht auch später; bei Bisswunden und stark verschmutzten Wunden zurückhaltend</li>
  <li>Möglichkeiten: Naht, Klammern, Wundkleber, Klammerpflaster (Steri-Strips)</li>
  <li><strong>Tetanusschutz</strong> prüfen</li>
</ul>

<h3>Tetanusprophylaxe im Verletzungsfall</h3>
<p>Tetanus (Wundstarrkrampf) wird durch Sporen von <em>Clostridium tetani</em> aus Erde und Staub verursacht. Jede Verletzung kann eine Eintrittspforte sein.</p>
<table>
  <thead><tr><th>Impfstatus</th><th>Saubere, geringfügige Wunde</th><th>Alle anderen Wunden (tief, verschmutzt, Biss …)</th></tr></thead>
  <tbody>
    <tr><td>Unbekannt oder weniger als 3 Impfungen</td><td>Impfung (Td/Tdap)</td><td>Impfung <strong>+ Tetanus-Immunglobulin</strong></td></tr>
    <tr><td>3 oder mehr Impfungen</td><td>Impfung, wenn letzte Dosis <strong>&gt; 10 Jahre</strong> her</td><td>Impfung, wenn letzte Dosis <strong>&gt; 5 Jahre</strong> her</td></tr>
  </tbody>
</table>
<p>Regulär wird die Tetanusimpfung bei Erwachsenen <strong>alle 10 Jahre</strong> aufgefrischt (kombiniert mit Diphtherie, einmalig auch mit Pertussis).</p>

<h3>Moderne Wundversorgung</h3>
<p>Chronische Wunden (z. B. Ulcus cruris, Dekubitus, diabetisches Fußsyndrom) heilen besser im <strong>feuchten Wundmilieu</strong>: Hydrokolloide, Hydrogele, Alginate, Schaumverbände. Verbandwechsel unter aseptischen Bedingungen, Wunddokumentation (Größe, Wundgrund, Exsudat, Wundrand, Foto).</p>

<h3>Verbandlehre</h3>
<ul>
  <li><strong>Wundauflage</strong> – steril, saugfähig, nicht verklebend</li>
  <li><strong>Fixierung</strong> – Pflaster, Mullbinde, Schlauchverband</li>
  <li><strong>Polsterung</strong> – schützt vor Druck</li>
</ul>
<p>Verbandarten: Schutzverband, Druckverband, Stützverband, Kompressionsverband (immer von distal nach proximal wickeln), Ruhigstellungsverband (Gips, Schiene). Bindengänge: Kreisgang, Schraubengang, Achtergang (Kornährenverband), Umschlaggang.</p>
<div class="achtung"><strong>Durchblutung kontrollieren!</strong> Nach jedem Verband an Fingern bzw. Zehen prüfen: Farbe, Temperatur, Gefühl, Beweglichkeit. Patienten auf Warnzeichen hinweisen (Kribbeln, Taubheit, Blaufärbung, starke Schmerzen).</div>

<h3>Fäden ziehen (Richtwerte)</h3>
<table>
  <thead><tr><th>Körperregion</th><th>Tage</th></tr></thead>
  <tbody>
    <tr><td>Gesicht, Hals</td><td>ca. 4–6</td></tr>
    <tr><td>Kopfhaut</td><td>ca. 7–10</td></tr>
    <tr><td>Rumpf, Arme</td><td>ca. 10–12</td></tr>
    <tr><td>Beine, Füße, über Gelenken, Rücken</td><td>ca. 12–14</td></tr>
  </tbody>
</table>
`
    },
    {
      id: 'eingriffe',
      title: 'Kleine Eingriffe und Instrumente',
      content: `
<h3>Vorbereitung eines kleinen chirurgischen Eingriffs</h3>
<ol>
  <li>Patienten identifizieren, <strong>Aufklärung und schriftliche Einwilligung</strong> (durch Arzt) prüfen</li>
  <li>Allergien (Lokalanästhetika, Pflaster, Latex, Desinfektionsmittel), Gerinnungshemmer, Vorerkrankungen erfragen</li>
  <li>Raum vorbereiten: Flächen desinfiziert, gute Beleuchtung, Abwurf bereit</li>
  <li>Instrumente und Material steril bereitstellen</li>
  <li>Patient lagern, Operationsgebiet freilegen, ggf. Haare kürzen (Clipper statt Rasur)</li>
  <li>Hautantiseptik, Einwirkzeit einhalten, steril abdecken</li>
</ol>

<h3>Grundregeln des sterilen Arbeitens</h3>
<ul>
  <li>Steril bleibt steril nur, wenn es nur mit Sterilem in Berührung kommt.</li>
  <li>Sterilgut vor dem Öffnen prüfen: Verpackung unbeschädigt, trocken, Verfallsdatum, Indikator.</li>
  <li>Peel-Verpackungen so öffnen, dass der Inhalt nicht den unsterilen Rand berührt.</li>
  <li>Nicht über sterile Flächen greifen, nicht sprechen/husten über dem sterilen Feld.</li>
  <li><strong>Im Zweifel gilt etwas als unsteril!</strong></li>
</ul>

<h3>Wichtige Instrumente</h3>
<table>
  <thead><tr><th>Instrument</th><th>Verwendung</th></tr></thead>
  <tbody>
    <tr><td>Skalpell</td><td>Schneiden (Einmalskalpell oder Griff mit Klinge)</td></tr>
    <tr><td><strong>Anatomische Pinzette</strong></td><td>geriffelte Spitzen – für empfindliches Gewebe, Tupfer, Gefäße</td></tr>
    <tr><td><strong>Chirurgische Pinzette</strong></td><td>mit Zähnchen (Hakenspitzen) – fest greifen, z. B. Haut beim Nähen</td></tr>
    <tr><td>Schere</td><td>gerade/gebogen, spitz/stumpf – Präparier-, Faden-, Verbandschere</td></tr>
    <tr><td><strong>Nadelhalter</strong></td><td>Halten der Nadel beim Nähen</td></tr>
    <tr><td>Klemme</td><td>Gefäße abklemmen (z. B. Péan-, Kocher-Klemme)</td></tr>
    <tr><td>Wundhaken</td><td>Wundränder auseinanderhalten</td></tr>
    <tr><td>Scharfer Löffel</td><td>Ausschaben (Kürettage)</td></tr>
    <tr><td>Knopfsonde</td><td>Austasten von Wundgängen</td></tr>
  </tbody>
</table>

<h3>Nahtmaterial</h3>
<p><strong>Resorbierbar</strong> (wird vom Körper abgebaut – innere Nähte) und <strong>nicht resorbierbar</strong> (muss entfernt werden – Hautnähte). Fadenstärke nach USP-Angabe: je mehr Nullen, desto dünner (6-0 ist dünner als 3-0; dünne Fäden z. B. im Gesicht).</p>

<h3>Lokalanästhesie</h3>
<p>Arten: Oberflächenanästhesie (Spray, Gel), Infiltrationsanästhesie (Umspritzung), Leitungsanästhesie (z. B. <strong>Oberst-Leitungsanästhesie</strong> am Finger). Häufige Wirkstoffe: Lidocain, Mepivacain. Nach dem Eingriff: Präparate ggf. zur <strong>Histologie</strong> einsenden (beschriften, Formalin), Dokumentation, Nachsorgehinweise geben.</p>
`
    },
    {
      id: 'verbrennungen',
      title: 'Verbrennungen und thermische Schäden',
      content: `
<h3>Verbrennungsgrade</h3>
<table>
  <thead><tr><th>Grad</th><th>Betroffene Schicht</th><th>Kennzeichen</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>Epidermis</td><td>Rötung, Schmerz, Schwellung (z. B. Sonnenbrand); heilt folgenlos</td></tr>
    <tr><td>2a</td><td>Epidermis und obere Dermis</td><td>Blasen, starker Schmerz, rosiger Wundgrund; heilt meist ohne Narbe</td></tr>
    <tr><td>2b</td><td>tiefe Dermis</td><td>Blasen, blasser Wundgrund, weniger Schmerz; Narbenbildung</td></tr>
    <tr><td>3</td><td>gesamte Haut</td><td>weiß-graue, lederartige Haut, <strong>schmerzlos</strong> (Nerven zerstört); Hauttransplantation nötig</td></tr>
    <tr><td>4</td><td>tiefere Strukturen</td><td>Verkohlung von Muskeln, Sehnen, Knochen</td></tr>
  </tbody>
</table>

<h3>Ausdehnung: Neunerregel nach Wallace (Erwachsene)</h3>
<ul>
  <li>Kopf und Hals: 9 %</li>
  <li>jeder Arm: 9 %</li>
  <li>Rumpf vorn: 18 %, Rumpf hinten: 18 %</li>
  <li>jedes Bein: 18 %</li>
  <li>Genitalbereich: 1 %</li>
</ul>
<p>Faustregel für kleine Flächen: Die <strong>Handfläche des Patienten</strong> (inkl. Finger) entspricht etwa <strong>1 %</strong> der Körperoberfläche. Bei Kindern ist der Kopf verhältnismäßig größer.</p>

<figure class="fig"><svg role="img" aria-label="Neunerregel zur Abschätzung der verbrannten Körperoberfläche" viewBox="0 0 420 450">
<circle cx="210" cy="48" r="32" class="bz"/><text x="210" y="53" class="t c b">9 %</text>
<rect x="160" y="88" width="100" height="152" rx="14" class="bz"/><text x="210" y="160" class="t c b">18 %</text><text x="210" y="178" class="t c xs m">Rumpf vorn</text>
<rect x="112" y="92" width="42" height="160" rx="14" class="bz"/><text x="133" y="176" class="t c s b">9 %</text>
<rect x="266" y="92" width="42" height="160" rx="14" class="bz"/><text x="287" y="176" class="t c s b">9 %</text>
<rect x="162" y="246" width="46" height="190" rx="14" class="bz"/><text x="185" y="346" class="t c s b">18 %</text>
<rect x="212" y="246" width="46" height="190" rx="14" class="bz"/><text x="235" y="346" class="t c s b">18 %</text>
<circle cx="210" cy="250" r="7" class="bz2"/><line x1="217" y1="252" x2="318" y2="290" class="lead"/><text x="322" y="294" class="t s b">1 % Genitale</text>
<text x="300" y="56" class="t s">Kopf und Hals</text>
<text x="322" y="150" class="t s">je Arm</text>
<text x="322" y="374" class="t s">je Bein</text>
<text x="16" y="120" class="t s b">Rückseite:</text><text x="16" y="138" class="t s">Rumpf hinten</text><text x="16" y="156" class="t s b">18 %</text>
<text x="16" y="410" class="t xs m">Handfläche des</text><text x="16" y="426" class="t xs m">Patienten ≈ 1 %</text>
</svg><figcaption>Neunerregel nach Wallace (Erwachsene): 9 + 2 × 9 + 18 + 18 + 2 × 18 + 1 = 100 %. Bei Kindern ist der Kopf anteilig größer.</figcaption></figure>

<h3>Erste Hilfe bei Verbrennungen</h3>
<ul>
  <li>Brennende Kleidung löschen, Hitzequelle entfernen; festklebende Kleidung <strong>nicht</strong> abreißen</li>
  <li>Kleine Verbrennungen mit handwarmem Wasser (ca. 20 °C) kurz kühlen – <strong>kein Eiswasser</strong>, bei großflächigen Verbrennungen nicht kühlen (Unterkühlung!)</li>
  <li>Keimfrei abdecken (Metalline-Folie), keine Hausmittel (Mehl, Öl, Zahnpasta)</li>
  <li>Blasen nicht öffnen</li>
  <li>Großflächige Verbrennungen, Gesicht, Hände, Genitalbereich, Kinder → Notruf / Klinik; Schockgefahr!</li>
</ul>
`
    }
    ,{
      id: 'chronische-wunden',
      title: 'Chronische Wunden und Wunddokumentation',
      content: `
<p>Eine Wunde gilt als <strong>chronisch</strong>, wenn sie nach etwa <strong>8 Wochen</strong> trotz Behandlung nicht abgeheilt ist. Fast immer liegt eine Grunderkrankung vor, die mitbehandelt werden muss.</p>

<h3>Die häufigsten chronischen Wunden</h3>
<table>
  <thead><tr><th>Wunde</th><th>Ursache / Lage</th><th>Wichtig</th></tr></thead>
  <tbody>
    <tr><td><strong>Ulcus cruris venosum</strong></td><td>Chronische Venenschwäche; meist oberhalb des <strong>Innenknöchels</strong></td><td><strong>Kompressionstherapie</strong> ist die Basis</td></tr>
    <tr><td><strong>Ulcus cruris arteriosum</strong></td><td>pAVK (Durchblutungsstörung); an Zehen, Ferse, Schienbein</td><td>Sehr schmerzhaft; <strong>keine Kompression</strong>! Durchblutung verbessern</td></tr>
    <tr><td><strong>Diabetisches Fußsyndrom</strong></td><td>Neuropathie und/oder Durchblutungsstörung; oft Fußsohle, Zehen</td><td>Druckentlastung, tägliche Fußkontrolle, Blutzuckereinstellung</td></tr>
    <tr><td><strong>Dekubitus</strong></td><td>Druckgeschwür durch anhaltenden Druck; Kreuzbein, Fersen, Hüfte</td><td>Druckentlastung (Lagerung), Prophylaxe</td></tr>
  </tbody>
</table>

<h3>Dekubitus-Kategorien (EPUAP)</h3>
<ol>
  <li><strong>Kategorie 1:</strong> nicht wegdrückbare Rötung bei intakter Haut (Fingertest: Rötung bleibt bestehen)</li>
  <li><strong>Kategorie 2:</strong> Teilverlust der Haut, Blase oder flache offene Wunde</li>
  <li><strong>Kategorie 3:</strong> Verlust aller Hautschichten, Fettgewebe sichtbar</li>
  <li><strong>Kategorie 4:</strong> Freiliegende Knochen, Sehnen oder Muskeln</li>
</ol>
<p>Risikoeinschätzung z. B. mit der <strong>Braden-Skala</strong>. Prophylaxe: regelmäßiges Umlagern, druckentlastende Matratzen, Hautpflege, ausreichende Ernährung und Flüssigkeit, Mobilisation.</p>

<h3>Phasengerechte Wundversorgung</h3>
<ul>
  <li><strong>Wundreinigung (Débridement):</strong> Entfernung von Belägen, Nekrosen und Fremdkörpern – mechanisch, chirurgisch (Arzt) oder mit Spüllösungen</li>
  <li><strong>Feuchte Wundbehandlung</strong> mit modernen Wundauflagen (Hydrokolloid, Hydrogel, Alginat, Schaumstoff), ausgewählt nach Exsudatmenge</li>
  <li>Wundumgebung schützen (Hautschutz gegen Mazeration)</li>
  <li>Infektionszeichen erkennen: Rötung, Schwellung, Wärme, Schmerz, Geruch, eitriges Exsudat, Fieber</li>
</ul>

<h3>Wunddokumentation</h3>
<p>Bei jedem Verbandwechsel bzw. in festen Abständen dokumentieren:</p>
<ul>
  <li>Lokalisation, Wundart, Entstehungsdatum</li>
  <li><strong>Größe</strong> (Länge × Breite × Tiefe in cm), Unterminierungen</li>
  <li><strong>Wundgrund</strong>: Granulation (rot), Fibrinbelag (gelb), Nekrose (schwarz)</li>
  <li>Exsudat (Menge, Farbe, Geruch), Wundrand und -umgebung</li>
  <li>Schmerz, verwendete Materialien, nächster Verbandwechsel</li>
  <li><strong>Fotodokumentation</strong> (mit Maßband, Einwilligung des Patienten)</li>
</ul>
<div class="merke"><strong>Verbandwechsel:</strong> Hygienische Händedesinfektion, Einmalhandschuhe zum Entfernen des alten Verbands, erneute Händedesinfektion, steriles Material bzw. sterile Handschuhe oder Non-Touch-Technik für die Wundversorgung.</div>
`
    },
    {
      id: 'hauterkrankungen',
      title: 'Häufige Hauterkrankungen',
      content: `
<h3>Fachbegriffe der Hautveränderungen (Effloreszenzen)</h3>
<ul>
  <li><strong>Makula</strong> – Fleck (Farbveränderung, nicht tastbar)</li>
  <li><strong>Papel</strong> – Knötchen (tastbar, &lt; 1 cm)</li>
  <li><strong>Vesikel</strong> – Bläschen; <strong>Bulla</strong> – Blase</li>
  <li><strong>Pustel</strong> – eitergefülltes Bläschen</li>
  <li><strong>Quaddel (Urtika)</strong> – flüchtige Schwellung, z. B. bei Nesselsucht</li>
  <li><strong>Schuppe, Kruste, Erosion</strong> (oberflächlicher Substanzdefekt), <strong>Ulkus</strong> (tiefes Geschwür)</li>
</ul>

<h3>Erkrankungen im Überblick</h3>
<table>
  <thead><tr><th>Erkrankung</th><th>Kennzeichen</th></tr></thead>
  <tbody>
    <tr><td><strong>Atopische Dermatitis</strong> (Neurodermitis)</td><td>Chronisch-entzündlich, starker Juckreiz, trockene Haut, oft in Ellen- und Kniebeugen; Basispflege, Kortisoncremes im Schub</td></tr>
    <tr><td><strong>Psoriasis</strong> (Schuppenflechte)</td><td>Scharf begrenzte, gerötete Herde mit silbrigen Schuppen an Ellenbogen, Knien, Kopfhaut; nicht ansteckend</td></tr>
    <tr><td><strong>Kontaktekzem</strong></td><td>Allergische Reaktion an der Kontaktstelle, z. B. Nickel, Duftstoffe; Testung mit Epikutantest</td></tr>
    <tr><td><strong>Urtikaria</strong></td><td>Juckende Quaddeln, z. B. durch Allergie oder Infekt</td></tr>
    <tr><td><strong>Akne</strong></td><td>Mitesser, Papeln, Pusteln, v. a. in der Pubertät</td></tr>
    <tr><td><strong>Mykosen</strong></td><td>Pilzinfektionen, z. B. Fußpilz, Nagelpilz, Soor</td></tr>
    <tr><td><strong>Herpes zoster</strong> (Gürtelrose)</td><td>Reaktivierung des Windpockenvirus; schmerzhafte Bläschen in einem Hautsegment, meist einseitig</td></tr>
    <tr><td><strong>Impetigo contagiosa</strong></td><td>Ansteckende bakterielle Hautinfektion mit honiggelben Krusten, v. a. Kinder</td></tr>
    <tr><td><strong>Skabies</strong> (Krätze)</td><td>Milben, starker nächtlicher Juckreiz, Gänge zwischen den Fingern; Kontaktpersonen mitbehandeln</td></tr>
  </tbody>
</table>

<h3>Hautkrebs</h3>
<ul>
  <li><strong>Basalzellkarzinom</strong> (häufigster Hautkrebs) – wächst langsam, metastasiert kaum; v. a. an Sonnenterrassen (Gesicht)</li>
  <li><strong>Plattenepithelkarzinom</strong> – Vorstufe aktinische Keratose</li>
  <li><strong>Malignes Melanom</strong> („schwarzer Hautkrebs") – metastasiert früh, deshalb Früherkennung entscheidend</li>
</ul>
<div class="merke"><strong>ABCDE-Regel für auffällige Muttermale:</strong> <strong>A</strong>symmetrie, <strong>B</strong>egrenzung unregelmäßig, <strong>C</strong>olour (mehrfarbig), <strong>D</strong>urchmesser &gt; 5 mm, <strong>E</strong>ntwicklung (Veränderung, Erhabenheit).</div>
<p><strong>Sonnenschutz:</strong> Mittagssonne meiden, Kleidung und Kopfbedeckung, Sonnencreme mit hohem Lichtschutzfaktor, kein Solarium. Kinderhaut besonders schützen.</p>
`
    }
  ],
  cards: [
    { q: 'Nenne die drei Schichten der Haut.', a: 'Oberhaut (Epidermis), Lederhaut (Dermis), Unterhaut (Subcutis).' },
    { q: 'Nenne die drei Phasen der Wundheilung.', a: 'Exsudations-/Entzündungsphase, Proliferations-/Granulationsphase, Reparations-/Epithelisierungsphase.' },
    { q: 'Unterschied primäre und sekundäre Wundheilung?', a: 'Primär: glatte, aneinanderliegende Wundränder, schnelle Heilung. Sekundär: klaffende/infizierte Wunde heilt über Granulationsgewebe, breitere Narbe.' },
    { q: 'Nenne die fünf Kardinalsymptome der Entzündung.', a: 'Rubor, Calor, Dolor, Tumor, Functio laesa.' },
    { q: 'Warum werden Bisswunden meist nicht genäht?', a: 'Sehr hohe Infektionsgefahr durch Keime der Mundflora.' },
    { q: 'Wann wird bei einer verschmutzten Wunde und vollständiger Grundimmunisierung gegen Tetanus geimpft?', a: 'Wenn die letzte Impfung mehr als 5 Jahre zurückliegt.' },
    { q: 'Wie oft wird die Tetanusimpfung bei Erwachsenen aufgefrischt?', a: 'Alle 10 Jahre.' },
    { q: 'Unterschied anatomische und chirurgische Pinzette?', a: 'Anatomisch: geriffelte Spitzen, gewebeschonend. Chirurgisch: mit Zähnchen, greift fest.' },
    { q: 'Was gilt beim sterilen Arbeiten im Zweifel?', a: 'Im Zweifel ist etwas unsteril.' },
    { q: 'Welcher Faden ist dünner: 3-0 oder 6-0?', a: '6-0 – je mehr Nullen, desto dünner.' },
    { q: 'Was kennzeichnet eine Verbrennung 3. Grades?', a: 'Weiß-graue, lederartige Haut, schmerzlos, Zerstörung aller Hautschichten.' },
    { q: 'Wie viel Prozent der Körperoberfläche hat ein Bein nach der Neunerregel?', a: '18 %.' },
    { q: 'Welche Fläche entspricht ca. 1 % der Körperoberfläche?', a: 'Die Handfläche des Patienten inkl. Finger.' },
    { q: 'In welche Richtung wird ein Kompressionsverband gewickelt?', a: 'Von distal nach proximal (von körperfern nach körpernah).' }
    ,{ q: 'Ab wann gilt eine Wunde als chronisch?', a: 'Wenn sie nach etwa 8 Wochen trotz Behandlung nicht abgeheilt ist.' }
    ,{ q: 'Wo liegt typischerweise ein Ulcus cruris venosum?', a: 'Oberhalb des Innenknöchels.' }
    ,{ q: 'Warum ist Kompression beim Ulcus cruris arteriosum verboten?', a: 'Die Durchblutung ist bereits vermindert – Kompression würde sie weiter verschlechtern.' }
    ,{ q: 'Woran erkennt man Dekubitus Kategorie 1?', a: 'Nicht wegdrückbare Rötung bei intakter Haut (positiver Fingertest).' }
    ,{ q: 'Was gehört in eine Wunddokumentation?', a: 'Lokalisation, Größe, Wundgrund, Exsudat, Wundrand/-umgebung, Schmerz, Material, Foto.' }
    ,{ q: 'Was bedeutet die ABCDE-Regel?', a: 'Asymmetrie, Begrenzung, Colour, Durchmesser > 5 mm, Entwicklung – Warnzeichen für Melanom.' }
    ,{ q: 'Was ist der häufigste Hautkrebs?', a: 'Das Basalzellkarzinom.' }
    ,{ q: 'Was ist Herpes zoster?', a: 'Gürtelrose – Reaktivierung des Windpockenvirus mit schmerzhaften Bläschen in einem Hautsegment.' }
    ,{ q: 'Was ist eine Pustel?', a: 'Ein mit Eiter gefülltes Bläschen.' }
  ],
  quiz: [
    {
      q: 'Welche Wunde hat ein besonders hohes Infektionsrisiko und wird daher meist offen behandelt?',
      options: ['Glatte Schnittwunde', 'Bisswunde', 'Oberflächliche Schürfwunde', 'Operationswunde'],
      correct: 1,
      explanation: 'Bisswunden sind durch die Mundflora stark keimbelastet und werden in der Regel nicht primär verschlossen.'
    },
    {
      q: 'In welcher Wundheilungsphase entsteht Granulationsgewebe?',
      options: ['Exsudationsphase', 'Proliferationsphase', 'Reparationsphase', 'Inkubationsphase'],
      correct: 1,
      explanation: 'In der Proliferationsphase bilden sich neue Gefäße und Bindegewebe – das Granulationsgewebe.'
    },
    {
      q: 'Ein Patient tritt in einen rostigen Nagel. Seine letzte von 4 Tetanusimpfungen war vor 7 Jahren. Was ist richtig?',
      options: ['Keine Impfung nötig', 'Auffrischimpfung, da die Wunde verschmutzt und die letzte Dosis > 5 Jahre her ist', 'Nur Tetanus-Immunglobulin', 'Komplette neue Grundimmunisierung'],
      correct: 1,
      explanation: 'Bei tiefen/verschmutzten Wunden und vollständiger Grundimmunisierung wird aufgefrischt, wenn die letzte Dosis mehr als 5 Jahre zurückliegt.'
    },
    {
      q: 'Welche Aussagen zu den Kardinalsymptomen der Entzündung sind richtig? (2 Antworten)',
      options: ['Rubor bedeutet Rötung', 'Calor bedeutet Kälte', 'Dolor bedeutet Schmerz', 'Tumor bedeutet immer Krebs'],
      correct: [0, 2],
      explanation: 'Rubor = Rötung, Calor = Überwärmung, Dolor = Schmerz, Tumor = Schwellung (nicht zwingend Krebs), Functio laesa = gestörte Funktion.'
    },
    {
      q: 'Welches Instrument wird zum Halten der Nadel beim Nähen verwendet?',
      options: ['Péan-Klemme', 'Nadelhalter', 'Anatomische Pinzette', 'Wundhaken'],
      correct: 1,
      explanation: 'Der Nadelhalter fixiert die Nadel sicher beim Nähen.'
    },
    {
      q: 'Eine Kollegin ist sich nicht sicher, ob sie mit dem Ärmel ein steriles Tuch berührt hat. Was gilt?',
      options: ['Das Tuch gilt weiter als steril', 'Das Tuch gilt als unsteril und wird ausgetauscht', 'Das Tuch wird mit Desinfektionsmittel besprüht', 'Der Arzt soll entscheiden, ob er es merkt'],
      correct: 1,
      explanation: 'Grundregel des sterilen Arbeitens: Im Zweifel ist etwas unsteril.'
    },
    {
      q: 'Ein Erwachsener hat Verbrennungen am gesamten rechten Arm und an der Vorderseite des Rumpfes. Wie groß ist die verbrannte Körperoberfläche nach der Neunerregel?',
      options: ['18 %', '27 %', '36 %', '9 %'],
      correct: 1,
      explanation: 'Arm 9 % + Rumpf vorn 18 % = 27 %.'
    },
    {
      q: 'Welche Maßnahme ist bei einer kleinen Verbrühung der Hand richtig?',
      options: ['Mit Eiswürfeln kühlen', 'Kurz mit handwarmem Wasser kühlen und keimfrei abdecken', 'Brandsalbe und Mehl auftragen', 'Blasen sofort aufstechen'],
      correct: 1,
      explanation: 'Kleine Verbrennungen kurz mit ca. 20 °C warmem Wasser kühlen, keimfrei abdecken, Blasen nicht öffnen, keine Hausmittel.'
    },
    {
      q: 'Wann werden Fäden im Gesicht in der Regel gezogen?',
      options: ['Nach ca. 4–6 Tagen', 'Nach ca. 10–12 Tagen', 'Nach ca. 14–21 Tagen', 'Gar nicht, sie lösen sich immer auf'],
      correct: 0,
      explanation: 'Das Gesicht ist gut durchblutet und heilt schnell; frühes Fädenziehen vermeidet Stichkanalnarben.'
    }
    ,{
      q: 'Welche Maßnahme ist die Basis der Therapie beim Ulcus cruris venosum?',
      options: ['Hochlagern ohne Bewegung', 'Kompressionstherapie', 'Wärmflasche auf die Wunde', 'Trockene Wundbehandlung mit Puder'],
      correct: 1,
      explanation: 'Die Kompression verbessert den venösen Rückfluss und ist Grundlage der Behandlung.'
    }
    ,{
      q: 'Eine Rötung am Kreuzbein bleibt nach Fingerdruck bestehen, die Haut ist intakt. Welche Dekubitus-Kategorie liegt vor?',
      options: ['Kategorie 1', 'Kategorie 2', 'Kategorie 3', 'Kategorie 4'],
      correct: 0,
      explanation: 'Eine nicht wegdrückbare Rötung bei intakter Haut entspricht Kategorie 1.'
    }
    ,{
      q: 'Was gehört zur Wunddokumentation? (2 Antworten)',
      options: ['Wundgröße in cm', 'Blutgruppe des Patienten', 'Beschaffenheit des Wundgrunds', 'Name der Krankenkasse'],
      correct: [0, 2],
      explanation: 'Größe, Wundgrund, Exsudat, Wundrand und -umgebung sind zentrale Angaben.'
    }
    ,{
      q: 'Ein Patient hat seit 3 Tagen brennende Schmerzen und gruppierte Bläschen in einem Streifen auf der rechten Brustkorbseite. Woran ist zu denken?',
      options: ['Psoriasis', 'Herpes zoster', 'Akne', 'Urtikaria'],
      correct: 1,
      explanation: 'Einseitige, segmentale schmerzhafte Bläschen sind typisch für eine Gürtelrose.'
    }
    ,{
      q: 'Welches Merkmal ist ein Warnzeichen für ein malignes Melanom?',
      options: ['Gleichmäßig braune Farbe', 'Scharfe, regelmäßige Begrenzung', 'Mehrfarbigkeit und Größenzunahme', 'Seit Jahren unverändert'],
      correct: 2,
      explanation: 'Nach der ABCDE-Regel sind Mehrfarbigkeit (C) und Veränderung (E) Warnzeichen.'
    }
  ]
});
