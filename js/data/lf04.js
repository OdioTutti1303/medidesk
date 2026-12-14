window.MFA = window.MFA || { lernfelder: [], glossary: [] };
window.MFA.lernfelder.push({
  id: 'lf04',
  nr: 4,
  title: 'Bei Diagnostik und Therapie von Erkrankungen des Bewegungsapparates assistieren',
  short: 'Bewegungsapparat',
  color: '#b45309',
  summary: 'Knochen, Gelenke, Muskeln und Wirbelsäule, typische Erkrankungen und Verletzungen, bildgebende Diagnostik und Strahlenschutz, Injektionen.',
  lessons: [
    {
      id: 'skelett',
      title: 'Knochen und Gelenke',
      content: `
<p>Das Skelett eines Erwachsenen besteht aus etwa <strong>206 Knochen</strong>. Es gibt dem Körper Halt, schützt Organe, dient als Ansatz für Muskeln, speichert Mineralien (Calcium, Phosphat) und bildet im roten Knochenmark Blutzellen.</p>

<h3>Knochenformen</h3>
<ul>
  <li><strong>Röhrenknochen (lange Knochen):</strong> Oberarm (Humerus), Oberschenkel (Femur), Schienbein (Tibia)</li>
  <li><strong>Platte Knochen:</strong> Schädeldach, Brustbein (Sternum), Schulterblatt (Scapula), Rippen</li>
  <li><strong>Kurze Knochen:</strong> Handwurzel- und Fußwurzelknochen</li>
  <li><strong>Unregelmäßige Knochen:</strong> Wirbel</li>
  <li><strong>Sesambeine:</strong> in Sehnen eingelagert, z. B. Kniescheibe (Patella)</li>
</ul>

<h3>Aufbau eines Röhrenknochens</h3>
<ul>
  <li><strong>Epiphyse</strong> – Knochenende, mit Gelenkknorpel überzogen</li>
  <li><strong>Metaphyse</strong> – Übergangszone mit der <strong>Wachstumsfuge</strong> (Epiphysenfuge) bei Kindern</li>
  <li><strong>Diaphyse</strong> – Schaft mit Markhöhle</li>
  <li><strong>Periost</strong> – Knochenhaut, gut durchblutet und schmerzempfindlich, wichtig für Ernährung und Heilung</li>
  <li><strong>Kompakta</strong> (feste Außenschicht) und <strong>Spongiosa</strong> (schwammartiges Inneres)</li>
</ul>

<h3>Gelenke</h3>
<p>Man unterscheidet <strong>echte Gelenke</strong> (Diarthrosen, mit Gelenkspalt) und <strong>unechte Gelenke</strong> (Synarthrosen, z. B. Knochennähte des Schädels, Bandscheiben, Symphyse).</p>
<p>Aufbau eines echten Gelenks: Gelenkkopf und Gelenkpfanne mit <strong>hyalinem Knorpel</strong>, <strong>Gelenkkapsel</strong>, <strong>Gelenkspalt</strong> mit <strong>Synovia</strong> (Gelenkschmiere), Bänder, ggf. Menisken (Knie) oder Schleimbeutel (Bursa).</p>
<figure class="fig"><svg role="img" aria-label="Schematischer Aufbau eines echten Gelenks" viewBox="0 0 560 340">
<path d="M200 130 C 200 190 320 190 320 130 L 330 200 C 310 225 210 225 190 200 Z" class="k-blue"/>
<path d="M200 14 L200 130 C 200 190 320 190 320 130 L320 14 Z" class="k-bone"/>
<path d="M190 330 L190 200 C 210 225 310 225 330 200 L330 330 Z" class="k-bone"/>
<path d="M203 132 C 203 184 317 184 317 132" class="knorpel"/>
<path d="M193 204 C 212 226 308 226 327 204" class="knorpel"/>
<path d="M198 96 C 146 130 146 214 188 252" class="kapsel"/>
<path d="M322 96 C 374 130 374 214 332 252" class="kapsel"/>
<line x1="184" y1="92" x2="174" y2="260" class="band"/>
<line x1="336" y1="92" x2="346" y2="260" class="band"/>
<line x1="300" y1="60" x2="420" y2="60" class="lead"/><text x="426" y="56" class="t s b">Gelenkkopf</text><text x="426" y="72" class="t xs m">Knochenende (Epiphyse)</text>
<line x1="312" y1="160" x2="420" y2="130" class="lead"/><text x="426" y="128" class="t s b">Gelenkknorpel</text><text x="426" y="144" class="t xs m">hyaliner Knorpel</text>
<line x1="270" y1="196" x2="420" y2="190" class="lead"/><text x="426" y="186" class="t s b">Gelenkspalt</text><text x="426" y="202" class="t xs m">mit Synovia (Gelenkschmiere)</text>
<line x1="362" y1="210" x2="420" y2="244" class="lead"/><text x="426" y="248" class="t s b">Gelenkkapsel</text>
<line x1="300" y1="290" x2="420" y2="296" class="lead"/><text x="426" y="292" class="t s b">Gelenkpfanne</text><text x="426" y="308" class="t xs m">mit Knorpelüberzug</text>
<line x1="176" y1="230" x2="120" y2="230" class="lead"/><text x="114" y="226" class="t s b e">Band</text><text x="114" y="242" class="t xs m e">Ligament</text>
</svg><figcaption>Aufbau eines echten Gelenks (Diarthrose): Knorpel und Gelenkschmiere sorgen für reibungsarme Bewegung.</figcaption></figure>
<table>
  <thead><tr><th>Gelenkform</th><th>Bewegung</th><th>Beispiel</th></tr></thead>
  <tbody>
    <tr><td>Kugelgelenk</td><td>in alle Richtungen (3 Achsen)</td><td>Schultergelenk, Hüftgelenk</td></tr>
    <tr><td>Scharniergelenk</td><td>Beugen und Strecken (1 Achse)</td><td>Fingermittel- und -endgelenke, Ellenbogen (Oberarm-Elle)</td></tr>
    <tr><td>Sattelgelenk</td><td>2 Achsen</td><td>Daumensattelgelenk</td></tr>
    <tr><td>Ei-/Ellipsoidgelenk</td><td>2 Achsen</td><td>proximales Handgelenk</td></tr>
    <tr><td>Zapfen-/Radgelenk</td><td>Drehbewegung</td><td>Gelenk zwischen Atlas und Axis, oberes Speichen-Ellen-Gelenk</td></tr>
  </tbody>
</table>

<h3>Die Wirbelsäule</h3>
<table>
  <thead><tr><th>Abschnitt</th><th>Wirbel</th><th>Krümmung</th></tr></thead>
  <tbody>
    <tr><td>Halswirbelsäule (HWS)</td><td>7 (C1 Atlas, C2 Axis)</td><td>Lordose (nach vorn)</td></tr>
    <tr><td>Brustwirbelsäule (BWS)</td><td>12 (tragen die Rippen)</td><td>Kyphose (nach hinten)</td></tr>
    <tr><td>Lendenwirbelsäule (LWS)</td><td>5</td><td>Lordose</td></tr>
    <tr><td>Kreuzbein (Os sacrum)</td><td>5 verschmolzene Wirbel</td><td>Kyphose</td></tr>
    <tr><td>Steißbein (Os coccygis)</td><td>3–5 verkümmerte Wirbel</td><td>–</td></tr>
  </tbody>
</table>
<p>Zwischen den Wirbelkörpern liegen die <strong>Bandscheiben</strong> mit einem gallertartigen Kern (<em>Nucleus pulposus</em>) und einem Faserring (<em>Anulus fibrosus</em>). Die doppelte S-Form der Wirbelsäule federt Stöße ab.</p>

<figure class="fig"><svg role="img" aria-label="Seitenansicht der Wirbelsäule mit ihren Abschnitten und Krümmungen" viewBox="0 0 440 470">
<text x="120" y="24" class="t s m e">vorne (Bauch)</text><text x="300" y="24" class="t s m">hinten (Rücken)</text>
<path d="M200 36 Q170 84 196 130" class="ws" stroke="#0ea5e9"/>
<path d="M196 130 Q252 216 206 302" class="ws" stroke="#8b5cf6"/>
<path d="M206 302 Q172 344 200 386" class="ws" stroke="#f59e0b"/>
<path d="M200 386 Q236 418 216 446" class="ws" stroke="#ef4444"/>
<path d="M216 446 Q212 456 205 462" class="ws2"/>
<line x1="190" y1="84" x2="280" y2="84" class="lead"/><text x="288" y="80" class="t s b">HWS · 7 Wirbel</text><text x="288" y="97" class="t xs m">Lordose (Bogen nach vorn)</text>
<line x1="226" y1="216" x2="280" y2="216" class="lead"/><text x="288" y="212" class="t s b">BWS · 12 Wirbel</text><text x="288" y="229" class="t xs m">Kyphose (Bogen nach hinten)</text>
<line x1="188" y1="344" x2="280" y2="344" class="lead"/><text x="288" y="340" class="t s b">LWS · 5 Wirbel</text><text x="288" y="357" class="t xs m">Lordose</text>
<line x1="226" y1="416" x2="280" y2="416" class="lead"/><text x="288" y="412" class="t s b">Kreuzbein · 5 verschmolzen</text><text x="288" y="429" class="t xs m">Kyphose</text>
<line x1="210" y1="458" x2="280" y2="458" class="lead"/><text x="288" y="462" class="t xs b">Steißbein</text>
</svg><figcaption>Die Wirbelsäule von der Seite: Die doppelte S-Form aus Lordosen und Kyphosen federt Stöße ab.</figcaption></figure>
`
    },
    {
      id: 'muskeln',
      title: 'Muskeln, Sehnen und Bänder',
      content: `
<h3>Muskelgewebe</h3>
<table>
  <thead><tr><th>Art</th><th>Steuerung</th><th>Vorkommen</th></tr></thead>
  <tbody>
    <tr><td><strong>Quergestreifte Skelettmuskulatur</strong></td><td>willkürlich</td><td>Bewegungsapparat (ca. 650 Muskeln)</td></tr>
    <tr><td><strong>Glatte Muskulatur</strong></td><td>unwillkürlich (vegetatives Nervensystem)</td><td>Wände von Magen, Darm, Gefäßen, Blase</td></tr>
    <tr><td><strong>Herzmuskulatur</strong></td><td>unwillkürlich, quergestreift</td><td>nur im Herzen</td></tr>
  </tbody>
</table>

<h3>Zusammenspiel der Muskeln</h3>
<ul>
  <li><strong>Agonist</strong> (Spieler) führt die Bewegung aus, <strong>Antagonist</strong> (Gegenspieler) die Gegenbewegung. Beispiel: Bizeps beugt, Trizeps streckt den Ellenbogen.</li>
  <li><strong>Synergisten</strong> unterstützen die Bewegung.</li>
  <li>Muskeln setzen über <strong>Sehnen</strong> am Knochen an. <strong>Bänder</strong> verbinden Knochen miteinander und stabilisieren Gelenke.</li>
</ul>

<h3>Bewegungsrichtungen</h3>
<ul>
  <li><strong>Flexion</strong> – Beugung, <strong>Extension</strong> – Streckung</li>
  <li><strong>Abduktion</strong> – Abspreizen vom Körper, <strong>Adduktion</strong> – Heranführen</li>
  <li><strong>Rotation</strong> – Drehung (Innen-/Außenrotation)</li>
  <li><strong>Pronation</strong> – Einwärtsdrehung (Handrücken oben), <strong>Supination</strong> – Auswärtsdrehung (Handfläche oben, „Suppe tragen")</li>
</ul>

<h3>Wichtige Muskeln</h3>
<ul>
  <li><strong>M. deltoideus</strong> (Deltamuskel) – Schulter; häufiger Ort für intramuskuläre Impfungen</li>
  <li><strong>M. gluteus medius</strong> – Gesäß; ventrogluteale Injektion nach von Hochstetter</li>
  <li><strong>M. quadriceps femoris</strong> – Oberschenkelvorderseite, streckt das Knie</li>
  <li><strong>M. vastus lateralis</strong> – Teil des Quadrizeps; Injektionsort bei Säuglingen</li>
</ul>
`
    },
    {
      id: 'erkrankungen',
      title: 'Erkrankungen und Verletzungen',
      content: `
<h3>Degenerative und entzündliche Erkrankungen</h3>
<table>
  <thead><tr><th>Erkrankung</th><th>Beschreibung</th></tr></thead>
  <tbody>
    <tr><td><strong>Arthrose</strong></td><td>Verschleiß des Gelenkknorpels; Anlaufschmerz, Belastungsschmerz. Häufig Knie (Gonarthrose) und Hüfte (Coxarthrose).</td></tr>
    <tr><td><strong>Arthritis</strong></td><td>Gelenkentzündung, z. B. <strong>rheumatoide Arthritis</strong> (Autoimmunerkrankung, symmetrischer Befall kleiner Gelenke, Morgensteifigkeit) oder <strong>Gicht</strong> (Harnsäurekristalle, oft Großzehengrundgelenk).</td></tr>
    <tr><td><strong>Osteoporose</strong></td><td>Verminderte Knochendichte, erhöhtes Frakturrisiko (Wirbelkörper, Schenkelhals, Handgelenk). Diagnose mit <strong>Knochendichtemessung (DXA)</strong>.</td></tr>
    <tr><td><strong>Bandscheibenvorfall</strong> (Prolaps)</td><td>Gallertkern tritt durch den Faserring aus und drückt auf Nervenwurzeln; meist LWS. Warnzeichen: Lähmungen, Blasen-/Mastdarmstörungen → Notfall!</td></tr>
    <tr><td><strong>Skoliose</strong></td><td>Seitliche Verkrümmung der Wirbelsäule mit Verdrehung der Wirbel</td></tr>
    <tr><td><strong>Epicondylitis</strong></td><td>„Tennisarm" (lateral) bzw. „Golferarm" (medial) – Sehnenansatzreizung am Ellenbogen</td></tr>
  </tbody>
</table>

<h3>Verletzungen</h3>
<ul>
  <li><strong>Prellung (Kontusion)</strong> – stumpfe Gewalt, Bluterguss</li>
  <li><strong>Verstauchung (Distorsion)</strong> – Überdehnung von Bändern und Gelenkkapsel, häufig Sprunggelenk</li>
  <li><strong>Verrenkung (Luxation)</strong> – Gelenkflächen verlieren dauerhaft den Kontakt, z. B. Schulterluxation</li>
  <li><strong>Knochenbruch (Fraktur)</strong> – offen (Hautwunde über dem Bruch) oder geschlossen</li>
</ul>

<h3>Frakturzeichen</h3>
<table>
  <thead><tr><th>Sichere Frakturzeichen</th><th>Unsichere Frakturzeichen</th></tr></thead>
  <tbody>
    <tr><td>Fehlstellung (Achsabweichung)</td><td>Schmerz</td></tr>
    <tr><td>Abnorme Beweglichkeit</td><td>Schwellung</td></tr>
    <tr><td>Knochenreiben (Krepitation)</td><td>Bluterguss (Hämatom)</td></tr>
    <tr><td>Sichtbare Knochenteile (offene Fraktur)</td><td>Eingeschränkte Funktion (Functio laesa)</td></tr>
  </tbody>
</table>

<div class="merke"><strong>PECH-Regel</strong> bei stumpfen Sportverletzungen: <strong>P</strong>ause, <strong>E</strong>is (kühlen, nicht direkt auf die Haut), <strong>C</strong>ompression (Druckverband), <strong>H</strong>ochlagern.</div>

<h3>Therapie</h3>
<p>Ruhigstellung (Schiene, Gips, Orthese), Verbände (Tape, Stützverband), Medikamente (Schmerzmittel, Entzündungshemmer wie NSAR), Physiotherapie, Operation (Osteosynthese, Gelenkersatz).</p>

<h3>Arbeits- und Wegeunfälle</h3>
<p>Bei einem Arbeits- oder Wegeunfall muss die/der Versicherte bei Arbeitsunfähigkeit über den Unfalltag hinaus, bei voraussichtlicher Behandlungsbedürftigkeit von mehr als einer Woche oder bei Heil- und Hilfsmittelverordnung einem <strong>Durchgangsarzt (D-Arzt)</strong> vorgestellt werden. Kostenträger ist die <strong>Berufsgenossenschaft bzw. Unfallkasse</strong> – nicht die Krankenkasse.</p>
`
    },
    {
      id: 'diagnostik',
      title: 'Bildgebung, Strahlenschutz und Injektionen',
      content: `
<h3>Bildgebende Verfahren</h3>
<table>
  <thead><tr><th>Verfahren</th><th>Prinzip</th><th>Strahlung?</th></tr></thead>
  <tbody>
    <tr><td>Röntgen</td><td>Röntgenstrahlen durchdringen Gewebe unterschiedlich stark; Knochen gut sichtbar</td><td>ja (ionisierend)</td></tr>
    <tr><td>Computertomografie (CT)</td><td>Schnittbilder durch rotierende Röntgenröhre</td><td>ja, höhere Dosis</td></tr>
    <tr><td>Magnetresonanztomografie (MRT)</td><td>starkes Magnetfeld und Radiowellen; Weichteile, Bänder, Bandscheiben gut sichtbar</td><td>nein – aber Vorsicht bei Metall, Herzschrittmachern</td></tr>
    <tr><td>Sonografie (Ultraschall)</td><td>Schallwellen werden reflektiert</td><td>nein</td></tr>
    <tr><td>Szintigrafie</td><td>radioaktive Substanz reichert sich im Gewebe an</td><td>ja</td></tr>
  </tbody>
</table>

<h3>Strahlenschutz</h3>
<p>Rechtsgrundlage sind das <strong>Strahlenschutzgesetz (StrlSchG)</strong> und die <strong>Strahlenschutzverordnung (StrlSchV)</strong>. MFA dürfen Röntgenaufnahmen nur mit den erforderlichen <strong>Kenntnissen im Strahlenschutz</strong> und unter ärztlicher Aufsicht durchführen. Die Indikation (rechtfertigende Indikation) stellt immer die Ärztin/der Arzt mit Fachkunde.</p>
<div class="merke"><strong>Die 4 A des Strahlenschutzes:</strong> <strong>A</strong>bstand halten (Dosis nimmt mit dem Quadrat der Entfernung ab), <strong>A</strong>ufenthaltsdauer kurz halten, <strong>A</strong>bschirmen (Bleischürze, Schutzwände), <strong>A</strong>ktivität bzw. Dosis gering halten.</div>
<ul>
  <li>Frauen im gebärfähigen Alter vor der Aufnahme nach einer möglichen <strong>Schwangerschaft</strong> fragen und dokumentieren.</li>
  <li>Nutzstrahlenfeld so klein wie möglich einblenden.</li>
  <li>Personen, die beruflich strahlenexponiert sind, tragen ein <strong>Dosimeter</strong>.</li>
  <li>Unterweisung des Personals mindestens <strong>einmal jährlich</strong>.</li>
</ul>

<h3>Injektionsarten</h3>
<table>
  <thead><tr><th>Abkürzung</th><th>Bedeutung</th><th>Wirkungseintritt</th></tr></thead>
  <tbody>
    <tr><td>i.c.</td><td>intrakutan – in die Haut (z. B. Allergietest)</td><td>–</td></tr>
    <tr><td>s.c.</td><td>subkutan – unter die Haut (z. B. Insulin, Heparin)</td><td>langsam</td></tr>
    <tr><td>i.m.</td><td>intramuskulär – in den Muskel (z. B. viele Impfungen)</td><td>mittel</td></tr>
    <tr><td>i.v.</td><td>intravenös – in die Vene</td><td>sofort</td></tr>
    <tr><td>i.a.</td><td>intraartikulär (in ein Gelenk) – nur durch den Arzt, streng aseptisch</td><td>–</td></tr>
  </tbody>
</table>
<p>Vor jeder Injektion die <strong>6-R-Regel</strong> beachten: richtiger Patient, richtiges Medikament, richtige Dosis, richtige Applikationsart, richtiger Zeitpunkt, richtige Dokumentation. Kontraindikationen für i.m.-Injektionen: z. B. Gerinnungsstörungen und Therapie mit Gerinnungshemmern, Schock.</p>
`
    }
    ,{
      id: 'heilmittel',
      title: 'Physikalische Therapie, Heil- und Hilfsmittel',
      content: `
<h3>Heilmittel und Hilfsmittel – der Unterschied</h3>
<table>
  <thead><tr><th></th><th>Heilmittel</th><th>Hilfsmittel</th></tr></thead>
  <tbody>
    <tr><td>Was?</td><td><strong>Dienstleistungen</strong> von Therapeuten</td><td><strong>Gegenstände</strong>, die Behinderungen ausgleichen oder den Behandlungserfolg sichern</td></tr>
    <tr><td>Beispiele</td><td>Physiotherapie, Ergotherapie, Logopädie, Podologie, Ernährungstherapie</td><td>Gehstützen, Rollator, Bandagen, Einlagen, Kompressionsstrümpfe, Hörgeräte, Inkontinenzmaterial</td></tr>
    <tr><td>Verordnung</td><td><strong>Muster 13</strong> nach Heilmittel-Richtlinie und Heilmittelkatalog</td><td>Kassenrezept (Muster 16 / E-Rezept) mit genauer Bezeichnung, ggf. Hilfsmittelnummer</td></tr>
    <tr><td>Zuzahlung</td><td>10 % + 10 € je Verordnung</td><td>10 %, ab 2027 mind. 7,50 €, max. 15 € (bis Ende 2026: 5 € / 10 €); bei Verbrauchshilfsmitteln gilt ein Monatshöchstbetrag</td></tr>
  </tbody>
</table>

<h3>Die Heilmittelverordnung</h3>
<ul>
  <li>Der <strong>Heilmittelkatalog</strong> ordnet Diagnosegruppen (z. B. WS = Wirbelsäulenerkrankungen, EX = Extremitäten) die möglichen Heilmittel und die <strong>orientierende Behandlungsmenge</strong> zu.</li>
  <li>Pro Verordnung ist eine Höchstmenge an Behandlungseinheiten festgelegt; Leitsymptomatik und ICD-10 müssen angegeben werden.</li>
  <li>Die Behandlung muss in der Regel innerhalb von <strong>28 Tagen</strong> nach Ausstellung beginnen (bei dringlichem Behandlungsbedarf innerhalb von 14 Tagen).</li>
  <li>Bei <strong>langfristigem Heilmittelbedarf</strong> (z. B. bestimmte chronische Erkrankungen) gelten Sonderregeln.</li>
</ul>

<h3>Physikalische Therapie</h3>
<table>
  <thead><tr><th>Verfahren</th><th>Wirkung / Beispiele</th></tr></thead>
  <tbody>
    <tr><td><strong>Krankengymnastik</strong></td><td>Kräftigung, Mobilisation, Koordination; auch an Geräten (KG-Gerät)</td></tr>
    <tr><td><strong>Manuelle Therapie</strong></td><td>Gezielte Mobilisation von Gelenkblockaden</td></tr>
    <tr><td><strong>Massage</strong></td><td>Lockert Muskulatur, fördert Durchblutung</td></tr>
    <tr><td><strong>Manuelle Lymphdrainage</strong></td><td>Entstauung bei Lymphödemen, oft mit Kompression</td></tr>
    <tr><td><strong>Wärmetherapie</strong></td><td>Fango, Heißluft, Rotlicht – entspannt Muskeln; <em>nicht</em> bei akuten Entzündungen</td></tr>
    <tr><td><strong>Kältetherapie</strong> (Kryotherapie)</td><td>Bei akuten Verletzungen und Entzündungen: schmerzlindernd, abschwellend</td></tr>
    <tr><td><strong>Elektrotherapie</strong></td><td>z. B. TENS zur Schmerzlinderung, Reizstrom zur Muskelstimulation; Vorsicht bei Herzschrittmachern</td></tr>
  </tbody>
</table>

<h3>Rehabilitation</h3>
<p>Nach Operationen (z. B. Gelenkersatz) oder schweren Erkrankungen folgt häufig eine <strong>Anschlussheilbehandlung (AHB)</strong>. Kostenträger der medizinischen Reha ist bei Erwerbstätigen meist die <strong>Rentenversicherung</strong> („Reha vor Rente"), bei Rentnern und Kindern die Krankenkasse, nach Arbeitsunfällen die Unfallversicherung.</p>
`
    },
    {
      id: 'injektionstechnik',
      title: 'Injektionstechnik und Assistenz bei Gelenkpunktionen',
      content: `
<h3>Die intramuskuläre Injektion</h3>
<table>
  <thead><tr><th>Injektionsort</th><th>Hinweise</th></tr></thead>
  <tbody>
    <tr><td><strong>M. deltoideus</strong> (Oberarm)</td><td>Ca. 3 Querfinger unterhalb des Schulterdachs (Akromion); nur kleine Volumina (bis ca. 2 ml); Standard für Impfungen bei Jugendlichen und Erwachsenen</td></tr>
    <tr><td><strong>Ventrogluteal nach von Hochstetter</strong></td><td>Sicherer Ort für größere Volumina; Orientierung über Darmbeinstachel und Trochanter major; vermeidet Ischiasnerv und große Gefäße</td></tr>
    <tr><td><strong>M. vastus lateralis</strong> (Oberschenkel außen)</td><td>Bevorzugt bei Säuglingen und Kleinkindern</td></tr>
  </tbody>
</table>
<ul>
  <li>Einstichwinkel <strong>90°</strong>, Kanülenlänge passend zu Körperbau und Injektionsort</li>
  <li>Langsam injizieren, Kanüle zügig entfernen, Tupfer aufdrücken (nicht reiben)</li>
  <li><strong>Kontraindikationen:</strong> Gerinnungsstörungen bzw. Antikoagulation (relative KI, ärztlich abwägen), Schock, Entzündungen oder Narben an der Injektionsstelle, geplante Lysetherapie</li>
  <li>Mögliche Komplikationen: Nervenverletzung, Spritzenabszess, Hämatom, Gefäßpunktion</li>
</ul>

<h3>Die subkutane Injektion</h3>
<p>Hautfalte bilden, Einstich im Winkel von <strong>45–90°</strong> (je nach Kanülenlänge und Fettgewebe). Typische Orte: Bauch (nicht im Umkreis von ca. 5 cm um den Nabel), Oberschenkel vorne/außen, Oberarm außen. Häufige Mittel: Insulin, Heparin, manche Impfstoffe.</p>

<h3>Assistenz bei Gelenkpunktion und intraartikulärer Injektion</h3>
<p>Gelenke sind besonders infektionsgefährdet – ein <strong>Gelenkempyem</strong> kann das Gelenk zerstören. Deshalb gilt höchste Asepsis.</p>
<ol>
  <li>Aufklärung und Einwilligung (Arzt), Gerinnungshemmer und Allergien erfragen</li>
  <li>Raum mit desinfizierten Flächen, möglichst wenig Personenverkehr; Mund-Nasen-Schutz</li>
  <li>Material steril vorbereiten: sterile Handschuhe, Kompressen, Spritzen, Kanülen, ggf. Lochtuch, Medikament, Probenröhrchen</li>
  <li>Großzügige Hautantiseptik mit verlängerter Einwirkzeit; Haut bleibt während der Einwirkzeit feucht</li>
  <li>Punktat ggf. beurteilen (Farbe, Trübung) und für Labor/Mikrobiologie beschriften</li>
  <li>Steriler Verband, ggf. Kompression; Patienten über Warnzeichen informieren: <strong>Rötung, Überwärmung, zunehmender Schmerz, Fieber</strong> → sofort wiederkommen</li>
</ol>

<h3>Dokumentation jeder Injektion</h3>
<p>Datum und Uhrzeit, Präparat, Dosis, Chargennummer (bei Impfstoffen und biologischen Präparaten), Applikationsart und -ort, ausführende Person, Besonderheiten/Reaktionen.</p>
`
    }
  ],
  cards: [
    { q: 'Aus wie vielen Knochen besteht das Skelett eines Erwachsenen etwa?', a: 'Etwa 206 Knochen.' },
    { q: 'Wie heißen die Abschnitte eines Röhrenknochens?', a: 'Epiphyse (Ende), Metaphyse (Übergang mit Wachstumsfuge), Diaphyse (Schaft).' },
    { q: 'Was ist das Periost?', a: 'Die Knochenhaut – gut durchblutet, schmerzempfindlich, wichtig für Ernährung und Heilung des Knochens.' },
    { q: 'Nenne zwei Kugelgelenke.', a: 'Schultergelenk und Hüftgelenk.' },
    { q: 'Wie viele Wirbel haben HWS, BWS und LWS?', a: 'HWS 7, BWS 12, LWS 5.' },
    { q: 'Was ist eine Lordose bzw. Kyphose?', a: 'Lordose: Krümmung nach vorn (HWS, LWS). Kyphose: Krümmung nach hinten (BWS, Kreuzbein).' },
    { q: 'Nenne die sicheren Frakturzeichen.', a: 'Fehlstellung, abnorme Beweglichkeit, Knochenreiben (Krepitation), sichtbare Knochenteile.' },
    { q: 'Wofür steht die PECH-Regel?', a: 'Pause, Eis, Compression, Hochlagern.' },
    { q: 'Was ist eine Luxation?', a: 'Verrenkung – die Gelenkflächen verlieren dauerhaft den Kontakt zueinander.' },
    { q: 'Was bedeuten Abduktion und Adduktion?', a: 'Abduktion: Abspreizen vom Körper. Adduktion: Heranführen an den Körper.' },
    { q: 'Was bedeutet Supination?', a: 'Auswärtsdrehung des Unterarms – Handfläche zeigt nach oben („Suppe tragen").' },
    { q: 'Welches bildgebende Verfahren arbeitet mit einem Magnetfeld?', a: 'Die MRT (Magnetresonanztomografie) – ohne Röntgenstrahlung.' },
    { q: 'Nenne die 4 A des Strahlenschutzes.', a: 'Abstand, Aufenthaltsdauer, Abschirmung, Aktivität (Dosis) gering halten.' },
    { q: 'Wer ist bei einem Arbeitsunfall Kostenträger?', a: 'Die Berufsgenossenschaft bzw. Unfallkasse (gesetzliche Unfallversicherung).' },
    { q: 'Was bedeutet „s.c."?', a: 'Subkutan – Injektion in das Unterhautfettgewebe, z. B. Insulin, Heparin.' }
    ,{ q: 'Unterschied Heilmittel und Hilfsmittel?', a: 'Heilmittel: Dienstleistungen (z. B. Physiotherapie). Hilfsmittel: Gegenstände (z. B. Rollator, Einlagen).' }
    ,{ q: 'Auf welchem Formular werden Heilmittel verordnet?', a: 'Muster 13.' }
    ,{ q: 'Innerhalb welcher Frist muss eine Heilmittelbehandlung meist beginnen?', a: 'Innerhalb von 28 Tagen nach Ausstellung (dringlich: 14 Tage).' }
    ,{ q: 'Wann ist Kälte-, wann Wärmetherapie sinnvoll?', a: 'Kälte bei akuten Verletzungen/Entzündungen; Wärme bei chronischen Verspannungen – nicht bei akuter Entzündung.' }
    ,{ q: 'Wer ist bei Erwerbstätigen meist Kostenträger der medizinischen Reha?', a: 'Die Deutsche Rentenversicherung („Reha vor Rente").' }
    ,{ q: 'Welcher i.m.-Injektionsort ist für größere Volumina geeignet?', a: 'Ventrogluteal nach von Hochstetter.' }
    ,{ q: 'Einstichwinkel bei i.m.-Injektion?', a: '90 Grad.' }
    ,{ q: 'Warnzeichen nach einer Gelenkpunktion?', a: 'Rötung, Überwärmung, zunehmender Schmerz, Fieber – Hinweis auf Gelenkinfektion.' }
  ],
  quiz: [
    {
      q: 'Welches Gelenk ist ein Sattelgelenk?',
      options: ['Hüftgelenk', 'Daumensattelgelenk', 'Kniegelenk', 'Atlas-Axis-Gelenk'],
      correct: 1,
      explanation: 'Das Daumensattelgelenk (zwischen großem Vieleckbein und 1. Mittelhandknochen) ist das typische Sattelgelenk.'
    },
    {
      q: 'Welche Aussagen zur Wirbelsäule sind richtig? (2 Antworten)',
      options: ['Die BWS hat 12 Wirbel', 'Die HWS ist kyphotisch gekrümmt', 'Die LWS hat 5 Wirbel', 'Das Kreuzbein besteht aus 3 Wirbeln'],
      correct: [0, 2],
      explanation: 'HWS 7 (Lordose), BWS 12 (Kyphose), LWS 5 (Lordose), Kreuzbein 5 verschmolzene Wirbel.'
    },
    {
      q: 'Welches ist ein sicheres Frakturzeichen?',
      options: ['Schwellung', 'Schmerz', 'Abnorme Beweglichkeit', 'Bluterguss'],
      correct: 2,
      explanation: 'Sichere Frakturzeichen sind Fehlstellung, abnorme Beweglichkeit, Krepitation und sichtbare Knochenteile. Schmerz, Schwellung und Hämatom sind unsicher.'
    },
    {
      q: 'Ein Patient mit Rückenschmerzen berichtet über Taubheit im Genitalbereich und Probleme beim Wasserlassen. Wie ist die Situation einzuschätzen?',
      options: ['Harmlose Begleiterscheinung', 'Hinweis auf einen Notfall (Kauda-Syndrom), sofort Arzt informieren', 'Typisch für Arthrose', 'Termin in zwei Wochen vereinbaren'],
      correct: 1,
      explanation: 'Blasen-/Mastdarmstörungen und Reithosenanästhesie bei Bandscheibenvorfall deuten auf ein Kauda-Syndrom hin – ein Notfall, der umgehend behandelt werden muss.'
    },
    {
      q: 'Welche Erkrankung ist durch einen Verschleiß des Gelenkknorpels gekennzeichnet?',
      options: ['Rheumatoide Arthritis', 'Arthrose', 'Osteoporose', 'Gicht'],
      correct: 1,
      explanation: 'Arthrose ist eine degenerative Gelenkerkrankung mit Knorpelabbau.'
    },
    {
      q: 'Welche Untersuchung wird zur Diagnose der Osteoporose eingesetzt?',
      options: ['EKG', 'Knochendichtemessung (DXA)', 'Spirometrie', 'Langzeit-Blutdruckmessung'],
      correct: 1,
      explanation: 'Die Knochendichtemessung mit der DXA-Methode ist das Standardverfahren.'
    },
    {
      q: 'Welches bildgebende Verfahren arbeitet ohne ionisierende Strahlung? (2 Antworten)',
      options: ['CT', 'MRT', 'Sonografie', 'Szintigrafie'],
      correct: [1, 2],
      explanation: 'MRT (Magnetfeld) und Sonografie (Ultraschall) kommen ohne ionisierende Strahlung aus.'
    },
    {
      q: 'Was muss vor einer Röntgenaufnahme bei einer 30-jährigen Patientin gefragt und dokumentiert werden?',
      options: ['Ihre Blutgruppe', 'Eine mögliche Schwangerschaft', 'Ihr Beruf', 'Ihre Körpergröße'],
      correct: 1,
      explanation: 'Bei Frauen im gebärfähigen Alter muss eine mögliche Schwangerschaft erfragt und dokumentiert werden.'
    },
    {
      q: 'Eine Patientin verletzt sich auf dem direkten Weg zur Arbeit am Knie und ist arbeitsunfähig. Wohin muss sie?',
      options: ['Zur Hausärztin, Abrechnung über die Krankenkasse', 'Zum Durchgangsarzt, Kostenträger ist die Unfallversicherung', 'Zum Gesundheitsamt', 'Zur Krankenkasse, um einen Antrag zu stellen'],
      correct: 1,
      explanation: 'Ein Wegeunfall ist ein Arbeitsunfall. Bei Arbeitsunfähigkeit erfolgt die Vorstellung beim D-Arzt; Kostenträger ist die BG/Unfallkasse.'
    },
    {
      q: 'Wo wird bei Säuglingen bevorzugt intramuskulär geimpft?',
      options: ['M. deltoideus', 'M. vastus lateralis (Oberschenkel)', 'M. gluteus maximus', 'Unterarm'],
      correct: 1,
      explanation: 'Bei Säuglingen und Kleinkindern wird in den M. vastus lateralis am anterolateralen Oberschenkel geimpft.'
    }
    ,{
      q: 'Welches ist ein Hilfsmittel?',
      options: ['Manuelle Lymphdrainage', 'Ergotherapie', 'Unterarmgehstützen', 'Logopädie'],
      correct: 2,
      explanation: 'Gehstützen sind Gegenstände und damit Hilfsmittel. Die übrigen Leistungen sind Heilmittel.'
    }
    ,{
      q: 'Eine Physiotherapie-Verordnung wurde am 02.03. ausgestellt (kein dringlicher Bedarf). Bis wann muss die Behandlung spätestens beginnen?',
      options: ['Innerhalb von 7 Tagen', 'Innerhalb von 28 Tagen', 'Innerhalb von 3 Monaten', 'Es gibt keine Frist'],
      correct: 1,
      explanation: 'Nach der Heilmittel-Richtlinie muss die Behandlung in der Regel innerhalb von 28 Tagen beginnen.'
    }
    ,{
      q: 'Bei welcher Situation ist Wärmetherapie ungeeignet?',
      options: ['Chronische Rückenverspannung', 'Akut entzündetes, geschwollenes Kniegelenk', 'Muskelverhärtung im Nacken', 'Vorbereitung auf eine Massage'],
      correct: 1,
      explanation: 'Wärme verstärkt Entzündung und Schwellung. Bei akuten Entzündungen wird gekühlt.'
    }
    ,{
      q: 'Welche Angaben gehören zur Dokumentation einer Impfung bzw. Injektion? (2 Antworten)',
      options: ['Chargennummer des Präparats', 'Lieblingsfarbe des Patienten', 'Applikationsort und -art', 'Name der Apotheke'],
      correct: [0, 2],
      explanation: 'Dokumentiert werden u. a. Datum, Präparat, Dosis, Charge, Ort und Art der Applikation sowie die ausführende Person.'
    }
    ,{
      q: 'Warum ist bei Gelenkpunktionen besonders streng aseptisch zu arbeiten?',
      options: ['Weil Gelenke besonders schmerzempfindlich sind', 'Weil eine Gelenkinfektion (Empyem) das Gelenk zerstören kann', 'Weil das Medikament sonst nicht wirkt', 'Weil es gesetzlich nur für Gelenke vorgeschrieben ist'],
      correct: 1,
      explanation: 'Gelenke haben kaum Abwehrmöglichkeiten; ein Gelenkempyem ist ein schwerer Notfall mit Gefahr dauerhafter Gelenkschäden.'
    }
  ]
});
