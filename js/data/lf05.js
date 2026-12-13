window.MFA = window.MFA || { lernfelder: [], glossary: [] };
window.MFA.lernfelder.push({
  id: 'lf05',
  nr: 5,
  title: 'Zwischenfällen vorbeugen und in Notfallsituationen Hilfe leisten',
  short: 'Notfälle',
  color: '#b91c1c',
  summary: 'Herz-Kreislauf-System, Vitalparameter, Notruf und Rettungskette, Reanimation und typische Notfälle in der Praxis.',
  lessons: [
    {
      id: 'herz-kreislauf',
      title: 'Herz, Kreislauf und Vitalparameter',
      content: `
<h3>Das Herz</h3>
<p>Das Herz ist ein muskuläres Hohlorgan mit <strong>zwei Vorhöfen</strong> (Atrien) und <strong>zwei Kammern</strong> (Ventrikel). Es pumpt in Ruhe etwa 5 Liter Blut pro Minute (Herzzeitvolumen).</p>
<ul>
  <li><strong>Rechtes Herz:</strong> nimmt sauerstoffarmes Blut aus dem Körper auf und pumpt es in die Lunge (<strong>Lungenkreislauf</strong>, kleiner Kreislauf).</li>
  <li><strong>Linkes Herz:</strong> pumpt sauerstoffreiches Blut in den Körper (<strong>Körperkreislauf</strong>, großer Kreislauf) über die Aorta.</li>
  <li><strong>Herzklappen:</strong> Segelklappen zwischen Vorhof und Kammer (rechts Trikuspidalklappe, links Mitralklappe), Taschenklappen am Ausgang (Pulmonal- und Aortenklappe). Sie verhindern den Rückfluss.</li>
  <li><strong>Erregungsleitung:</strong> Sinusknoten (Taktgeber, 60–80/min) → AV-Knoten → His-Bündel → Tawara-Schenkel → Purkinje-Fasern.</li>
  <li>Die <strong>Herzkranzgefäße</strong> (Koronararterien) versorgen den Herzmuskel selbst.</li>
</ul>

<figure class="fig"><svg role="img" aria-label="Schema des Herzens mit Vorhöfen, Kammern, Klappen und großen Gefäßen" viewBox="0 0 560 310"><defs><marker id="hzr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#dc2626"/></marker><marker id="hzb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#2563eb"/></marker><marker id="hzk" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="fk"/></marker></defs>
<rect x="150" y="30" width="120" height="110" rx="16" class="vb"/>
<rect x="290" y="30" width="120" height="110" rx="16" class="vr"/>
<rect x="150" y="150" width="120" height="140" rx="16" class="vb"/>
<rect x="290" y="150" width="120" height="140" rx="16" class="vr"/>
<text x="210" y="80" class="t c b">Rechter</text><text x="210" y="98" class="t c b">Vorhof</text>
<text x="350" y="80" class="t c b">Linker</text><text x="350" y="98" class="t c b">Vorhof</text>
<text x="210" y="215" class="t c b">Rechte</text><text x="210" y="233" class="t c b">Kammer</text>
<text x="350" y="215" class="t c b">Linke</text><text x="350" y="233" class="t c b">Kammer</text>
<path d="M182 140l14 12M238 140l-14 12" class="vl"/><path d="M322 140l14 12M378 140l-14 12" class="vl"/>
<text x="140" y="150" class="t s e">Trikuspidalklappe</text>
<text x="420" y="150" class="t s">Mitralklappe</text>
<line x1="20" y1="85" x2="146" y2="85" class="ab" marker-end="url(#hzb)"/>
<text x="20" y="66" class="t s">Hohlvenen</text><text x="20" y="104" class="t s m">aus dem Körper</text>
<line x1="150" y1="255" x2="24" y2="255" class="ab" marker-end="url(#hzb)"/>
<line x1="136" y1="245" x2="136" y2="265" class="vl"/>
<text x="20" y="236" class="t s">Lungenarterie</text><text x="20" y="282" class="t s m">zur Lunge · Pulmonalklappe</text>
<line x1="540" y1="85" x2="414" y2="85" class="ar" marker-end="url(#hzr)"/>
<text x="540" y="66" class="t s e">Lungenvenen</text><text x="540" y="104" class="t s m e">aus der Lunge</text>
<line x1="410" y1="255" x2="536" y2="255" class="ar" marker-end="url(#hzr)"/>
<line x1="424" y1="245" x2="424" y2="265" class="vl"/>
<text x="540" y="236" class="t s e">Aorta</text><text x="540" y="282" class="t s m e">in den Körper · Aortenklappe</text>
</svg><figcaption>Schema des Herzens in der Ansicht von vorn: Die rechte Herzhälfte (blau, sauerstoffarm) liegt in der Abbildung links, die linke Herzhälfte (rot, sauerstoffreich) rechts.</figcaption></figure>
<p><strong>Arterien</strong> führen Blut <em>vom</em> Herzen weg, <strong>Venen</strong> <em>zum</em> Herzen hin – unabhängig vom Sauerstoffgehalt. Ausnahme in der Sauerstoffverteilung: Lungenarterien führen sauerstoffarmes, Lungenvenen sauerstoffreiches Blut.</p>

<figure class="fig"><svg role="img" aria-label="Schema von Lungenkreislauf und Körperkreislauf" viewBox="0 0 520 380"><defs><marker id="krr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#dc2626"/></marker><marker id="krb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#2563eb"/></marker><marker id="krk" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="fk"/></marker></defs>
<rect x="150" y="20" width="160" height="60" rx="14" class="box"/>
<text x="230" y="47" class="t c b">Lunge</text><text x="230" y="66" class="t c s m">Gasaustausch</text>
<rect x="150" y="160" width="76" height="60" rx="12" class="vb"/>
<rect x="234" y="160" width="76" height="60" rx="12" class="vr"/>
<text x="188" y="186" class="t c s b">rechtes</text><text x="188" y="203" class="t c s b">Herz</text>
<text x="272" y="186" class="t c s b">linkes</text><text x="272" y="203" class="t c s b">Herz</text>
<rect x="150" y="300" width="160" height="60" rx="14" class="box"/>
<text x="230" y="327" class="t c b">Körperorgane</text><text x="230" y="346" class="t c s m">Gehirn, Muskeln, Darm …</text>
<line x1="188" y1="158" x2="188" y2="84" class="ab" marker-end="url(#krb)"/>
<line x1="272" y1="82" x2="272" y2="156" class="ar" marker-end="url(#krr)"/>
<line x1="272" y1="222" x2="272" y2="296" class="ar" marker-end="url(#krr)"/>
<line x1="188" y1="298" x2="188" y2="224" class="ab" marker-end="url(#krb)"/>
<text x="178" y="125" class="t s e">Lungenarterien</text>
<text x="282" y="125" class="t s">Lungenvenen</text>
<text x="178" y="265" class="t s e">Hohlvenen</text>
<text x="282" y="265" class="t s">Aorta, Arterien</text>
<text x="505" y="118" class="t s m e">kleiner Kreislauf</text><text x="505" y="135" class="t s m e">(Lungenkreislauf)</text>
<text x="505" y="258" class="t s m e">großer Kreislauf</text><text x="505" y="275" class="t s m e">(Körperkreislauf)</text>
<rect x="10" y="340" width="12" height="12" rx="3" fill="#dc2626"/><text x="28" y="351" class="t s">sauerstoffreich</text>
<rect x="10" y="320" width="12" height="12" rx="3" fill="#2563eb"/><text x="28" y="331" class="t s">sauerstoffarm</text>
</svg><figcaption>Kleiner und großer Kreislauf. Arterien führen vom Herzen weg, Venen zum Herzen hin – die Lungenarterien führen deshalb sauerstoffarmes Blut.</figcaption></figure>

<h3>Vitalparameter (Erwachsene, Ruhe)</h3>
<table>
  <thead><tr><th>Parameter</th><th>Normbereich</th><th>Abweichungen</th></tr></thead>
  <tbody>
    <tr><td>Puls</td><td>60–100/min</td><td>&lt; 60 Bradykardie, &gt; 100 Tachykardie</td></tr>
    <tr><td>Atemfrequenz</td><td>12–20/min</td><td>Bradypnoe, Tachypnoe, Apnoe (Atemstillstand)</td></tr>
    <tr><td>Blutdruck</td><td>optimal &lt; 120/80 mmHg</td><td>Hypertonie ab 140/90 mmHg, Hypotonie unter ca. 100 mmHg systolisch</td></tr>
    <tr><td>Sauerstoffsättigung (SpO₂)</td><td>≥ 95 %</td><td>&lt; 90 % kritisch</td></tr>
    <tr><td>Körpertemperatur</td><td>ca. 36,3–37,4 °C</td><td>subfebril bis 38 °C, Fieber &gt; 38 °C</td></tr>
    <tr><td>Blutzucker (nüchtern)</td><td>70–99 mg/dl</td><td>Hypoglykämie &lt; 70 mg/dl (schwer &lt; 54 mg/dl)</td></tr>
  </tbody>
</table>
<p>Bei Kindern sind Puls und Atemfrequenz höher (Säugling: Puls ca. 110–160/min, Atmung ca. 30–40/min).</p>

<h3>Blutdruckmessung nach Riva-Rocci (RR)</h3>
<ul>
  <li>Patient sitzt ca. 3–5 Minuten ruhig, Arm auf Herzhöhe, Manschette passend zum Oberarmumfang, ca. 2–3 cm oberhalb der Ellenbeuge.</li>
  <li>Manschette ca. 30 mmHg über den Punkt aufpumpen, an dem der Radialispuls verschwindet, langsam ablassen (2–3 mmHg pro Sekunde).</li>
  <li>Erster hörbarer Ton (Korotkow-Geräusch) = <strong>systolischer</strong> Wert, Verschwinden der Töne = <strong>diastolischer</strong> Wert.</li>
  <li>Bei der Erstmessung an <strong>beiden Armen</strong> messen; weiter am Arm mit dem höheren Wert.</li>
</ul>
`
    },
    {
      id: 'rettungskette',
      title: 'Notruf, Rettungskette und Ersteinschätzung',
      content: `
<h3>Die Rettungskette</h3>
<ol>
  <li><strong>Sofortmaßnahmen</strong> – Eigenschutz, Gefahrenbereich sichern, lebensrettende Maßnahmen</li>
  <li><strong>Notruf</strong> – 112</li>
  <li><strong>Erste Hilfe</strong></li>
  <li><strong>Rettungsdienst</strong></li>
  <li><strong>Krankenhaus</strong></li>
</ol>

<figure class="fig"><svg role="img" aria-label="Die fünf Glieder der Rettungskette" viewBox="0 0 650 104"><rect x="10" y="20" width="108" height="64" rx="32" class="chain"/><text x="64" y="48" class="t c s b">Sofort-</text><text x="64" y="66" class="t c s b">maßnahmen</text><rect x="106" y="44" width="44" height="16" rx="8" class="chain2"/><rect x="138" y="20" width="108" height="64" rx="32" class="chain"/><text x="192" y="48" class="t c s b">Notruf</text><text x="192" y="66" class="t c s b">112</text><rect x="234" y="44" width="44" height="16" rx="8" class="chain2"/><rect x="266" y="20" width="108" height="64" rx="32" class="chain"/><text x="320" y="48" class="t c s b">Erste</text><text x="320" y="66" class="t c s b">Hilfe</text><rect x="362" y="44" width="44" height="16" rx="8" class="chain2"/><rect x="394" y="20" width="108" height="64" rx="32" class="chain"/><text x="448" y="48" class="t c s b">Rettungs-</text><text x="448" y="66" class="t c s b">dienst</text><rect x="490" y="44" width="44" height="16" rx="8" class="chain2"/><rect x="522" y="20" width="108" height="64" rx="32" class="chain"/><text x="576" y="48" class="t c s b">Kranken-</text><text x="576" y="66" class="t c s b">haus</text></svg><figcaption>Die Rettungskette: Jedes Glied muss funktionieren – die Glieder 1–3 liegen bei den Ersthelfern, also auch beim Praxisteam.</figcaption></figure>

<h3>Der Notruf 112 – die W-Fragen</h3>
<ul>
  <li><strong>Wo</strong> ist der Notfallort?</li>
  <li><strong>Was</strong> ist geschehen?</li>
  <li><strong>Wie viele</strong> Betroffene?</li>
  <li><strong>Welche</strong> Verletzungen/Erkrankungen?</li>
  <li><strong>Warten</strong> auf Rückfragen – nicht auflegen!</li>
</ul>
<div class="info"><strong>116 117</strong> ist die Nummer des ärztlichen Bereitschaftsdienstes für dringende, aber nicht lebensbedrohliche Fälle außerhalb der Sprechzeiten. <strong>112</strong> bei Lebensgefahr.</div>

<h3>Ersteinschätzung nach dem ABCDE-Schema</h3>
<table>
  <thead><tr><th></th><th>Prüfen</th><th>Maßnahmen (Beispiele)</th></tr></thead>
  <tbody>
    <tr><td><strong>A</strong> – Airway</td><td>Atemwege frei?</td><td>Kopf überstrecken, Fremdkörper entfernen</td></tr>
    <tr><td><strong>B</strong> – Breathing</td><td>Atmung, Atemfrequenz, SpO₂</td><td>Oberkörper hoch, Sauerstoff (ärztl. Anordnung)</td></tr>
    <tr><td><strong>C</strong> – Circulation</td><td>Puls, Blutdruck, Hautfarbe, Blutungen</td><td>Blutung stillen, Schocklage</td></tr>
    <tr><td><strong>D</strong> – Disability</td><td>Bewusstsein, Pupillen, Blutzucker</td><td>Seitenlage, BZ messen</td></tr>
    <tr><td><strong>E</strong> – Exposure/Environment</td><td>Untersuchung des ganzen Körpers, Temperatur</td><td>Wärmeerhalt</td></tr>
  </tbody>
</table>

<h3>Bewusstsein prüfen</h3>
<p>Laut ansprechen, leicht an den Schultern rütteln. Reagiert die Person nicht: um Hilfe rufen, Atemwege freimachen (Kopf überstrecken, Kinn anheben) und <strong>höchstens 10 Sekunden</strong> die Atmung prüfen (sehen, hören, fühlen).</p>
<ul>
  <li><strong>Bewusstlos, normale Atmung</strong> → <strong>stabile Seitenlage</strong>, Notruf, Atmung regelmäßig kontrollieren.</li>
  <li><strong>Bewusstlos, keine normale Atmung</strong> (auch Schnappatmung!) → <strong>Herz-Lungen-Wiederbelebung</strong>.</li>
</ul>

<h3>Notfallmanagement in der Praxis</h3>
<ul>
  <li>Notfallausstattung (Notfallkoffer, Sauerstoff, Beatmungsbeutel, AED, Notfallmedikamente) an einem festen, bekannten Ort.</li>
  <li><strong>Regelmäßige Kontrolle</strong> auf Vollständigkeit, Funktion und Verfallsdaten (Checkliste, Dokumentation).</li>
  <li>Klare Aufgabenverteilung im Team, regelmäßige Notfalltrainings.</li>
  <li>Notfall dokumentieren: Uhrzeit, Maßnahmen, Medikamente, Vitalwerte.</li>
</ul>
`
    },
    {
      id: 'reanimation',
      title: 'Herz-Lungen-Wiederbelebung (Basic Life Support)',
      content: `
<p>Grundlage sind die Leitlinien des <strong>European Resuscitation Council (ERC)</strong> bzw. des Deutschen Rates für Wiederbelebung.</p>

<h3>Ablauf beim Erwachsenen</h3>
<ol>
  <li>Bewusstsein prüfen → keine Reaktion</li>
  <li>Hilfe rufen, Atemwege freimachen, Atmung prüfen (max. 10 Sek.)</li>
  <li>Keine normale Atmung → <strong>Notruf 112</strong> und <strong>AED</strong> holen lassen</li>
  <li><strong>30 Thoraxkompressionen</strong>, dann <strong>2 Beatmungen</strong> (30 : 2)</li>
  <li>Sobald der AED da ist: einschalten und den Sprachanweisungen folgen</li>
  <li>Fortsetzen, bis der Rettungsdienst übernimmt oder die Person normal atmet</li>
</ol>

<table>
  <thead><tr><th>Herzdruckmassage beim Erwachsenen</th><th></th></tr></thead>
  <tbody>
    <tr><td>Druckpunkt</td><td>Mitte des Brustkorbs (untere Hälfte des Brustbeins)</td></tr>
    <tr><td>Drucktiefe</td><td>5–6 cm</td></tr>
    <tr><td>Frequenz</td><td>100–120 pro Minute</td></tr>
    <tr><td>Verhältnis</td><td>30 Kompressionen : 2 Beatmungen</td></tr>
    <tr><td>Wichtig</td><td>harte Unterlage, Brustkorb vollständig entlasten, Unterbrechungen minimieren, Helfer alle 2 Minuten wechseln</td></tr>
  </tbody>
</table>

<h3>Automatisierter externer Defibrillator (AED)</h3>
<p>Der AED analysiert den Herzrhythmus und gibt bei <strong>Kammerflimmern</strong> einen Schock ab. Elektroden: rechts unterhalb des Schlüsselbeins und links seitlich unter der Achsel. Während Analyse und Schock <strong>niemand den Patienten berühren</strong>. Je früher die Defibrillation, desto höher die Überlebenschance.</p>

<h3>Kinder (professionelle Helfer)</h3>
<ul>
  <li>Sobald ein Kreislaufstillstand erkannt ist, sofort den <strong>Notruf 112</strong> absetzen (nach ERC-Leitlinien 2025 noch vor den Beatmungen; allein am besten per Handy mit Lautsprecher).</li>
  <li>Dann <strong>5 initiale Beatmungen</strong>, anschließend <strong>15 : 2</strong>.</li>
  <li>Drucktiefe: mindestens <strong>ein Drittel</strong> des Brustkorbdurchmessers (Säugling ca. 4 cm, Kind ca. 5 cm).</li>
  <li>Säugling: Kompression mit 2 Fingern oder Zwei-Daumen-Technik; Kopf in Neutralposition (nicht überstrecken).</li>
</ul>
<div class="merke"><strong>Merke:</strong> Bei Kindern ist ein Kreislaufstillstand meist Folge eines Sauerstoffmangels – deshalb beginnt man mit Beatmungen.</div>

<h3>Fremdkörperaspiration (Erwachsene)</h3>
<p>Wirksamer Husten → zum Husten ermutigen. Unwirksamer Husten → bis zu <strong>5 Rückenschläge</strong> zwischen die Schulterblätter, danach bis zu <strong>5 Oberbauchkompressionen</strong> (Heimlich-Manöver), im Wechsel. Wird die Person bewusstlos → Reanimation.</p>
`
    },
    {
      id: 'notfaelle',
      title: 'Typische Notfälle in der Praxis',
      content: `
<table>
  <thead><tr><th>Notfall</th><th>Anzeichen</th><th>Maßnahmen (Assistenz)</th></tr></thead>
  <tbody>
    <tr><td><strong>Akutes Koronarsyndrom / Herzinfarkt</strong></td><td>Brustschmerz &gt; 5 Min., Ausstrahlung in linken Arm, Kiefer, Oberbauch; Angst, Kaltschweißigkeit, Übelkeit. Frauen oft untypisch.</td><td>Arzt, 112, Oberkörper hoch, beengende Kleidung öffnen, nicht laufen lassen, EKG, Vitalwerte, i.v.-Zugang vorbereiten</td></tr>
    <tr><td><strong>Schlaganfall</strong></td><td>Plötzliche Lähmung, hängender Mundwinkel, Sprach- und Sehstörungen</td><td>FAST-Test, 112 („Time is brain"), Oberkörper ca. 30° hoch, Uhrzeit des Symptombeginns notieren, nichts zu essen/trinken</td></tr>
    <tr><td><strong>Volumenmangelschock</strong></td><td>Puls schnell und schwach, Blutdruck niedrig, blasse, kalte, feuchte Haut, Unruhe</td><td>Schocklage (Beine hoch), Blutung stillen, Wärmeerhalt, Infusion vorbereiten</td></tr>
    <tr><td><strong>Anaphylaxie</strong></td><td>Juckreiz, Quaddeln, Schwellungen, Atemnot, Blutdruckabfall – z. B. nach Injektion oder Insektenstich</td><td>Allergenzufuhr stoppen, Arzt, 112, Adrenalin i.m. nach ärztlicher Anordnung vorbereiten, Lagerung nach Zustand</td></tr>
    <tr><td><strong>Hypoglykämie</strong></td><td>Zittern, Schwitzen, Heißhunger, Unruhe, Verwirrtheit bis Bewusstlosigkeit</td><td>BZ messen; bei Bewusstsein: Traubenzucker/zuckerhaltige Getränke; bewusstlos: nichts in den Mund, Arzt (Glukose i.v.)</td></tr>
    <tr><td><strong>Asthmaanfall</strong></td><td>Atemnot, verlängerte Ausatmung, Giemen, Angst</td><td>Oberkörper hoch, Kutschersitz, Lippenbremse, Notfallspray, Sauerstoff nach Anordnung</td></tr>
    <tr><td><strong>Krampfanfall</strong></td><td>Bewusstlosigkeit, Zuckungen</td><td>Vor Verletzungen schützen, nicht festhalten, nichts zwischen die Zähne, Zeit messen; danach Seitenlage</td></tr>
    <tr><td><strong>Synkope</strong> (Kreislaufkollaps)</td><td>kurze Bewusstlosigkeit, Blässe, oft nach langem Stehen oder Blutentnahme</td><td>Flach lagern, Beine hoch, Vitalwerte, langsam aufrichten</td></tr>
  </tbody>
</table>

<div class="merke"><strong>FAST-Test bei Schlaganfall:</strong> <strong>F</strong>ace – Lächeln lassen (Mundwinkel hängend?), <strong>A</strong>rms – beide Arme heben (sinkt einer ab?), <strong>S</strong>peech – Satz nachsprechen (verwaschen?), <strong>T</strong>ime – sofort 112.</div>

<h3>Schockindex</h3>
<p><strong>Schockindex = Puls ÷ systolischer Blutdruck.</strong> Normal ca. 0,5. Ein Wert <strong>über 1</strong> weist auf einen drohenden Schock hin (z. B. Puls 120, RR 100 systolisch → 1,2).</p>

<h3>Lagerungen im Überblick</h3>
<ul>
  <li><strong>Stabile Seitenlage:</strong> Bewusstlosigkeit mit erhaltener Atmung</li>
  <li><strong>Schocklage:</strong> Beine ca. 20–30 cm hoch (Volumenmangel) – <em>nicht</em> bei Herz-, Kopf-, Brustkorbverletzungen oder Atemnot</li>
  <li><strong>Oberkörperhochlage:</strong> Atemnot, Herzinfarkt, Herzinsuffizienz, Schlaganfall</li>
  <li><strong>Knierolle / Beine angewinkelt:</strong> Bauchschmerzen (entspannt die Bauchdecke)</li>
  <li><strong>Flachlagerung:</strong> Verdacht auf Wirbelsäulenverletzung</li>
</ul>
`
    }
    ,{
      id: 'ekg',
      title: 'EKG und Funktionsdiagnostik',
      content: `
<p>Das <strong>Elektrokardiogramm (EKG)</strong> zeichnet die elektrische Aktivität des Herzens auf. Das Anlegen und Schreiben gehört zu den häufigsten Aufgaben der MFA; die Befundung macht die Ärztin/der Arzt.</p>

<h3>Vorbereitung</h3>
<ul>
  <li>Patient liegt entspannt in Rückenlage, Oberkörper frei, nicht frierend (Muskelzittern stört)</li>
  <li>Elektroden-Stellen ggf. entfetten, bei starker Behaarung rasieren</li>
  <li>Metall, Handy und Kabel nicht auf dem Körper; Patient nicht sprechen lassen</li>
</ul>

<h3>Ableitungen und Elektroden</h3>
<table>
  <thead><tr><th>Extremitätenelektrode</th><th>Farbe</th></tr></thead>
  <tbody>
    <tr><td>Rechter Arm</td><td><strong>rot</strong></td></tr>
    <tr><td>Linker Arm</td><td><strong>gelb</strong></td></tr>
    <tr><td>Linkes Bein</td><td><strong>grün</strong></td></tr>
    <tr><td>Rechtes Bein (Erdung)</td><td><strong>schwarz</strong></td></tr>
  </tbody>
</table>
<div class="merke"><strong>Eselsbrücke „Ampel":</strong> Am rechten Arm beginnend im Uhrzeigersinn rot – gelb – grün, dann schwarz am rechten Bein („Sonne scheint auf den Bauch, Rasen an den Beinen").</div>
<p>Daraus ergeben sich die bipolaren Ableitungen <strong>nach Einthoven (I, II, III)</strong> und die unipolaren <strong>nach Goldberger (aVR, aVL, aVF)</strong>.</p>
<p><strong>Brustwandableitungen nach Wilson (V1–V6):</strong></p>
<table>
  <thead><tr><th>Elektrode</th><th>Position</th></tr></thead>
  <tbody>
    <tr><td>V1</td><td>4. Zwischenrippenraum (ICR) rechts neben dem Brustbein</td></tr>
    <tr><td>V2</td><td>4. ICR links neben dem Brustbein</td></tr>
    <tr><td>V3</td><td>zwischen V2 und V4</td></tr>
    <tr><td>V4</td><td>5. ICR links in der Medioklavikularlinie</td></tr>
    <tr><td>V5</td><td>vordere Axillarlinie in Höhe von V4</td></tr>
    <tr><td>V6</td><td>mittlere Axillarlinie in Höhe von V4</td></tr>
  </tbody>
</table>

<figure class="fig"><svg role="img" aria-label="Lage der EKG-Elektroden an Extremitäten und Brustwand" viewBox="0 0 520 430">
<circle cx="260" cy="45" r="28" class="body"/>
<path d="M200 82 Q260 72 320 82 L352 100 L350 300 Q260 318 170 300 L168 100 Z" class="body"/>
<path d="M168 104 L110 290" class="limb"/><path d="M352 104 L410 290" class="limb"/>
<path d="M205 305 L195 410" class="limb"/><path d="M315 305 L325 410" class="limb"/>
<line x1="260" y1="92" x2="260" y2="220" class="ln"/>
<line x1="176" y1="152" x2="350" y2="152" class="dash"/><line x1="176" y1="182" x2="350" y2="182" class="dash"/>
<line x1="305" y1="88" x2="305" y2="300" class="dash"/>
<text x="172" y="148" class="t xs m e">4. ICR</text><text x="172" y="178" class="t xs m e">5. ICR</text>
<text x="305" y="320" class="t xs m c">MCL</text>
<circle cx="246" cy="152" r="7" class="ve"/><text x="232" y="140" class="t xs b e">V1</text>
<circle cx="274" cy="152" r="7" class="ve"/><text x="276" y="140" class="t xs b">V2</text>
<circle cx="290" cy="167" r="7" class="ve"/><text x="276" y="198" class="t xs b e">V3</text>
<circle cx="305" cy="182" r="7" class="ve"/><text x="300" y="203" class="t xs b">V4</text>
<circle cx="328" cy="184" r="7" class="ve"/><text x="326" y="210" class="t xs b">V5</text>
<circle cx="350" cy="186" r="7" class="ve"/><text x="364" y="190" class="t xs b">V6</text>
<circle cx="110" cy="290" r="12" fill="#dc2626"/><text x="96" y="296" class="t s b e">rot</text>
<circle cx="410" cy="290" r="12" fill="#eab308"/><text x="428" y="296" class="t s b">gelb</text>
<circle cx="325" cy="410" r="12" fill="#16a34a"/><text x="343" y="415" class="t s b">grün</text>
<circle cx="195" cy="410" r="12" fill="#111827" class="blk"/><text x="177" y="415" class="t s b e">schwarz</text>
<text x="40" y="24" class="t s m">rechte Körperseite</text><text x="480" y="24" class="t s m e">linke Körperseite</text>
</svg><figcaption>EKG-Elektroden, Ansicht von vorn: Extremitätenelektroden im Uhrzeigersinn rot – gelb – grün – schwarz (Ampel), Brustwandelektroden V1–V6 nach Wilson. Die rechte Körperseite des Patienten liegt in der Abbildung links.</figcaption></figure>

<h3>Die EKG-Kurve</h3>
<ul>
  <li><strong>P-Welle</strong> – Erregung der Vorhöfe</li>
  <li><strong>PQ-Zeit</strong> – Überleitung von den Vorhöfen auf die Kammern</li>
  <li><strong>QRS-Komplex</strong> – Erregung der Kammern</li>
  <li><strong>ST-Strecke</strong> und <strong>T-Welle</strong> – Erregungsrückbildung der Kammern (ST-Hebung: Hinweis auf Herzinfarkt!)</li>
</ul>

<figure class="fig"><svg role="img" aria-label="EKG-Kurve mit P-Welle, QRS-Komplex und T-Welle" viewBox="0 0 600 250"><line x1="20" y1="10" x2="20" y2="170" class="grid"/><line x1="40" y1="10" x2="40" y2="170" class="grid"/><line x1="60" y1="10" x2="60" y2="170" class="grid"/><line x1="80" y1="10" x2="80" y2="170" class="grid"/><line x1="100" y1="10" x2="100" y2="170" class="grid"/><line x1="120" y1="10" x2="120" y2="170" class="grid"/><line x1="140" y1="10" x2="140" y2="170" class="grid"/><line x1="160" y1="10" x2="160" y2="170" class="grid"/><line x1="180" y1="10" x2="180" y2="170" class="grid"/><line x1="200" y1="10" x2="200" y2="170" class="grid"/><line x1="220" y1="10" x2="220" y2="170" class="grid"/><line x1="240" y1="10" x2="240" y2="170" class="grid"/><line x1="260" y1="10" x2="260" y2="170" class="grid"/><line x1="280" y1="10" x2="280" y2="170" class="grid"/><line x1="300" y1="10" x2="300" y2="170" class="grid"/><line x1="320" y1="10" x2="320" y2="170" class="grid"/><line x1="340" y1="10" x2="340" y2="170" class="grid"/><line x1="360" y1="10" x2="360" y2="170" class="grid"/><line x1="380" y1="10" x2="380" y2="170" class="grid"/><line x1="400" y1="10" x2="400" y2="170" class="grid"/><line x1="420" y1="10" x2="420" y2="170" class="grid"/><line x1="440" y1="10" x2="440" y2="170" class="grid"/><line x1="460" y1="10" x2="460" y2="170" class="grid"/><line x1="480" y1="10" x2="480" y2="170" class="grid"/><line x1="500" y1="10" x2="500" y2="170" class="grid"/><line x1="520" y1="10" x2="520" y2="170" class="grid"/><line x1="540" y1="10" x2="540" y2="170" class="grid"/><line x1="560" y1="10" x2="560" y2="170" class="grid"/><line x1="580" y1="10" x2="580" y2="170" class="grid"/><line x1="20" y1="10" x2="580" y2="10" class="grid"/><line x1="20" y1="30" x2="580" y2="30" class="grid"/><line x1="20" y1="50" x2="580" y2="50" class="grid"/><line x1="20" y1="70" x2="580" y2="70" class="grid"/><line x1="20" y1="90" x2="580" y2="90" class="grid"/><line x1="20" y1="110" x2="580" y2="110" class="grid"/><line x1="20" y1="130" x2="580" y2="130" class="grid"/><line x1="20" y1="150" x2="580" y2="150" class="grid"/><line x1="20" y1="170" x2="580" y2="170" class="grid"/>
<path d="M20 140 H60 Q80 112 100 140 H138 L144 152 L156 30 L168 166 L176 140 H222 Q256 96 290 140 H360 Q380 112 400 140 H438 L444 152 L456 30 L468 166 L476 140 H522 Q556 96 580 140" class="ekg"/>
<text x="80" y="108" class="t b c">P</text><text x="140" y="170" class="t b e">Q</text><text x="164" y="26" class="t b">R</text><text x="176" y="184" class="t b">S</text><text x="256" y="92" class="t b c">T</text>
<path d="M60 200 V206 H144 V200" class="br"/><text x="102" y="222" class="t s c">PQ-Zeit</text>
<path d="M144 232 V238 H176 V232" class="br"/><text x="160" y="250" class="t s c">QRS</text>
<path d="M176 200 V206 H222 V200" class="br"/><text x="199" y="222" class="t s c">ST</text>
<text x="420" y="222" class="t s m c">nächste Herzaktion</text>
</svg><figcaption>Normale EKG-Kurve: P = Vorhoferregung, PQ = Überleitung, QRS = Kammererregung, ST-Strecke und T-Welle = Erregungsrückbildung.</figcaption></figure>
<p>Übliche Papiergeschwindigkeit: <strong>50 mm/s</strong> (auch 25 mm/s). Ausdruck mit Name, Geburtsdatum, Datum und Uhrzeit versehen und sofort der Ärztin/dem Arzt vorlegen, wenn der Patient Beschwerden hat.</p>

<h3>Störungen (Artefakte)</h3>
<p>Muskelzittern (Kälte, Anspannung), Wechselstromeinstreuung (50-Hz-Störung), Wackeln der Grundlinie durch Atmung oder lockere Elektroden, vertauschte Elektroden.</p>

<h3>Weitere Funktionsuntersuchungen</h3>
<table>
  <thead><tr><th>Untersuchung</th><th>Hinweise</th></tr></thead>
  <tbody>
    <tr><td><strong>Langzeit-EKG</strong></td><td>Meist 24 Std.; Patient führt ein Protokoll über Tätigkeiten und Beschwerden; nicht duschen</td></tr>
    <tr><td><strong>Langzeit-Blutdruckmessung</strong></td><td>24 Std., tagsüber ca. alle 15 Min., nachts ca. alle 30 Min.; Arm während der Messung ruhig halten</td></tr>
    <tr><td><strong>Belastungs-EKG</strong> (Ergometrie)</td><td>Stufenweise Belastung auf dem Fahrrad; <strong>Ärztin/Arzt anwesend</strong>, Notfallausrüstung und Defibrillator bereit</td></tr>
    <tr><td><strong>Spirometrie</strong> (Lungenfunktion)</td><td>Nasenklemme, Mundstück dicht umschließen, maximal einatmen und so kräftig und schnell wie möglich ausatmen; misst u. a. FEV1 und FVC</td></tr>
    <tr><td><strong>Pulsoxymetrie</strong></td><td>Sauerstoffsättigung am Finger; Nagellack und kalte Finger verfälschen die Messung</td></tr>
  </tbody>
</table>
`
    },
    {
      id: 'erkrankungen-herz-lunge',
      title: 'Herz-Kreislauf- und Atemwegserkrankungen',
      content: `
<h3>Arterielle Hypertonie</h3>
<table>
  <thead><tr><th>Einteilung (Praxismessung)</th><th>systolisch</th><th></th><th>diastolisch</th></tr></thead>
  <tbody>
    <tr><td>Optimal</td><td>&lt; 120</td><td>und</td><td>&lt; 80</td></tr>
    <tr><td>Normal</td><td>120–129</td><td>und/oder</td><td>80–84</td></tr>
    <tr><td>Hoch normal</td><td>130–139</td><td>und/oder</td><td>85–89</td></tr>
    <tr><td>Hypertonie Grad 1</td><td>140–159</td><td>und/oder</td><td>90–99</td></tr>
    <tr><td>Hypertonie Grad 2</td><td>160–179</td><td>und/oder</td><td>100–109</td></tr>
    <tr><td>Hypertonie Grad 3</td><td>≥ 180</td><td>und/oder</td><td>≥ 110</td></tr>
  </tbody>
</table>
<p>Bluthochdruck verursacht lange keine Beschwerden („stiller Killer"), schädigt aber Gefäße, Herz, Nieren, Augen und Gehirn. Therapie: Gewichtsabnahme, Bewegung, salzarme Kost, wenig Alkohol, Nichtrauchen, Medikamente.</p>

<h3>Weitere Herz-Kreislauf-Erkrankungen</h3>
<table>
  <thead><tr><th>Erkrankung</th><th>Kennzeichen</th></tr></thead>
  <tbody>
    <tr><td><strong>Koronare Herzkrankheit (KHK)</strong></td><td>Verengung der Herzkranzgefäße durch Arteriosklerose; <strong>Angina pectoris</strong> (Brustenge bei Belastung). Komplikation: Herzinfarkt</td></tr>
    <tr><td><strong>Herzinsuffizienz</strong></td><td>Herzschwäche; Linksherz: Atemnot, Husten; Rechtsherz: Beinödeme, Gewichtszunahme, Nykturie. Tägliches Wiegen!</td></tr>
    <tr><td><strong>Vorhofflimmern</strong></td><td>Häufigste Herzrhythmusstörung, unregelmäßiger Puls; Gefahr von Blutgerinnseln → <strong>Schlaganfall</strong>; Therapie mit Gerinnungshemmern</td></tr>
    <tr><td><strong>Tiefe Beinvenenthrombose</strong></td><td>Schwellung, Schmerz, Überwärmung eines Beins; Gefahr der <strong>Lungenembolie</strong> (plötzliche Atemnot, Brustschmerz)</td></tr>
    <tr><td><strong>Periphere arterielle Verschlusskrankheit (pAVK)</strong></td><td>„Schaufensterkrankheit": Wadenschmerz nach bestimmter Gehstrecke; Hauptrisiko Rauchen</td></tr>
    <tr><td><strong>Varikosis</strong></td><td>Krampfadern; Kompressionsstrümpfe, Bewegung</td></tr>
  </tbody>
</table>

<h3>Atemwegserkrankungen</h3>
<table>
  <thead><tr><th></th><th>Asthma bronchiale</th><th>COPD</th></tr></thead>
  <tbody>
    <tr><td>Beginn</td><td>oft Kindheit/Jugend, allergisch oder nicht-allergisch</td><td>meist ab 40 Jahren, Hauptursache Rauchen</td></tr>
    <tr><td>Verlauf</td><td>anfallsartig, Atemnot oft reversibel</td><td>fortschreitend, nicht vollständig reversibel</td></tr>
    <tr><td>Leitsymptome</td><td>Atemnot, Giemen, nächtlicher Husten</td><td>„AHA": Auswurf, Husten, Atemnot bei Belastung</td></tr>
  </tbody>
</table>
<ul>
  <li><strong>Spirometrie:</strong> Der <strong>Tiffeneau-Index</strong> (FEV1/FVC) unter 0,7 spricht für eine <strong>obstruktive</strong> Ventilationsstörung.</li>
  <li><strong>Peak-Flow-Meter:</strong> Patienten messen zu Hause die maximale Ausatemstromstärke und führen ein Tagebuch.</li>
  <li><strong>Inhalationstechnik</strong> schulen: Dosieraerosol schütteln, ausatmen, Mundstück umschließen, langsam tief einatmen und gleichzeitig auslösen, ca. 5–10 Sek. Luft anhalten; ggf. Inhalierhilfe (Spacer). Nach Kortison-Spray Mund ausspülen oder etwas essen.</li>
  <li>Weitere Erkrankungen: <strong>Pneumonie</strong> (Fieber, Husten, Atemnot), <strong>Bronchitis</strong>, Lungenkrebs.</li>
</ul>
`
    }
  ],
  cards: [
    { q: 'In welchen Kreislauf pumpt die rechte Herzkammer das Blut?', a: 'In den Lungenkreislauf (kleiner Kreislauf).' },
    { q: 'Welche Klappe liegt zwischen linkem Vorhof und linker Kammer?', a: 'Die Mitralklappe (Segelklappe).' },
    { q: 'Wie heißt der natürliche Taktgeber des Herzens?', a: 'Der Sinusknoten (60–80 Schläge/min).' },
    { q: 'Normaler Ruhepuls bei Erwachsenen?', a: '60–100 Schläge pro Minute.' },
    { q: 'Ab welchem Blutdruck spricht man von Hypertonie?', a: 'Ab 140/90 mmHg (wiederholt gemessen).' },
    { q: 'Welche W-Fragen gehören zum Notruf?', a: 'Wo? Was? Wie viele? Welche Verletzungen? Warten auf Rückfragen.' },
    { q: 'Verhältnis Kompression : Beatmung beim Erwachsenen?', a: '30 : 2.' },
    { q: 'Drucktiefe und Frequenz der Herzdruckmassage beim Erwachsenen?', a: '5–6 cm, 100–120 pro Minute.' },
    { q: 'Wie beginnt die Reanimation bei Kindern (professionelle Helfer)?', a: 'Mit 5 initialen Beatmungen, danach 15 : 2.' },
    { q: 'Was bedeutet FAST?', a: 'Face, Arms, Speech, Time – Schnelltest bei Verdacht auf Schlaganfall.' },
    { q: 'Wie berechnet man den Schockindex?', a: 'Puls ÷ systolischer Blutdruck; > 1 = Schockgefahr.' },
    { q: 'Lagerung bei Bewusstlosigkeit mit normaler Atmung?', a: 'Stabile Seitenlage.' },
    { q: 'Lagerung bei Herzinfarkt oder Atemnot?', a: 'Oberkörperhochlage.' },
    { q: 'Was tun bei Hypoglykämie eines wachen Patienten?', a: 'Traubenzucker bzw. zuckerhaltiges Getränk geben, Blutzucker kontrollieren, Arzt informieren.' },
    { q: 'Was bedeutet ABCDE?', a: 'Airway, Breathing, Circulation, Disability, Exposure – strukturierte Ersteinschätzung.' }
    ,{ q: 'Welche Farben haben die EKG-Extremitätenelektroden?', a: 'Rechter Arm rot, linker Arm gelb, linkes Bein grün, rechtes Bein schwarz.' }
    ,{ q: 'Wo liegt die Elektrode V1?', a: '4. Zwischenrippenraum rechts neben dem Brustbein.' }
    ,{ q: 'Wo liegt die Elektrode V4?', a: '5. Zwischenrippenraum links in der Medioklavikularlinie.' }
    ,{ q: 'Was zeigt die P-Welle?', a: 'Die Erregung der Vorhöfe.' }
    ,{ q: 'Was zeigt der QRS-Komplex?', a: 'Die Erregung der Herzkammern.' }
    ,{ q: 'Ab welchem Wert spricht man von Hypertonie Grad 2?', a: '160–179 mmHg systolisch und/oder 100–109 mmHg diastolisch.' }
    ,{ q: 'Typisches Symptom der pAVK?', a: 'Wadenschmerz nach einer bestimmten Gehstrecke („Schaufensterkrankheit").' }
    ,{ q: 'Was ist der Tiffeneau-Index?', a: 'FEV1/FVC; unter 0,7 Hinweis auf obstruktive Störung (z. B. COPD).' }
    ,{ q: 'Was muss nach der Inhalation eines Kortison-Sprays beachtet werden?', a: 'Mund ausspülen oder etwas essen (Schutz vor Mundsoor).' }
  ],
  quiz: [
    {
      q: 'Eine Person ist bewusstlos und zeigt nur noch Schnappatmung. Was ist zu tun?',
      options: ['Stabile Seitenlage', 'Schocklage', 'Notruf und sofortige Herz-Lungen-Wiederbelebung', 'Abwarten und Puls tasten'],
      correct: 2,
      explanation: 'Schnappatmung ist keine normale Atmung und ein Zeichen des Kreislaufstillstands → sofort Reanimation beginnen.'
    },
    {
      q: 'Welche Frequenz ist bei der Herzdruckmassage eines Erwachsenen richtig?',
      options: ['60–80/min', '80–100/min', '100–120/min', '130–150/min'],
      correct: 2,
      explanation: 'Laut ERC-Leitlinien 100–120 Kompressionen pro Minute bei 5–6 cm Drucktiefe.'
    },
    {
      q: 'Ein Patient hat Puls 130/min und einen systolischen Blutdruck von 90 mmHg. Wie hoch ist der Schockindex?',
      options: ['0,7', '1,0', 'ca. 1,4', '2,0'],
      correct: 2,
      explanation: '130 ÷ 90 ≈ 1,44. Ein Schockindex über 1 deutet auf einen Schock hin.'
    },
    {
      q: 'Welche Lagerung ist bei Verdacht auf Herzinfarkt richtig?',
      options: ['Schocklage', 'Oberkörperhochlage', 'Bauchlage', 'Kopftieflage'],
      correct: 1,
      explanation: 'Oberkörperhochlage entlastet das Herz. Die Schocklage würde das Herz zusätzlich belasten.'
    },
    {
      q: 'Welche Anzeichen sprechen für einen Schlaganfall? (2 Antworten)',
      options: ['Hängender Mundwinkel', 'Juckende Quaddeln', 'Plötzliche Sprachstörung', 'Heißhunger'],
      correct: [0, 2],
      explanation: 'Typische Zeichen: halbseitige Lähmung, hängender Mundwinkel, Sprach- und Sehstörungen (FAST-Test).'
    },
    {
      q: 'Wo liegt der Druckpunkt für die Herzdruckmassage beim Erwachsenen?',
      options: ['Linke Brustseite über dem Herzen', 'Mitte des Brustkorbs (untere Hälfte des Brustbeins)', 'Oberbauch', 'Oberes Drittel des Brustbeins'],
      correct: 1,
      explanation: 'Der Druckpunkt liegt in der Mitte des Brustkorbs auf der unteren Hälfte des Sternums.'
    },
    {
      q: 'Was ist bei einem Krampfanfall richtig?',
      options: ['Patienten festhalten, damit er sich nicht verletzt', 'Beißkeil zwischen die Zähne schieben', 'Gefährliche Gegenstände entfernen, Dauer des Anfalls messen', 'Kaltes Wasser ins Gesicht schütten'],
      correct: 2,
      explanation: 'Während des Anfalls nur vor Verletzungen schützen und die Zeit messen. Nicht festhalten, nichts in den Mund.'
    },
    {
      q: 'Welche Telefonnummer hat der ärztliche Bereitschaftsdienst?',
      options: ['110', '112', '116 117', '19222'],
      correct: 2,
      explanation: '116 117 ist bundesweit der ärztliche Bereitschaftsdienst für nicht lebensbedrohliche, aber dringende Fälle.'
    },
    {
      q: 'Wann gibt der AED einen Schock ab?',
      options: ['Bei jedem bewusstlosen Patienten', 'Wenn er einen schockbaren Rhythmus wie Kammerflimmern erkennt', 'Nur wenn der Helfer es manuell auswählt', 'Bei Asystolie (Nulllinie)'],
      correct: 1,
      explanation: 'Der AED analysiert den Rhythmus und empfiehlt nur bei schockbaren Rhythmen (Kammerflimmern, pulslose ventrikuläre Tachykardie) einen Schock.'
    },
    {
      q: 'Eine Patientin wird nach einer Impfung unruhig, bekommt Quaddeln und Atemnot. Was liegt am wahrscheinlichsten vor?',
      options: ['Hypoglykämie', 'Anaphylaktische Reaktion', 'Synkope', 'Lungenembolie'],
      correct: 1,
      explanation: 'Haut- und Atemwegssymptome kurz nach Kontakt mit einem Allergen sprechen für eine Anaphylaxie → Arzt sofort informieren, Notfallmedikamente vorbereiten.'
    }
    ,{
      q: 'Welche Elektrode gehört an den linken Arm?',
      options: ['Rot', 'Gelb', 'Grün', 'Schwarz'],
      correct: 1,
      explanation: 'Rechter Arm rot, linker Arm gelb, linkes Bein grün, rechtes Bein schwarz („Ampel").'
    }
    ,{
      q: 'Ein EKG zeigt eine stark zitternde Grundlinie. Was ist eine wahrscheinliche Ursache?',
      options: ['Der Patient friert oder ist angespannt', 'Die Papiergeschwindigkeit ist zu hoch', 'Der Patient ist nüchtern', 'Die Elektroden sind zu sauber'],
      correct: 0,
      explanation: 'Muskelzittern durch Kälte oder Anspannung ist ein typisches Artefakt. Patient zudecken und entspannen lassen.'
    }
    ,{
      q: 'Welche Aussagen zum Belastungs-EKG sind richtig? (2 Antworten)',
      options: ['Eine Ärztin/ein Arzt muss anwesend sein', 'Es darf von der MFA allein durchgeführt werden', 'Defibrillator und Notfallausrüstung müssen bereitstehen', 'Es wird im Schlaf durchgeführt'],
      correct: [0, 2],
      explanation: 'Bei der Ergometrie können Rhythmusstörungen oder Ischämien auftreten; ärztliche Anwesenheit und Notfallbereitschaft sind Pflicht.'
    }
    ,{
      q: 'Ein Patient mit Herzinsuffizienz nimmt in 3 Tagen 2 kg zu und hat geschwollene Knöchel. Was bedeutet das am ehesten?',
      options: ['Er isst zu viel', 'Wassereinlagerung – Hinweis auf eine Verschlechterung der Herzinsuffizienz', 'Ein normaler Befund', 'Muskelaufbau durch Sport'],
      correct: 1,
      explanation: 'Schnelle Gewichtszunahme bei Herzinsuffizienz spricht für Ödeme. Ärztin informieren.'
    }
    ,{
      q: 'Welche Erkrankung erhöht durch Blutgerinnsel im Vorhof das Schlaganfallrisiko besonders?',
      options: ['Varikosis', 'Vorhofflimmern', 'Asthma bronchiale', 'Hypotonie'],
      correct: 1,
      explanation: 'Beim Vorhofflimmern können sich im linken Vorhof Gerinnsel bilden, die ins Gehirn verschleppt werden.'
    }
    ,{
      q: 'Welche Leitsymptome sind typisch für die COPD?',
      options: ['Juckreiz, Quaddeln, Schwellung', 'Auswurf, Husten, Atemnot bei Belastung', 'Fieber, Hautausschlag, Gelenkschmerz', 'Durst, Polyurie, Gewichtsverlust'],
      correct: 1,
      explanation: 'Merkhilfe „AHA": Auswurf, Husten, Atemnot.'
    }
  ]
});
