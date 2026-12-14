/* Fehlersuchbilder: gezeichnete Praxisszenen mit versteckten Fehlern.
 * errors: x, y, r = Trefferkreis im SVG-Koordinatensystem (viewBox 0 0 800 500).
 * Stand: Dezember 2026. Grundlagen: TRBA 250 (Schmuckverbot, Essverbot, Kanülenabwurf),
 * KRINKO/RKI (Flächendesinfektion, Kühlkette 2–8 °C), DSGVO und § 203 StGB (Schweigepflicht).
 */
(function () {
  const person = (x, y, o) => {
    const skin = o.skin || '#f1c9a5'; const top = o.top || '#ffffff'; const hair = o.hair || '#5b3a29';
    return `<g>
      ${o.legs === false ? '' : `<rect x="${x - 22}" y="${y + 120}" width="18" height="110" rx="6" fill="${o.pants || '#2f4858'}"/><rect x="${x + 4}" y="${y + 120}" width="18" height="110" rx="6" fill="${o.pants || '#2f4858'}"/>`}
      <rect x="${x - 32}" y="${y + 26}" width="64" height="104" rx="18" fill="${top}" stroke="#9db0ad" stroke-width="1.5"/>
      <circle cx="${x}" cy="${y}" r="22" fill="${skin}"/><circle cx="${x - 7}" cy="${y + 2}" r="2.2" fill="#33413f"/><circle cx="${x + 7}" cy="${y + 2}" r="2.2" fill="#33413f"/><path d="M${x - 6} ${y + 10} q6 5 12 0" stroke="#a0522d" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M${x - 22} ${y - 2} a22 22 0 0 1 44 0 q-8 -12 -22 -10 q-14 -2 -22 10z" fill="${hair}"/>
    </g>`;
  };

  const raum = `<svg viewBox="0 0 800 500" role="img" aria-label="Behandlungsraum einer Arztpraxis">
    <rect width="800" height="340" fill="#e7f0ef"/><rect y="340" width="800" height="160" fill="#c9d4d2"/>
    <line x1="0" y1="340" x2="800" y2="340" stroke="#aebbb9" stroke-width="3"/>
    <!-- Hängeschrank -->
    <rect x="30" y="40" width="300" height="90" rx="6" fill="#d5e0de" stroke="#a9b9b6" stroke-width="2"/>
    <line x1="130" y1="40" x2="130" y2="130" stroke="#a9b9b6" stroke-width="2"/><line x1="230" y1="40" x2="230" y2="130" stroke="#a9b9b6" stroke-width="2"/>
    <!-- Wandspender Händedesinfektion (korrekt) -->
    <rect x="365" y="60" width="34" height="62" rx="6" fill="#ffffff" stroke="#8aa09d" stroke-width="2"/><rect x="372" y="122" width="20" height="8" fill="#8aa09d"/>
    <text x="382" y="95" font-size="9" text-anchor="middle" fill="#5d6e6c">HDM</text>
    <!-- Uhr und Plakat -->
    <circle cx="620" cy="70" r="26" fill="#fff" stroke="#8aa09d" stroke-width="3"/><line x1="620" y1="70" x2="620" y2="54" stroke="#33413f" stroke-width="3"/><line x1="620" y1="70" x2="632" y2="76" stroke="#33413f" stroke-width="3"/>
    <rect x="470" y="40" width="90" height="110" rx="4" fill="#fff" stroke="#a9b9b6" stroke-width="2"/>
    <text x="515" y="62" font-size="11" text-anchor="middle" font-weight="700" fill="#0f766e">Hände-</text><text x="515" y="76" font-size="11" text-anchor="middle" font-weight="700" fill="#0f766e">hygiene</text>
    <circle cx="500" cy="105" r="12" fill="#d9f0ed"/><circle cx="530" cy="105" r="12" fill="#d9f0ed"/><rect x="488" y="125" width="54" height="6" rx="3" fill="#d9f0ed"/>
    <!-- Arbeitsfläche -->
    <rect x="30" y="268" width="300" height="150" fill="#cdd9d7" stroke="#a9b9b6" stroke-width="2"/>
    <line x1="130" y1="268" x2="130" y2="418" stroke="#a9b9b6" stroke-width="2"/><line x1="230" y1="268" x2="230" y2="418" stroke="#a9b9b6" stroke-width="2"/>
    <rect x="22" y="252" width="316" height="18" rx="3" fill="#9fb4b1"/>
    <!-- Blutröhrchen ohne Beschriftung -->
    <rect x="50" y="228" width="84" height="24" rx="3" fill="#7d8f8c"/>
    <g fill="#f3f7f7" stroke="#8aa09d" stroke-width="1.5">
      <rect x="58" y="188" width="11" height="46" rx="4"/><rect x="76" y="188" width="11" height="46" rx="4"/><rect x="94" y="188" width="11" height="46" rx="4"/><rect x="112" y="188" width="11" height="46" rx="4"/>
    </g>
    <rect x="57" y="182" width="13" height="10" rx="2" fill="#c0392b"/><rect x="75" y="182" width="13" height="10" rx="2" fill="#27ae60"/><rect x="93" y="182" width="13" height="10" rx="2" fill="#8e44ad"/><rect x="111" y="182" width="13" height="10" rx="2" fill="#5dade2"/>
    <!-- Kaffee und Brötchen -->
    <rect x="160" y="222" width="28" height="30" rx="4" fill="#ffffff" stroke="#8aa09d" stroke-width="1.5"/><path d="M188 230 q10 0 10 9 q0 9 -10 9" fill="none" stroke="#8aa09d" stroke-width="2"/>
    <path d="M168 214 q-4 -8 2 -14 M178 214 q-4 -8 2 -14" fill="none" stroke="#9aa7a5" stroke-width="2"/>
    <ellipse cx="222" cy="244" rx="22" ry="9" fill="#d9a35c"/><path d="M206 241 q16 -8 32 0" fill="none" stroke="#b9853f" stroke-width="2"/>
    <!-- Hautdesinfektionsmittel ohne Anbruchdatum -->
    <rect x="250" y="184" width="30" height="68" rx="5" fill="#ffffff" stroke="#8aa09d" stroke-width="1.5"/><rect x="258" y="172" width="14" height="14" fill="#0f766e"/>
    <rect x="253" y="204" width="24" height="30" fill="#e8f6f4"/><text x="265" y="214" font-size="6.5" text-anchor="middle" fill="#33413f">Haut-</text><text x="265" y="222" font-size="6.5" text-anchor="middle" fill="#33413f">desinf.</text>
    <text x="265" y="231" font-size="5.5" text-anchor="middle" fill="#7a8a88">Anbruch: ___</text>
    <!-- offene Kanüle -->
    <rect x="290" y="240" width="28" height="8" rx="2" fill="#ffffff" stroke="#8aa09d" stroke-width="1.2"/><line x1="318" y1="244" x2="336" y2="244" stroke="#6b7b79" stroke-width="1.6"/><rect x="284" y="239" width="6" height="10" fill="#8aa09d"/>
    <circle cx="334" cy="247" r="2" fill="#c0392b"/>
    <!-- Kanülenabwurf überfüllt -->
    <rect x="345" y="270" width="52" height="148" fill="#b9c7c5"/>
    <rect x="348" y="204" width="46" height="66" rx="3" fill="#f4c20d" stroke="#c69c08" stroke-width="2"/><rect x="345" y="196" width="52" height="12" rx="2" fill="#c0392b"/>
    <g stroke="#5f6e6c" stroke-width="2"><line x1="356" y1="198" x2="350" y2="176"/><line x1="366" y1="198" x2="370" y2="172"/><line x1="378" y1="198" x2="386" y2="178"/><line x1="388" y1="198" x2="396" y2="184"/></g>
    <g fill="#ffffff" stroke="#8aa09d"><rect x="345" y="172" width="8" height="5"/><rect x="367" y="166" width="8" height="5"/><rect x="383" y="173" width="8" height="5"/></g>
    <line x1="350" y1="225" x2="392" y2="225" stroke="#c69c08" stroke-dasharray="4 3"/><text x="371" y="240" font-size="7" text-anchor="middle" fill="#7a5f05">max.</text>
    <!-- MFA mit Ring und Uhr -->
    ${person(445, 120, { top: '#ffffff', pants: '#5aa59b' })}
    <path d="M470 160 L500 214" stroke="#ffffff" stroke-width="16" stroke-linecap="round"/><path d="M470 160 L500 214" stroke="#9db0ad" stroke-width="1" fill="none"/>
    <circle cx="504" cy="222" r="13" fill="#f1c9a5"/><path d="M510 230 l7 8 M502 234 l3 9" stroke="#f1c9a5" stroke-width="5" stroke-linecap="round"/>
    <rect x="486" y="199" width="20" height="12" rx="3" fill="#2d3436" transform="rotate(-30 496 205)"/><circle cx="496" cy="205" r="3.5" fill="#dfe6e9"/>
    <circle cx="514" cy="235" r="4.5" fill="none" stroke="#f1c40f" stroke-width="3"/>
    <path d="M420 160 L400 230" stroke="#ffffff" stroke-width="16" stroke-linecap="round"/><circle cx="399" cy="236" r="9" fill="#f1c9a5"/>
    <!-- Liege mit gebrauchten Handschuhen -->
    <rect x="530" y="270" width="12" height="100" fill="#7d8f8c"/><rect x="700" y="270" width="12" height="100" fill="#7d8f8c"/>
    <rect x="520" y="248" width="200" height="26" rx="8" fill="#2f6f8f"/><path d="M520 252 l-12 -40 l40 0 l10 36z" fill="#2f6f8f"/>
    <rect x="530" y="244" width="180" height="6" fill="#ffffff" opacity=".85"/>
    <g fill="#8fb0e8" stroke="#5e82c4" stroke-width="1.2">
      <path d="M612 246 q-4 -14 6 -16 l3 -10 l4 10 l3 -11 l4 11 l3 -9 l3 11 q8 4 2 14z"/><path d="M648 248 q2 -12 12 -12 l9 -6 l-2 9 l9 -4 l-3 8 l8 -1 l-6 7 q2 8 -6 9z"/>
    </g>
    <!-- Impfstoff-Kühlschrank -->
    <rect x="730" y="150" width="60" height="190" rx="6" fill="#f4f6f6" stroke="#9aaaa8" stroke-width="2"/><line x1="730" y1="215" x2="790" y2="215" stroke="#9aaaa8" stroke-width="2"/>
    <rect x="740" y="160" width="40" height="22" rx="3" fill="#1e272e"/><text x="760" y="176" font-size="12" font-weight="700" text-anchor="middle" fill="#ff6b6b">12 °C</text>
    <rect x="782" y="230" width="4" height="40" rx="2" fill="#9aaaa8"/>
    <text x="760" y="200" font-size="8" text-anchor="middle" fill="#5d6e6c">Impfstoffe</text>
  </svg>`;

  const empfang = `<svg viewBox="0 0 800 500" role="img" aria-label="Empfangsbereich einer Arztpraxis">
    <rect width="800" height="340" fill="#f2ede4"/><rect y="340" width="800" height="160" fill="#d6cdbf"/>
    <line x1="0" y1="340" x2="800" y2="340" stroke="#b9ad9b" stroke-width="3"/>
    <!-- Aktenschrank offen mit Schlüssel -->
    <rect x="12" y="130" width="92" height="280" rx="4" fill="#c7ccd1" stroke="#98a0a8" stroke-width="2"/>
    <rect x="20" y="140" width="76" height="60" rx="3" fill="#b5bcc3"/><rect x="20" y="276" width="76" height="60" rx="3" fill="#b5bcc3"/><rect x="20" y="344" width="76" height="58" rx="3" fill="#b5bcc3"/>
    <rect x="14" y="206" width="104" height="64" rx="3" fill="#aab2ba" stroke="#8a929a" stroke-width="2"/>
    <g fill="#f6e7b0" stroke="#c9b06a"><rect x="22" y="196" width="14" height="22"/><rect x="40" y="192" width="14" height="26"/><rect x="58" y="196" width="14" height="22"/><rect x="76" y="194" width="14" height="24"/><rect x="94" y="196" width="14" height="22"/></g>
    <circle cx="58" cy="168" r="4" fill="#7f8c8d"/><path d="M58 168 l0 16 l6 0 m-6 -6 l5 0" stroke="#c9a227" stroke-width="2.5" fill="none"/><circle cx="58" cy="166" r="5" fill="none" stroke="#c9a227" stroke-width="2.5"/>
    <!-- MFA hinter dem Tresen, telefoniert -->
    ${person(350, 150, { top: '#e8f6f4', legs: false, hair: '#2d2d2d' })}
    <path d="M372 140 q14 6 8 26" stroke="#33413f" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M300 40 h220 a14 14 0 0 1 14 14 v44 a14 14 0 0 1 -14 14 h-130 l-18 18 l2 -18 h-74 a14 14 0 0 1 -14 -14 v-44 a14 14 0 0 1 14 -14z" fill="#ffffff" stroke="#b9ad9b" stroke-width="2"/>
    <text x="410" y="68" font-size="13" text-anchor="middle" fill="#33413f">„Herr Becker, Ihre Leberwerte</text>
    <text x="410" y="88" font-size="13" text-anchor="middle" fill="#33413f">sind leider sehr schlecht!“</text>
    <!-- Tresen -->
    <rect x="120" y="282" width="400" height="128" fill="#8fb3ad"/><rect x="112" y="266" width="416" height="18" rx="3" fill="#6f8f8a"/>
    <!-- Monitor zum Wartebereich gedreht -->
    <rect x="236" y="262" width="12" height="6" fill="#555"/><rect x="226" y="252" width="32" height="12" fill="#666"/>
    <rect x="180" y="166" width="124" height="88" rx="5" fill="#2d3436"/><rect x="186" y="172" width="112" height="76" fill="#e8f1ff"/>
    <text x="192" y="186" font-size="8" font-weight="700" fill="#1d3557">Patientenliste</text>
    <text x="192" y="200" font-size="7" fill="#1d3557">Meier, Anna · Diabetes T2</text>
    <text x="192" y="212" font-size="7" fill="#1d3557">Kurz, Jonas · Depression</text>
    <text x="192" y="224" font-size="7" fill="#1d3557">Yilmaz, Ece · Schwanger 8. SSW</text>
    <text x="192" y="236" font-size="7" fill="#1d3557">Becker, Paul · Leberwerte</text>
    <!-- Passwort-Zettel -->
    <rect x="166" y="160" width="34" height="30" fill="#ffe66d" transform="rotate(-8 183 175)"/>
    <text x="183" y="173" font-size="7" text-anchor="middle" fill="#5b4b00" transform="rotate(-8 183 175)">PW:</text>
    <text x="183" y="183" font-size="7" text-anchor="middle" fill="#5b4b00" transform="rotate(-8 183 175)">Praxis1</text>
    <!-- offene Patientenakte auf dem Tresen -->
    <path d="M392 266 l38 -14 l38 14z" fill="#ffffff" stroke="#9aa7a5"/><path d="M398 264 l32 -10 l0 12z" fill="#f6f6f6"/>
    <rect x="384" y="258" width="92" height="10" fill="#e9d8a6"/>
    <text x="430" y="249" font-size="7" text-anchor="middle" fill="#7a2e2e" font-weight="700">BEFUND</text>
    <!-- zwei Patienten dicht hintereinander am Tresen -->
    ${person(560, 150, { top: '#e67e22', pants: '#34495e', hair: '#8e5b3a' })}
    ${person(606, 158, { top: '#3d7ea6', pants: '#2c3e50', hair: '#c9a26b' })}
    <!-- Drucker im Wartebereich mit Befund -->
    <rect x="660" y="300" width="90" height="110" fill="#c9bca7"/><rect x="664" y="246" width="82" height="54" rx="6" fill="#ecf0f1" stroke="#95a5a6" stroke-width="2"/>
    <rect x="676" y="226" width="58" height="34" fill="#ffffff" stroke="#bdc3c7"/>
    <text x="705" y="239" font-size="7" text-anchor="middle" fill="#7a2e2e" font-weight="700">Laborbefund</text><line x1="682" y1="246" x2="728" y2="246" stroke="#bdc3c7"/><line x1="682" y1="252" x2="720" y2="252" stroke="#bdc3c7"/>
    <!-- Papierkorb mit Befunden -->
    <path d="M742 420 l8 60 h40 l8 -60z" fill="#7f8c8d"/><ellipse cx="770" cy="420" rx="28" ry="7" fill="#95a5a6"/>
    <g fill="#ffffff" stroke="#bdc3c7"><path d="M752 418 l8 -22 l18 4 l-6 20z"/><path d="M768 418 l12 -18 l14 8 l-10 12z"/></g>
    <text x="767" y="410" font-size="5.5" fill="#7a2e2e" transform="rotate(-70 767 410)">Befund</text>
    <!-- Wartestühle (korrekt) -->
    <rect x="560" y="380" width="70" height="12" rx="4" fill="#3d7ea6"/><rect x="566" y="392" width="6" height="40" fill="#555"/><rect x="618" y="392" width="6" height="40" fill="#555"/>
    <!-- Pflanze und Bild (korrekt) -->
    <rect x="600" y="60" width="120" height="80" rx="4" fill="#fff" stroke="#b9ad9b" stroke-width="2"/><path d="M610 128 l30 -40 l20 24 l14 -14 l36 30z" fill="#9fc5a8"/><circle cx="696" cy="84" r="10" fill="#f6c453"/>
  </svg>`;

  window.MFA_SUCHBILDER = [
    {
      id: 'behandlungsraum', title: 'Behandlungsraum', topic: 'Hygiene und Arbeitsschutz', lf: 'lf03', svg: raum,
      intro: 'Gleich kommt die nächste Patientin zur Blutentnahme. Im Raum sind 8 Fehler versteckt.',
      errors: [
        { x: 503, y: 220, r: 30, title: 'Ring und Armbanduhr', expl: 'Bei Tätigkeiten mit Infektionsgefahr sind an Händen und Unterarmen kein Schmuck, keine Uhr und keine künstlichen oder lackierten Nägel erlaubt (TRBA 250). Darunter überleben Keime, und die Händedesinfektion wirkt nicht vollständig.' },
        { x: 314, y: 244, r: 26, title: 'Benutzte Kanüle liegt offen herum', expl: 'Benutzte Kanülen kommen sofort und ohne Zurückstecken der Schutzkappe in den Abwurfbehälter. Offen liegende Kanülen sind die häufigste Ursache von Nadelstichverletzungen.' },
        { x: 371, y: 190, r: 32, title: 'Kanülenabwurf überfüllt', expl: 'Abwurfbehälter nur bis zur Markierung füllen und dann fest verschließen. Aus einem überfüllten Behälter ragen Kanülen heraus – Stichgefahr beim Einwerfen und Entsorgen.' },
        { x: 92, y: 212, r: 42, title: 'Blutröhrchen nicht beschriftet', expl: 'Röhrchen werden vor der Blutentnahme eindeutig beschriftet bzw. etikettiert (Name, Vorname, Geburtsdatum, Datum). Sonst drohen Verwechslungen – mit falschen Befunden für die Patientin.' },
        { x: 200, y: 234, r: 38, title: 'Essen und Trinken am Arbeitsplatz', expl: 'In Bereichen mit Infektionsgefahr darf nicht gegessen, getrunken oder geraucht werden (TRBA 250). Pausen macht man im Sozialraum.' },
        { x: 265, y: 212, r: 26, title: 'Desinfektionsmittel ohne Anbruchdatum', expl: 'Auf angebrochene Flaschen gehört das Anbruchdatum. Nach dem Öffnen ist ein Mittel nur begrenzt verwendbar – die Frist steht in der Herstellerangabe.' },
        { x: 640, y: 236, r: 34, title: 'Gebrauchte Handschuhe auf der Liege', expl: 'Benutzte Handschuhe werden direkt nach der Tätigkeit ausgezogen und entsorgt, danach Händedesinfektion. Die Liege muss vor dem nächsten Patienten desinfiziert werden.' },
        { x: 760, y: 172, r: 26, title: 'Impfstoff-Kühlschrank zu warm', expl: 'Impfstoffe lagern bei +2 bis +8 °C. Bei 12 °C ist die Kühlkette unterbrochen: Impfstoffe sperren, Ärztin informieren, beim Hersteller klären, ob sie noch verwendbar sind. Die Temperatur wird täglich kontrolliert und dokumentiert.' }
      ]
    },
    {
      id: 'empfang', title: 'Empfang', topic: 'Datenschutz und Schweigepflicht', lf: 'lf01', svg: empfang,
      intro: 'Montagmorgen am Empfang, das Wartezimmer ist voll. Hier sind 8 Verstöße gegen Datenschutz und Schweigepflicht versteckt.',
      errors: [
        { x: 242, y: 214, r: 38, title: 'Bildschirm für Wartende lesbar', expl: 'Bildschirme so aufstellen (oder mit Blickschutzfilter versehen), dass Patienten am Tresen keine Daten anderer sehen. Beim Verlassen des Platzes den Bildschirm sperren.' },
        { x: 182, y: 176, r: 20, title: 'Passwort auf Zettel am Monitor', expl: 'Passwörter sind persönlich und gehören nie sichtbar an den Arbeitsplatz. Jede Mitarbeiterin hat eigene Zugangsdaten.' },
        { x: 430, y: 256, r: 30, title: 'Befund offen auf dem Tresen', expl: 'Akten und Befunde nie offen im Blickfeld von Patienten liegen lassen – umgedreht ablegen oder sofort wegräumen.' },
        { x: 410, y: 80, r: 50, title: 'Name und Befund laut am Telefon', expl: 'Im Hörbereich anderer Patienten keine Namen zusammen mit Diagnosen oder Befunden nennen. Befunde bespricht die Ärztin; Telefonate mit sensiblen Inhalten möglichst in einem separaten Raum.' },
        { x: 584, y: 205, r: 48, title: 'Kein Abstand am Tresen', expl: 'Wartende Patienten brauchen Abstand zum Tresen (Diskretionszone, z. B. Bodenmarkierung „Bitte hier warten“), damit sie Gespräche nicht mithören.' },
        { x: 705, y: 242, r: 32, title: 'Befund im Drucker im Wartebereich', expl: 'Drucker und Faxgeräte stehen nicht frei zugänglich im Wartebereich. Ausdrucke mit Patientendaten sofort entnehmen.' },
        { x: 770, y: 408, r: 30, title: 'Befunde im Papierkorb', expl: 'Unterlagen mit Patientendaten werden datenschutzgerecht vernichtet (Aktenvernichter oder verschlossene Datenschutztonne), nie im normalen Papierkorb.' },
        { x: 62, y: 200, r: 40, title: 'Aktenschrank offen, Schlüssel steckt', expl: 'Patientenakten müssen vor Unbefugten geschützt sein: Schrank abschließen, Schlüssel nicht stecken lassen, unbeaufsichtigte Bereiche sichern.' }
      ]
    }
  ];
})();
