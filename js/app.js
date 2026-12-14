/* MediDesk – Lernapp für Medizinische Fachangestellte
 * Reines Vanilla-JS, keine Abhängigkeiten. Fortschritt wird in localStorage gespeichert.
 */
(() => {
  'use strict';

  // ---------------------------------------------------------------------------
  // Hilfsfunktionen
  // ---------------------------------------------------------------------------
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const shuffle = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const range = (n) => Array.from({ length: n }, (_, i) => i);
  const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
  const stripTags = (html) => html.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
  const reEscape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const slug = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const isTyping = (e) => !!(e.target && e.target.closest && e.target.closest('input, textarea, select'));
  const DAY = 864e5;
  const startOfDay = (t = Date.now()) => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };
  const fmtDate = (t) => new Date(t).toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric' });
  const fmtTime = (sec) => `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;

  // ---------------------------------------------------------------------------
  // Daten aufbereiten
  // ---------------------------------------------------------------------------
  const D = window.MFA || { lernfelder: [], glossary: [] };
  const LF = D.lernfelder.sort((a, b) => a.nr - b.nr);
  const lfById = new Map(LF.map((lf) => [lf.id, lf]));

  LF.forEach((lf) => {
    lf.lessons.forEach((l, i) => {
      l.lf = lf;
      l.key = `${lf.id}/${l.id}`;
      l.idx = i;
      l.text = stripTags(l.content.replace(/<figure[\s\S]*?<\/figure>/g, ' '));
      l.minutes = Math.max(2, Math.round(l.text.split(' ').length / 180));
    });
    if (window.MFA_EXTRA && window.MFA_EXTRA[lf.id]) lf.quiz = lf.quiz.concat(window.MFA_EXTRA[lf.id]);
    if (window.MFA_TYPEN && window.MFA_TYPEN[lf.id]) lf.quiz = lf.quiz.concat(window.MFA_TYPEN[lf.id]);
    lf.quiz.forEach((q, i) => {
      q.id = q.k ? `${lf.id}-${q.k}` : `${lf.id}-q${i + 1}`;
      q.lf = lf;
      if (!q.type) q.correct = [].concat(q.correct);
    });
    lf.cards = lf.cards.map((c, i) => ({ id: `${lf.id}-c${i + 1}`, front: c.q, back: c.a, lf }));
  });

  const glossary = D.glossary.map((g) => ({ ...g, id: 'gl-' + slug(g.term) }));
  const glossaryCards = glossary.map((g) => ({ id: g.id, front: g.term, back: g.def, lf: null, cat: g.cat }));
  const allQuestions = LF.flatMap((lf) => lf.quiz);
  const qById = new Map(allQuestions.map((q) => [q.id, q]));
  // Zusatzfragen für die Prüfungsbereiche: Abrechnung (Betriebsorganisation) und Wirtschafts- und Sozialkunde
  const ABR_QUIZ = ((window.MFA_ABRECHNUNG || {}).fragen || []).map((f, i) => ({ id: `abr-q${i + 1}`, q: f.q, options: f.o, correct: [].concat(f.c), explanation: f.e, lf: LF.find((x) => x.nr === 2) })).filter((q) => q.lf);
  const WISO_QUIZ = (window.MFA_WISO || []).map((q, i) => ({ ...q, id: `wiso-q${i + 1}`, lf: LF.find((x) => x.nr === q.lf) || LF.find((x) => x.nr === 12), correct: [].concat(q.correct) })).filter((q) => q.lf);
  ABR_QUIZ.concat(WISO_QUIZ).forEach((q) => qById.set(q.id, q));
  // Kurzquiz: 3 Fragen pro Lektion; falsche Antworten landen ebenfalls im Fehlerkorb
  const KURZ = window.MFA_KURZ || {};
  LF.forEach((lf) => lf.lessons.forEach((l) => {
    l.check = (KURZ[l.key] || []).map((q, i) => ({ ...q, id: `${lf.id}-k-${l.id}-${i + 1}`, lf, lesson: l, correct: [].concat(q.correct) }));
    l.check.forEach((q) => qById.set(q.id, q));
  }));
  const allLessons = LF.flatMap((lf) => lf.lessons);
  const allCards = LF.flatMap((lf) => lf.cards).concat(glossaryCards);

  // ---------------------------------------------------------------------------
  // Speicher (localStorage)
  // ---------------------------------------------------------------------------
  const KEY = 'medidesk.v1';
  const defaults = () => ({ read: {}, quiz: {}, cards: {}, wrong: {}, kurz: {}, exams: [], calc: {}, faelle: {}, praxis: {}, frei: {}, abr: {}, plan: null, last: null, theme: null, streak: { day: 0, count: 0 }, backupAt: null, stats: {}, merk: {}, oral: null, voice: false, daily: null, tag: null, label: {}, duels: [], duelName: '', duelSeen: [], termTap: true, suche: {}, formular: {}, tel: {}, telVoice: true, klassen: [], klName: '', hoer: null, log: {}, bericht: {}, berichtTasks: [], story: null, instr: null, befund: {}, befundPro: false, vers: {}, spick: null, impf: {}, abl: {}, wz: null, sprache: null, woche: null, hyg: {} });
  let S;
  try {
    S = Object.assign(defaults(), JSON.parse(localStorage.getItem(KEY)) || {});
  } catch (e) {
    S = defaults();
  }
  const save = () => {
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* Speicher voll oder gesperrt */ }
    updateBadges();
  };

  // Lerntage in Folge
  function touchStreak() {
    const today = startOfDay();
    if (S.streak.day === today) return;
    S.streak.count = S.streak.day === today - DAY ? S.streak.count + 1 : 1;
    S.streak.day = today;
    save();
  }

  // ---------------------------------------------------------------------------
  // Karteikarten: einfaches Leitner-System mit 5 Fächern
  // ---------------------------------------------------------------------------
  const INTERVAL_DAYS = [0, 1, 2, 4, 8, 16];
  const cardState = (id) => S.cards[id] || null;
  const isDue = (id) => { const c = S.cards[id]; return !!c && c.due <= Date.now(); };
  const isNew = (id) => !S.cards[id];
  function rateCard(id, rating) { // 0 = nicht gewusst, 1 = unsicher, 2 = gewusst
    const prev = S.cards[id] || { box: 0 };
    let box;
    if (rating === 0) box = 1;
    else if (rating === 1) box = Math.max(1, Math.min(prev.box, 2));
    else box = Math.min(5, Math.max(1, prev.box + 1));
    const days = rating === 0 ? 0 : INTERVAL_DAYS[box];
    S.cards[id] = { box, due: rating === 0 ? Date.now() : startOfDay() + days * DAY, seen: Date.now() };
    touchStreak();
    save();
  }
  const dueCount = (cards) => cards.filter((c) => isDue(c.id)).length;
  const knownCount = (cards) => cards.filter((c) => (S.cards[c.id]?.box || 0) >= 3).length;

  // ---------------------------------------------------------------------------
  // Fortschritt
  // ---------------------------------------------------------------------------
  function lfProgress(lf) {
    const read = lf.lessons.filter((l) => S.read[l.key]).length;
    const quizBest = S.quiz[lf.id]?.best ?? null;
    const known = knownCount(lf.cards);
    const parts = [read / lf.lessons.length, (quizBest || 0) / 100, known / lf.cards.length];
    return { read, total: lf.lessons.length, quizBest, known, cards: lf.cards.length, overall: Math.round((parts.reduce((a, b) => a + b, 0) / parts.length) * 100) };
  }
  function overallProgress() {
    const vals = LF.map((lf) => lfProgress(lf).overall);
    return vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : 0;
  }

  // ---------------------------------------------------------------------------
  // UI-Bausteine
  // ---------------------------------------------------------------------------
  const view = $('#view');
  let cleanup = null; // wird beim Seitenwechsel aufgerufen (Timer, Key-Handler)

  const icon = {
    check: '<svg viewBox="0 0 24 24" class="i"><path d="M5 12l5 5L20 7"/></svg>',
    x: '<svg viewBox="0 0 24 24" class="i"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    arrowR: '<svg viewBox="0 0 24 24" class="i"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    arrowL: '<svg viewBox="0 0 24 24" class="i"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
    book: '<svg viewBox="0 0 24 24" class="i"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19V5"/></svg>',
    quiz: '<svg viewBox="0 0 24 24" class="i"><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17v.5"/></svg>',
    cards: '<svg viewBox="0 0 24 24" class="i"><path d="M3 7h14v13H3zM7 3h14v13"/></svg>',
    clock: '<svg viewBox="0 0 24 24" class="i"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    flame: '<svg viewBox="0 0 24 24" class="i"><path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z"/></svg>',
    calc: '<svg viewBox="0 0 24 24" class="i"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h.5M12 12h.5M16 12h.5M8 16h.5M12 16h.5M16 16h.5"/></svg>',
    flag: '<svg viewBox="0 0 24 24" class="i"><path d="M5 21V4M5 4h11l-2 4 2 4H5"/></svg>'
  };

  function progressBar(value, color) {
    return `<div class="bar" role="progressbar" aria-valuenow="${value}" aria-valuemin="0" aria-valuemax="100"><span style="width:${value}%;${color ? `background:${color}` : ''}"></span></div>`;
  }
  function ring(value, size = 120, label = '') {
    const r = (size - 14) / 2;
    const c = 2 * Math.PI * r;
    return `<div class="ring" style="width:${size}px;height:${size}px">
      <svg viewBox="0 0 ${size} ${size}" aria-hidden="true">
        <circle cx="${size / 2}" cy="${size / 2}" r="${r}" class="ring-bg"/>
        <circle cx="${size / 2}" cy="${size / 2}" r="${r}" class="ring-fg" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - value / 100)}"/>
      </svg>
      <div class="ring-label"><strong>${value}%</strong>${label ? `<small>${label}</small>` : ''}</div>
    </div>`;
  }
  const lfBadge = (lf) => `<span class="lf-badge" style="--c:${lf.color}">LF ${lf.nr}</span>`;
  const crumbs = (items) => `<nav class="crumbs" aria-label="Brotkrumen">${items.map(([href, label]) => href ? `<a href="${href}">${esc(label)}</a>` : `<span>${esc(label)}</span>`).join('<span class="sep">/</span>')}</nav>`;

  function render(html, navKey) {
    view.innerHTML = html;
    $$('#nav a').forEach((a) => a.classList.toggle('active', a.dataset.nav === navKey));
    const actGroup = $('#nav a.active') && $('#nav a.active').closest('details');
    if (actGroup && !actGroup.open) actGroup.open = true;
    closeMenu();
  }

  function updateBadges() {
    const due = dueCount(allCards);
    const wrong = Object.keys(S.wrong).filter((id) => qById.has(id)).length;
    const bd = $('#badge-due');
    const bw = $('#badge-wrong');
    if (bd) { bd.hidden = !due; bd.textContent = due; }
    if (bw) { bw.hidden = !wrong; bw.textContent = wrong; }
  }

  // ---------------------------------------------------------------------------
  // Ansichten
  // ---------------------------------------------------------------------------
  function viewHome() {
    const totalRead = allLessons.filter((l) => S.read[l.key]).length;
    const due = dueCount(allCards);
    const wrong = Object.keys(S.wrong).filter((id) => qById.has(id)).length;
    const quizVals = LF.map((lf) => S.quiz[lf.id]?.best).filter((v) => v != null);
    const quizAvg = quizVals.length ? Math.round(quizVals.reduce((a, b) => a + b, 0) / quizVals.length) : null;
    const lastLesson = S.last && allLessons.find((l) => l.key === S.last);
    const nextLesson = (lastLesson && !S.read[lastLesson.key] && lastLesson) || allLessons.find((l) => !S.read[l.key]);
    const streak = S.streak.day >= startOfDay() - DAY ? S.streak.count : 0;
    const hour = new Date().getHours();
    const greet = hour < 11 ? 'Guten Morgen' : hour < 18 ? 'Hallo' : 'Guten Abend';

    render(`
      <section class="hero">
        <div>
          <p class="eyebrow">${greet}!</p>
          <h1>Dein Theoriewissen für die MFA-Prüfung</h1>
          <p class="lead">${LF.length} Lernfelder · ${allLessons.length} Lektionen · ${allQuestions.length} Prüfungsfragen · ${allCards.length} Karteikarten</p>
          <div class="hero-actions">
            ${nextLesson
              ? `<a class="btn primary" href="#/lf/${nextLesson.lf.id}/${nextLesson.id}">${icon.book}${lastLesson && nextLesson === lastLesson ? 'Weiterlesen' : 'Nächste Lektion'}: ${esc(nextLesson.title)}</a>`
              : `<a class="btn primary" href="#/pruefung">${icon.flag}Alle Lektionen gelesen – Prüfung simulieren</a>`}
          </div>
        </div>
        ${ring(overallProgress(), 132, 'Gesamt')}
      </section>

      <section class="stats">
        <div class="stat"><span class="stat-v">${totalRead}<small>/${allLessons.length}</small></span><span class="stat-l">Lektionen gelesen</span></div>
        <div class="stat"><span class="stat-v">${quizAvg == null ? '–' : quizAvg + '%'}</span><span class="stat-l">Ø bestes Quiz</span></div>
        <a class="stat link" href="#/karten/faellig"><span class="stat-v">${due}</span><span class="stat-l">Karten fällig</span></a>
        <a class="stat link" href="#/fehler"><span class="stat-v">${wrong}</span><span class="stat-l">Fragen im Fehlerkorb</span></a>
        <div class="stat"><span class="stat-v">${icon.flame}${streak}</span><span class="stat-l">${streak === 1 ? 'Lerntag' : 'Lerntage'} in Folge</span></div>
      </section>

      ${readinessPanel()}

      ${homePlanBox()}

      ${backupDue() ? `<a class="plan-cta panel backup-cta" href="#/fortschritt/daten">${icon.cards}<span><strong>${S.backupAt ? 'Zeit für eine neue Sicherung' : 'Sichere deinen Fortschritt'}</strong><small>Er liegt nur in diesem Browser – mit einem Code überträgst du ihn auch aufs Handy.</small></span>${icon.arrowR}</a>` : ''}

      <section class="quick">
        <a class="quick-card" href="#/pruefung"><span class="qi" style="--c:#0f766e">${icon.flag}</span><span><strong>Prüfungssimulation</strong><small>3 Prüfungsbereiche mit Gesamtnote wie bei der Kammer</small></span></a>
        <a class="quick-card" href="#/karten"><span class="qi" style="--c:#7c3aed">${icon.cards}</span><span><strong>Karteikarten</strong><small>Wiederholen mit dem Lernkartei-Prinzip</small></span></a>
        <a class="quick-card" href="#/faelle"><span class="qi" style="--c:#b91c1c">${icon.flag}</span><span><strong>Fallaufgaben</strong><small>Patientenfälle vom Empfang bis zur Abrechnung</small></span></a>
        <a class="quick-card" href="#/praxistag"><span class="qi" style="--c:#be123c">${icon.flame}</span><span><strong>Praxistag-Simulator</strong><small>Notfall, Telefon, Tresen: Wer zuerst? Was tun?</small></span></a>
        <a class="quick-card" href="#/praxis"><span class="qi" style="--c:#7c3aed">${icon.clock}</span><span><strong>Praktische Prüfung</strong><small>${PRAXIS.length} Prüfungsaufgaben mit Checkliste und Fachgespräch</small></span></a>
        <a class="quick-card" href="#/freitext"><span class="qi" style="--c:#475569">${icon.book}</span><span><strong>Freitextaufgaben</strong><small>${FREI.length} Aufgaben zum Selbstformulieren</small></span></a>
        <a class="quick-card" href="#/abrechnung"><span class="qi" style="--c:#6d28d9">${icon.calc}</span><span><strong>Abrechnungstrainer</strong><small>EBM und GOÄ: Kostenträger, Ziffern, Rechnung</small></span></a>
        <a class="quick-card" href="#/impfen"><span class="qi" style="--c:#a16207">${icon.check}</span><span><strong>Impfplan-Detektiv</strong><small>Impfpass lesen: Was ist fällig?</small></span></a>
        <a class="quick-card" href="#/ablaeufe"><span class="qi" style="--c:#be123c">${icon.flag}</span><span><strong>Abläufe sortieren</strong><small>Blutentnahme, EKG & Co. Schritt für Schritt</small></span></a>
        <a class="quick-card" href="#/wartezimmer"><span class="qi" style="--c:#7c3aed">${icon.flag}</span><span><strong>Wartezimmer-Manager</strong><small>Echtzeit: Räume belegen, Notfälle erkennen</small></span></a>
        <a class="quick-card" href="#/sprachen"><span class="qi" style="--c:#0369a1">${icon.book}</span><span><strong>Mehrsprachig</strong><small>Praxiswörter auf Türkisch, Arabisch, Ukrainisch, Russisch, Polnisch</small></span></a>
        <a class="quick-card" href="#/wochenbericht"><span class="qi" style="--c:#15803d">${icon.book}</span><span><strong>Wochenbericht</strong><small>Lernwoche drucken fürs Ausbildergespräch</small></span></a>
        <a class="quick-card" href="#/hygiene"><span class="qi" style="--c:#0d9488">${icon.check}</span><span><strong>Hygiene-Check</strong><small>5 Momente: Wann Hände desinfizieren?</small></span></a>
        <a class="quick-card" href="#/spickzettel"><span class="qi" style="--c:#4d7c0f">${icon.cards}</span><span><strong>Spickzettel</strong><small>Lernfeld oder nur deine Lücken ausdrucken</small></span></a>
        <a class="quick-card" href="#/verstaendlich"><span class="qi" style="--c:#0e7490">${icon.book}</span><span><strong>Sag’s verständlich</strong><small>Fachsprache für Patienten übersetzen</small></span></a>
        <a class="quick-card" href="#/befund"><span class="qi" style="--c:#b91c1c">${icon.flag}</span><span><strong>Laborbefund-Detektiv</strong><small>Auffällige Werte finden und richtig handeln</small></span></a>
        <a class="quick-card" href="#/instrumente"><span class="qi" style="--c:#475569">${icon.check}</span><span><strong>Instrumentenkunde</strong><small>Pinzetten, Scheren, Klemmen am Bild erkennen</small></span></a>
        <a class="quick-card" href="#/pruefer"><span class="qi" style="--c:#0f766e">${icon.quiz}</span><span><strong>Prüfer-Modus zu zweit</strong><small>Gegenseitig prüfen wie in der echten Prüfung</small></span></a>
        <a class="quick-card" href="#/patientin"><span class="qi" style="--c:#c2410c">${icon.flag}</span><span><strong>Ein Jahr mit Frau Brandt</strong><small>Patientin begleiten – Entscheidungen wirken nach</small></span></a>
        <a class="quick-card" href="#/berichtsheft"><span class="qi" style="--c:#a16207">${icon.book}</span><span><strong>Berichtsheft-Helfer</strong><small>Wochenentwurf aus deiner Lernwoche</small></span></a>
        <a class="quick-card" href="#/hoeren"><span class="qi" style="--c:#7c3aed">${speakerIcon}</span><span><strong>Hörmodus</strong><small>Lektionen und Fragen vorlesen lassen – für unterwegs</small></span></a>
        <a class="quick-card" href="#/telefon"><span class="qi" style="--c:#0369a1">${phoneIcon}</span><span><strong>Telefon-Training</strong><small>Anrufer sprechen – du antwortest richtig</small></span></a>
        <a class="quick-card" href="#/formulare"><span class="qi" style="--c:#be123c">${icon.book}</span><span><strong>Formular-Trainer</strong><small>Überweisung, AU, Rezept richtig ausfüllen</small></span></a>
        <a class="quick-card" href="#/suchbild"><span class="qi" style="--c:#b45309">${icon.quiz}</span><span><strong>Fehlersuchbilder</strong><small>Hygiene- und Datenschutzfehler in der Praxis finden</small></span></a>
        <a class="quick-card" href="#/duell"><span class="qi" style="--c:#c2410c">${icon.flame}</span><span><strong>Duell per Link</strong><small>Fordere jemanden heraus – dieselben 10 Fragen</small></span></a>
        <a class="quick-card" href="#/beschriften"><span class="qi" style="--c:#be185d">${icon.quiz}</span><span><strong>Abbildungen beschriften</strong><small>Herz, EKG, Haut, Verdauung u. v. m. selbst beschriften</small></span></a>
        <a class="quick-card" href="#/merken"><span class="qi" style="--c:#0e7490">${icon.cards}</span><span><strong>Merk-Trainer</strong><small>Normwerte und Fachbegriffe in kurzen Runden</small></span></a>
        <a class="quick-card" href="#/rechnen"><span class="qi" style="--c:#b45309">${icon.calc}</span><span><strong>Rechentrainer</strong><small>Zuzahlung, GOÄ, BMI, Fristen u. v. m.</small></span></a>
        <a class="quick-card" href="#/klasse"><span class="qi" style="--c:#334155">${icon.book}</span><span><strong>Für Lehrkräfte</strong><small>Test als Link an die Klasse, Ergebnisse auswerten</small></span></a>
        <a class="quick-card" href="#/glossar"><span class="qi" style="--c:#0369a1">${icon.book}</span><span><strong>Fachsprache</strong><small>${glossary.length} medizinische Begriffe</small></span></a>
      </section>

      <h2 class="section-title">Lernfelder</h2>
      <div class="lf-grid">${LF.map(lfCard).join('')}</div>
    `, 'home');
  }

  function lfCard(lf) {
    const p = lfProgress(lf);
    return `<a class="lf-card" href="#/lf/${lf.id}" style="--c:${lf.color}">
      <div class="lf-card-top">${lfBadge(lf)}<span class="lf-pct">${p.overall}%</span></div>
      <h3>${esc(lf.short)}</h3>
      <p>${esc(lf.summary)}</p>
      ${progressBar(p.overall, lf.color)}
      <div class="lf-meta"><span>${icon.book}${p.read}/${p.total}</span><span>${icon.quiz}${p.quizBest == null ? '–' : p.quizBest + '%'}</span><span>${icon.cards}${p.known}/${p.cards}</span></div>
    </a>`;
  }

  function viewLernfelder() {
    render(`
      <h1>Lernfelder</h1>
      <p class="lead">Die Inhalte orientieren sich am Rahmenlehrplan für Medizinische Fachangestellte.</p>
      <div class="lf-grid">${LF.map(lfCard).join('')}</div>
    `, 'lf');
  }

  function viewLF(id) {
    const lf = lfById.get(id);
    if (!lf) return notFound();
    const p = lfProgress(lf);
    const due = dueCount(lf.cards);
    render(`
      ${crumbs([['#/lernfelder', 'Lernfelder'], [null, `LF ${lf.nr}`]])}
      <header class="lf-head" style="--c:${lf.color}">
        ${lfBadge(lf)}
        <h1>${esc(lf.title)}</h1>
        <p class="lead">${esc(lf.summary)}</p>
        <div class="lf-head-actions">
          <a class="btn primary" href="#/quiz/${lf.id}">${icon.quiz}Quiz starten (${lf.quiz.length} Fragen)</a>
          <a class="btn" href="#/karten/${lf.id}">${icon.cards}Karteikarten${due ? ` · ${due} fällig` : ''}</a>
        </div>
      </header>
      <div class="lf-layout">
        <ol class="lesson-list">
          ${lf.lessons.map((l, i) => `
            <li><a href="#/lf/${lf.id}/${l.id}" class="${S.read[l.key] ? 'done' : ''}">
              <span class="num">${S.read[l.key] ? icon.check : i + 1}</span>
              <span class="t"><strong>${esc(l.title)}</strong><small>${icon.clock}ca. ${l.minutes} Min. Lesezeit</small></span>
              ${S.kurz[l.key] ? `<span class="pill ${S.kurz[l.key].best === S.kurz[l.key].total ? 'ok' : ''}" title="Bestes Kurzquiz-Ergebnis">${S.kurz[l.key].best}/${S.kurz[l.key].total}</span>` : ''}
              ${icon.arrowR}
            </a></li>`).join('')}
        </ol>
        <aside class="panel">
          <h3>Dein Stand</h3>
          <div class="kv"><span>Lektionen</span><strong>${p.read} / ${p.total}</strong></div>
          ${progressBar(pct(p.read, p.total), lf.color)}
          <div class="kv"><span>Bestes Quiz</span><strong>${p.quizBest == null ? 'noch nicht' : p.quizBest + ' %'}</strong></div>
          ${progressBar(p.quizBest || 0, lf.color)}
          <div class="kv"><span>Karten sicher</span><strong>${p.known} / ${p.cards}</strong></div>
          ${progressBar(pct(p.known, p.cards), lf.color)}
        </aside>
      </div>
    `, 'lf');
  }

  function viewLesson(lfId, lessonId) {
    const lf = lfById.get(lfId);
    const l = lf && lf.lessons.find((x) => x.id === lessonId);
    if (!l) return notFound();
    S.last = l.key;
    touchStreak();
    save();
    const prev = lf.lessons[l.idx - 1];
    const next = lf.lessons[l.idx + 1];
    const done = !!S.read[l.key];
    render(`
      ${crumbs([['#/lernfelder', 'Lernfelder'], [`#/lf/${lf.id}`, `LF ${lf.nr}`], [null, l.title]])}
      <article class="lesson" style="--c:${lf.color}">
        <header>
          ${lfBadge(lf)} <span class="muted">Lektion ${l.idx + 1} von ${lf.lessons.length} · ca. ${l.minutes} Min.</span>
          <h1>${esc(l.title)}</h1>
        </header>
        <div class="prose">${l.content}</div>
        ${l.check.length ? '<section class="kurz" id="kurz" aria-label="Kurzquiz zur Lektion"></section>' : ''}
        <footer class="lesson-foot">
          <button class="btn ${done ? '' : 'primary'}" id="mark-read" type="button">${done ? icon.check + 'Gelesen' : 'Als gelesen markieren'}</button>
          <div class="pager">
            ${prev ? `<a class="btn ghost" href="#/lf/${lf.id}/${prev.id}">${icon.arrowL}Zurück</a>` : ''}
            ${next
              ? `<a class="btn" href="#/lf/${lf.id}/${next.id}" data-advance>Weiter: ${esc(next.title)}${icon.arrowR}</a>`
              : `<a class="btn" href="#/quiz/${lf.id}" data-advance>Quiz zu LF ${lf.nr}${icon.arrowR}</a>`}
          </div>
        </footer>
      </article>
    `, 'lf');
    const readBtn = $('#mark-read');
    const showRead = () => {
      readBtn.classList.toggle('primary', !S.read[l.key]);
      readBtn.innerHTML = S.read[l.key] ? icon.check + 'Gelesen' : 'Als gelesen markieren';
    };
    readBtn.addEventListener('click', () => { S.read[l.key] = !S.read[l.key]; if (S.read[l.key]) logAct('lesson', l.title, lf.id); save(); showRead(); });
    // „Weiter" markiert die Lektion automatisch als gelesen
    const adv = $('[data-advance]');
    if (adv) adv.addEventListener('click', () => { if (!S.read[l.key]) logAct('lesson', l.title, lf.id); S.read[l.key] = true; save(); });
    labelLinks();
    markTerms($('.prose', view));
    $('.lesson header').insertAdjacentHTML('beforeend', termToggleHtml());
    $('#term-toggle').addEventListener('click', () => { S.termTap = S.termTap === false; save(); viewLesson(lfId, lessonId); $('#term-toggle').focus(); });
    if (l.check.length) kurzQuiz(l, $('#kurz'), showRead, next ? `#/lf/${lf.id}/${next.id}` : `#/quiz/${lf.id}`, next ? 'Nächste Lektion' : `Quiz zu LF ${lf.nr}`);
    window.scrollTo(0, 0);
  }

  // Kurzquiz am Ende einer Lektion: Sofort-Feedback je Frage, Ergebnis nach der letzten Antwort
  function kurzQuiz(l, box, onDone, nextHref, nextLabel) {
    const letters = 'ABCDEFG';
    let items;
    const isOk = (it) => it.sel !== null && it.q.correct.includes(it.sel);

    function reset() {
      items = l.check.map((q) => ({ q, order: shuffle(range(q.options.length)), sel: null }));
      draw();
    }

    function draw() {
      const answered = items.filter((it) => it.sel !== null).length;
      const right = items.filter(isOk).length;
      const done = answered === items.length;
      const prev = S.kurz[l.key];
      const status = done ? `${right} von ${items.length} richtig`
        : prev ? `Zuletzt ${prev.last} von ${prev.total} richtig` : `${answered} von ${items.length} beantwortet`;
      box.innerHTML = `
        <div class="kurz-head">
          <div><p class="eyebrow">Kurzquiz</p><h2>Hast du’s verstanden?</h2></div>
          <span class="pill ${prev && !done ? (prev.last === prev.total ? 'ok' : '') : ''}">${status}</span>
        </div>
        ${items.map((it, qi) => {
          const q = it.q;
          const has = it.sel !== null;
          return `<div class="kurz-q">
            <p class="kurz-qt"><span class="num">${qi + 1}</span><span>${esc(q.q)}</span></p>
            <div class="options">
              ${it.order.map((oi, pos) => {
                let cls = '';
                if (has && q.correct.includes(oi)) cls = 'correct';
                else if (has && it.sel === oi) cls = 'wrong';
                return `<button type="button" class="option ${cls}" data-q="${qi}" data-oi="${oi}" ${has ? 'disabled' : ''}>
                  <span class="key">${letters[pos]}</span><span>${esc(q.options[oi])}</span>
                  ${cls === 'correct' ? icon.check : cls === 'wrong' ? icon.x : ''}
                </button>`;
              }).join('')}
            </div>
            ${has ? `<div class="feedback ${isOk(it) ? 'ok' : 'bad'}"><strong>${isOk(it) ? 'Richtig!' : 'Leider falsch.'}</strong><p>${esc(q.explanation || '')}</p></div>` : ''}
          </div>`;
        }).join('')}
        ${done ? `
          <div class="kurz-result ${right === items.length ? 'ok' : right === 0 ? 'bad' : 'mid'}">
            <div>
              <strong>${right === items.length ? 'Alles richtig – stark!' : right === 0 ? 'Lies die Lektion am besten noch einmal.' : 'Fast geschafft!'}</strong>
              <p>${right} von ${items.length} richtig. Die Lektion ist als gelesen markiert.${right < items.length ? ' Falsche Antworten liegen im Fehlerkorb.' : ''}</p>
            </div>
            <div class="kurz-actions">
              <button type="button" class="btn ghost" id="kurz-again">Nochmal</button>
              <a class="btn primary" href="${nextHref}">${esc(nextLabel)}${icon.arrowR}</a>
            </div>
          </div>` : ''}
      `;
      $$('.option', box).forEach((b) => b.addEventListener('click', () => answer(Number(b.dataset.q), Number(b.dataset.oi))));
      $('#kurz-again', box)?.addEventListener('click', () => { reset(); box.scrollIntoView({ block: 'start' }); });
    }

    function answer(qi, oi) {
      const it = items[qi];
      if (it.sel !== null) return;
      it.sel = oi;
      recordAnswer(it.q, isOk(it));
      if (items.every((x) => x.sel !== null)) {
        const right = items.filter(isOk).length;
        const prev = S.kurz[l.key] || { best: 0, attempts: 0 };
        S.kurz[l.key] = { last: right, total: items.length, best: Math.max(prev.best, right), attempts: prev.attempts + 1, at: Date.now() };
        S.read[l.key] = true;
        touchStreak();
        onDone();
      }
      save();
      draw();
    }

    reset();
  }

  // ---------------------------------------------------------------------------
  // Quiz-Engine (Übungsmodus mit Sofort-Feedback, Prüfungsmodus mit Timer)
  // ---------------------------------------------------------------------------
  // Aufgabentypen: Auswahl (Standard), Reihenfolge ('order': items in richtiger Reihenfolge)
  // und Zuordnung ('match': pairs [links, rechts], optional extra = zusätzliche falsche Antworten)
  function initQuizItem(q) {
    if (q.type === 'order') {
      let seq = shuffle(range(q.items.length));
      if (seq.every((v, i) => v === i)) seq = seq.reverse();
      return { q, seq, touched: false, sel: new Set(), checked: false };
    }
    if (q.type === 'match') {
      const rights = [...new Set(q.pairs.map((p) => p[1]).concat(q.extra || []))];
      return { q, rights, ropts: shuffle(range(rights.length)), pick: q.pairs.map(() => null), sel: new Set(), checked: false };
    }
    return { q, order: shuffle(range(q.options.length)), sel: new Set(), checked: false };
  }
  function quizItemRight(it) {
    const q = it.q;
    if (q.type === 'order') return it.seq.every((v, i) => v === i);
    if (q.type === 'match') return q.pairs.every((p, i) => it.pick[i] !== null && it.rights[it.pick[i]] === p[1]);
    return it.sel.size === q.correct.length && q.correct.every((c) => it.sel.has(c));
  }
  function quizItemAnswered(it) {
    if (it.q.type === 'order') return it.touched;
    if (it.q.type === 'match') return it.pick.every((p) => p !== null);
    return it.sel.size > 0;
  }
  function quizTypeBody(it, fb) {
    const q = it.q;
    if (q.type === 'order') {
      return `<p class="hint">Bringe die Einträge mit den Pfeilen in die richtige Reihenfolge.</p>
        <ol class="order-list">
          ${it.seq.map((v, pos) => {
            const ok = v === pos;
            return `<li class="order-item ${fb ? (ok ? 'correct' : 'wrong') : ''}">
              <span class="key">${pos + 1}</span>
              <span class="order-text">${esc(q.items[v])}${fb && !ok ? `<small class="order-sol">gehört an Stelle ${v + 1}</small>` : ''}</span>
              ${fb ? (ok ? icon.check : icon.x) : `<span class="order-btns">
                <button type="button" class="order-btn" data-mv="${pos}" data-dir="-1" aria-label="${esc(q.items[v])} nach oben" ${pos === 0 ? 'disabled' : ''}>▲</button>
                <button type="button" class="order-btn" data-mv="${pos}" data-dir="1" aria-label="${esc(q.items[v])} nach unten" ${pos === it.seq.length - 1 ? 'disabled' : ''}>▼</button>
              </span>`}
            </li>`;
          }).join('')}
        </ol>`;
    }
    return `<p class="hint">Ordne jedem Eintrag die passende Antwort zu.${(q.extra || []).length ? ' Nicht jede Antwort wird gebraucht.' : ''}</p>
      <div class="match-list">
        ${q.pairs.map((p, i) => {
          const ok = it.pick[i] !== null && it.rights[it.pick[i]] === p[1];
          return `<div class="match-row ${fb ? (ok ? 'correct' : 'wrong') : ''}">
            <span class="match-l">${esc(p[0])}</span>
            <span class="match-r">
              <select data-mi="${i}" aria-label="Zuordnung für ${esc(p[0])}" ${fb ? 'disabled' : ''}>
                <option value="">– bitte wählen –</option>
                ${it.ropts.map((ri) => `<option value="${ri}" ${it.pick[i] === ri ? 'selected' : ''}>${esc(it.rights[ri])}</option>`).join('')}
              </select>
              ${fb && !ok ? `<small class="order-sol">richtig: ${esc(p[1])}</small>` : ''}
            </span>
            ${fb ? (ok ? icon.check : icon.x) : ''}
          </div>`;
        }).join('')}
      </div>`;
  }
  function quizTypeReview(it) {
    const q = it.q;
    if (q.type === 'order') {
      const ok = quizItemRight(it);
      return `<ol>${q.items.map((t) => `<li class="is-correct">${esc(t)}</li>`).join('')}</ol>
        ${ok ? '' : `<p class="small muted">Deine Reihenfolge: ${it.seq.map((v) => esc(q.items[v])).join(' → ')}</p>`}`;
    }
    return `<ul>${q.pairs.map((p, i) => {
      const ok = it.pick[i] !== null && it.rights[it.pick[i]] === p[1];
      return `<li class="${ok ? 'is-correct' : 'is-picked'}">${esc(p[0])} → <strong>${esc(p[1])}</strong>${ok ? ' <em>✓</em>' : ` <em>– deine Wahl: ${it.pick[i] === null ? 'keine' : esc(it.rights[it.pick[i]])}</em>`}</li>`;
    }).join('')}</ul>`;
  }

  function runQuiz(opts) {
    const { title, questions, mode = 'practice', back, onFinish, timeLimit, crumbItems } = opts;
    if (cleanup) { cleanup(); cleanup = null; }
    const items = questions.map(initQuizItem);
    let idx = 0;
    let finished = false;
    let timer = null;
    let remaining = timeLimit || 0;
    const startedAt = Date.now();

    const isMulti = (q) => !q.type && q.correct.length > 1;
    const isRight = quizItemRight;
    const hasAnswer = quizItemAnswered;
    const canCheck = (it) => it.q.type === 'order' || hasAnswer(it);
    const record = (it) => { if (opts.record !== false) recordAnswer(it.q, isRight(it)); };

    function draw() {
      const it = items[idx];
      const q = it.q;
      const multi = isMulti(q);
      const answered = items.filter((x) => (mode === 'exam' ? hasAnswer(x) : x.checked)).length;
      const showFeedback = mode === 'practice' && it.checked;
      const letters = 'ABCDEFG';
      render(`
        ${crumbItems ? crumbs(crumbItems) : ''}
        <div class="quiz">
          <div class="quiz-top">
            <div>
              <p class="eyebrow">${esc(title)}</p>
              <p class="muted">Frage ${idx + 1} von ${items.length}${q.lf ? ` · LF ${q.lf.nr}` : ''}</p>
            </div>
            ${mode === 'exam' ? `<div class="timer ${remaining < 300 ? 'warn' : ''}" id="timer">${icon.clock}<span>${fmtTime(remaining)}</span></div>` : ''}
          </div>
          ${progressBar(pct(answered, items.length))}
          <div class="question">
            <h2>${esc(q.q)}</h2>
            ${q.type ? quizTypeBody(it, showFeedback) : `${multi ? '<p class="hint">Mehrere Antworten sind richtig.</p>' : ''}
            <div class="options" role="${multi ? 'group' : 'radiogroup'}">
              ${it.order.map((oi, pos) => {
                const selected = it.sel.has(oi);
                let cls = selected ? 'selected' : '';
                if (showFeedback) {
                  if (q.correct.includes(oi)) cls += ' correct';
                  else if (selected) cls += ' wrong';
                }
                return `<button type="button" class="option ${cls}" data-oi="${oi}" role="${multi ? 'checkbox' : 'radio'}" aria-checked="${selected}" ${showFeedback ? 'disabled' : ''}>
                  <span class="key">${letters[pos]}</span><span>${esc(q.options[oi])}</span>
                  ${showFeedback && q.correct.includes(oi) ? icon.check : ''}${showFeedback && selected && !q.correct.includes(oi) ? icon.x : ''}
                </button>`;
              }).join('')}
            </div>`}
            ${showFeedback ? `
              <div class="feedback ${isRight(it) ? 'ok' : 'bad'}">
                <strong>${isRight(it) ? 'Richtig!' : 'Leider falsch.'}</strong>
                <p>${esc(q.explanation || '')}</p>
              </div>` : ''}
          </div>
          <div class="quiz-actions">
            ${mode === 'exam' ? `<button class="btn ghost" id="prev" type="button" ${idx === 0 ? 'disabled' : ''}>${icon.arrowL}Zurück</button>` : '<span></span>'}
            ${mode === 'practice'
              ? (it.checked
                ? `<button class="btn primary" id="next" type="button">${idx < items.length - 1 ? 'Nächste Frage' : 'Auswertung'}${icon.arrowR}</button>`
                : `<button class="btn primary" id="check" type="button" ${canCheck(it) ? '' : 'disabled'}>Antwort prüfen</button>`)
              : (idx < items.length - 1
                ? `<button class="btn primary" id="next" type="button">Weiter${icon.arrowR}</button>`
                : `<button class="btn primary" id="submit" type="button">Prüfung abgeben</button>`)}
          </div>
          ${mode === 'exam' ? `
            <div class="q-grid" aria-label="Fragenübersicht">
              ${items.map((x, i) => `<button type="button" class="${i === idx ? 'cur' : ''} ${hasAnswer(x) ? 'ans' : ''}" data-jump="${i}">${i + 1}</button>`).join('')}
            </div>
            <p class="muted small center"><button class="linkish" id="submit2" type="button">Prüfung vorzeitig abgeben</button></p>` : ''}
          <p class="muted small center kbd-hint">${q.type ? 'Tastatur: Tab zum Wechseln, Enter' : 'Tastatur: A–D wählen · Enter'} ${mode === 'practice' ? 'prüfen/weiter' : 'weiter'}</p>
        </div>
      `, mode === 'exam' ? 'pruefung' : (opts.navKey || 'lf'));

      $$('.option', view).forEach((b) => b.addEventListener('click', () => select(Number(b.dataset.oi))));
      $$('[data-mv]', view).forEach((b) => b.addEventListener('click', () => {
        const it = items[idx];
        const pos = Number(b.dataset.mv);
        const to = pos + Number(b.dataset.dir);
        if (to < 0 || to >= it.seq.length || (mode === 'practice' && it.checked)) return;
        [it.seq[pos], it.seq[to]] = [it.seq[to], it.seq[pos]];
        it.touched = true;
        draw();
        const again = $(`[data-mv="${to}"][data-dir="${b.dataset.dir}"]`) || $(`[data-mv="${to}"]`);
        again?.focus();
      }));
      $$('select[data-mi]', view).forEach((sel) => sel.addEventListener('change', () => {
        const it = items[idx];
        const i = Number(sel.dataset.mi);
        it.pick[i] = sel.value === '' ? null : Number(sel.value);
        draw();
        $(`select[data-mi="${i}"]`)?.focus();
      }));
      $('#check')?.addEventListener('click', check);
      $('#next')?.addEventListener('click', next);
      $('#prev')?.addEventListener('click', () => { idx--; draw(); });
      $('#submit')?.addEventListener('click', confirmSubmit);
      $('#submit2')?.addEventListener('click', confirmSubmit);
      $$('[data-jump]', view).forEach((b) => b.addEventListener('click', () => { idx = Number(b.dataset.jump); draw(); }));
    }

    function select(oi) {
      const it = items[idx];
      if (mode === 'practice' && it.checked) return;
      if (isMulti(it.q)) { it.sel.has(oi) ? it.sel.delete(oi) : it.sel.add(oi); }
      else { it.sel = new Set([oi]); }
      draw();
    }
    function check() {
      const it = items[idx];
      if (!canCheck(it)) return;
      it.checked = true;
      record(it);
      save();
      draw();
    }
    function next() {
      if (idx < items.length - 1) { idx++; draw(); window.scrollTo(0, 0); }
      else finish();
    }
    function confirmSubmit() {
      const open = items.filter((x) => !hasAnswer(x)).length;
      if (open && !confirm(`Noch ${open} Frage(n) unbeantwortet. Trotzdem abgeben?`)) return;
      finish();
    }
    function finish() {
      if (finished) return;
      finished = true;
      if (timer) clearInterval(timer);
      if (mode === 'exam') items.forEach(record);
      const right = items.filter(isRight).length;
      const score = pct(right, items.length);
      touchStreak();
      onFinish && onFinish({ right, total: items.length, score, seconds: Math.round((Date.now() - startedAt) / 1000), perItem: items.map(isRight) });
      save();
      showResult(right, score);
    }

    function showResult(right, score) {
      const g = grade(score);
      const passed = score >= 50;
      render(`
        ${crumbItems ? crumbs(crumbItems) : ''}
        <section class="result">
          ${ring(score, 150, `${right} von ${items.length}`)}
          <div>
            <p class="eyebrow">${esc(title)} – Auswertung</p>
            <h1>${mode === 'exam' ? (opts.bereich ? (passed ? 'Bereich bestanden!' : 'Bereich nicht ausreichend') : (passed ? 'Bestanden!' : 'Nicht bestanden')) : score >= 80 ? 'Sehr stark!' : score >= 50 ? 'Gut gemacht!' : 'Dranbleiben!'}</h1>
            <p class="lead">${mode === 'exam' ? `Note: <strong>${g.note} (${g.label})</strong> · Bestehensgrenze 50 %` : `${right} von ${items.length} Fragen richtig beantwortet.`}</p>
            <div class="hero-actions">
              <button class="btn primary" id="again" type="button">Nochmal</button>
              <a class="btn" href="${back}">Zurück</a>
              ${Object.keys(S.wrong).length ? '<a class="btn ghost" href="#/fehler">Fehlerkorb öffnen</a>' : ''}
            </div>
          </div>
        </section>
        ${opts.resultNote ? opts.resultNote() : ''}
        <h2 class="section-title">Alle Fragen im Überblick</h2>
        <div class="review">
          ${items.map((it, i) => {
            const ok = isRight(it);
            return `<details class="review-item ${ok ? 'ok' : 'bad'}" ${ok ? '' : 'open'}>
              <summary><span class="mark">${ok ? icon.check : icon.x}</span><span>${i + 1}. ${esc(it.q.q)}</span></summary>
              ${it.q.type ? quizTypeReview(it) : `<ul>${it.q.options.map((o, oi) => `<li class="${it.q.correct.includes(oi) ? 'is-correct' : ''} ${it.sel.has(oi) ? 'is-picked' : ''}">${esc(o)}${it.q.correct.includes(oi) ? ' <em>✓ richtig</em>' : ''}${it.sel.has(oi) && !it.q.correct.includes(oi) ? ' <em>– deine Wahl</em>' : ''}</li>`).join('')}</ul>`}
              <p class="expl">${esc(it.q.explanation || '')}</p>
            </details>`;
          }).join('')}
        </div>
      `, mode === 'exam' ? 'pruefung' : (opts.navKey || 'lf'));
      $('#again').addEventListener('click', () => opts.restart());
      window.scrollTo(0, 0);
    }

    // Tastatursteuerung
    const onKey = (e) => {
      if (finished || isTyping(e)) return;
      const it = items[idx];
      const k = e.key.toUpperCase();
      const pos = 'ABCDEFG'.indexOf(k);
      const num = '1234567'.indexOf(e.key);
      const p = pos >= 0 ? pos : num;
      if (!it.q.type && p >= 0 && p < it.order.length) { e.preventDefault(); select(it.order[p]); return; }
      if (e.key === 'Enter' && e.target.closest && e.target.closest('button')) return;
      if (e.key === 'Enter') {
        e.preventDefault();
        if (mode === 'practice') { it.checked ? next() : check(); }
        else if (idx < items.length - 1) next();
      }
      if (mode === 'exam' && e.key === 'ArrowLeft' && idx > 0) { idx--; draw(); }
      if (mode === 'exam' && e.key === 'ArrowRight' && idx < items.length - 1) { idx++; draw(); }
    };
    document.addEventListener('keydown', onKey);

    if (mode === 'exam' && timeLimit) {
      timer = setInterval(() => {
        remaining--;
        const t = $('#timer');
        if (t) { t.querySelector('span').textContent = fmtTime(Math.max(0, remaining)); t.classList.toggle('warn', remaining < 300); }
        if (remaining <= 0) { alert('Die Zeit ist abgelaufen. Die Prüfung wird jetzt ausgewertet.'); finish(); }
      }, 1000);
    }

    cleanup = () => {
      document.removeEventListener('keydown', onKey);
      if (timer) clearInterval(timer);
    };
    draw();
  }

  // Lernprotokoll je Tag (für den Ausbildungsnachweis-Helfer); nur lokal gespeichert
  function logAct(kind, label, lf) {
    const d = dayKey(new Date());
    S.log = S.log || {};
    const e = S.log[d] = S.log[d] || { q: 0, ok: 0, lf: {}, did: {} };
    if (lf) e.lf[lf] = (e.lf[lf] || 0) + 1;
    if (kind !== 'q') { const k = kind + '|' + (label || ''); e.did[k] = (e.did[k] || 0) + 1; }
    const days = Object.keys(S.log).sort();
    while (days.length > 400) delete S.log[days.shift()];
  }
  const lfOfId = (id) => { const m = /^(lf\d\d)/.exec(String(id || '')); return m ? m[1] : null; };

  function recordAnswer(q, right) {
    logAct('q', '', lfOfId(q.id));
    { const e = S.log[dayKey(new Date())]; e.q++; if (right) e.ok++; }
    if (right) delete S.wrong[q.id];
    else S.wrong[q.id] = (S.wrong[q.id] || 0) + 1;
    const st = S.stats[q.id] || [0, 0, 0];
    S.stats[q.id] = [st[0] + (right ? 1 : 0), st[1] + 1, Date.now()];
  }

  function grade(score) {
    // Notenschlüssel nach IHK/Kammer-Punktesystem
    if (score >= 92) return { note: 1, label: 'sehr gut' };
    if (score >= 81) return { note: 2, label: 'gut' };
    if (score >= 67) return { note: 3, label: 'befriedigend' };
    if (score >= 50) return { note: 4, label: 'ausreichend' };
    if (score >= 30) return { note: 5, label: 'mangelhaft' };
    return { note: 6, label: 'ungenügend' };
  }

  function viewQuiz(lfId) {
    const lf = lfById.get(lfId);
    if (!lf) return notFound();
    const start = () => runQuiz({
      title: `Quiz LF ${lf.nr}: ${lf.short}`,
      questions: shuffle(lf.quiz),
      back: `#/lf/${lf.id}`,
      crumbItems: [['#/lernfelder', 'Lernfelder'], [`#/lf/${lf.id}`, `LF ${lf.nr}`], [null, 'Quiz']],
      restart: start,
      onFinish: ({ score }) => {
        const prev = S.quiz[lf.id] || { best: 0, attempts: 0 };
        S.quiz[lf.id] = { best: Math.max(prev.best, score), last: score, attempts: prev.attempts + 1, at: Date.now() };
      }
    });
    start();
  }

  // ---------------------------------------------------------------------------
  // Prüfungssimulation – nach den Prüfungsbereichen der schriftlichen Abschlussprüfung
  // (§ 9 MedFAngAusbV: Behandlungsassistenz 120 Min/40 %, Betriebsorganisation und
  //  -verwaltung 120 Min/40 %, Wirtschafts- und Sozialkunde 60 Min/20 %)
  // ---------------------------------------------------------------------------
  const EXAM_SIZE = 30;
  const EXAM_MIN = 45;
  const lfByNr = (n) => LF.find((x) => x.nr === n);
  const BEREICHE = [
    { id: 'ba', title: 'Behandlungsassistenz', short: 'Behandlungsassistenz', color: '#b91c1c', lfs: [3, 4, 5, 8, 9, 10, 11], extra: [], weight: 40, real: 120, size: 30, min: 45,
      desc: 'Hygiene, Notfälle, Diagnostik und Therapie, Labor, Prävention, Wundversorgung' },
    { id: 'bo', title: 'Betriebsorganisation und -verwaltung', short: 'Betriebsorganisation', color: '#0369a1', lfs: [2, 6, 7], extra: ABR_QUIZ, weight: 40, real: 120, size: 30, min: 45,
      desc: 'Empfang, Praxisabläufe, Qualitätsmanagement, Materialwirtschaft, Abrechnung' },
    { id: 'wiso', title: 'Wirtschafts- und Sozialkunde', short: 'WiSo', color: '#a16207', lfs: [1, 12], extra: WISO_QUIZ, weight: 20, real: 60, size: 20, min: 25,
      desc: 'Ausbildung, Arbeits- und Tarifrecht, Sozialversicherung, Verträge, Wirtschaft' }
  ];
  BEREICHE.forEach((b) => {
    b.pools = b.lfs.map((n) => (lfByNr(n) || { quiz: [] }).quiz).concat(b.extra.length ? [b.extra] : []);
    b.count = b.pools.reduce((a, p) => a + p.length, 0);
  });
  const bereichById = new Map(BEREICHE.map((b) => [b.id, b]));
  const lastExam = (id) => S.exams.slice().reverse().find((e) => e.bereich === id);

  // Bestehensregeln nach § 9 Abs. 5–7 MedFAngAusbV
  function writtenOverall() {
    const res = BEREICHE.map((b) => ({ b, e: lastExam(b.id) }));
    if (res.some((r) => !r.e)) return { res, complete: false };
    const judge = (scores) => {
      const total = Math.round(res.reduce((a, r, i) => a + scores[i] * r.b.weight, 0) / 100);
      const ok = scores.filter((x) => x >= 50).length;
      const ungen = scores.some((x) => x < 30);
      return { total, ok, ungen, passed: total >= 50 && ok >= 2 && !ungen };
    };
    const scores = res.map((r) => r.e.score);
    const { total, ok, ungen, passed } = judge(scores);
    // Ergänzungsprüfung: bis zu zwei Bereiche mangelhaft, der übrige mind. ausreichend,
    // und sie muss den Ausschlag geben können (bestes Ergebnis mündlich, Gewichtung 2 : 1)
    const mangelhaft = scores.map((x, i) => (x >= 30 && x < 50 ? i : -1)).filter((i) => i >= 0);
    const ergaenzung = !passed && !ungen && mangelhaft.length >= 1 && mangelhaft.length <= 2 && ok === BEREICHE.length - mangelhaft.length
      && mangelhaft.some((i) => judge(scores.map((x, j) => (j === i ? Math.round((2 * x + 100) / 3) : x))).passed);
    const reasons = [];
    if (total < 50) reasons.push('das gewichtete Gesamtergebnis liegt unter 50 Punkten');
    if (ok < 2) reasons.push('weniger als zwei Bereiche sind mindestens ausreichend');
    if (ungen) reasons.push('ein Bereich ist ungenügend (unter 30 Punkten)');
    return { res, complete: true, total, passed, ergaenzung, reasons };
  }

  function overallPanel() {
    const o = writtenOverall();
    if (!o.complete) {
      const missing = o.res.filter((r) => !r.e).map((r) => r.b.title);
      return `<div class="panel exam-overall">
        <h3>Gesamtergebnis schriftliche Prüfung</h3>
        <p class="muted">Schreibe alle drei Bereiche, dann berechnet die App dein Gesamtergebnis wie die Kammer: gewichtet 40 : 40 : 20, mit den Bestehensregeln. Noch offen: ${missing.map(esc).join(', ')}.</p>
      </div>`;
    }
    const g = grade(o.total);
    return `<div class="panel exam-overall ${o.passed ? 'ok' : 'bad'}">
      <h3>Gesamtergebnis schriftliche Prüfung</h3>
      <div class="exam-overall-row">
        ${ring(o.total, 96, `${o.total} Punkte`)}
        <div>
          <p class="exam-verdict">${o.passed ? `${icon.check}Schriftlicher Teil bestanden` : `${icon.x}Schriftlicher Teil nicht bestanden`} · Note ${g.note} (${g.label})</p>
          <ul class="exam-overall-list">
            ${o.res.map((r) => `<li><span>${esc(r.b.title)} <small class="muted">(${r.b.weight} %)</small></span><span class="pill ${r.e.score >= 50 ? 'ok' : 'bad'}">${r.e.score} P. · ${grade(r.e.score).note}</span></li>`).join('')}
          </ul>
          ${o.passed ? '' : `<p class="small">Grund: ${o.reasons.join('; ')}.</p>`}
          ${o.ergaenzung ? '<p class="small"><strong>Mündliche Ergänzungsprüfung:</strong> Mit diesem Ergebnis könntest du in einem mangelhaften Bereich eine mündliche Ergänzungsprüfung (max. 15 Minuten) beantragen. Das schriftliche und das mündliche Ergebnis werden im Verhältnis 2 : 1 gewichtet.</p>' : ''}
          <p class="muted small">Grundlage ist jeweils dein letzter Durchgang je Bereich.</p>
        </div>
      </div>
    </div>`;
  }

  function viewExamHome() {
    const hist = S.exams.slice(-10).reverse();
    render(`
      <h1>Prüfungssimulation</h1>
      <p class="lead">Die schriftliche Abschlussprüfung besteht aus drei Prüfungsbereichen. Übe jeden Bereich einzeln unter Zeitdruck – die App rechnet daraus dein Gesamtergebnis nach den Regeln der Prüfungsordnung.</p>
      <div class="lf-grid exam-bereiche">
        ${BEREICHE.map((b) => {
          const e = lastExam(b.id);
          return `<a class="lf-card" href="#/pruefung/${b.id}" style="--c:${b.color}">
            <div class="lf-card-top"><span class="lf-badge" style="--c:${b.color}">${b.weight} %</span><span class="lf-pct">${e ? `Note ${grade(e.score).note}` : ''}</span></div>
            <h3>${esc(b.title)}</h3>
            <p>${esc(b.desc)}</p>
            ${progressBar(e ? e.score : 0, b.color)}
            <div class="lf-meta"><span>${icon.quiz}${b.size} Fragen</span><span>${icon.clock}${b.min} Min</span><span>${b.count} im Pool</span></div>
          </a>`;
        }).join('')}
      </div>
      ${overallPanel()}
      ${readinessPanel()}
      <div class="exam-start">
        <div class="panel">
          <h3>So läuft die echte Prüfung</h3>
          <ul class="checklist">
            <li>${icon.check}Behandlungsassistenz: höchstens 120 Minuten, zählt 40 %</li>
            <li>${icon.check}Betriebsorganisation und -verwaltung: höchstens 120 Minuten, zählt 40 %</li>
            <li>${icon.check}Wirtschafts- und Sozialkunde: höchstens 60 Minuten, zählt 20 %</li>
            <li>${icon.check}Bestanden, wenn der schriftliche Teil insgesamt und mindestens zwei Bereiche mindestens ausreichend sind – und kein Bereich ungenügend</li>
            <li>${icon.check}Dazu kommt die praktische Prüfung (max. 75 Minuten inkl. Fachgespräch)</li>
          </ul>
          <p class="muted small">Die Simulation ist kürzer als die echte Prüfung. Aufgabenart und Ablauf legt deine Ärztekammer fest. Falsch beantwortete Fragen landen im Fehlerkorb.</p>
        </div>
        <div class="panel">
          <h3>Gemischter Schnelltest</h3>
          <p class="muted">${EXAM_SIZE} Fragen aus allen ${LF.length} Lernfeldern, ${EXAM_MIN} Minuten – ohne Aufteilung nach Bereichen.</p>
          <a class="btn primary" href="#/pruefung/start">${icon.flag}Schnelltest starten</a>
          <h3 class="exam-hist-h">Bisherige Ergebnisse</h3>
          ${hist.length ? `<table class="tbl"><thead><tr><th>Datum</th><th>Teil</th><th>Ergebnis</th><th>Note</th></tr></thead><tbody>
            ${hist.map((e) => { const b = bereichById.get(e.bereich); return `<tr><td>${fmtDate(e.at)}</td><td>${b ? esc(b.short) : 'Schnelltest'}</td><td>${e.right}/${e.total} (${e.score}%)</td><td><span class="pill ${e.score >= 50 ? 'ok' : 'bad'}">${grade(e.score).note}</span></td></tr>`; }).join('')}
          </tbody></table>` : '<p class="muted">Noch keine Prüfung absolviert.</p>'}
        </div>
      </div>
      <a class="plan-cta panel" href="#/freitext">${icon.book}<span><strong>Freitextaufgaben üben</strong><small>${FREI.length} Aufgaben zum Selbstformulieren: „Nennen Sie …“, „Beschreiben Sie …“</small></span>${icon.arrowR}</a>
    `, 'pruefung');
  }

  // Gleichmäßig über mehrere Fragen-Pools verteilen
  function pickSpread(pools, size) {
    const ps = pools.filter((p) => p.length).map((p) => shuffle(p));
    const max = ps.reduce((a, p) => a + p.length, 0);
    const picked = [];
    let round = 0;
    while (picked.length < Math.min(size, max)) {
      for (const pool of shuffle(ps)) {
        if (pool[round] && picked.length < size) picked.push(pool[round]);
      }
      round++;
    }
    return shuffle(picked);
  }
  const pickExamQuestions = () => pickSpread(LF.map((lf) => lf.quiz), EXAM_SIZE);

  function viewExamRun() {
    const start = () => runQuiz({
      title: 'Prüfungssimulation – Schnelltest',
      questions: pickExamQuestions(),
      mode: 'exam',
      timeLimit: EXAM_MIN * 60,
      back: '#/pruefung',
      crumbItems: [['#/pruefung', 'Prüfungssimulation'], [null, 'Schnelltest']],
      restart: start,
      onFinish: ({ right, total, score, seconds }) => {
        S.exams.push({ at: Date.now(), right, total, score, seconds });
        logAct('exam', 'Prüfungssimulation');
        S.exams = S.exams.slice(-50);
      }
    });
    start();
  }

  function viewExamBereich(id) {
    const b = bereichById.get(id);
    if (!b) return notFound();
    const start = () => runQuiz({
      title: b.title,
      questions: pickSpread(b.pools, b.size),
      mode: 'exam',
      timeLimit: b.min * 60,
      back: '#/pruefung',
      crumbItems: [['#/pruefung', 'Prüfungssimulation'], [null, b.title]],
      bereich: true,
      resultNote: () => overallPanel(),
      restart: start,
      onFinish: ({ right, total, score, seconds }) => {
        S.exams.push({ at: Date.now(), bereich: b.id, right, total, score, seconds });
        logAct('exam', b.title || 'Prüfungsbereich');
        S.exams = S.exams.slice(-50);
      }
    });
    start();
  }

  // ---------------------------------------------------------------------------
  // Fehlerkorb
  // ---------------------------------------------------------------------------
  function wrongQuestions() {
    return Object.keys(S.wrong).map((id) => qById.get(id)).filter(Boolean);
  }
  function viewWrong() {
    const qs = wrongQuestions().sort((a, b) => (S.wrong[b.id] || 0) - (S.wrong[a.id] || 0));
    render(`
      <h1>Fehlerkorb</h1>
      <p class="lead">Hier sammeln sich alle Fragen, die du falsch beantwortet hast. Beantwortest du sie richtig, verschwinden sie aus dem Korb.</p>
      ${topicTeaser()}
      ${qs.length ? `
        <a class="btn primary" href="#/fehler/start">${icon.quiz}${qs.length} Frage${qs.length === 1 ? '' : 'n'} wiederholen</a>
        <ul class="wrong-list">
          ${qs.map((q) => `<li>${lfBadge(q.lf)}<span>${esc(q.q)}</span><span class="pill bad" title="So oft falsch">${S.wrong[q.id]}×</span></li>`).join('')}
        </ul>` : `<div class="empty">${icon.check}<p>Dein Fehlerkorb ist leer. Stark!</p><a class="btn" href="#/pruefung">Prüfung simulieren</a></div>`}
    `, 'fehler');
  }
  function viewWrongRun() {
    const qs = wrongQuestions();
    if (!qs.length) { location.hash = '#/fehler'; return; }
    const start = () => {
      const now = wrongQuestions();
      if (!now.length) { location.hash = '#/fehler'; return; }
      runQuiz({ title: 'Fehlerkorb', questions: shuffle(now), back: '#/fehler', restart: start, navKey: 'fehler' });
    };
    start();
  }

  // ---------------------------------------------------------------------------
  // Karteikarten
  // ---------------------------------------------------------------------------
  function deckInfo(cards) {
    return { total: cards.length, due: dueCount(cards), fresh: cards.filter((c) => isNew(c.id)).length, known: knownCount(cards) };
  }
  function viewCardsHome() {
    const totalDue = dueCount(allCards);
    const boxes = [0, 1, 2, 3, 4, 5].map((b) => allCards.filter((c) => (S.cards[c.id]?.box || 0) === b).length);
    const deck = (href, title, sub, color, cards) => {
      const d = deckInfo(cards);
      return `<a class="deck" href="${href}" style="--c:${color}">
        <div><strong>${esc(title)}</strong><small>${esc(sub)}</small></div>
        <div class="deck-meta">${d.due ? `<span class="pill warn">${d.due} fällig</span>` : ''}${d.fresh ? `<span class="pill">${d.fresh} neu</span>` : ''}<span class="muted">${d.known}/${d.total} sicher</span></div>
        ${progressBar(pct(d.known, d.total), color)}
      </a>`;
    };
    render(`
      <h1>Karteikarten</h1>
      <p class="lead">Lernkartei mit 5 Fächern: Gewusste Karten wandern ein Fach weiter und kommen seltener wieder (nach 1, 2, 4, 8, 16 Tagen). Nicht gewusste Karten starten wieder in Fach 1.</p>
      <div class="boxes">
        ${['Neu', 'Fach 1', 'Fach 2', 'Fach 3', 'Fach 4', 'Fach 5'].map((l, i) => `<div class="box"><strong>${boxes[i]}</strong><small>${l}</small></div>`).join('')}
      </div>
      <div class="hero-actions">
        <a class="btn primary ${totalDue ? '' : 'disabled'}" href="#/karten/faellig" ${totalDue ? '' : 'aria-disabled="true"'}>${icon.cards}${totalDue ? `${totalDue} fällige Karten wiederholen` : 'Keine Karten fällig'}</a>
        <a class="btn" href="#/karten/alle">Alle Karten gemischt</a>
      </div>
      <h2 class="section-title">Stapel</h2>
      <div class="deck-grid">
        ${LF.map((lf) => deck(`#/karten/${lf.id}`, `LF ${lf.nr}: ${lf.short}`, `${lf.cards.length} Karten`, lf.color, lf.cards)).join('')}
        ${deck('#/karten/glossar', 'Medizinische Fachsprache', `${glossaryCards.length} Begriffe`, '#0369a1', glossaryCards)}
      </div>
    `, 'karten');
  }

  function viewCardsSession(deckId) {
    let cards; let title; let back = '#/karten';
    if (deckId === 'faellig') { cards = allCards.filter((c) => isDue(c.id)); title = 'Fällige Karten'; }
    else if (deckId === 'alle') { cards = allCards; title = 'Alle Karten'; }
    else if (deckId === 'glossar') { cards = glossaryCards; title = 'Medizinische Fachsprache'; }
    else {
      const lf = lfById.get(deckId);
      if (!lf) return notFound();
      cards = lf.cards; title = `LF ${lf.nr}: ${lf.short}`;
    }
    // Reihenfolge: fällige zuerst, dann neue, dann der Rest
    const order = (list) => [
      ...shuffle(list.filter((c) => isDue(c.id))),
      ...shuffle(list.filter((c) => isNew(c.id))),
      ...shuffle(list.filter((c) => !isDue(c.id) && !isNew(c.id)))
    ];
    let queue = order(cards).slice(0, deckId === 'alle' ? 40 : 200);
    if (!queue.length) {
      render(`<div class="empty">${icon.check}<p>Keine Karten in diesem Stapel fällig.</p><a class="btn" href="${back}">Zurück zu den Stapeln</a></div>`, 'karten');
      return;
    }
    const total = queue.length;
    let doneCount = 0;
    const stats = [0, 0, 0];
    let flipped = false;

    function draw() {
      if (!queue.length) return finish();
      const c = queue[0];
      const st = cardState(c.id);
      render(`
        ${crumbs([['#/karten', 'Karteikarten'], [null, title]])}
        <div class="fc-wrap">
          <div class="fc-top"><span class="muted">${doneCount} von ${total} erledigt</span><span class="muted">${c.lf ? `LF ${c.lf.nr}` : esc(c.cat || 'Fachsprache')} · ${st ? `Fach ${st.box}` : 'neu'}</span></div>
          ${progressBar(pct(doneCount, total))}
          <button type="button" class="flashcard ${flipped ? 'flipped' : ''}" id="card" aria-live="polite" style="--c:${c.lf ? c.lf.color : '#0369a1'}">
            <span class="fc-face fc-front"><small>Frage</small><span class="fc-text">${esc(c.front)}</span><span class="fc-hint">Tippen oder Leertaste zum Umdrehen</span></span>
            <span class="fc-face fc-back"><small>Antwort</small><span class="fc-text">${esc(c.back)}</span></span>
          </button>
          <div class="fc-actions" ${flipped ? '' : 'hidden'}>
            <button class="btn rate r0" data-r="0" type="button">Nicht gewusst <kbd>1</kbd></button>
            <button class="btn rate r1" data-r="1" type="button">Unsicher <kbd>2</kbd></button>
            <button class="btn rate r2" data-r="2" type="button">Gewusst <kbd>3</kbd></button>
          </div>
        </div>
      `, 'karten');
      $('#card').addEventListener('click', flip);
      $$('.rate').forEach((b) => b.addEventListener('click', () => rate(Number(b.dataset.r))));
    }
    function flip() {
      flipped = !flipped;
      $('#card').classList.toggle('flipped', flipped);
      $('.fc-actions').hidden = !flipped;
    }
    function rate(r) {
      if (!flipped) return;
      const c = queue.shift();
      rateCard(c.id, r);
      stats[r]++;
      if (r === 0) queue.splice(Math.min(queue.length, 3), 0, c); // bald nochmal zeigen
      else doneCount++;
      flipped = false;
      draw();
    }
    function finish() {
      cleanup && cleanup();
      cleanup = null;
      render(`
        <div class="empty">
          ${icon.check}
          <h2>Runde geschafft!</h2>
          <p>${total} Karten wiederholt · ${stats[2]}× gewusst · ${stats[1]}× unsicher · ${stats[0]}× nicht gewusst</p>
          <div class="hero-actions center"><a class="btn primary" href="#/karten">Zu den Stapeln</a><a class="btn" href="#/">Zur Übersicht</a></div>
        </div>
      `, 'karten');
    }
    const onKey = (e) => {
      if (isTyping(e)) return;
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flip(); }
      if (['1', '2', '3'].includes(e.key)) rate(Number(e.key) - 1);
    };
    document.addEventListener('keydown', onKey);
    cleanup = () => document.removeEventListener('keydown', onKey);
    draw();
  }

  // ---------------------------------------------------------------------------
  // Glossar
  // ---------------------------------------------------------------------------
  function viewGlossary() {
    const cats = [...new Set(glossary.map((g) => g.cat))];
    render(`
      <h1>Medizinische Fachsprache</h1>
      <p class="lead">Vorsilben, Nachsilben, Lage- und Richtungsbezeichnungen, Organe und wichtige Begriffe. Alle Einträge gibt es auch als <a href="#/karten/glossar">Karteikarten</a> und im <a href="#/merken">Merk-Trainer</a> als Quiz.</p>
      <div class="filter-row">
        <input type="search" id="gl-filter" placeholder="Begriff filtern …" aria-label="Fachbegriffe filtern">
        <div class="chips">${['Alle', ...cats].map((c, i) => `<button type="button" class="chip ${i === 0 ? 'active' : ''}" data-cat="${esc(c)}">${esc(c)}</button>`).join('')}</div>
      </div>
      <dl class="glossary" id="gl-list"></dl>
    `, 'glossar');
    let cat = 'Alle';
    const list = $('#gl-list');
    const input = $('#gl-filter');
    const draw = () => {
      const f = input.value.trim().toLowerCase();
      const rows = glossary.filter((g) => (cat === 'Alle' || g.cat === cat) && (!f || g.term.toLowerCase().includes(f) || g.def.toLowerCase().includes(f)));
      list.innerHTML = rows.length
        ? rows.map((g) => `<div class="gl-row"><dt>${esc(g.term)}</dt><dd>${esc(g.def)}<small>${esc(g.cat)}</small></dd></div>`).join('')
        : '<p class="muted">Kein Begriff gefunden.</p>';
    };
    input.addEventListener('input', draw);
    $$('.chip').forEach((b) => b.addEventListener('click', () => {
      cat = b.dataset.cat;
      $$('.chip').forEach((x) => x.classList.toggle('active', x === b));
      draw();
    }));
    draw();
  }

  // ---------------------------------------------------------------------------
  // Suche
  // ---------------------------------------------------------------------------
  function viewSearch(raw) {
    const q = raw.trim();
    const ql = q.toLowerCase();
    const pattern = new RegExp('(' + reEscape(esc(q)) + ')', 'gi');
    const hl = (text) => esc(text).replace(pattern, '<mark>$1</mark>');
    const snippet = (text) => {
      const i = text.toLowerCase().indexOf(ql);
      if (i < 0) return esc(text.slice(0, 160)) + '…';
      const s = Math.max(0, i - 70);
      return (s ? '…' : '') + hl(text.slice(s, i + ql.length + 110)) + '…';
    };
    const lessons = ql.length < 2 ? [] : allLessons.filter((l) => l.title.toLowerCase().includes(ql) || l.text.toLowerCase().includes(ql));
    const terms = ql.length < 2 ? [] : glossary.filter((g) => g.term.toLowerCase().includes(ql) || g.def.toLowerCase().includes(ql));
    const qs = ql.length < 2 ? [] : allQuestions.filter((x) => x.q.toLowerCase().includes(ql));
    render(`
      <h1>Suche</h1>
      <p class="lead">${ql.length < 2 ? 'Bitte mindestens 2 Zeichen eingeben.' : `${lessons.length + terms.length + qs.length} Treffer für „${esc(q)}"`}</p>
      ${lessons.length ? `<h2 class="section-title">Lektionen</h2><ul class="results">${lessons.map((l) => `<li><a href="#/lf/${l.lf.id}/${l.id}">${lfBadge(l.lf)}<strong>${hl(l.title)}</strong><p>${snippet(l.text)}</p></a></li>`).join('')}</ul>` : ''}
      ${terms.length ? `<h2 class="section-title">Fachbegriffe</h2><dl class="glossary">${terms.map((g) => `<div class="gl-row"><dt>${hl(g.term)}</dt><dd>${hl(g.def)}</dd></div>`).join('')}</dl>` : ''}
      ${qs.length ? `<h2 class="section-title">Quizfragen</h2><ul class="results">${qs.map((x) => `<li><a href="#/quiz/${x.lf.id}">${lfBadge(x.lf)}<span>${hl(x.q)}</span></a></li>`).join('')}</ul>` : ''}
    `, '');
  }

  // ---------------------------------------------------------------------------
  // Merk-Trainer: Normwerte und Fachbegriffe
  // ---------------------------------------------------------------------------
  const NORM = (window.MFA_NORMWERTE || []).map((x, i) => ({ ...x, id: `norm-${i + 1}`, correct: [0] }));
  const MERK_ROUND = 15;
  const stripParen = (s) => s.replace(/\s*\([^)]*\)/g, '').trim();

  function glossQuestions(cat) {
    const pool = glossary.filter((g) => !cat || g.cat === cat);
    return shuffle(pool).slice(0, MERK_ROUND).map((g, i) => {
      const same = shuffle(glossary.filter((x) => x !== g && x.cat === g.cat));
      const dist = (same.length >= 3 ? same : same.concat(shuffle(glossary.filter((x) => x.cat !== g.cat)))).slice(0, 3);
      const reverse = i % 3 === 2; // jede dritte Frage andersherum: Bedeutung → Begriff
      return reverse
        ? { id: `gl-${i}`, q: `Welcher Fachbegriff bedeutet: „${stripParen(g.def)}“?`, options: [g.term, ...dist.map((d) => d.term)], correct: [0], explanation: `${g.term}: ${g.def}` }
        : { id: `gl-${i}`, q: `Was bedeutet „${g.term}“?`, options: [g.def, ...dist.map((d) => d.def)], correct: [0], explanation: `${g.term}: ${g.def}` };
    });
  }

  function viewMerk() {
    const ncats = [...new Set(NORM.map((x) => x.cat))];
    const gcats = [...new Set(glossary.map((g) => g.cat))];
    const best = (k) => (S.merk[k] && S.merk[k].best != null ? `<p class="muted small">Bestes Ergebnis: ${S.merk[k].best} % · zuletzt ${S.merk[k].last} %</p>` : '');
    render(`
      <h1>Merk-Trainer</h1>
      <p class="lead">Kurze Runden für das, was man einfach wissen muss: Normwerte und medizinische Fachbegriffe. Jede Runde hat bis zu ${MERK_ROUND} Fragen.</p>
      <div class="merk-grid">
        <section class="panel merk-card">
          <h2>Normwerte</h2>
          <p class="muted">${NORM.length} Werte für Erwachsene: ${ncats.map(esc).join(', ')}.</p>
          <a class="btn primary" href="#/merken/normwerte">${icon.quiz}Gemischte Runde</a>
          <p class="small merk-sub">Oder nur ein Bereich:</p>
          <div class="chips">${ncats.map((c) => `<a class="chip" href="#/merken/normwerte/${encodeURIComponent(c)}">${esc(c)}</a>`).join('')}</div>
          ${best('norm')}
          <p class="muted small">Referenzbereiche unterscheiden sich je nach Labor leicht. Gelernt werden die gängigen Lehrbuchwerte.</p>
        </section>
        <section class="panel merk-card">
          <h2>Fachbegriffe</h2>
          <p class="muted">${glossary.length} Begriffe aus der <a href="#/glossar">Fachsprache</a> – mal Begriff → Bedeutung, mal andersherum.</p>
          <a class="btn primary" href="#/merken/begriffe">${icon.quiz}Gemischte Runde</a>
          <p class="small merk-sub">Oder nur eine Gruppe:</p>
          <div class="chips">${gcats.map((c) => `<a class="chip" href="#/merken/begriffe/${encodeURIComponent(c)}">${esc(c)}</a>`).join('')}</div>
          ${best('begriffe')}
        </section>
      </div>
    `, 'merken');
  }

  function viewMerkRun(kind, rawCat) {
    let cat = null;
    try { cat = rawCat ? decodeURIComponent(rawCat) : null; } catch (e) { return notFound(); }
    const isNorm = kind === 'normwerte';
    if (cat && !(isNorm ? NORM.some((x) => x.cat === cat) : glossary.some((g) => g.cat === cat))) return notFound();
    const key = isNorm ? 'norm' : 'begriffe';
    const label = isNorm ? 'Normwerte' : 'Fachbegriffe';
    const start = () => runQuiz({
      title: `Merk-Trainer: ${label}${cat ? ` – ${cat}` : ''}`,
      questions: isNorm ? shuffle(NORM.filter((x) => !cat || x.cat === cat)).slice(0, MERK_ROUND) : glossQuestions(cat),
      back: '#/merken',
      crumbItems: [['#/merken', 'Merk-Trainer'], [null, cat ? `${label}: ${cat}` : label]],
      record: false,
      navKey: 'merken',
      restart: start,
      onFinish: ({ score }) => {
        const prev = S.merk[key] || { best: 0, rounds: 0 };
        S.merk[key] = { best: Math.max(prev.best, score), last: score, rounds: (prev.rounds || 0) + 1, at: Date.now() };
      }
    });
    start();
  }

  // ---------------------------------------------------------------------------
  // Stärken und Schwächen nach Themen
  // Jede Frage wird über Stichwörter einem oder mehreren Themen zugeordnet;
  // ausgewertet werden alle Antworten (S.stats) und der Fehlerkorb.
  // ---------------------------------------------------------------------------
  const TOPICS = [
    { id: 'hygiene', name: 'Hygiene und Infektionsschutz', re: /desinfek|sterili|hygien|keim|erreger|mrsa|noro|aufbereit|infektionskette|schutzausrüst|kontaminat|abwurfbehälter|nadelstich|ifsg|meldepflicht|übertragungsweg|steril|aerogen|ansteckend|mehrdosis/ },
    { id: 'impfen', name: 'Impfungen', re: /impf|stiko|tetanus|immunisier/ },
    { id: 'labor', name: 'Labor und Blutentnahme', re: /röhrchen|labor|blutentnahme|edta|citrat|serum|plasma|blutbild|hämoglobin|\bhb\b|hba1c|kreatinin|kalium|transaminas|leukozyt|thrombozyt|erythrozyt|quick|\binr\b|\bgpt\b|\bgot\b|\btsh\b|blutzucker|glukose/ },
    { id: 'notfall', name: 'Notfälle und Erste Hilfe', re: /notfall|reanim|wiederbeleb|bewusstlos|herzdruck|\baed\b|schock|seitenlage|anaphyla|krampfanfall|schlaganfall|herzinfarkt|\b112\b|bereitschaftsdienst|hyperventil|unterzucker|rettungs/ },
    { id: 'herz', name: 'Herz, Kreislauf und Atmung', re: /herz|blutdruck|puls|\bekg\b|asthma|copd|hypertonie|kreislauf|atemnot|atmung|elektrode/ },
    { id: 'fristen', name: 'Fristen, Zeiten und Altersgrenzen', re: /frist|wie lange|gültig|aufbewahr|verjähr|bis wann|innerhalb welcher|wie oft|ab welchem alter|in welchem alter|alle \d+ jahre/ },
    { id: 'abrechnung', name: 'Abrechnung (EBM und GOÄ)', re: /goä|\bebm\b|abrechn|gebührenordnung|punktwert|steigerungs|liquidation|igel|orientierungswert|pauschale|kostenträger|faktor|schwellenwert|zuschläge|zusatzkennzeichen|icd/ },
    { id: 'formulare', name: 'Formulare und Verordnungen', re: /rezept|muster \d|formular|vordruck|überweisung|verordnung|\beau\b|arbeitsunfähig|\begk\b|gesundheitskarte|hilfsmittel/ },
    { id: 'recht', name: 'Schweigepflicht und Patientenrechte', re: /schweigepflicht|datenschutz|dsgvo|einwilligung|patientenrecht|patientenakte|einsicht|auskunft|behandlungsvertrag|praxisgemeinschaft/ },
    { id: 'arbeit', name: 'Arbeits- und Ausbildungsrecht', re: /kündig|arbeitsvertrag|tarif|urlaub|probezeit|ausbild|jugendarbeitsschutz|jugendliche|betriebsrat|zeugnis|arbeitsgericht|teilzeit|mutterschutz|schwangere mfa|ruhepause|entgeltfortzahl|abmahn|bewerb|steuerklasse|lohn|brutto|minijob/ },
    { id: 'sozial', name: 'Sozialversicherung', re: /sozialversicherung|krankenversicherung|krankenkasse|rentenversicherung|pflegeversicherung|unfallversicherung|berufsgenossenschaft|krankengeld|pflegegrad|\bgkv\b|\bpkv\b|zuzahlung/ },
    { id: 'einkauf', name: 'Einkauf, Lager und Zahlung', re: /lieferer|kaufvertrag|angebot|skonto|rabatt|lagerhalt|lagerbestand|im lager|eingelagert|meldebestand|mahn|zahlungs|bestell|verzug|lastschrift|mangelhaft|käufer|inflation|kauft|geschäftsfähig/ },
    { id: 'arznei', name: 'Arzneimittel', re: /arzneimittel|medikament|betäubungsmittel|\bbtm|generik|applikation|tablette|packungsgröße|aut-idem|parenteral|apotheke|wirkstoff/ },
    { id: 'diagnostik', name: 'Untersuchung und Diagnostik', re: /röntgen|sonograf|ultraschall|\bmrt\b|\bct\b|endoskop|koloskop|spiegelung|urin|teststreifen|strahlen|lungenfunktion|spirometr/ },
    { id: 'wunde', name: 'Wunden und kleine Chirurgie', re: /wund|naht|fäden|instrument|verbrenn|verbrüh|dekubitus|ulkus|ulcus|pinzette|nadelhalter|skalpell|steriles tuch/ },
    { id: 'praevention', name: 'Prävention und Früherkennung', re: /früherkennung|vorsorge|screening|check-up|präventi|\bu\d\b|\bj1\b|gesundheitsuntersuchung|rauch|sucht|abhängig/ },
    { id: 'kommunikation', name: 'Kommunikation und Patientenumgang', re: /kommunikation|gespräch|nachricht|zuhör|offene frage|beschwer|demenz|hörbehind|konflikt|kritik|telefon|anruf/ },
    { id: 'organisation', name: 'Praxisorganisation und Qualitätsmanagement', re: /termin|qualitätsmanagement|qualitäts|pdca|eisenhower|zeitmanagement|\bteam|gefährdungsbeurteil|arbeitsschutz|ergonom|bildschirm|phishing|passwort|cirs|stop-prinzip|alpen|pareto|din 5008|geschäftsbrief/ },
    { id: 'anatomie', name: 'Anatomie und Krankheitslehre', re: /gelenk|knochen|muskel|sehne|wirbel|niere|nephron|harn|darm|magen|leber|galle|bauchspeichel|hormon|diabetes|schilddrüse|haut|zyklus|schwanger|verdauung|enzym|fraktur|arthr|osteopor|flexion|bewegung|sportverletz|pille|bmi|zöliakie|entzündung|melanom|bläschen/ }
  ];
  const TOPIC_MIN = 4; // so viele Antworten braucht ein Thema für eine Quote
  const qText = (q) => [q.q, ...(q.options || []), ...(q.items || []), ...(q.pairs || []).flat(), q.explanation || ''].join(' ').toLowerCase();
  let topicIndex = null;
  function topicQuestions() {
    if (topicIndex) return topicIndex;
    topicIndex = new Map(TOPICS.map((t) => [t.id, []]));
    for (const q of qById.values()) {
      const tx = qText(q);
      TOPICS.forEach((t) => { if (t.re.test(tx)) topicIndex.get(t.id).push(q); });
    }
    return topicIndex;
  }
  function topicStats() {
    const idx = topicQuestions();
    return TOPICS.map((t) => {
      const qs = idx.get(t.id);
      let right = 0; let total = 0; let seen = 0; let wrongNow = 0;
      qs.forEach((q) => {
        const st = S.stats[q.id];
        if (st) { right += st[0]; total += st[1]; seen++; } else if (S.wrong[q.id]) { total += S.wrong[q.id]; seen++; }
        if (S.wrong[q.id]) wrongNow++;
      });
      return { t, qs, right, total, seen, wrongNow, rate: total ? Math.round((right / total) * 100) : null };
    });
  }
  const ratedTopics = () => topicStats().filter((x) => x.total >= TOPIC_MIN).sort((a, b) => a.rate - b.rate || b.wrongNow - a.wrongNow);
  const rateColor = (r) => (r < 50 ? 'var(--bad)' : r < 75 ? '#d97706' : 'var(--ok)');

  function topicTeaser() {
    const weak = ratedTopics().filter((x) => x.rate < 75).slice(0, 3);
    return `<a class="plan-cta panel" href="#/themen">${icon.flag}<span><strong>${weak.length ? `Deine schwächsten Themen: ${weak.map((x) => `${esc(x.t.name)} (${x.rate} %)`).join(', ')}` : 'Stärken und Schwächen nach Themen'}</strong><small>${weak.length ? 'Gezielt die Fragen üben, die noch nicht sitzen' : 'Die App wertet deine Antworten nach Themen aus – z. B. Fristen, Labor, Abrechnung.'}</small></span>${icon.arrowR}</a>`;
  }

  function viewTopics() {
    const all = topicStats();
    const rated = ratedTopics();
    const open = all.filter((x) => x.total < TOPIC_MIN && x.qs.length).sort((a, b) => b.qs.length - a.qs.length);
    const row = (x) => `<div class="topic-row">
        <div class="topic-main"><strong>${esc(x.t.name)}</strong><small class="muted">${x.seen} von ${x.qs.length} Fragen beantwortet${x.wrongNow ? ` · <span class="topic-wrong">${x.wrongNow} im Fehlerkorb</span>` : ''}</small></div>
        <div class="topic-bar">${x.rate == null ? '<span class="muted small">noch keine Antworten</span>' : `${progressBar(x.rate, rateColor(x.rate))}<span>${x.rate} %</span>`}</div>
        <a class="btn ${x.rate != null && x.rate < 75 ? 'primary' : ''}" href="#/themen/${x.t.id}">Üben</a>
      </div>`;
    render(`
      ${crumbs([['#/fortschritt', 'Fortschritt'], [null, 'Themen']])}
      <h1>Stärken und Schwächen</h1>
      <p class="lead">Jede Frage ist Themen zugeordnet. Die Quote zeigt, wie viele deiner bisherigen Antworten in diesem Thema richtig waren – über Lernfeld-Quiz, Prüfungssimulation, Fehlerkorb und Abrechnungstrainer hinweg.</p>
      ${rated.length ? `<h2 class="section-title">Ausgewertet – schwächstes Thema zuerst</h2><div class="panel topic-list">${rated.map(row).join('')}</div>`
        : `<div class="empty">${icon.quiz}<p>Noch zu wenig Antworten für eine Auswertung. Ab ${TOPIC_MIN} Antworten pro Thema erscheint hier deine Quote.</p><a class="btn primary" href="#/lernfelder">Quiz starten</a></div>`}
      ${open.length ? `<h2 class="section-title">Noch zu wenig Antworten</h2><div class="panel topic-list">${open.map(row).join('')}</div>` : ''}
      <p class="muted small">„Üben“ stellt 10 Fragen zum Thema zusammen: zuerst Fragen aus dem Fehlerkorb, dann neue und unsichere Fragen.</p>
    `, 'fortschritt');
  }

  function viewTopicRun(id) {
    const t = TOPICS.find((x) => x.id === id);
    if (!t) return notFound();
    const start = () => {
      const key = (q) => {
        const st = S.stats[q.id];
        const base = S.wrong[q.id] ? 0 : st ? 0.3 + st[0] / st[1] : 0.5;
        return base + Math.random() * 0.4;
      };
      const qs = topicQuestions().get(id).map((q) => [key(q), q]).sort((a, b) => a[0] - b[0]).slice(0, 10).map((x) => x[1]);
      runQuiz({
        title: `Thema: ${t.name}`,
        questions: shuffle(qs),
        back: '#/themen',
        crumbItems: [['#/fortschritt', 'Fortschritt'], ['#/themen', 'Themen'], [null, t.name]],
        restart: start,
        navKey: 'fortschritt'
      });
    };
    start();
  }

  // ---------------------------------------------------------------------------
  // Prüfungsreife-Prognose und Tagesration
  // Schätzt aus allen bisherigen Antworten, wie die drei schriftlichen Bereiche
  // ausgehen würden, und bewertet das nach den Bestehensregeln.
  // ---------------------------------------------------------------------------
  const READY_MIN = 20;
  const DAILY_SIZE = 12;
  function forecast() {
    const ids = Object.keys(S.stats).filter((id) => qById.has(id));
    let r = 0; let t = 0;
    ids.forEach((id) => { r += S.stats[id][0]; t += S.stats[id][1]; });
    const base = t ? r / t : 0.5;
    const res = BEREICHE.map((b) => {
      const pool = b.pools.flat();
      // Quote im Bereich, mit der Gesamtquote geglättet; ungeübte Fragen etwas vorsichtiger ansetzen
      let rb = 0; let tb = 0;
      pool.forEach((q) => { const st = S.stats[q.id]; if (st) { rb += st[0]; tb += st[1]; } });
      const prior = Math.max(0.15, ((rb + base * 5) / (tb + 5)) * 0.9);
      let sum = 0; let seen = 0;
      pool.forEach((q) => {
        const st = S.stats[q.id];
        let p = st ? (st[0] + prior) / (st[1] + 1) : prior;
        if (S.wrong[q.id]) p = Math.min(p, 0.3); // zuletzt falsch beantwortet
        if (st) seen++;
        sum += p;
      });
      return { b, score: Math.round((sum / Math.max(1, pool.length)) * 100), coverage: pct(seen, pool.length) };
    });
    const scores = res.map((x) => x.score);
    const total = Math.round(res.reduce((a, x) => a + x.score * x.b.weight, 0) / 100);
    const ok = scores.filter((x) => x >= 50).length;
    const ungen = scores.some((x) => x < 30);
    const reasons = [];
    if (total < 50) reasons.push('Gesamtergebnis unter 50 Punkten');
    if (ok < 2) reasons.push('weniger als zwei Bereiche ausreichend');
    if (ungen) reasons.push('ein Bereich unter 30 Punkten');
    return { res, total, passed: !reasons.length, reasons, answered: ids.length, enough: ids.length >= READY_MIN };
  }
  const dailyDone = () => S.daily && S.daily.day === dayKey(new Date());

  function readinessPanel() {
    const f = forecast();
    const daily = dailyDone()
      ? `<span class="pill ok">${icon.check}Tagesration erledigt (${S.daily.score} %)</span><a class="btn" href="#/heute">Noch eine Runde</a>`
      : `<a class="btn primary" href="#/heute">${icon.flame}Tagesration starten <small>ca. 10 Min.</small></a>`;
    if (!f.enough) {
      return `<section class="panel ready">
        <div class="ready-head"><h2>Prüfungsreife</h2></div>
        <p class="muted">Sobald du ${READY_MIN} Fragen beantwortet hast (bisher ${f.answered}), schätzt die App hier, wie deine schriftliche Prüfung ausgehen würde – Bereich für Bereich, nach den Regeln der Kammer.</p>
        <p class="muted small">Die Tagesration stellt dir jeden Tag ${DAILY_SIZE} Aufgaben zusammen: Fehler, schwache Themen und Neues.</p>
        <div class="hero-actions">${daily}</div>
      </section>`;
    }
    const g = grade(f.total);
    const weak = f.res.slice().sort((a, b) => a.score - b.score)[0];
    return `<section class="panel ready ${f.passed ? 'ok' : 'bad'}">
      <div class="ready-head"><h2>Prüfungsreife</h2><span class="pill ${f.passed ? 'ok' : 'bad'}">${f.passed ? 'auf Kurs' : 'gefährdet'}</span></div>
      <p class="ready-verdict">Wenn die schriftliche Prüfung morgen wäre: ${f.passed ? `<strong>voraussichtlich bestanden mit ${f.total} Punkten, Note ${g.note} (${g.label})</strong>.` : `<strong>voraussichtlich nicht bestanden</strong> – im Schnitt ${f.total} Punkte, aber: ${f.reasons.join(', ')}.`}</p>
      <ul class="ready-list">
        ${f.res.map((x) => `<li>
          <span class="ready-name">${esc(x.b.short)} <small class="muted">${x.b.weight} %</small></span>
          <span class="ready-bar">${progressBar(x.score, rateColor(x.score))}</span>
          <span class="ready-score">${x.score} P.</span>
          <small class="muted ready-cov">${x.coverage} % der Aufgaben geübt</small>
        </li>`).join('')}
      </ul>
      <div class="hero-actions">${daily}<a class="btn" href="#/pruefung/${weak.b.id}">${esc(weak.b.short)} simulieren</a></div>
      <p class="muted small">Schätzung aus deinen bisherigen Antworten. Noch nicht geübte Aufgaben setzt die App mit deiner Durchschnittsquote etwas vorsichtiger an – je mehr du übst, desto genauer wird sie.</p>
    </section>`;
  }

  function dailyQuestions() {
    const picked = new Map();
    const add = (q) => { if (q && !picked.has(q.id) && picked.size < DAILY_SIZE) picked.set(q.id, q); };
    // 1. bis zu 4 Fragen aus dem Fehlerkorb
    shuffle(wrongQuestions()).slice(0, 4).forEach(add);
    // 2. je 2 unsichere Fragen aus den zwei schwächsten Themen
    ratedTopics().filter((x) => x.rate < 75).slice(0, 2).forEach((x) => {
      const rate = (q) => { const st = S.stats[q.id]; return st ? st[0] / st[1] : 0.6; };
      shuffle(x.qs).filter((q) => !picked.has(q.id)).sort((a, b) => rate(a) - rate(b)).slice(0, 2).forEach(add);
    });
    // 3. bis zu 4 neue Aufgaben aus dem schwächsten Prüfungsbereich
    const weak = forecast().res.slice().sort((a, b) => a.score - b.score)[0];
    shuffle(weak.b.pools.flat().filter((q) => !S.stats[q.id])).slice(0, 4).forEach(add);
    // 4. auffüllen: erst Neues, dann alles
    const all = [...qById.values()];
    shuffle(all.filter((q) => !S.stats[q.id])).forEach(add);
    shuffle(all).forEach(add);
    return shuffle([...picked.values()]);
  }

  function viewDaily() {
    const start = () => runQuiz({
      title: 'Tagesration',
      questions: dailyQuestions(),
      back: '#/',
      crumbItems: [['#/', 'Übersicht'], [null, 'Tagesration']],
      restart: start,
      navKey: 'home',
      onFinish: ({ score }) => { S.daily = { day: dayKey(new Date()), score, at: Date.now() }; }
    });
    start();
  }

  // ---------------------------------------------------------------------------
  // Fortschritt
  // ---------------------------------------------------------------------------
  function viewProgress(focus) {
    render(`
      <h1>Dein Fortschritt</h1>
      <div class="progress-top">
        ${ring(overallProgress(), 150, 'Gesamt')}
        <p class="lead">Der Gesamtfortschritt je Lernfeld setzt sich zu gleichen Teilen aus gelesenen Lektionen, deinem besten Quiz-Ergebnis und sicher gelernten Karteikarten (ab Fach 3) zusammen.</p>
      </div>
      ${topicTeaser()}
      <div class="table-wrap">
        <table class="tbl">
          <thead><tr><th>Lernfeld</th><th>Lektionen</th><th>Bestes Quiz</th><th>Versuche</th><th>Karten sicher</th><th>Gesamt</th></tr></thead>
          <tbody>
            ${LF.map((lf) => {
              const p = lfProgress(lf);
              return `<tr>
                <td><a href="#/lf/${lf.id}">${lfBadge(lf)} ${esc(lf.short)}</a></td>
                <td>${p.read}/${p.total}</td>
                <td>${p.quizBest == null ? '–' : p.quizBest + ' %'}</td>
                <td>${S.quiz[lf.id]?.attempts || 0}</td>
                <td>${p.known}/${p.cards}</td>
                <td class="cell-bar">${progressBar(p.overall, lf.color)}<span>${p.overall}%</span></td>
              </tr>`;
            }).join('')}
          </tbody>
        </table>
      </div>
      <h2 class="section-title" id="daten">Fortschritt sichern und übertragen</h2>
      <section class="panel backup">
        <p>Dein Fortschritt wird nur in diesem Browser gespeichert. Löschst du die Browserdaten oder wechselst du das Gerät, ist er weg – sichere ihn deshalb ab und zu.</p>
        <p class="backup-state ${backupDue() ? 'warn' : 'ok'}">${S.backupAt ? 'Letzte Sicherung: ' + new Date(S.backupAt).toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric' }) : 'Noch keine Sicherung angelegt.'}</p>
        <h3>Auf ein anderes Gerät übertragen</h3>
        <p class="muted small">Code kopieren, z. B. per Messenger oder E-Mail an dich selbst schicken und auf dem anderen Gerät unter „Code einfügen“ eintragen.</p>
        <div class="hero-actions">
          <button class="btn primary" id="code-copy" type="button">Code kopieren</button>
          <button class="btn" id="code-paste-open" type="button">Code einfügen</button>
        </div>
        <div id="code-paste" class="backup-paste" hidden>
          <label class="field"><span>Übertragungscode</span>
            <textarea id="code-in" class="frei-text" rows="4" placeholder="MD1:…" spellcheck="false" autocomplete="off"></textarea>
          </label>
          <button class="btn primary" id="code-apply" type="button">Fortschritt übernehmen</button>
        </div>
        <h3>Als Datei sichern</h3>
        <div class="hero-actions">
          <button class="btn" id="export" type="button">Datei herunterladen</button>
          <label class="btn">Datei öffnen<input type="file" id="import" accept="application/json,.json" hidden></label>
        </div>
      </section>
      <h2 class="section-title">Zurücksetzen</h2>
      <div class="hero-actions">
        <button class="btn danger" id="reset" type="button">Alles zurücksetzen</button>
      </div>
    `, 'fortschritt');
    if (focus === '/daten') setTimeout(() => $('#daten')?.scrollIntoView({ block: 'start' }), 0);
    const markBackup = () => { S.backupAt = Date.now(); save(); };
    const applyImport = (data) => {
      if (!data || typeof data !== 'object' || Array.isArray(data) || typeof data.read !== 'object') throw new Error('Format');
      if (!confirm('Der Fortschritt auf diesem Gerät wird durch den übertragenen ersetzt. Fortfahren?')) return false;
      S = Object.assign(defaults(), data);
      save();
      applyTheme();
      viewProgress();
      toast('Fortschritt übernommen.');
      return true;
    };
    $('#export').addEventListener('click', () => {
      markBackup();
      const blob = new Blob([JSON.stringify(S, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `medidesk-fortschritt-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      setTimeout(viewProgress, 300);
    });
    $('#import').addEventListener('change', async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      try {
        applyImport(JSON.parse(await file.text()));
      } catch (err) {
        toast('Die Datei konnte nicht gelesen werden.');
      }
      e.target.value = '';
    });
    $('#code-copy').addEventListener('click', async () => {
      markBackup();
      const code = await encodeBackup(S);
      try {
        await navigator.clipboard.writeText(code);
        toast('Code kopiert – jetzt auf dem anderen Gerät einfügen.');
        setTimeout(viewProgress, 300);
      } catch (err) {
        // Zwischenablage gesperrt: Code zum manuellen Kopieren anzeigen
        $('#code-paste').hidden = false;
        $('#code-in').value = code;
        $('#code-in').select();
        const st = $('.backup-state');
        if (st) { st.className = 'backup-state ok'; st.textContent = 'Letzte Sicherung: heute'; }
        toast('Code markiert – bitte manuell kopieren.');
      }
    });
    $('#code-paste-open').addEventListener('click', () => {
      const box = $('#code-paste');
      box.hidden = !box.hidden;
      if (!box.hidden) $('#code-in').focus();
    });
    $('#code-apply').addEventListener('click', async () => {
      try {
        applyImport(await decodeBackup($('#code-in').value));
      } catch (err) {
        toast('Der Code ist ungültig oder unvollständig.');
      }
    });
    $('#reset').addEventListener('click', () => {
      if (!confirm('Wirklich den gesamten Lernfortschritt löschen? Das kann nicht rückgängig gemacht werden.')) return;
      const theme = S.theme;
      S = defaults();
      S.theme = theme;
      save();
      viewProgress();
      toast('Fortschritt zurückgesetzt.');
    });
  }

  // Übertragungscode: "MD1:" + base64url(deflate-raw(JSON)), ohne Kompression "MD0:" + base64url(JSON)
  const b64url = (bytes) => {
    let bin = '';
    for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  };
  const unb64url = (str) => {
    const bin = atob(str.replace(/-/g, '+').replace(/_/g, '/'));
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  };
  const streamBytes = async (bytes, stream) => new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer());
  async function encodeBackup(data) {
    const raw = new TextEncoder().encode(JSON.stringify(data));
    if (typeof CompressionStream === 'function') {
      try { return 'MD1:' + b64url(await streamBytes(raw, new CompressionStream('deflate-raw'))); } catch (e) { /* Fallback unten */ }
    }
    return 'MD0:' + b64url(raw);
  }
  async function decodeBackup(code) {
    const m = String(code).replace(/\s+/g, '').match(/^MD([01]):([A-Za-z0-9_-]+)$/);
    if (!m) throw new Error('Format');
    let bytes = unb64url(m[2]);
    if (m[1] === '1') {
      if (typeof DecompressionStream !== 'function') throw new Error('Browser');
      bytes = await streamBytes(bytes, new DecompressionStream('deflate-raw'));
    }
    return JSON.parse(new TextDecoder().decode(bytes));
  }
  // Erinnerung: nach spürbarem Fortschritt und wenn die letzte Sicherung > 30 Tage her ist
  function backupDue() {
    const activity = Object.keys(S.read).length + Object.keys(S.quiz).length + S.exams.length;
    if (activity < 5) return false;
    return !S.backupAt || Date.now() - S.backupAt > 30 * DAY;
  }

  // ---------------------------------------------------------------------------
  // Rechentrainer
  // ---------------------------------------------------------------------------
  const CALC = window.MFA_RECHNEN || { topics: [], fmt: {} };
  const calcById = new Map(CALC.topics.map((t) => [t.id, t]));
  const CALC_SIZE = 10;

  function parseNum(str) {
    let s = String(str).replace(/[€\s]|kg\/m²|ml|EUR/gi, '');
    if (s.includes(',') && s.includes('.')) s = s.replace(/\./g, '');
    s = s.replace(',', '.');
    return /^-?\d+(\.\d+)?$/.test(s) ? Number(s) : NaN;
  }
  function parseDate(str) {
    const m = String(str).trim().match(/^(\d{1,2})\.(\d{1,2})\.(\d{2}|\d{4})$/);
    if (!m) return null;
    const y = m[3].length === 2 ? 2000 + Number(m[3]) : Number(m[3]);
    const d = new Date(y, Number(m[2]) - 1, Number(m[1]));
    return d.getMonth() === Number(m[2]) - 1 ? d : null;
  }
  function showAnswer(t) {
    const f = CALC.fmt;
    if (t.type === 'date') return f.dstr(t.answer);
    if (t.money) return f.eur(t.answer);
    return f.num(t.answer, t.decimals ?? 2) + (t.unit ? ' ' + t.unit : '');
  }
  function checkCalc(t, input) {
    if (t.type === 'date') {
      const d = parseDate(input);
      if (!d) return null;
      return d.getTime() === t.answer.getTime();
    }
    const n = parseNum(input);
    if (Number.isNaN(n)) return null;
    return Math.abs(n - t.answer) <= (t.tol || 0) + 1e-9;
  }

  function viewCalcHome() {
    const st = (id) => S.calc[id] || { right: 0, total: 0 };
    const all = CALC.topics.reduce((a, t) => ({ right: a.right + st(t.id).right, total: a.total + st(t.id).total }), { right: 0, total: 0 });
    render(`
      <h1>Rechentrainer</h1>
      <p class="lead">Rechenaufgaben, wie sie in der Prüfung vorkommen – bei jedem Durchgang mit neuen Zahlen. Gib dein Ergebnis ein und sieh dir danach den Rechenweg an.</p>
      <div class="hero-actions">
        <a class="btn primary big" href="#/rechnen/mix">${icon.calc}Gemischt üben (${CALC_SIZE} Aufgaben)</a>
        ${all.total ? `<span class="muted">Bisher ${all.right} von ${all.total} Aufgaben richtig (${pct(all.right, all.total)} %)</span>` : ''}
      </div>
      <h2 class="section-title">Themen</h2>
      <div class="lf-grid">
        ${CALC.topics.map((t) => {
          const s = st(t.id);
          const lf = LF.find((x) => x.nr === t.lf);
          return `<a class="lf-card" href="#/rechnen/${t.id}" style="--c:${t.color}">
            <div class="lf-card-top">${lf ? lfBadge(lf) : ''}<span class="lf-pct">${s.total ? pct(s.right, s.total) + '%' : ''}</span></div>
            <h3>${esc(t.title)}</h3>
            <p>${esc(t.desc)}</p>
            ${progressBar(s.total ? pct(s.right, s.total) : 0, t.color)}
            <div class="lf-meta"><span>${icon.check}${s.right}/${s.total} richtig</span></div>
          </a>`;
        }).join('')}
      </div>
    `, 'rechnen');
  }

  function viewCalcRun(topicId) {
    const topic = calcById.get(topicId);
    if (topicId !== 'mix' && !topic) return notFound();
    const title = topic ? topic.title : 'Gemischtes Training';
    const make = () => {
      const pool = topic ? Array(CALC_SIZE).fill(topic) : shuffle(CALC.topics.concat(CALC.topics)).slice(0, CALC_SIZE);
      return pool.map((t) => ({ topic: t, task: t.gen(), input: '', result: undefined }));
    };
    let items = make();
    let idx = 0;
    const crumbItems = [['#/rechnen', 'Rechentrainer'], [null, title]];

    function draw() {
      const it = items[idx];
      const t = it.task;
      const done = it.result !== undefined;
      render(`
        ${crumbs(crumbItems)}
        <div class="quiz">
          <div class="quiz-top">
            <div>
              <p class="eyebrow">${esc(it.topic.title)}</p>
              <p class="muted">Aufgabe ${idx + 1} von ${items.length}</p>
            </div>
          </div>
          ${progressBar(pct(items.filter((x) => x.result !== undefined).length, items.length))}
          <div class="question">
            <h2 class="calc-q">${t.q}</h2>
            <details class="calc-formula"><summary>Formel anzeigen</summary><p>${esc(it.topic.formula)}</p></details>
            <form class="calc-form" id="calc-form" autocomplete="off">
              <label class="sr-only" for="calc-in">Dein Ergebnis</label>
              <input id="calc-in" class="calc-input ${done ? (it.result ? 'ok' : 'bad') : ''}" type="text" inputmode="${t.type === 'date' ? 'text' : 'decimal'}"
                placeholder="${t.type === 'date' ? 'TT.MM.JJJJ' : 'Ergebnis'}" value="${esc(it.input)}" ${done ? 'disabled' : ''}>
              <span class="calc-unit">${t.type === 'date' ? '' : t.money ? '€' : esc(t.unit || '')}</span>
              ${done ? '' : '<button class="btn primary" type="submit">Prüfen</button>'}
            </form>
            <p class="calc-msg muted small" id="calc-msg" aria-live="polite"></p>
            ${done ? `
              <div class="feedback ${it.result ? 'ok' : 'bad'}">
                <strong>${it.result ? 'Richtig!' : `Leider falsch. Richtig ist: ${esc(showAnswer(t))}`}</strong>
                <ol class="calc-steps">${t.steps.map((s) => `<li>${s}</li>`).join('')}</ol>
              </div>` : ''}
          </div>
          <div class="quiz-actions">
            <span></span>
            ${done ? `<button class="btn primary" id="next" type="button">${idx < items.length - 1 ? 'Nächste Aufgabe' : 'Auswertung'}${icon.arrowR}</button>` : ''}
          </div>
          <p class="muted small center kbd-hint">Dezimalzahlen mit Komma oder Punkt · Datum als TT.MM.JJJJ · Enter zum Prüfen</p>
        </div>
      `, 'rechnen');
      const inp = $('#calc-in');
      $('#calc-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const val = inp.value.trim();
        const res = checkCalc(t, val);
        if (res === null) {
          $('#calc-msg').textContent = t.type === 'date' ? 'Bitte ein Datum im Format TT.MM.JJJJ eingeben.' : 'Bitte eine Zahl eingeben, z. B. 12,50.';
          inp.focus();
          return;
        }
        it.input = val;
        it.result = res;
        const s = S.calc[it.topic.id] || { right: 0, total: 0 };
        S.calc[it.topic.id] = { right: s.right + (res ? 1 : 0), total: s.total + 1, at: Date.now() };
        logAct('calc', it.topic.title);
        save();
        draw();
      });
      const nextBtn = $('#next');
      if (nextBtn) { nextBtn.addEventListener('click', next); nextBtn.focus(); }
      else inp.focus();
    }
    function next() {
      if (idx < items.length - 1) { idx++; draw(); window.scrollTo(0, 0); }
      else result();
    }
    function result() {
      touchStreak();
      const right = items.filter((x) => x.result).length;
      const score = pct(right, items.length);
      render(`
        ${crumbs(crumbItems)}
        <section class="result">
          ${ring(score, 150, `${right} von ${items.length}`)}
          <div>
            <p class="eyebrow">${esc(title)} – Auswertung</p>
            <h1>${score >= 80 ? 'Sehr stark!' : score >= 50 ? 'Gut gemacht!' : 'Dranbleiben!'}</h1>
            <p class="lead">${right} von ${items.length} Aufgaben richtig gerechnet.</p>
            <div class="hero-actions">
              <button class="btn primary" id="again" type="button">Neue Aufgaben</button>
              <a class="btn" href="#/rechnen">Zurück</a>
            </div>
          </div>
        </section>
        <h2 class="section-title">Alle Aufgaben im Überblick</h2>
        <div class="review">
          ${items.map((x, i) => `<details class="review-item ${x.result ? 'ok' : 'bad'}" ${x.result ? '' : 'open'}>
            <summary><span class="mark">${x.result ? icon.check : icon.x}</span><span>${i + 1}. ${esc(x.topic.title)}: deine Antwort ${esc(x.input)} · richtig ${esc(showAnswer(x.task))}</span></summary>
            <p class="expl">${x.task.q}</p>
            <ol class="calc-steps">${x.task.steps.map((s) => `<li>${s}</li>`).join('')}</ol>
          </details>`).join('')}
        </div>
      `, 'rechnen');
      $('#again').addEventListener('click', () => { items = make(); idx = 0; draw(); });
      window.scrollTo(0, 0);
    }
    draw();
  }

  // ---------------------------------------------------------------------------
  // Fallaufgaben
  // ---------------------------------------------------------------------------
  const FAELLE = (window.MFA_FAELLE || []).map((f) => {
    f.stations.forEach((st) => st.questions.forEach((q) => { q.correct = [].concat(q.correct); }));
    f.count = f.stations.reduce((n, st) => n + st.questions.length, 0);
    return f;
  });
  const fallById = new Map(FAELLE.map((f) => [f.id, f]));

  function viewFaelleHome() {
    render(`
      <h1>Fallaufgaben</h1>
      <p class="lead">Durchgehende Patientenfälle wie in der praktischen Prüfung: Du begleitest einen Fall vom Empfang bis zur Abrechnung und beantwortest an jeder Station Fragen dazu.</p>
      <div class="lf-grid">
        ${FAELLE.map((f) => {
          const st = S.faelle[f.id];
          return `<a class="lf-card" href="#/faelle/${f.id}" style="--c:${f.color}">
            <div class="lf-card-top"><span class="fall-lfs">${f.lfs.map((n) => { const lf = LF.find((x) => x.nr === n); return lf ? lfBadge(lf) : ''; }).join('')}</span><span class="lf-pct">${st ? st.best + '%' : ''}</span></div>
            <h3>${esc(f.title)}</h3>
            <p>${esc(f.short)}</p>
            ${progressBar(st ? st.best : 0, f.color)}
            <div class="lf-meta"><span>${icon.flag}${f.stations.length} Stationen</span><span>${icon.quiz}${f.count} Fragen</span>${st ? `<span>${st.attempts}× bearbeitet</span>` : ''}</div>
          </a>`;
        }).join('')}
      </div>
    `, 'faelle');
  }

  function viewFall(id) {
    const f = fallById.get(id);
    if (!f) return notFound();
    const crumbItems = [['#/faelle', 'Fallaufgaben'], [null, f.title]];
    let steps, idx, finished;
    const reset = () => {
      steps = f.stations.flatMap((st, si) => st.questions.map((q, qi) => ({ st, si, qi, q, order: shuffle(range(q.options.length)), sel: new Set(), checked: false })));
      idx = -1;
      finished = false;
    };
    reset();
    const isRight = (it) => it.sel.size === it.q.correct.length && it.q.correct.every((c) => it.sel.has(c));
    const letters = 'ABCDEFG';

    function intro() {
      render(`
        ${crumbs(crumbItems)}
        <section class="fall-intro panel">
          <p class="eyebrow">Fallaufgabe · ${f.stations.length} Stationen · ${f.count} Fragen</p>
          <h1>${esc(f.title)}</h1>
          <p class="lead">${esc(f.intro)}</p>
          <ol class="fall-stations">${f.stations.map((st) => `<li>${esc(st.title)}</li>`).join('')}</ol>
          <button class="btn primary big" id="start" type="button">${icon.arrowR}Fall starten</button>
        </section>
      `, 'faelle');
      $('#start').addEventListener('click', () => { idx = 0; draw(); });
      $('#start').focus();
    }

    function draw() {
      const it = steps[idx];
      const q = it.q;
      const multi = q.correct.length > 1;
      render(`
        ${crumbs(crumbItems)}
        <div class="quiz">
          <div class="fall-track" aria-label="Stationen">
            ${f.stations.map((st, si) => `<span class="${si < it.si ? 'done' : si === it.si ? 'cur' : ''}">${si + 1}. ${esc(st.title)}</span>`).join('')}
          </div>
          ${progressBar(pct(steps.filter((x) => x.checked).length, steps.length), f.color)}
          <div class="fall-situation">
            <p class="eyebrow">Station ${it.si + 1}: ${esc(it.st.title)}</p>
            <p>${esc(it.st.text)}</p>
          </div>
          <div class="question">
            <p class="muted">Frage ${idx + 1} von ${steps.length}</p>
            <h2>${esc(q.q)}</h2>
            ${multi ? '<p class="hint">Mehrere Antworten sind richtig.</p>' : ''}
            <div class="options" role="${multi ? 'group' : 'radiogroup'}">
              ${it.order.map((oi, pos) => {
                const selected = it.sel.has(oi);
                let cls = selected ? 'selected' : '';
                if (it.checked) { if (q.correct.includes(oi)) cls += ' correct'; else if (selected) cls += ' wrong'; }
                return `<button type="button" class="option ${cls}" data-oi="${oi}" role="${multi ? 'checkbox' : 'radio'}" aria-checked="${selected}" ${it.checked ? 'disabled' : ''}>
                  <span class="key">${letters[pos]}</span><span>${esc(q.options[oi])}</span>
                  ${it.checked && q.correct.includes(oi) ? icon.check : ''}${it.checked && selected && !q.correct.includes(oi) ? icon.x : ''}
                </button>`;
              }).join('')}
            </div>
            ${it.checked ? `<div class="feedback ${isRight(it) ? 'ok' : 'bad'}"><strong>${isRight(it) ? 'Richtig!' : 'Leider falsch.'}</strong><p>${esc(q.explanation || '')}</p></div>` : ''}
          </div>
          <div class="quiz-actions">
            <span></span>
            ${it.checked
              ? `<button class="btn primary" id="next" type="button">${idx < steps.length - 1 ? (steps[idx + 1].si !== it.si ? 'Nächste Station' : 'Nächste Frage') : 'Auswertung'}${icon.arrowR}</button>`
              : `<button class="btn primary" id="check" type="button" ${it.sel.size ? '' : 'disabled'}>Antwort prüfen</button>`}
          </div>
          <p class="muted small center kbd-hint">Tastatur: A–D wählen · Enter prüfen/weiter</p>
        </div>
      `, 'faelle');
      $$('.option', view).forEach((b) => b.addEventListener('click', () => select(Number(b.dataset.oi))));
      $('#check')?.addEventListener('click', check);
      $('#next')?.addEventListener('click', next);
    }
    function select(oi) {
      const it = steps[idx];
      if (it.checked) return;
      if (it.q.correct.length > 1) { it.sel.has(oi) ? it.sel.delete(oi) : it.sel.add(oi); } else it.sel = new Set([oi]);
      draw();
    }
    function check() {
      const it = steps[idx];
      if (!it.sel.size) return;
      it.checked = true;
      draw();
    }
    function next() {
      if (idx < steps.length - 1) { idx++; draw(); window.scrollTo(0, 0); } else result();
    }
    function result() {
      finished = true;
      const right = steps.filter(isRight).length;
      const score = pct(right, steps.length);
      const prev = S.faelle[f.id] || { best: 0, attempts: 0 };
      S.faelle[f.id] = { best: Math.max(prev.best, score), last: score, attempts: prev.attempts + 1, at: Date.now() };
      logAct('fall', f.title);
      touchStreak();
      save();
      render(`
        ${crumbs(crumbItems)}
        <section class="result">
          ${ring(score, 150, `${right} von ${steps.length}`)}
          <div>
            <p class="eyebrow">${esc(f.title)} – Auswertung</p>
            <h1>${score >= 80 ? 'Fall sicher gelöst!' : score >= 50 ? 'Gut gemacht!' : 'Dranbleiben!'}</h1>
            <p class="lead">${right} von ${steps.length} Fragen richtig beantwortet.</p>
            <div class="hero-actions">
              <button class="btn primary" id="again" type="button">Fall wiederholen</button>
              <a class="btn" href="#/faelle">Andere Fälle</a>
            </div>
          </div>
        </section>
        <h2 class="section-title">Ergebnis je Station</h2>
        <div class="review">
          ${f.stations.map((st, si) => {
            const its = steps.filter((x) => x.si === si);
            const ok = its.filter(isRight).length;
            return `<details class="review-item ${ok === its.length ? 'ok' : 'bad'}" ${ok === its.length ? '' : 'open'}>
              <summary><span class="mark">${ok === its.length ? icon.check : icon.x}</span><span>${si + 1}. ${esc(st.title)} – ${ok} von ${its.length} richtig</span></summary>
              ${its.map((x) => `<p class="expl"><strong>${esc(x.q.q)}</strong><br>${isRight(x) ? '✓' : '✗'} Richtig: ${x.q.correct.map((c) => esc(x.q.options[c])).join(' · ')}<br>${esc(x.q.explanation || '')}</p>`).join('')}
            </details>`;
          }).join('')}
        </div>
      `, 'faelle');
      $('#again').addEventListener('click', () => { reset(); intro(); });
      window.scrollTo(0, 0);
    }

    const onKey = (e) => {
      if (finished || idx < 0 || isTyping(e)) return;
      const it = steps[idx];
      const p = 'ABCDEFG'.indexOf(e.key.toUpperCase()) >= 0 ? 'ABCDEFG'.indexOf(e.key.toUpperCase()) : '1234567'.indexOf(e.key);
      if (p >= 0 && p < it.order.length) { e.preventDefault(); select(it.order[p]); return; }
      if (e.key === 'Enter' && !(e.target && e.target.closest && e.target.closest('button, a'))) { e.preventDefault(); it.checked ? next() : check(); }
    };
    document.addEventListener('keydown', onKey);
    cleanup = () => document.removeEventListener('keydown', onKey);
    intro();
  }

  // ---------------------------------------------------------------------------
  // Sprechen und Zuhören für das Fachgespräch
  // Spracherkennung (Web Speech API) und Vorlesen (speechSynthesis) stellt der Browser bereit.
  // ---------------------------------------------------------------------------
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  const canListen = !!SpeechRec;
  const canSpeak = 'speechSynthesis' in window && typeof window.SpeechSynthesisUtterance === 'function';
  const micIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
  const speakerIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4zM16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/></svg>';
  let activeRec = null;

  function stopVoice() {
    if (activeRec) { const r = activeRec; activeRec = null; r.onend = null; r.onresult = null; try { r.abort(); } catch (e) { /* schon beendet */ } }
    if (canSpeak) window.speechSynthesis.cancel();
  }
  // Deutsche Stimme wählen – bevorzugt eine, die im Gerät läuft (localService), damit kein Text übertragen wird
  function germanVoice(prefer) {
    if (!canSpeak) return null;
    const de = window.speechSynthesis.getVoices().filter((v) => /^de(-|_|$)/i.test(v.lang));
    const local = de.filter((v) => v.localService);
    const pool = local.length ? local : de;
    return (prefer && pool.find((v) => prefer.test(v.name))) || pool[0] || null;
  }
  const voiceIsLocal = () => { const v = germanVoice(); return !v || v.localService; };
  function speakText(text, opts = {}) {
    if (!canSpeak) { opts.onend && opts.onend(); return; }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'de-DE';
    const voice = germanVoice(opts.prefer);
    if (voice) u.voice = voice;
    u.rate = opts.rate || 1;
    u.pitch = opts.pitch || 1;
    if (opts.onend) { u.onend = opts.onend; u.onerror = opts.onend; }
    speakText.current = u; // Referenz halten: sonst kann Chrome das Ende-Ereignis verlieren
    window.speechSynthesis.speak(u);
  }

  // Eingabefeld mit Mikrofon-Knopf; onChange bekommt den aktuellen Text
  function speakBoxHtml(value) {
    return `<div class="speak-box">
      ${canListen ? `<button class="btn mic-btn" id="mic" type="button" aria-pressed="false">${micIcon}<span>Antwort sprechen</span></button>` : ''}
      <label class="sr-only" for="oral-ans">Deine Antwort</label>
      <textarea id="oral-ans" class="frei-text" rows="4" placeholder="${canListen ? 'Tippe auf „Antwort sprechen“ und antworte laut – oder tippe deine Antwort.' : 'Antworte laut und tippe hier deine Stichpunkte (Spracheingabe wird von diesem Browser nicht unterstützt).'}">${esc(value || '')}</textarea>
      ${canListen ? '<p class="muted small">Die Spracherkennung übernimmt dein Browser. Je nach Gerät wird die Aufnahme dafür an dessen Anbieter (z. B. Google oder Apple) übertragen. Die App selbst speichert keine Aufnahmen.</p>' : ''}
    </div>`;
  }
  function bindSpeakBox(onChange) {
    const ta = $('#oral-ans');
    const btn = $('#mic');
    if (!ta) return;
    ta.addEventListener('input', () => onChange(ta.value));
    if (!btn) return;
    const setRec = (on) => {
      btn.classList.toggle('rec', on);
      btn.setAttribute('aria-pressed', String(on));
      btn.querySelector('span').textContent = on ? 'Aufnahme beenden' : 'Antwort sprechen';
    };
    btn.addEventListener('click', () => {
      if (activeRec) { activeRec.stop(); return; }
      if (canSpeak) window.speechSynthesis.cancel();
      const rec = new SpeechRec();
      rec.lang = 'de-DE';
      rec.continuous = true;
      rec.interimResults = true;
      const base = ta.value.trim() ? ta.value.trim() + ' ' : '';
      let finalText = '';
      rec.onresult = (e) => {
        let interim = '';
        for (let i = e.resultIndex; i < e.results.length; i++) {
          const r = e.results[i];
          if (r.isFinal) finalText += r[0].transcript.trim() + ' ';
          else interim += r[0].transcript;
        }
        ta.value = base + finalText + interim;
        onChange(ta.value);
      };
      rec.onerror = (e) => {
        if (e.error === 'not-allowed' || e.error === 'service-not-allowed') toast('Mikrofon nicht freigegeben – bitte im Browser erlauben oder die Antwort tippen.');
        else if (e.error === 'no-speech') toast('Nichts gehört – bitte nochmal versuchen.');
        else if (e.error === 'network') toast('Spracherkennung braucht eine Internetverbindung.');
      };
      rec.onend = () => { if (activeRec === rec) activeRec = null; setRec(false); ta.value = ta.value.trim(); onChange(ta.value); };
      try { rec.start(); activeRec = rec; setRec(true); } catch (err) { toast('Spracheingabe konnte nicht starten.'); }
    });
  }

  // Kernpunkte der Musterantwort und deren Abdeckung durch die eigene Antwort
  const ORAL_STOP = new Set('aber alle allem allen auch dann dass denn dies diese diesem dieser doch eine einem einen einer eines etwa hier immer jede jeder jedes kann können mehr muss müssen nach nicht noch oder ohne sein sich sind soll sollte sollen über unter wenn werden wird wurde zum zur bzw dabei damit dafür darf erst ganz gibt haben ihre ihren kein keine mit sehr sowie also schon weil zwischen beim bei vom von aus durch gegen ggf z. b usw sowie sodass meist oft vor zu ein der die das den dem des und ist im in an am auf für es sie er wir ihr man so wie was'.split(' '));
  const normWord = (s) => s.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss');
  const oralWords = (s) => normWord(s).split(/[^a-z0-9]+/).filter((w) => (w.length >= 4 || /^\d+$/.test(w)) && !ORAL_STOP.has(w));
  function keyPoints(answer) {
    return answer.replace(/\b(bzw|ca|ggf|evtl|inkl|max|min|Nr|Dr|z\. ?B|u\. ?a|d\. ?h|o\. ?ä)\./g, (m) => m.replace(/\./g, '')).split(/[.;]\s+|,\s+|\s*→\s*|\s+–\s+|:\s+|\s*\(\s*|\)\s*/)
      .map((t) => t.trim().replace(/[.)]+$/, ''))
      .filter((t) => oralWords(t).length)
      .map((t) => ({ text: t, words: [...new Set(oralWords(t))] }));
  }
  function oralCoverage(answer, given) {
    const pts = keyPoints(answer);
    const g = normWord(given || '');
    const tokens = oralWords(given || '');
    const hit = (w) => (/^\d+$/.test(w) ? tokens.includes(w) : tokens.some((t) => t.slice(0, 5) === w.slice(0, 5)) || g.includes(w.slice(0, Math.min(w.length, 6))));
    pts.forEach((p) => { const n = p.words.filter(hit).length; p.ok = n / p.words.length >= 0.5; });
    const ratio = pts.length ? pts.filter((p) => p.ok).length / pts.length : 0;
    return { pts, ratio, suggest: ratio >= 0.7 ? 'yes' : ratio >= 0.35 ? 'part' : 'no' };
  }
  function coverageHtml(cov) {
    return `<div class="oral-cov">
      <p class="eyebrow">Kernpunkte der Musterantwort – in deiner Antwort gefunden?</p>
      <ul>${cov.pts.map((p) => `<li class="${p.ok ? 'ok' : 'miss'}">${p.ok ? icon.check : icon.x}<span>${esc(p.text)}</span></li>`).join('')}</ul>
      <p class="muted small">Automatischer Vorschlag anhand von Stichwörtern (${Math.round(cov.ratio * 100)} % der Kernpunkte). Andere Formulierungen erkennt die App nicht immer – entscheide selbst.</p>
    </div>`;
  }
  function voiceToggleHtml() {
    if (!canSpeak) return '';
    return `<label class="voice-toggle"><input type="checkbox" id="voice-auto" ${S.voice ? 'checked' : ''}> Fragen automatisch vorlesen</label>`;
  }
  function bindVoiceToggle(questionText) {
    $('#voice-auto')?.addEventListener('change', (e) => { S.voice = e.target.checked; save(); if (S.voice) speakText(questionText); else window.speechSynthesis.cancel(); });
    $('#read-q')?.addEventListener('click', () => speakText(questionText));
  }

  // Ein Schritt im Fachgespräch: Frage, Antwort (gesprochen/getippt), Musterantwort, Selbstbewertung
  function oralStepHtml({ eyebrow, bar, q, a, given, shown }) {
    const cov = shown && (given || '').trim() ? oralCoverage(a, given) : null;
    const sug = (r) => (cov && cov.suggest === r ? ' suggest' : '');
    return `<section class="panel praxis-talk">
      <div class="oral-head"><p class="eyebrow">${eyebrow}</p>${voiceToggleHtml()}</div>
      ${bar}
      <h2 class="oral-q"><span>${esc(q)}</span>${canSpeak ? `<button class="read-q" id="read-q" type="button" aria-label="Frage vorlesen" title="Frage vorlesen">${speakerIcon}</button>` : ''}</h2>
      ${shown
        ? `${(given || '').trim() ? `<div class="oral-given"><p class="eyebrow">Deine Antwort</p><p>${esc(given)}</p></div>` : ''}
           <div class="feedback ok"><strong>Musterantwort</strong><p>${esc(a)}</p></div>
           ${cov ? coverageHtml(cov) : ''}
           <p class="muted">Wie gut war deine Antwort?${cov ? ' Der Vorschlag der App ist markiert.' : ''}</p>
           <div class="praxis-rate">
             <button class="btn${sug('yes')}" data-r="yes" type="button">${icon.check}Gewusst</button>
             <button class="btn${sug('part')}" data-r="part" type="button">Teilweise</button>
             <button class="btn${sug('no')}" data-r="no" type="button">${icon.x}Nicht gewusst</button>
           </div>`
        : `<p class="muted">Antworte laut und vollständig – so, als säßen die Prüfer vor dir. Dann deck die Musterantwort auf.</p>
           ${speakBoxHtml(given)}
           <button class="btn primary" id="reveal" type="button">Musterantwort zeigen</button>`}
    </section>`;
  }
  function bindOralStep({ q, shown, onAnswer, onReveal, onRate }) {
    bindVoiceToggle(q);
    if (!shown) {
      bindSpeakBox(onAnswer);
      $('#reveal').addEventListener('click', () => { stopVoice(); onReveal(); });
      if (S.voice) speakText(q);
    } else {
      $$('[data-r]', view).forEach((b) => b.addEventListener('click', () => { stopVoice(); onRate(b.dataset.r); }));
      ($('.praxis-rate .suggest') || $('[data-r="yes"]'))?.focus();
    }
  }

  // ---------------------------------------------------------------------------
  // Praktische Prüfung: Aufgabe durchspielen, Selbstcheck, Fachgespräch
  // ---------------------------------------------------------------------------
  const PRAXIS = (window.MFA_PRAXIS || []).map((a) => {
    a.checklist.forEach((g) => { g.items = g.items.map((t) => (typeof t === 'string' ? { text: t.replace(/^!/, ''), crit: t.startsWith('!') } : t)); });
    a.itemCount = a.checklist.reduce((n, g) => n + g.items.length, 0);
    a.links = (a.links || []).map((k) => allLessons.find((l) => l.key === k)).filter(Boolean);
    return a;
  });
  const praxisById = new Map(PRAXIS.map((a) => [a.id, a]));
  const lfBadges = (nrs) => nrs.map((n) => { const lf = LF.find((x) => x.nr === n); return lf ? lfBadge(lf) : ''; }).join('');
  const mmss = (s) => `${Math.floor(s / 60)}:${pad2(s % 60)}`;

  function viewPraxisHome() {
    render(`
      <h1>Praktische Prüfung</h1>
      <p class="lead">Typische Prüfungsaufgaben zum Durchspielen: Du liest die Situation, führst die Aufgabe laut sprechend durch, prüfst dich mit der Checkliste der Prüfer und übst danach das Fachgespräch.</p>
      <div class="praxis-info">
        <section class="panel">
          <h2>So läuft die Prüfung ab</h2>
          <ul>
            <li>Du bearbeitest in <strong>höchstens 75 Minuten</strong> eine komplexe Prüfungsaufgabe – meist einen Patientenfall, den ein Prüfer oder eine Schauspielerin spielt.</li>
            <li>Währenddessen führst du ein <strong>Fachgespräch von höchstens 15 Minuten</strong>: Die Prüfer fragen nach dem Warum, nach Alternativen und nach Hintergrundwissen.</li>
            <li>Bewertet werden fachgerechtes Handeln, <strong>Hygiene</strong>, <strong>Kommunikation</strong> mit dem Patienten, Dokumentation und oft auch Abrechnung.</li>
            <li>Liegst du in einem schriftlichen Prüfungsbereich knapp unter „ausreichend“, kann eine <strong>mündliche Ergänzungsprüfung</strong> (ca. 15 Minuten) den Ausschlag geben.</li>
          </ul>
          <p class="muted small">Grundlage ist die MFA-Ausbildungsverordnung. Ablauf, Hilfsmittel und Termine legt deine Ärztekammer fest – frag dort oder in der Berufsschule nach.</p>
        </section>
        <section class="panel">
          <h2>So übst du hier</h2>
          <ol>
            <li><strong>Situation lesen</strong> und den Auftrag verstehen.</li>
            <li><strong>Aufgabe durchspielen</strong> – laut sprechen, am besten mit echtem Material oder einer Übungspartnerin als Patientin. Die Uhr läuft mit.</li>
            <li><strong>Selbstcheck</strong>: Hake ehrlich ab, was du getan und gesagt hast. Punkte mit <span class="pill bad">wichtig</span> sind besonders prüfungsrelevant.</li>
            <li><strong>Fachgespräch</strong>: Antworte laut – ${canListen ? 'die App schreibt mit und zeigt dir, welche Kernpunkte der Musterantwort du genannt hast' : 'tippe Stichpunkte mit und vergleiche sie mit den Kernpunkten der Musterantwort'}. Dann bewertest du dich.</li>
          </ol>
          <div class="hero-actions">
            <button class="btn primary" id="praxis-random" type="button">${icon.clock}Zufällige Aufgabe üben</button>
            <a class="btn" href="#/praxistag">${icon.flame}Praxistag simulieren</a>
            <a class="btn" href="#/pruefergespraech">${canListen ? micIcon : icon.quiz}Prüfergespräch üben</a>
          </div>
        </section>
      </div>
      <h2 class="section-title">Prüfungsaufgaben</h2>
      <div class="lf-grid">
        ${PRAXIS.map((a) => {
          const st = S.praxis[a.id];
          return `<a class="lf-card" href="#/praxis/${a.id}" style="--c:${a.color}">
            <div class="lf-card-top"><span class="fall-lfs">${lfBadges(a.lfs)}</span><span class="lf-pct">${st ? st.best + '%' : ''}</span></div>
            <h3>${esc(a.title)}</h3>
            <p>${esc(a.short)}</p>
            ${progressBar(st ? st.best : 0, a.color)}
            <div class="lf-meta"><span>${icon.clock}ca. ${a.minutes} Min.</span><span>${icon.check}${a.itemCount} Prüfpunkte</span><span>${icon.quiz}${a.gespraech.length} Fragen</span>${st ? `<span>${st.attempts}× geübt</span>` : ''}</div>
          </a>`;
        }).join('')}
      </div>
    `, 'praxis');
    $('#praxis-random').addEventListener('click', () => {
      // Bevorzugt Aufgaben, die noch nicht sicher sitzen
      const pool = PRAXIS.filter((a) => (S.praxis[a.id]?.best || 0) < 80);
      const list = pool.length ? pool : PRAXIS;
      location.hash = '#/praxis/' + list[Math.floor(Math.random() * list.length)].id;
    });
  }

  function viewPraxis(id) {
    const a = praxisById.get(id);
    if (!a) return notFound();
    const crumbItems = [['#/praxis', 'Praktische Prüfung'], [null, a.title]];
    const RATE = { yes: 1, part: 0.5, no: 0 };
    let ticked, rated, qIdx, shown, t0, elapsed, timer, answers;
    const reset = () => { ticked = new Set(); rated = []; qIdx = 0; shown = false; t0 = 0; elapsed = 0; answers = []; };
    const stopTimer = () => { if (timer) { clearInterval(timer); timer = null; } };
    reset();
    cleanup = stopTimer;

    const situationHtml = () => `
      <div class="fall-situation"><p class="eyebrow">Situation</p><p>${esc(a.situation)}</p></div>
      <div class="praxis-auftrag"><p class="eyebrow">Ihr Auftrag</p><ol>${a.auftrag.map((x) => `<li>${esc(x)}</li>`).join('')}</ol></div>`;
    const steps = (cur) => `<div class="fall-track" aria-label="Ablauf">${['Aufgabe', 'Durchführung', 'Selbstcheck', 'Fachgespräch', 'Auswertung'].map((s, i) => `<span class="${i < cur ? 'done' : i === cur ? 'cur' : ''}">${i + 1}. ${s}</span>`).join('')}</div>`;

    function intro() {
      stopTimer();
      const st = S.praxis[a.id];
      render(`
        ${crumbs(crumbItems)}
        ${steps(0)}
        <section class="panel">
          <p class="eyebrow">Prüfungsaufgabe · ca. ${a.minutes} Minuten · ${a.itemCount} Prüfpunkte</p>
          <h1>${esc(a.title)}</h1>
          <p><span class="fall-lfs">${lfBadges(a.lfs)}</span></p>
          ${situationHtml()}
          ${st ? `<p class="muted small">Zuletzt ${st.last} %, bestes Ergebnis ${st.best} % (${st.attempts}× geübt)</p>` : ''}
          <div class="hero-actions">
            <button class="btn primary big" id="start" type="button">${icon.clock}Aufgabe starten</button>
            <button class="btn ghost" id="skip" type="button">Nur Fachgespräch üben</button>
          </div>
        </section>
      `, 'praxis');
      $('#start').addEventListener('click', run);
      $('#skip').addEventListener('click', () => { qIdx = 0; shown = false; talk(true); });
      $('#start').focus();
    }

    function run() {
      t0 = Date.now();
      render(`
        ${crumbs(crumbItems)}
        ${steps(1)}
        <section class="panel">
          <div class="praxis-timer-row">
            <h1>${esc(a.title)}</h1>
            <div class="praxis-timer" id="timer" aria-live="off"><span id="tval">0:00</span><small>Ziel: ${a.minutes}:00</small></div>
          </div>
          ${situationHtml()}
          <div class="merke"><strong>Jetzt durchführen:</strong> Spiel die Aufgabe vollständig durch – mit Material oder pantomimisch. Sprich laut, was du tust und <em>warum</em>, so wie vor den Prüfern. Vergiss den Patienten nicht: begrüßen, erklären, nach dem Befinden fragen.</div>
          <div class="hero-actions">
            <button class="btn primary" id="done" type="button">${icon.check}Fertig – zum Selbstcheck</button>
            <button class="btn ghost" id="back" type="button">Abbrechen</button>
          </div>
        </section>
      `, 'praxis');
      const tick = () => {
        elapsed = Math.round((Date.now() - t0) / 1000);
        const el = $('#tval');
        if (!el) return stopTimer();
        el.textContent = mmss(elapsed);
        $('#timer').classList.toggle('over', elapsed > a.minutes * 60);
      };
      stopTimer();
      timer = setInterval(tick, 1000);
      $('#done').addEventListener('click', () => { tick(); stopTimer(); check(); });
      $('#back').addEventListener('click', () => { reset(); intro(); });
      $('#done').focus();
    }

    function check() {
      let n = 0;
      render(`
        ${crumbs(crumbItems)}
        ${steps(2)}
        <section class="panel">
          <p class="eyebrow">Selbstcheck${elapsed ? ` · deine Zeit: ${mmss(elapsed)} Min.` : ''}</p>
          <h1>Was hast du getan und gesagt?</h1>
          <p class="muted">Hake nur ab, was du wirklich gemacht bzw. laut genannt hast – so wie ein Prüfer, der zusieht.</p>
          ${a.checklist.map((g) => `
            <fieldset class="praxis-group">
              <legend>${esc(g.title)}</legend>
              ${g.items.map((it) => { const i = n++; return `<label class="praxis-item ${ticked.has(i) ? 'on' : ''}"><input type="checkbox" data-i="${i}" ${ticked.has(i) ? 'checked' : ''}><span>${esc(it.text)}</span>${it.crit ? '<span class="pill bad">wichtig</span>' : ''}</label>`; }).join('')}
            </fieldset>`).join('')}
          <div class="quiz-actions">
            <span class="muted" id="tick-count">${ticked.size} von ${a.itemCount} abgehakt</span>
            <button class="btn primary" id="to-talk" type="button">Weiter zum Fachgespräch${icon.arrowR}</button>
          </div>
        </section>
      `, 'praxis');
      $$('.praxis-item input', view).forEach((cb) => cb.addEventListener('change', () => {
        const i = Number(cb.dataset.i);
        cb.checked ? ticked.add(i) : ticked.delete(i);
        cb.closest('.praxis-item').classList.toggle('on', cb.checked);
        $('#tick-count').textContent = `${ticked.size} von ${a.itemCount} abgehakt`;
      }));
      $('#to-talk').addEventListener('click', () => { qIdx = 0; shown = false; talk(false); window.scrollTo(0, 0); });
      window.scrollTo(0, 0);
    }

    let talkOnly = false;
    function talk(only) {
      talkOnly = only;
      const g = a.gespraech[qIdx];
      render(`
        ${crumbs(crumbItems)}
        ${steps(3)}
        ${oralStepHtml({ eyebrow: `Fachgespräch · Frage ${qIdx + 1} von ${a.gespraech.length}`, bar: progressBar(pct(qIdx, a.gespraech.length), a.color), q: g.q, a: g.a, given: answers[qIdx], shown })}
      `, 'praxis');
      bindOralStep({
        q: g.q, shown,
        onAnswer: (v) => { answers[qIdx] = v; },
        onReveal: () => { shown = true; talk(talkOnly); },
        onRate: (r) => { rated[qIdx] = r; shown = false; if (qIdx < a.gespraech.length - 1) { qIdx++; talk(talkOnly); window.scrollTo(0, 0); } else result(); }
      });
    }

    function result() {
      const handMax = talkOnly ? 0 : a.itemCount;
      const hand = talkOnly ? 0 : ticked.size;
      const talkPts = rated.reduce((s, r) => s + RATE[r], 0);
      const score = pct(hand + talkPts, handMax + a.gespraech.length);
      const items = a.checklist.flatMap((g) => g.items.map((it) => ({ ...it, group: g.title })));
      const missed = talkOnly ? [] : items.filter((_, i) => !ticked.has(i));
      const critMissed = missed.filter((it) => it.crit);
      if (!talkOnly) {
        const prev = S.praxis[a.id] || { best: 0, attempts: 0 };
        S.praxis[a.id] = { best: Math.max(prev.best, score), last: score, attempts: prev.attempts + 1, at: Date.now(), time: elapsed };
        logAct('praxis', a.title);
      }
      touchStreak();
      save();
      const verdict = critMissed.length ? 'Achtung bei den wichtigen Punkten!' : score >= 85 ? 'Prüfungsreif!' : score >= 60 ? 'Gute Basis!' : 'Weiter üben!';
      const groups = [...new Set(missed.map((m) => m.group))];
      render(`
        ${crumbs(crumbItems)}
        ${steps(4)}
        <section class="result">
          ${ring(score, 150, talkOnly ? 'Fachgespräch' : 'Gesamt')}
          <div>
            <p class="eyebrow">${esc(a.title)} – Auswertung</p>
            <h1>${verdict}</h1>
            <p class="lead">${talkOnly ? '' : `Durchführung: ${hand} von ${handMax} Prüfpunkten${elapsed ? ` in ${mmss(elapsed)} Min. (Ziel ${a.minutes} Min.)` : ''}. `}Fachgespräch: ${num1(talkPts)} von ${a.gespraech.length} Punkten.</p>
            <div class="hero-actions">
              <button class="btn primary" id="again" type="button">Nochmal üben</button>
              <a class="btn" href="#/praxis">Andere Aufgabe</a>
            </div>
          </div>
        </section>
        ${critMissed.length ? `<div class="praxis-crit"><strong>Wichtige Punkte vergessen:</strong><ul>${critMissed.map((m) => `<li>${esc(m.text)}</li>`).join('')}</ul><p>Solche Punkte (Hygiene, Sicherheit, Patientenidentität) fallen in der Prüfung besonders ins Gewicht.</p></div>` : ''}
        ${missed.length ? `<h2 class="section-title">Das hat gefehlt</h2><div class="review">${groups.map((gr) => `<details class="review-item bad" open><summary><span class="mark">${icon.x}</span><span>${esc(gr)}</span></summary><ul>${missed.filter((m) => m.group === gr).map((m) => `<li>${esc(m.text)}${m.crit ? ' <span class="pill bad">wichtig</span>' : ''}</li>`).join('')}</ul></details>`).join('')}</div>` : (talkOnly ? '' : '<p class="muted">Du hast alle Prüfpunkte abgehakt – stark!</p>')}
        <h2 class="section-title">Fachgespräch</h2>
        <div class="review">
          ${a.gespraech.map((g, i) => `<details class="review-item ${rated[i] === 'yes' ? 'ok' : 'bad'}" ${rated[i] === 'yes' ? '' : 'open'}>
            <summary><span class="mark">${rated[i] === 'yes' ? icon.check : icon.x}</span><span>${esc(g.q)} <em class="muted">(${{ yes: 'gewusst', part: 'teilweise', no: 'nicht gewusst' }[rated[i]]})</em></span></summary>
            ${answers[i] ? `<p class="small"><strong>Deine Antwort:</strong> ${esc(answers[i])}</p>` : ''}
            <p class="expl">${esc(g.a)}</p>
          </details>`).join('')}
        </div>
        <h2 class="section-title">Typische Fehler in der Prüfung</h2>
        <ul class="praxis-fehler">${a.fehler.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
        ${a.links.length ? `<h2 class="section-title">Zum Nachlesen</h2><ul class="results">${a.links.map((l) => `<li><a href="#/lf/${l.lf.id}/${l.id}">${lfBadge(l.lf)}<strong>${esc(l.title)}</strong></a></li>`).join('')}</ul>` : ''}
      `, 'praxis');
      $('#again').addEventListener('click', () => { reset(); intro(); });
      window.scrollTo(0, 0);
    }

    intro();
  }

  // Prüfergespräch: gemischte Fachgesprächsfragen aus allen Prüfungsaufgaben
  const ORAL_SIZE = 6;
  function viewOral() {
    const pool = PRAXIS.flatMap((a) => a.gespraech.map((g) => ({ ...g, task: a })));
    const RATE = { yes: 1, part: 0.5, no: 0 };
    const crumbItems = [['#/praxis', 'Praktische Prüfung'], [null, 'Prüfergespräch']];
    let qs; let idx; let shown; let answers; let rated;

    function intro() {
      const st = S.oral;
      render(`
        ${crumbs(crumbItems)}
        <h1>Prüfergespräch</h1>
        <p class="lead">${ORAL_SIZE} gemischte Fragen aus dem Fachgespräch aller ${PRAXIS.length} Prüfungsaufgaben. Antworte laut wie in der Prüfung – ${canListen ? 'die App schreibt mit und' : 'tippe Stichpunkte, dann'} vergleicht deine Antwort mit den Kernpunkten der Musterantwort.</p>
        <div class="panel oral-intro">
          <ul class="checklist">
            ${canSpeak ? `<li>${icon.check}Die Prüferin liest dir jede Frage vor (abschaltbar).</li>` : ''}
            <li>${icon.check}${canListen ? 'Tippe auf „Antwort sprechen“, antworte frei und beende die Aufnahme.' : 'Dieser Browser unterstützt keine Spracheingabe – du kannst deine Antwort tippen. Spracheingabe gibt es z. B. in Chrome, Edge und Safari.'}</li>
            <li>${icon.check}Danach siehst du, welche Kernpunkte der Musterantwort du genannt hast, und bewertest dich.</li>
          </ul>
          ${voiceToggleHtml()}
          <div class="hero-actions"><button class="btn primary" id="oral-start" type="button">${canListen ? micIcon : icon.quiz}Gespräch beginnen</button></div>
          ${st ? `<p class="muted small">Bisher: bestes Ergebnis ${st.best} %, zuletzt ${st.last} % (${st.rounds} Gespräch${st.rounds === 1 ? '' : 'e'}).</p>` : ''}
        </div>
      `, 'praxis');
      $('#voice-auto')?.addEventListener('change', (e) => { S.voice = e.target.checked; save(); });
      $('#oral-start').addEventListener('click', start);
    }
    function start() {
      qs = shuffle(pool).slice(0, ORAL_SIZE);
      idx = 0; shown = false; answers = []; rated = [];
      ask();
    }
    function ask() {
      const g = qs[idx];
      render(`
        ${crumbs(crumbItems)}
        ${oralStepHtml({ eyebrow: `Prüfergespräch · Frage ${idx + 1} von ${qs.length} · ${esc(g.task.title)}`, bar: progressBar(pct(idx, qs.length), g.task.color), q: g.q, a: g.a, given: answers[idx], shown })}
      `, 'praxis');
      bindOralStep({
        q: g.q, shown,
        onAnswer: (v) => { answers[idx] = v; },
        onReveal: () => { shown = true; ask(); },
        onRate: (r) => { rated[idx] = r; shown = false; if (idx < qs.length - 1) { idx++; ask(); window.scrollTo(0, 0); } else result(); }
      });
    }
    function result() {
      const pts = rated.reduce((s, r) => s + RATE[r], 0);
      const score = pct(pts, qs.length);
      const prev = S.oral || { best: 0, rounds: 0 };
      S.oral = { best: Math.max(prev.best, score), last: score, rounds: prev.rounds + 1, at: Date.now() };
      logAct('oral', 'Prüfergespräch');
      touchStreak();
      save();
      render(`
        ${crumbs(crumbItems)}
        <section class="result">
          ${ring(score, 150, 'Prüfergespräch')}
          <div>
            <p class="eyebrow">Prüfergespräch – Auswertung</p>
            <h1>${score >= 85 ? 'Souverän!' : score >= 60 ? 'Gute Basis!' : 'Weiter üben!'}</h1>
            <p class="lead">${num1(pts)} von ${qs.length} Punkten (gewusst = 1, teilweise = 0,5).</p>
            <div class="hero-actions">
              <button class="btn primary" id="again" type="button">Neues Gespräch</button>
              <a class="btn" href="#/praxis">Zur praktischen Prüfung</a>
            </div>
          </div>
        </section>
        <div class="review">
          ${qs.map((g, i) => `<details class="review-item ${rated[i] === 'yes' ? 'ok' : 'bad'}" ${rated[i] === 'yes' ? '' : 'open'}>
            <summary><span class="mark">${rated[i] === 'yes' ? icon.check : icon.x}</span><span>${esc(g.q)} <em class="muted">(${{ yes: 'gewusst', part: 'teilweise', no: 'nicht gewusst' }[rated[i]]})</em></span></summary>
            ${answers[i] ? `<p class="small"><strong>Deine Antwort:</strong> ${esc(answers[i])}</p>` : ''}
            <p class="expl">${esc(g.a)}</p>
            <p class="small"><a href="#/praxis/${g.task.id}">Ganze Aufgabe üben: ${esc(g.task.title)}</a></p>
          </details>`).join('')}
        </div>
      `, 'praxis');
      $('#again').addEventListener('click', start);
      window.scrollTo(0, 0);
    }
    intro();
  }

  // ---------------------------------------------------------------------------
  // Praxistag-Simulator: Ersteinschätzung und Entscheidungen am Empfang
  // ---------------------------------------------------------------------------
  const TAG = window.MFA_PRAXISTAG || [];
  const TAG_CH = {
    tel: ['Telefon', '#0369a1', '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>'],
    empfang: ['Empfang', '#0f766e', '<circle cx="12" cy="7" r="4"/><path d="M5.5 21a6.5 6.5 0 0 1 13 0"/>'],
    wartezimmer: ['Wartezimmer', '#b45309', '<path d="M6 19v-5h12v5M6 14V8a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v6M4 19h16"/>'],
    team: ['Team', '#7c3aed', '<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20a6 6 0 0 1 12 0M15 20a4.5 4.5 0 0 1 6.5-4"/>'],
    post: ['Posteingang', '#475569', '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>']
  };
  const TAG_PRIO = { 1: 'akut', 2: 'dringend', 3: 'Routine' };
  const chIcon = (ch) => `<svg class="tag-ch-ic" viewBox="0 0 24 24" aria-hidden="true">${TAG_CH[ch][2]}</svg>`;
  const clockStr = (min) => `${pad2(Math.floor(min / 60))}:${pad2(min % 60)}`;
  const clamp = (v) => Math.max(0, Math.min(100, v));

  function tagShift() {
    const by = (p) => shuffle(TAG.filter((x) => x.prio === p));
    const p1 = by(1); const p2 = by(2); const p3 = by(3);
    // drei Wellen mit gemischter Dringlichkeit: eine davon ohne akuten Fall
    const waves = [[p1[0], p2[0], p3[0]], [p2[1], p2[2], p3[1]], [p1[1], p2[3], p3[2]]];
    return shuffle(waves.slice(0, 2)).concat([waves[2]]).map((w) => shuffle(w.filter(Boolean)));
  }

  function viewPraxistag() {
    let waves, wi, open, log, meters, clock, cur, picked, triage;
    const reset = () => {
      waves = tagShift(); wi = 0; open = waves[0].slice(); log = []; triage = { ok: 0, n: 0 };
      meters = { s: 70, k: 70, a: 70 }; clock = 8 * 60; cur = null; picked = null;
    };
    const total = () => waves.reduce((n, w) => n + w.length, 0);
    const meterHtml = () => `<div class="tag-meters" aria-label="Zwischenstand">
      ${[['s', 'Sicherheit'], ['k', 'Zufriedenheit'], ['a', 'Praxisablauf']].map(([key, label]) => `
        <div class="tag-meter"><span>${label}</span>${progressBar(meters[key], rateColor(meters[key]))}</div>`).join('')}
      <div class="tag-clock">${icon.clock}<strong>${clockStr(clock)}</strong></div>
    </div>`;
    const head = (sub) => `
      ${crumbs([['#/praxistag', 'Praxistag'], [null, sub]])}
      <div class="quiz-top"><span class="eyebrow">Praxistag · Welle ${wi + 1} von ${waves.length}</span><span class="muted">${log.length} von ${total()} erledigt</span></div>
      ${progressBar(pct(log.length, total()), '#0f766e')}
      ${meterHtml()}`;

    function intro() {
      const st = S.tag;
      render(`
        ${crumbs([['#/', 'Übersicht'], [null, 'Praxistag']])}
        <h1>Praxistag am Empfang</h1>
        <section class="panel tag-intro">
          <p class="lead">Es ist 8 Uhr, die Praxis öffnet. Telefon, Tresen, Wartezimmer und Team melden sich gleichzeitig. Du entscheidest, <strong>wen du zuerst drannimmst</strong> und <strong>was du tust</strong> – wie im Praxisalltag und in der praktischen Prüfung.</p>
          <ul class="tag-rules">
            <li><strong>3 Wellen</strong> mit je 3 Situationen – darunter Notfälle, dringende Fälle und Routine.</li>
            <li><strong>Ersteinschätzung:</strong> Wer zuerst? Lebensbedrohliches geht immer vor.</li>
            <li><strong>Drei Anzeigen:</strong> Patientensicherheit, Zufriedenheit und Praxisablauf. Jede Entscheidung kostet auch Zeit.</li>
          </ul>
          ${st ? `<p class="muted">Bisher ${st.rounds} Schicht${st.rounds === 1 ? '' : 'en'} · beste: ${st.best} Punkte · letzte: ${st.last} Punkte</p>` : ''}
          <div class="hero-actions"><button class="btn primary" id="tag-start" type="button">${icon.arrowR}Schicht beginnen</button></div>
        </section>
      `, 'praxis');
      $('#tag-start').addEventListener('click', () => { reset(); board(); });
    }

    function board() {
      render(`
        ${head('Wer zuerst?')}
        <section class="panel">
          <h2 class="tag-h">${wi === 0 && open.length === 3 ? 'Die Praxis öffnet.' : open.length === 3 ? 'Neue Situationen kommen herein.' : 'Was ist noch offen?'} Wen nimmst du zuerst dran?</h2>
          <div class="tag-board">
            ${open.map((x, i) => `<button class="tag-card" type="button" data-pick="${i}" style="--c:${TAG_CH[x.ch][1]}">
              <span class="tag-ch">${chIcon(x.ch)}${TAG_CH[x.ch][0]}</span>
              <span class="tag-teaser">${esc(x.teaser)}</span>
            </button>`).join('')}
          </div>
        </section>
      `, 'praxis');
      $$('[data-pick]', view).forEach((b) => b.addEventListener('click', () => {
        const x = open[+b.dataset.pick];
        const top = Math.min(...open.map((o) => o.prio));
        picked = null;
        if (open.length > 1) {
          triage.n++;
          if (x.prio === top) triage.ok++;
          else {
            const skipped = open.find((o) => o.prio === top);
            picked = skipped;
            meters.s = clamp(meters.s - 8 * (x.prio - top));
          }
        }
        open = open.filter((o) => o !== x);
        cur = x;
        situation();
      }));
      $('.tag-card')?.focus();
    }

    function situation() {
      const x = cur;
      const opts = shuffle(x.options.map((o, i) => ({ ...o, i })));
      render(`
        ${head(x.title)}
        ${picked ? `<div class="tag-warn">${icon.x}<span>Ersteinschätzung: <strong>„${esc(picked.teaser)}“</strong> wäre dringlicher gewesen (${TAG_PRIO[picked.prio]}). Das kostet Patientensicherheit.</span></div>` : ''}
        <section class="panel tag-sit" style="--c:${TAG_CH[x.ch][1]}">
          <span class="tag-ch">${chIcon(x.ch)}${TAG_CH[x.ch][0]} · ${clockStr(clock)} Uhr</span>
          <h2>${esc(x.title)}</h2>
          <p class="tag-text">${esc(x.text)}</p>
          <p class="muted small">Was tust du?</p>
          <div class="options">
            ${opts.map((o, k) => `<button class="option" type="button" data-o="${o.i}"><span class="key">${'ABC'[k]}</span><span>${esc(o.t)}</span></button>`).join('')}
          </div>
        </section>
      `, 'praxis');
      $$('[data-o]', view).forEach((b) => b.addEventListener('click', () => decide(x.options[+b.dataset.o], opts)));
    }

    function decide(o, opts) {
      const x = cur;
      meters.s = clamp(meters.s + o.s); meters.k = clamp(meters.k + o.k); meters.a = clamp(meters.a + o.a);
      clock += o.min + 2;
      log.push({ x, o, late: picked });
      const best = x.options.find((p) => p.best);
      const delta = (v, label) => v ? `<span class="tag-d ${v > 0 ? 'up' : 'down'}">${label} ${v > 0 ? '+' : '−'}${Math.abs(v)}</span>` : '';
      $$('[data-o]', view).forEach((b) => {
        const p = x.options[+b.dataset.o];
        b.disabled = true;
        if (p.best) b.classList.add('correct');
        else if (p === o) b.classList.add('wrong');
      });
      $('.tag-sit .options').insertAdjacentHTML('afterend', `
        <div class="feedback ${o.best ? 'ok' : 'bad'}" role="status">
          <strong>${o.best ? 'Gute Entscheidung.' : 'Nicht die beste Entscheidung.'}</strong>
          <p>${esc(o.fb)}</p>
          ${o.best ? '' : `<p class="small"><strong>Besser:</strong> ${esc(best.t)}</p>`}
          <p class="tag-deltas">${delta(o.s, 'Sicherheit')}${delta(o.k, 'Zufriedenheit')}${delta(o.a, 'Ablauf')}<span class="tag-d">${icon.clock}${o.min + 2} Min.</span></p>
          <a class="small" href="#/lf/lf${pad2(x.lf)}">Zum Lernfeld ${x.lf}</a>
        </div>
        <div class="quiz-actions"><button class="btn primary" id="tag-next" type="button">${open.length ? 'Nächste Situation' : wi < waves.length - 1 ? 'Nächste Welle' : 'Schichtbericht'}${icon.arrowR}</button></div>`);
      const next = $('#tag-next');
      next.focus();
      next.addEventListener('click', () => {
        // Hinweis bleibt nur für die direkt folgende Ansicht
        if (open.length) { board(); return; }
        if (wi < waves.length - 1) { wi++; open = waves[wi].slice(); clock += 5; board(); return; }
        report();
      });
    }

    function report() {
      const n = log.length;
      const bestN = log.filter((l) => l.o.best).length;
      const tri = triage.n ? triage.ok / triage.n : 1;
      const avg = (meters.s + meters.k + meters.a) / 3;
      const score = Math.round((bestN / n) * 60 + tri * 25 + (avg / 100) * 15);
      const prev = S.tag || { best: 0, rounds: 0 };
      S.tag = { best: Math.max(prev.best, score), last: score, rounds: prev.rounds + 1, at: Date.now() };
      logAct('tag', 'Praxistag-Simulation');
      touchStreak(); save();
      const g = grade(score);
      const verdict = meters.s < 40 ? 'Die Patientensicherheit hat heute gelitten – schau dir die Notfälle noch einmal an.'
        : score >= 85 ? 'Souverän: Du hast den Überblick behalten und sicher entschieden.'
          : score >= 65 ? 'Ein solider Tag mit einigen Stolpersteinen.' : 'Ein anstrengender Tag – mit Übung wird das ruhiger.';
      render(`
        ${crumbs([['#/praxistag', 'Praxistag'], [null, 'Schichtbericht']])}
        <section class="panel tag-report">
          <span class="eyebrow">Schichtbericht · 8:00 bis ${clockStr(clock)} Uhr</span>
          <h1>${score} Punkte · Note ${g.note}</h1>
          <p class="lead">${verdict}</p>
          <ul class="tag-sum">
            <li><strong>${bestN} von ${n}</strong> Entscheidungen optimal</li>
            <li><strong>${triage.ok} von ${triage.n}</strong> Ersteinschätzungen richtig</li>
          </ul>
          ${meterHtml()}
          <div class="hero-actions"><button class="btn primary" id="tag-again" type="button">Neue Schicht</button><a class="btn" href="#/">Zur Übersicht</a></div>
        </section>
        <section class="review">
          <h2>Deine Entscheidungen</h2>
          ${log.map((l) => {
            const best = l.x.options.find((p) => p.best);
            return `<details class="review-item ${l.o.best && !l.late ? 'ok' : 'bad'}">
              <summary><span class="mark">${l.o.best ? icon.check : icon.x}</span><span>${esc(l.x.title)} <em class="muted">(${TAG_CH[l.x.ch][0]}, ${TAG_PRIO[l.x.prio]})</em>${l.late ? ' <em class="muted">– vorgezogen, obwohl Dringenderes wartete</em>' : ''}</span></summary>
              <p class="small">${esc(l.x.text)}</p>
              ${l.o.best ? '' : `<p class="small"><strong>Deine Wahl:</strong> ${esc(l.o.t)}</p>`}
              <p class="small"><strong>Beste Entscheidung:</strong> ${esc(best.t)}</p>
              <p class="expl">${esc(best.fb)}</p>
            </details>`;
          }).join('')}
        </section>
      `, 'praxis');
      $('#tag-again').addEventListener('click', () => { reset(); board(); });
    }

    intro();
  }

  // ---------------------------------------------------------------------------
  // Abbildungen beschriften: Beschriftungen der Lektionsabbildungen ausblenden,
  // Begriffe per Antippen an die richtige Stelle setzen.
  // t = Indizes der <text>-Elemente, die zu einer Beschriftung gehören
  // ---------------------------------------------------------------------------
  const LABEL_FIGS = [
    { id: 'herz', lf: 'lf05', lesson: 'herz-kreislauf', fig: 0, title: 'Das Herz', labels: [
      ['Rechter Vorhof', [0, 1]], ['Linker Vorhof', [2, 3]], ['Rechte Kammer', [4, 5]], ['Linke Kammer', [6, 7]],
      ['Trikuspidalklappe', [8]], ['Mitralklappe', [9]], ['Hohlvenen', [10, 11]], ['Lungenarterie', [12, 13]],
      ['Lungenvenen', [14, 15]], ['Aorta', [16, 17]]] },
    { id: 'kreislauf', lf: 'lf05', lesson: 'herz-kreislauf', fig: 1, title: 'Lungen- und Körperkreislauf', labels: [
      ['Rechtes Herz', [2, 3]], ['Linkes Herz', [4, 5]], ['Lungenarterien', [8]], ['Lungenvenen', [9]],
      ['Hohlvenen', [10]], ['Aorta, Arterien', [11]]] },
    { id: 'ekg-elektroden', lf: 'lf05', lesson: 'ekg', fig: 0, title: 'EKG-Elektroden', labels: [
      ['4. ICR', [0]], ['5. ICR', [1]], ['MCL', [2]], ['V1', [3]], ['V2', [4]], ['V3', [5]], ['V4', [6]], ['V5', [7]], ['V6', [8]]] },
    { id: 'ekg-kurve', lf: 'lf05', lesson: 'ekg', fig: 1, title: 'EKG-Kurve', labels: [
      ['P', [0]], ['Q', [1]], ['R', [2]], ['S', [3]], ['T', [4]], ['PQ-Zeit', [5]], ['QRS', [6]], ['ST', [7]]] },
    { id: 'rettungskette', lf: 'lf05', lesson: 'rettungskette', fig: 0, title: 'Rettungskette', labels: [
      ['Sofortmaßnahmen', [0, 1]], ['Notruf 112', [2, 3]], ['Erste Hilfe', [4, 5]], ['Rettungsdienst', [6, 7]], ['Krankenhaus', [8, 9]]] },
    { id: 'gelenk', lf: 'lf04', lesson: 'skelett', fig: 0, title: 'Echtes Gelenk', labels: [
      ['Gelenkkopf', [0, 1]], ['Gelenkknorpel', [2, 3]], ['Gelenkspalt', [4, 5]], ['Gelenkkapsel', [6]], ['Gelenkpfanne', [7, 8]], ['Band', [9, 10]]] },
    { id: 'wirbelsaeule', lf: 'lf04', lesson: 'skelett', fig: 1, title: 'Wirbelsäule', labels: [
      ['HWS · 7 Wirbel', [2]], ['BWS · 12 Wirbel', [4]], ['LWS · 5 Wirbel', [6]], ['Kreuzbein', [8]], ['Steißbein', [10]],
      ['Lordose', [3]], ['Kyphose', [5]], ['Lordose', [7]], ['Kyphose', [9]]] },
    { id: 'infektionskette', lf: 'lf03', lesson: 'mikrobiologie', fig: 0, title: 'Infektionskette', labels: [
      ['Erreger', [0]], ['Infektionsquelle', [3, 4]], ['Übertragungsweg', [7, 8]], ['Eintrittspforte', [11, 12]], ['Empfänglicher Wirt', [15, 16]]] },
    { id: 'verdauung', lf: 'lf09', lesson: 'verdauung', fig: 0, title: 'Verdauungstrakt', labels: [
      ['Mundhöhle', [0]], ['Speiseröhre', [1, 2]], ['Leber', [3, 4]], ['Gallenblase', [5]], ['Zwölffingerdarm', [6, 7]],
      ['Dickdarm', [8, 9]], ['Blinddarm', [10, 11]], ['Magen', [12, 13]], ['Bauchspeicheldrüse', [14, 15]], ['Dünndarm', [16, 17]], ['Mastdarm, After', [19, 20]]] },
    { id: 'niere', lf: 'lf08', lesson: 'niere', fig: 0, title: 'Harnorgane', labels: [
      ['Niere', [0, 1]], ['Nierenrinde', [2]], ['Nierenmark', [3]], ['Nierenbecken', [4]], ['Harnleiter', [5, 6]], ['Harnblase', [7, 8]], ['Harnröhre', [9, 10]]] },
    { id: 'haut', lf: 'lf10', lesson: 'haut-wunden', fig: 0, title: 'Aufbau der Haut', labels: [
      ['Haar', [0]], ['Talgdrüse', [1]], ['Schweißdrüse', [2, 3]], ['Blutgefäße', [4]],
      ['Oberhaut (Epidermis)', [5, 6]], ['Lederhaut (Dermis)', [7, 8, 9]], ['Unterhaut (Subcutis)', [10, 11, 12]]] }
  ];
  const labelFig = new Map(LABEL_FIGS.map((f) => [f.id, f]));
  function labelFigHtml(f) {
    const l = lfById.get(f.lf)?.lessons.find((x) => x.id === f.lesson);
    const figs = l ? l.content.match(/<figure[\s\S]*?<\/figure>/g) || [] : [];
    return figs[f.fig] || '';
  }
  const labelBest = (id) => (S.label && S.label[id] ? S.label[id].best : null);

  function viewLabelHome() {
    render(`
      ${crumbs([['#/', 'Übersicht'], [null, 'Abbildungen beschriften']])}
      <h1>Abbildungen beschriften</h1>
      <p class="lead">Die Beschriftungen sind ausgeblendet. Tippe einen Begriff an und dann die Stelle in der Abbildung, an die er gehört.</p>
      <div class="lq-grid">
        ${LABEL_FIGS.map((f) => {
          const lf = lfById.get(f.lf); const b = labelBest(f.id);
          return `<a class="lq-tile" href="#/beschriften/${f.id}" style="--c:${lf.color}">
            <span class="lq-thumb fig">${labelFigHtml(f).replace(/<\/?figure[^>]*>/g, '').replace(/<figcaption[\s\S]*?<\/figcaption>/, '')}</span>
            <span class="lq-meta"><strong>${esc(f.title)}</strong><small class="muted">LF ${lf.nr} · ${f.labels.length} Begriffe</small>
            ${b === null ? '' : `<span class="pill ${b === 100 ? 'ok' : ''}">${b === 100 ? icon.check : ''}Bestes: ${b} %</span>`}</span>
          </a>`;
        }).join('')}
      </div>
    `, 'beschriften');
  }

  function viewLabel(id) {
    const f = labelFig.get(id);
    const figHtml = f && labelFigHtml(f);
    if (!figHtml) return notFound();
    const lf = lfById.get(f.lf);
    const names = f.labels.map((x) => x[0]);
    let placed; let sel; let checked; let order;
    const reset = () => { placed = Array(names.length).fill(null); sel = null; checked = false; order = shuffle(range(names.length)); };
    reset();

    function draw() {
      const svgPart = figHtml.replace(/^<figure[^>]*>/, '').replace(/<\/figure>$/, '').replace(/<figcaption[\s\S]*?<\/figcaption>/, '');
      const idx = names.findIndex((_, i) => placed[i] === null);
      const right = placed.filter((p, i) => p !== null && names[p] === names[i]).length;
      render(`
        ${crumbs([['#/beschriften', 'Abbildungen beschriften'], [null, f.title]])}
        <h1 class="sr-only">${esc(f.title)} beschriften</h1>
        <div class="quiz-top"><span class="eyebrow">${lfBadge(lf)} ${esc(f.title)}</span><span class="muted">${placed.filter((p) => p !== null).length} von ${names.length} gesetzt</span></div>
        <section class="panel lq">
          <div class="fig lq-fig">${svgPart}</div>
          ${checked ? `
            <div class="feedback ${right === names.length ? 'ok' : 'bad'}" role="status">
              <strong>${right} von ${names.length} richtig${right === names.length ? ' – perfekt!' : '.'}</strong>
              <p>${right === names.length ? 'Alle Beschriftungen sitzen.' : 'Rot markierte Stellen zeigen jetzt den richtigen Begriff.'} <a href="#/lf/${f.lf}/${f.lesson}">Zur Lektion</a></p>
            </div>
            <div class="hero-actions"><button class="btn primary" id="lq-again" type="button">Noch einmal</button><a class="btn" href="#/beschriften">Andere Abbildung</a></div>`
          : `
            <p class="muted small lq-hint" aria-live="polite">${sel === null ? 'Tippe einen Begriff an, dann die passende Stelle (gestrichelter Kasten). Tippe einen gesetzten Begriff an, um ihn zu entfernen.' : `„${esc(names[sel])}“ – jetzt die Stelle antippen.`}</p>
            <div class="lq-bank" role="group" aria-label="Begriffe">
              ${order.filter((i) => !placed.includes(i)).map((i) => `<button class="lq-chip ${sel === i ? 'sel' : ''}" type="button" data-chip="${i}" aria-pressed="${sel === i}">${esc(names[i])}</button>`).join('')}
            </div>
            <div class="quiz-actions"><button class="btn ghost" id="lq-reset" type="button">Zurücksetzen</button><button class="btn primary" id="lq-check" type="button" ${idx === -1 ? '' : 'disabled'}>Prüfen</button></div>`}
        </section>
      `, 'beschriften');
      decorate();
      if (checked) { $('#lq-again').addEventListener('click', () => { reset(); draw(); }); return; }
      $$('[data-chip]', view).forEach((b) => b.addEventListener('click', () => { const i = +b.dataset.chip; sel = sel === i ? null : i; draw(); $(`[data-chip="${i}"]`)?.focus(); }));
      $('#lq-reset').addEventListener('click', () => { reset(); draw(); });
      $('#lq-check').addEventListener('click', () => {
        checked = true;
        const score = pct(placed.filter((p, i) => names[p] === names[i]).length, names.length);
        S.label = S.label || {};
        const prev = S.label[id] || { best: 0, rounds: 0 };
        S.label[id] = { best: Math.max(prev.best, score), last: score, rounds: prev.rounds + 1, at: Date.now() };
        logAct('label', f.title, lfOfId(f.lf));
        touchStreak(); save();
        draw();
      });
    }

    // Beschriftungen ausblenden und an ihrer Stelle antippbare Felder einsetzen
    function decorate() {
      const svg = $('.lq-fig svg');
      const texts = $$('text', svg);
      const NS = 'http://www.w3.org/2000/svg';
      const layer = document.createElementNS(NS, 'g');
      layer.setAttribute('class', 'lq-layer');
      f.labels.forEach(([, ti], slot) => {
        const els = ti.map((k) => texts[k]).filter(Boolean);
        if (!els.length) return;
        const boxes = els.map((e) => e.getBBox());
        const x0 = Math.min(...boxes.map((b) => b.x)) - 4; const y0 = Math.min(...boxes.map((b) => b.y)) - 3;
        const x1 = Math.max(...boxes.map((b) => b.x + b.width)) + 4; const y1 = Math.max(...boxes.map((b) => b.y + b.height)) + 3;
        const w = Math.min(Math.max(x1 - x0, 24), 150); const h = 24; // kompakt, auch bei mehrzeiligen Beschriftungen
        const cx = (x0 + x1) / 2; const cy = (y0 + y1) / 2;
        els.forEach((e) => { e.style.visibility = 'hidden'; });
        const p = placed[slot];
        const ok = checked && p !== null && names[p] === names[slot];
        const state = checked ? (ok ? 'ok' : 'bad') : p !== null ? 'filled' : sel !== null ? 'armed' : '';
        const g = document.createElementNS(NS, 'g');
        g.setAttribute('class', `lq-slot ${state}`);
        if (!checked) { g.setAttribute('tabindex', '0'); g.setAttribute('role', 'button'); }
        g.dataset.slot = slot;
        g.setAttribute('aria-label', p !== null ? `Stelle ${slot + 1}: ${names[p]}${checked ? (ok ? ', richtig' : `, falsch – richtig: ${names[slot]}`) : ', antippen zum Entfernen'}` : `Stelle ${slot + 1}: leer`);
        const word = checked && !ok ? names[slot] : p !== null ? names[p] : String(slot + 1);
        const tw = Math.max(w, word.length * 7.6 + 10);
        const rect = document.createElementNS(NS, 'rect');
        Object.entries({ x: cx - tw / 2, y: cy - h / 2, width: tw, height: h, rx: 6 }).forEach(([k, v]) => rect.setAttribute(k, v));
        const t = document.createElementNS(NS, 'text');
        Object.entries({ x: cx, y: cy + 4.5, 'text-anchor': 'middle' }).forEach(([k, v]) => t.setAttribute(k, v));
        t.textContent = word;
        g.append(rect, t);
        layer.append(g);
      });
      svg.append(layer);
      if (checked) return;
      const act = (slot) => {
        if (sel === null && placed[slot] !== null) { placed[slot] = null; draw(); return; }
        if (sel === null) { toast('Erst einen Begriff unten antippen.'); return; }
        placed[slot] = sel; sel = null; draw(); // ersetzt ggf. einen schon gesetzten Begriff
        const nextChip = $('[data-chip]'); if (nextChip) nextChip.focus(); else $('#lq-check').focus();
      };
      $$('.lq-slot', svg).forEach((g) => {
        g.addEventListener('click', () => act(+g.dataset.slot));
        g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); act(+g.dataset.slot); } });
      });
    }

    draw();
  }

  function labelLinks() {
    // In Lektionen unter passende Abbildungen einen Link zum Beschriften setzen
    const m = location.hash.match(/^#\/lf\/([\w-]+)\/([\w-]+)$/);
    if (!m) return;
    const figs = $$('.prose figure.fig', view);
    LABEL_FIGS.filter((f) => f.lf === m[1] && f.lesson === m[2]).forEach((f) => {
      const fig = figs[f.fig];
      if (fig && !fig.nextElementSibling?.classList.contains('lq-link')) {
        fig.insertAdjacentHTML('afterend', `<p class="lq-link"><a class="btn" href="#/beschriften/${f.id}">${icon.quiz}Abbildung selbst beschriften</a></p>`);
      }
    });
  }

  // ---------------------------------------------------------------------------
  // Duell per Link: dieselben 10 Fragen, Ergebnis steckt im Link (#-Teil,
  // wird nicht an den Server übertragen). Kein Konto, kein Server.
  // ---------------------------------------------------------------------------
  const DUEL_SIZE = 10;
  const b64u = {
    enc: (str) => btoa(String.fromCharCode(...new TextEncoder().encode(str))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''),
    dec: (s) => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0)))
  };
  const duelEncode = (d) => b64u.enc(JSON.stringify(d));
  function duelDecode(code) {
    try {
      const d = JSON.parse(b64u.dec(code));
      if (d.v !== 1 || !Array.isArray(d.q) || !d.a || typeof d.a.r !== 'string') return null;
      d.qs = d.q.map((id) => qById.get(id)).filter((q) => q && !q.type);
      if (d.qs.length < 5 || d.qs.length !== d.q.length) return null;
      return d;
    } catch (e) { return null; }
  }
  const duelLink = (d) => `${location.origin}${location.pathname}#/duell/${duelEncode(d)}`;
  const duelName = (p, fallback) => esc((p && p.n) || fallback);
  const duelPts = (p) => [...p.r].filter((c) => c === '1').length;
  const fmtSec = (s) => `${Math.floor(s / 60)}:${pad2(s % 60)} Min.`;
  // Wer mehr richtig hat, gewinnt; bei Gleichstand entscheidet die Zeit
  const duelWinner = (a, b) => (duelPts(a) !== duelPts(b) ? (duelPts(a) > duelPts(b) ? 'a' : 'b') : a.t !== b.t ? (a.t < b.t ? 'a' : 'b') : 'draw');

  function duelPool(lfId) {
    return [...qById.values()].filter((q) => !q.type && q.options && q.options.length >= 2 && (!lfId || q.id.startsWith(lfId + '-')));
  }

  function duelNameInput() {
    return `<label class="duel-name">Dein Name im Duell <small class="muted">(optional, steht nur im Link)</small>
      <input id="duel-name" type="text" maxlength="20" autocomplete="nickname" value="${esc(S.duelName || '')}" placeholder="z. B. Lena"></label>`;
  }
  const readName = () => { const v = ($('#duel-name')?.value || '').trim().slice(0, 20); S.duelName = v; save(); return v; };

  function duelTally() {
    const h = S.duels || [];
    if (!h.length) return '';
    const w = h.filter((x) => x.res === 'win').length; const l = h.filter((x) => x.res === 'loss').length;
    return `<p class="muted">Deine Bilanz: <strong>${w} gewonnen</strong> · ${l} verloren · ${h.length - w - l} unentschieden</p>`;
  }
  function logDuel(res, other) {
    S.duels = (S.duels || []).concat({ res, other: other || '', at: Date.now() }).slice(-50);
  }

  function viewDuelHome() {
    render(`
      ${crumbs([['#/', 'Übersicht'], [null, 'Duell']])}
      <h1>Duell per Link</h1>
      <p class="lead">Fordere jemanden aus deiner Klasse heraus: Du beantwortest ${DUEL_SIZE} Fragen, schickst den Link weiter – die andere Person bekommt <strong>genau dieselben Fragen</strong>. Wer mehr richtig hat, gewinnt; bei Gleichstand zählt die Zeit.</p>
      <section class="panel duel-setup">
        ${duelNameInput()}
        <label>Themen
          <select id="duel-lf">
            <option value="">Gemischt aus allen Lernfeldern</option>
            ${LF.map((lf) => `<option value="${lf.id}">LF ${lf.nr}: ${esc(lf.short || lf.title)}</option>`).join('')}
          </select>
        </label>
        <button class="btn primary" id="duel-go" type="button">${icon.flame}Duell starten</button>
        ${duelTally()}
        <p class="muted small">Kein Konto, kein Server: Fragen und Ergebnis stecken im Link selbst. Wer den Link hat, sieht deinen Namen und deine Punkte.</p>
      </section>
    `, 'duell');
    $('#duel-go').addEventListener('click', () => {
      const name = readName();
      const qs = shuffle(duelPool($('#duel-lf').value)).slice(0, DUEL_SIZE);
      playDuel(qs, (res) => ({ v: 1, q: qs.map((q) => q.id), a: { n: name, ...res } }), null);
    });
  }

  function playDuel(qs, makeData, opponent) {
    let out = null;
    const start = () => runQuiz({
      title: opponent && opponent.n ? `Duell gegen ${opponent.n}` : 'Duell',
      questions: qs,
      back: '#/duell',
      crumbItems: [['#/duell', 'Duell'], [null, opponent ? (opponent.n ? `Gegen ${opponent.n}` : 'Herausforderung') : 'Deine Runde']],
      navKey: 'duell',
      restart: () => { location.hash = '#/duell'; },
      onFinish: ({ perItem, seconds }) => {
        out = makeData({ r: perItem.map((x) => (x ? '1' : '0')).join(''), t: seconds });
        if (opponent) logDuel({ a: 'loss', b: 'win', draw: 'draw' }[duelWinner(out.a, out.b)], opponent.n);
      },
      resultNote: () => { queueMicrotask(bindShare); return opponent ? duelCompare(out, 'b') : duelShareBox(out); }
    });
    start();
  }

  function duelShareBox(d) {
    return `<section class="panel duel-share">
      <h2>Jetzt herausfordern</h2>
      <p>Schick diesen Link an deine Gegnerin oder deinen Gegner. Sie oder er spielt dieselben ${d.q.length} Fragen – danach sieht ihr beide das Ergebnis.</p>
      <div class="duel-link"><input id="duel-url" type="text" readonly value="${esc(duelLink(d))}" aria-label="Duell-Link"><button class="btn primary" id="duel-copy" type="button">Link teilen</button></div>
      <p class="muted small">Deine Punkte (${duelPts(d.a)} von ${d.q.length}, ${fmtSec(d.a.t)}) stecken im Link und werden der anderen Person erst nach ihrer Runde angezeigt. Geheim sind sie nicht – wer sich mit Technik auskennt, kann sie auslesen.</p>
    </section>`;
  }

  function duelCompare(d, me) {
    const w = duelWinner(d.a, d.b);
    const mine = me === 'a' ? d.a : d.b; const theirs = me === 'a' ? d.b : d.a;
    const meWon = w === me; const draw = w === 'draw';
    const head = draw ? 'Unentschieden!' : meWon ? 'Du hast gewonnen!' : `${duelName(theirs, 'Die andere Person')} gewinnt.`;
    const row = (p, label, win) => `<div class="duel-side ${win ? 'win' : ''}">
      <span class="duel-who">${label}${win ? ' <span class="pill ok">Sieg</span>' : ''}</span>
      <strong class="duel-pts">${duelPts(p)} / ${d.q.length}</strong>
      <span class="muted small">${fmtSec(p.t)}</span>
      <span class="duel-dots">${[...p.r].map((c) => `<i class="${c === '1' ? 'ok' : 'bad'}"></i>`).join('')}</span>
    </div>`;
    return `<section class="panel duel-share">
      <h2>${head}</h2>
      ${!draw && duelPts(d.a) === duelPts(d.b) ? '<p class="muted">Gleich viele Punkte – die schnellere Zeit entscheidet.</p>' : ''}
      <div class="duel-vs">
        ${row(mine, `Du${mine.n ? ` (${esc(mine.n)})` : ''}`, w === me)}
        <span class="duel-x" aria-hidden="true">vs.</span>
        ${row(theirs, duelName(theirs, 'Gegner'), !draw && !meWon)}
      </div>
      ${me === 'b' ? `<p>Schick das Ergebnis zurück, damit ${duelName(theirs, 'die andere Person')} es auch sieht:</p>
      <div class="duel-link"><input id="duel-url" type="text" readonly value="${esc(duelLink(d))}" aria-label="Ergebnis-Link"><button class="btn primary" id="duel-copy" type="button">Ergebnis teilen</button></div>` : ''}
      <div class="hero-actions"><a class="btn" href="#/duell">${icon.flame}Neues Duell</a></div>
    </section>`;
  }

  function bindShare(shareText) {
    const btn = $('#duel-copy'); const inp = $('#duel-url');
    if (!btn || !inp) return;
    btn.addEventListener('click', async () => {
      const url = inp.value;
      const isUrl = /^https?:/.test(url);
      if (navigator.share) {
        try { await navigator.share(isUrl ? { title: 'MediDesk', text: shareText || 'Ich fordere dich heraus – 10 MFA-Fragen:', url } : { title: 'MediDesk', text: `${shareText || ''} ${url}`.trim() }); return; } catch (e) { if (e.name === 'AbortError') return; }
      }
      try { await navigator.clipboard.writeText(url); toast('Link kopiert – jetzt z. B. per Messenger schicken.'); }
      catch (e) { inp.select(); toast('Bitte den markierten Link kopieren.'); }
    });
  }

  function viewDuel(code) {
    const d = duelDecode(code);
    if (!d) {
      render(`${crumbs([['#/duell', 'Duell'], [null, 'Ungültiger Link']])}
        <section class="panel"><h1>Dieser Duell-Link funktioniert nicht</h1><p>Der Link ist unvollständig oder stammt aus einer älteren Version der App. Am besten startest du ein neues Duell.</p><a class="btn primary" href="#/duell">Neues Duell</a></section>`, 'duell');
      return;
    }
    if (d.b) {
      // fertiges Duell: Ergebnis aus Sicht der herausfordernden Person
      const seen = (S.duelSeen || []);
      if (!seen.includes(code.slice(-24))) {
        logDuel({ a: 'win', b: 'loss', draw: 'draw' }[duelWinner(d.a, d.b)], d.b.n);
        S.duelSeen = seen.concat(code.slice(-24)).slice(-50); save();
      }
      render(`${crumbs([['#/duell', 'Duell'], [null, 'Ergebnis']])}${duelCompare(d, 'a')}`, 'duell');
      return;
    }
    render(`
      ${crumbs([['#/duell', 'Duell'], [null, 'Herausforderung']])}
      <section class="panel duel-invite">
        <span class="eyebrow">Herausforderung</span>
        <h1>${duelName(d.a, 'Jemand')} fordert dich heraus!</h1>
        <p class="lead">${d.q.length} Fragen zur MFA-Prüfung – dieselben, die ${duelName(d.a, 'die andere Person')} schon beantwortet hat. Wer mehr richtig hat, gewinnt; bei Gleichstand zählt die Zeit. Das Ergebnis siehst du direkt danach.</p>
        ${duelNameInput()}
        <button class="btn primary" id="duel-accept" type="button">${icon.flame}Herausforderung annehmen</button>
      </section>
    `, 'duell');
    $('#duel-accept').addEventListener('click', () => {
      const name = readName();
      playDuel(d.qs, (res) => ({ v: 1, q: d.q, a: d.a, b: { n: name, ...res } }), d.a);
    });
  }

  // ---------------------------------------------------------------------------
  // Fachwörter per Antippen: Glossarbegriffe und zusammengesetzte Fachwörter
  // in Lektionen markieren; Antippen zeigt Erklärung bzw. Wortbausteine.
  // ---------------------------------------------------------------------------
  // Wortbausteine: [Baustein, Bedeutung]. Vorsilben (pre), Wortstämme (root), Nachsilben (suf)
  const MORPH = {
    pre: [['a', 'ohne, nicht'], ['an', 'ohne, nicht'], ['brady', 'langsam'], ['tachy', 'schnell'], ['dys', 'gestört'], ['hyper', 'über, zu viel'],
      ['hypo', 'unter, zu wenig'], ['endo', 'innen'], ['peri', 'um … herum'], ['intra', 'innerhalb'], ['sub', 'unter'], ['poly', 'viel'],
      ['oligo', 'wenig'], ['olig', 'wenig'], ['para', 'neben'], ['epi', 'auf, über'], ['extra', 'außerhalb'], ['inter', 'zwischen']],
    root: [['kardi', 'Herz'], ['kard', 'Herz'], ['hepat', 'Leber'], ['nephr', 'Niere'], ['gastr', 'Magen'], ['enter', 'Darm'], ['kol', 'Dickdarm'],
      ['pneum', 'Lunge'], ['pulmon', 'Lunge'], ['dermat', 'Haut'], ['derm', 'Haut'], ['oste', 'Knochen'], ['arthr', 'Gelenk'], ['myo', 'Muskel'],
      ['neur', 'Nerv'], ['enzephal', 'Gehirn'], ['zyt', 'Zelle'], ['hämat', 'Blut'], ['häm', 'Blut'], ['glyk', 'Zucker'],
      ['leuk', 'weiß'], ['erythr', 'rot'], ['thromb', 'Blutgerinnsel, Blutplättchen'], ['angi', 'Gefäß'], ['phleb', 'Vene'], ['arteri', 'Arterie'],
      ['zyst', 'Blase'], ['chol', 'Galle'], ['rhin', 'Nase'], ['ophthalm', 'Auge'], ['laryng', 'Kehlkopf'], ['pharyng', 'Rachen'],
      ['appendiz', 'Wurmfortsatz'], ['append', 'Wurmfortsatz'], ['tonsill', 'Mandeln'], ['mamm', 'Brust'], ['hyster', 'Gebärmutter'], ['spondyl', 'Wirbel'],
      ['elektr', 'elektrisch'], ['sono', 'Schall'], ['radi', 'Strahlen'], ['bronch', 'Bronchien'], ['tox', 'Gift'], ['onk', 'Geschwulst'],
      ['lymph', 'Lymphe'], ['ur', 'Harn'], ['spir', 'Atmung'], ['thyre', 'Schilddrüse'], ['pankreat', 'Bauchspeicheldrüse'], ['ven', 'Vene']],
    suf: [['itis', 'Entzündung'], ['ose', 'nicht entzündliche Erkrankung, Zustand'], ['om', 'Geschwulst, Schwellung'], ['ektomie', 'operative Entfernung'],
      ['tomie', 'Schnitt'], ['stomie', 'künstliche Öffnung'], ['skopie', 'Spiegelung'], ['skop', 'Gerät zum Betrachten'], ['graphie', 'Aufzeichnung, Darstellung'],
      ['gramm', 'Aufzeichnung (das Bild)'], ['grafie', 'Aufzeichnung, Darstellung'], ['metrie', 'Messung'], ['meter', 'Messgerät'], ['algie', 'Schmerz'], ['ämie', 'im Blut'], ['urie', 'im Harn'], ['penie', 'Mangel'],
      ['zyt', 'Zelle'], ['zyten', 'Zellen'], ['plastik', 'plastische Wiederherstellung'], ['logie', 'Lehre, Fachgebiet'], ['loge', 'Fachärztin/Facharzt'],
      ['login', 'Fachärztin'], ['pathie', 'Erkrankung'], ['kardie', 'Herzschlag'], ['pnoe', 'Atmung'], ['phagie', 'Schlucken'], ['tonie', 'Spannung, Druck'],
      ['sklerose', 'Verhärtung'], ['megalie', 'Vergrößerung'], ['rrhoe', 'Fluss'], ['lyse', 'Auflösung'], ['genese', 'Entstehung'], ['al', 'betreffend'],
      ['ale', 'betreffend'], ['alen', 'betreffend'], ['ales', 'betreffend'], ['ischen', 'betreffend'], ['ische', 'betreffend'], ['isch', 'betreffend'], ['ität', 'Eigenschaft'],
      ['ie', '(Zustand)']]
  };
  // Wörter, die zufällig zerlegbar wären, aber anders gebildet sind
  const MORPH_SKIP = new Set(['anatomie', 'diagnose', 'prognose', 'glukose', 'laktose', 'narkose', 'dosis', 'symptom', 'syndrom', 'hormone', 'hormon',
    'arterie', 'arterien', 'vene', 'venen', 'urin', 'kolon', 'zyste', 'zysten', 'gramm', 'ursache', 'urlaub', 'ural', 'normal', 'total', 'radial', 'neural',
    'oral', 'manual', 'material', 'personal', 'potenzial', 'spezial', 'zentral', 'kapital', 'signal', 'hospital', 'skala', 'tonie', 'aktuell', 'antibiotika', 'parameter', 'elektrisch', 'elektrische', 'elektrischen', 'elektrischer', 'elektrisches']);

  function decodeWord(word) {
    const w = word.toLowerCase();
    if (w.length < 6 || MORPH_SKIP.has(w)) return null;
    // Zerlegung: Vorsilben* Stamm/Stämme (+ Fugenvokal) Nachsilbe; mindestens ein Stamm oder eine Nachsilbe, mindestens 2 Teile
    const found = [];
    const go = (pos, parts, stage, link) => {
      if (found.length > 20) return;
      if (pos === w.length) {
        const meaningful = parts.filter((p) => p.d !== '(Zustand)');
        if (!link && meaningful.length >= 2 && parts.some((p) => p.k !== 'pre') && parts[parts.length - 1].k !== 'pre') found.push(parts.slice());
        return;
      }
      const rest = w.slice(pos);
      const tryList = (kind) => MORPH[kind].filter(([m]) => rest.startsWith(m));
      // höchstens eine Vorsilbe
      if (stage === 0 && !parts.length) tryList('pre').forEach(([m, d]) => go(pos + m.length, parts.concat({ m: m + '-', d, k: 'pre' }), 1, false));
      if (stage <= 1) {
        tryList('root').forEach(([m, d]) => {
          const p2 = parts.concat({ m, d, k: 'root' });
          go(pos + m.length, p2, 1, false);
          // Fugenvokal nach einem Stamm (Leuk-o-zyt, Chol-e-zyst)
          const v2 = w[pos + m.length];
          if (v2 && 'oiea'.includes(v2)) go(pos + m.length + 1, p2, 1, true);
        });
      }
      if (parts.length) {
        tryList('suf').forEach(([m, d]) => {
          const s = { m: '-' + m, d, k: 'suf' };
          if (pos + m.length === w.length) go(w.length, parts.concat(s), 2, false);
          // Beugungsendung nach der Nachsilbe (Leukozyten)
          ['n', 'en', 's', 'e'].forEach((end) => { if (rest === m + end) go(w.length, parts.concat(s), 2, false); });
        });
      }
    };
    go(0, [], 0, false);
    if (!found.length) return null;
    // bevorzugt: endet mit echter Nachsilbe, die möglichst lang ist
    const score = (ps) => { const l = ps[ps.length - 1]; return (l.k === 'suf' && l.d !== '(Zustand)' ? 100 : 0) + l.m.length - ps.length; };
    const p = found.sort((x, y) => score(y) - score(x))[0];
    return p.filter((x) => x.d !== '(Zustand)');
  }

  // Glossar: Begriffe ohne Vor-/Nachsilben, Varianten getrennt
  const TERM_GLOSS = (() => {
    const map = new Map();
    glossary.forEach((g) => {
      if (/^-|-$|-\//.test(g.term)) return;
      g.term.split(/\s*[\/,]\s*/).forEach((v) => {
        const t = v.trim();
        if (t.length >= 4 && !/\s/.test(t)) map.set(t.toLowerCase(), g);
      });
    });
    return map;
  })();

  function termInfo(word) {
    const lw = word.toLowerCase();
    const g = TERM_GLOSS.get(lw) || TERM_GLOSS.get(lw.replace(/(en|n|e|s)$/, ''));
    if (g) return { kind: 'gloss', g };
    const parts = decodeWord(word);
    if (parts) return { kind: 'morph', parts };
    return null;
  }

  let termPop = null;
  function closeTermPop() {
    if (!termPop) return;
    const btn = termPop._btn;
    termPop.remove(); termPop = null;
    if (btn) btn.setAttribute('aria-expanded', 'false');
  }
  function openTermPop(btn) {
    const same = termPop && termPop._btn === btn;
    closeTermPop();
    if (same) return;
    const info = termInfo(btn.dataset.term);
    if (!info) return;
    const word = btn.dataset.term;
    const body = info.kind === 'gloss'
      ? `<p>${esc(info.g.def)}</p><a class="small" href="#/glossar">Im Glossar ansehen</a>`
      : `<p class="gl-parts">${info.parts.map((p) => `<span class="gl-part ${p.k}"><strong>${esc(p.m)}</strong><small>${esc(p.d)}</small></span>`).join('<span class="gl-plus" aria-hidden="true">+</span>')}</p>
         <p class="muted small">Aus den Wortbausteinen zusammengesetzt – die genaue Bedeutung steht in der Lektion.</p>`;
    const pop = document.createElement('div');
    pop.className = 'gl-pop';
    pop.setAttribute('role', 'dialog');
    pop.setAttribute('aria-label', `Erklärung: ${word}`);
    pop.innerHTML = `<div class="gl-pop-head"><span><strong>${esc(word)}</strong>${info.kind === 'gloss' && info.g.term.toLowerCase() !== word.toLowerCase() ? ` <small class="muted">· Glossar: ${esc(info.g.term)}</small>` : ''}</span><button type="button" class="gl-x" aria-label="Schließen">${icon.x}</button></div>${body}`;
    document.body.append(pop);
    pop._btn = btn;
    termPop = pop;
    btn.setAttribute('aria-expanded', 'true');
    const r = btn.getBoundingClientRect();
    const pw = Math.min(340, window.innerWidth - 20);
    pop.style.width = pw + 'px';
    const left = Math.max(10, Math.min(window.scrollX + r.left + r.width / 2 - pw / 2, window.scrollX + window.innerWidth - pw - 10));
    pop.style.left = left + 'px';
    const below = r.bottom + 8 + pop.offsetHeight < window.innerHeight;
    pop.style.top = (below ? window.scrollY + r.bottom + 8 : window.scrollY + r.top - pop.offsetHeight - 8) + 'px';
    pop.querySelector('.gl-x').addEventListener('click', () => { closeTermPop(); btn.focus(); });
    pop.querySelector('.gl-x').focus({ preventScroll: true });
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('.gl-term');
    if (b) { e.preventDefault(); openTermPop(b); return; }
    if (termPop && !termPop.contains(e.target)) closeTermPop();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && termPop) { const b = termPop._btn; closeTermPop(); b && b.focus(); } });
  window.addEventListener('hashchange', closeTermPop);

  function markTerms(root) {
    if (S.termTap === false || !root) return 0;
    const seen = new Set();
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => (n.parentElement.closest('figure, a, button, h1, h2, h3, code, .gl-term, .kurz') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT)
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    let count = 0;
    const re = /[A-Za-zÄÖÜäöüß]{4,}/g;
    nodes.forEach((n) => {
      const txt = n.nodeValue;
      let m; let last = 0; const frag = document.createDocumentFragment(); let changed = false;
      re.lastIndex = 0;
      while ((m = re.exec(txt))) {
        const word = m[0];
        const info = termInfo(word);
        if (!info) continue;
        // jede Erklärung nur einmal pro Lektion markieren (akut/akute/akuten)
        const key = info.kind === 'gloss' ? 'g:' + info.g.term : word.toLowerCase();
        if (seen.has(key)) continue;
        seen.add(key);
        frag.append(txt.slice(last, m.index));
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'gl-term'; b.dataset.term = word; b.textContent = word;
        b.setAttribute('aria-expanded', 'false');
        b.setAttribute('aria-haspopup', 'dialog');
        frag.append(b);
        last = m.index + word.length; changed = true; count++;
      }
      if (changed) { frag.append(txt.slice(last)); n.replaceWith(frag); }
    });
    return count;
  }

  function termToggleHtml() {
    return `<button class="btn ghost term-toggle" id="term-toggle" type="button" aria-pressed="${S.termTap !== false}">${S.termTap !== false ? 'Fachwörter-Hilfe: an' : 'Fachwörter-Hilfe: aus'}</button>`;
  }

  // ---------------------------------------------------------------------------
  // Fehlersuchbilder: Fehler in gezeichneten Praxisszenen antippen
  // ---------------------------------------------------------------------------
  const SUCH = window.MFA_SUCHBILDER || [];
  function viewSuchHome() {
    render(`
      ${crumbs([['#/', 'Übersicht'], [null, 'Fehlersuchbilder']])}
      <h1>Fehlersuchbilder</h1>
      <p class="lead">Was stimmt hier nicht? Tippe in der Szene auf alles, was gegen Hygiene, Arbeitsschutz oder Datenschutz verstößt. Zu jedem Fehler erfährst du, welche Regel dahintersteht.</p>
      <div class="lq-grid">
        ${SUCH.map((sb) => {
          const st = (S.suche || {})[sb.id];
          return `<a class="lq-tile" href="#/suchbild/${sb.id}" style="--c:#b45309">
            <span class="lq-thumb sb-thumb">${sb.svg}</span>
            <span class="lq-meta"><strong>${esc(sb.title)}</strong><small class="muted">${esc(sb.topic)} · ${sb.errors.length} Fehler</small>
            ${st ? `<span class="pill ${st.best === sb.errors.length ? 'ok' : ''}">${st.best === sb.errors.length ? icon.check : ''}Bestes: ${st.best} von ${sb.errors.length}</span>` : ''}</span>
          </a>`;
        }).join('')}
      </div>
    `, 'suchbild');
  }

  function viewSuch(id) {
    const sb = SUCH.find((x) => x.id === id);
    if (!sb) return notFound();
    let found; let misses; let revealed; let t0; let hintAt;
    const reset = () => { found = []; misses = 0; revealed = false; t0 = Date.now(); hintAt = null; };
    reset();
    const n = sb.errors.length;
    const done = () => revealed || found.length === n;

    function draw() {
      render(`
        ${crumbs([['#/suchbild', 'Fehlersuchbilder'], [null, sb.title]])}
        <h1 class="sr-only">Fehlersuchbild ${esc(sb.title)}</h1>
        <div class="quiz-top"><span class="eyebrow">${esc(sb.topic)}</span><span class="muted" aria-live="polite">${found.length} von ${n} gefunden${misses ? ` · ${misses} daneben` : ''}</span></div>
        ${progressBar(pct(found.length, n), '#b45309')}
        <p class="muted sb-intro">${esc(sb.intro)}</p>
        <div class="sb-stage" id="sb-stage">${sb.svg}</div>
        ${done() ? resultHtml() : `
          <div class="quiz-actions">
            <button class="btn ghost" id="sb-hint" type="button">Tipp: Wo ungefähr?</button>
            <button class="btn ghost" id="sb-reveal" type="button">Auflösen</button>
          </div>`}
        <ol class="sb-list">
          ${sb.errors.map((e, i) => (found.includes(i) || revealed) ? `<li class="${found.includes(i) ? 'ok' : 'miss'}" value="${i + 1}">
            <strong>${esc(e.title)}</strong>${found.includes(i) ? '' : ' <em class="muted">– nicht gefunden</em>'}<p>${esc(e.expl)}</p></li>` : '').join('')}
        </ol>
      `, 'suchbild');
      decorate();
      if (done()) { $('#sb-again').addEventListener('click', () => { reset(); draw(); }); return; }
      $('#sb-hint').addEventListener('click', () => {
        const open = sb.errors.map((e, i) => i).filter((i) => !found.includes(i));
        hintAt = open[Math.floor(Math.random() * open.length)];
        draw();
      });
      $('#sb-reveal').addEventListener('click', () => { revealed = true; finish(); draw(); });
    }

    function resultHtml() {
      const sec = Math.round((Date.now() - t0) / 1000);
      return `<div class="feedback ${found.length === n ? 'ok' : 'bad'}" role="status">
        <strong>${found.length === n ? `Alle ${n} Fehler gefunden!` : `${found.length} von ${n} Fehlern gefunden.`}</strong>
        <p>${misses} Mal daneben getippt${found.length === n && !revealed ? ` · Zeit: ${Math.floor(sec / 60)}:${pad2(sec % 60)} Min` : ''}. Unten stehen alle Fehler mit Erklärung.</p>
      </div>
      <div class="hero-actions"><button class="btn primary" id="sb-again" type="button">Noch einmal</button><a class="btn" href="#/suchbild">Anderes Bild</a><a class="btn ghost" href="#/lf/${sb.lf}">Zum Lernfeld</a></div>`;
    }

    function finish() {
      S.suche = S.suche || {};
      const prev = S.suche[id] || { best: 0, rounds: 0 };
      S.suche[id] = { best: Math.max(prev.best, found.length), last: found.length, rounds: prev.rounds + 1, at: Date.now() };
      logAct('suche', sb.topic || sb.title, sb.lf);
      touchStreak(); save();
    }

    function decorate() {
      const svg = $('#sb-stage svg');
      const NS = 'http://www.w3.org/2000/svg';
      const g = document.createElementNS(NS, 'g');
      sb.errors.forEach((e, i) => {
        const isFound = found.includes(i);
        if (!isFound && !revealed && hintAt !== i) return;
        const c = document.createElementNS(NS, 'circle');
        Object.entries({ cx: e.x, cy: e.y, r: hintAt === i && !isFound && !revealed ? e.r + 45 : e.r + 4 }).forEach(([k, v]) => c.setAttribute(k, v));
        c.setAttribute('class', isFound ? 'sb-mark ok' : revealed ? 'sb-mark miss' : 'sb-mark hint');
        g.append(c);
        if (isFound || revealed) {
          const b = document.createElementNS(NS, 'g');
          b.setAttribute('class', `sb-num ${isFound ? 'ok' : 'miss'}`);
          const bc = document.createElementNS(NS, 'circle');
          Object.entries({ cx: e.x + e.r * 0.72, cy: e.y - e.r * 0.72, r: 11 }).forEach(([k, v]) => bc.setAttribute(k, v));
          const bt = document.createElementNS(NS, 'text');
          Object.entries({ x: e.x + e.r * 0.72, y: e.y - e.r * 0.72 + 4, 'text-anchor': 'middle' }).forEach(([k, v]) => bt.setAttribute(k, v));
          bt.textContent = i + 1;
          b.append(bc, bt);
          g.append(b);
        }
      });
      svg.append(g);
      if (done()) return;
      svg.classList.add('sb-play');
      svg.addEventListener('click', (ev) => {
        const pt = svg.createSVGPoint(); pt.x = ev.clientX; pt.y = ev.clientY;
        const p = pt.matrixTransform(svg.getScreenCTM().inverse());
        // nächstgelegenen noch offenen Fehler im Trefferkreis suchen (etwas Toleranz für Finger)
        let hit = -1; let bestD = Infinity;
        sb.errors.forEach((e, i) => {
          const d = Math.hypot(p.x - e.x, p.y - e.y);
          if (d <= e.r + 10 && d < bestD) { bestD = d; hit = i; }
        });
        if (hit >= 0 && !found.includes(hit)) {
          found.push(hit); hintAt = hintAt === hit ? null : hintAt;
          if (found.length === n) finish();
          draw();
          toast(`Gefunden: ${sb.errors[hit].title}`);
        } else if (hit < 0) {
          misses++;
          const m = document.createElementNS(NS, 'g');
          m.setAttribute('class', 'sb-missmark');
          m.innerHTML = `<line x1="${p.x - 8}" y1="${p.y - 8}" x2="${p.x + 8}" y2="${p.y + 8}"/><line x1="${p.x + 8}" y1="${p.y - 8}" x2="${p.x - 8}" y2="${p.y + 8}"/>`;
          svg.append(m);
          setTimeout(() => m.remove(), 700);
          $('.quiz-top .muted').textContent = `${found.length} von ${n} gefunden · ${misses} daneben`;
        }
      });
    }

    draw();
  }

  // ---------------------------------------------------------------------------
  // Formular-Trainer: Übungsformulare nach einem Fall ausfüllen
  // ---------------------------------------------------------------------------
  const FORMS = (window.MFA_FORMULARE || { forms: {}, cases: [] });
  const formOk = (want, got) => (Array.isArray(want) ? want.includes(got) : want === got);

  function viewFormHome() {
    render(`
      ${crumbs([['#/', 'Übersicht'], [null, 'Formular-Trainer']])}
      <h1>Formular-Trainer</h1>
      <p class="lead">Lies den Fall und fülle das Übungsformular so aus, wie es in der Praxis richtig wäre. Die Formulare sind an die echten Vordrucke angelehnt und auf die prüfungsrelevanten Felder reduziert.</p>
      ${Object.entries(FORMS.forms).map(([fk, f]) => `
        <section class="panel form-group">
          <h2>${esc(f.title)} <small class="muted">angelehnt an ${esc(f.muster)}</small></h2>
          <ul class="form-cases">
            ${FORMS.cases.filter((c) => c.form === fk).map((c) => {
              const st = (S.formular || {})[c.id];
              return `<li><a href="#/formulare/${c.id}">${esc(c.title)}</a>${st ? ` <span class="pill ${st.best === 100 ? 'ok' : ''}">${st.best === 100 ? icon.check : ''}${st.best} %</span>` : ''}</li>`;
            }).join('')}
          </ul>
        </section>`).join('')}
    `, 'formulare');
  }

  function viewForm(id) {
    const ci = FORMS.cases.findIndex((c) => c.id === id);
    const c = FORMS.cases[ci];
    if (!c) return notFound();
    const f = FORMS.forms[c.form];
    let vals; let checked;
    const reset = () => { vals = {}; f.fields.forEach((fd) => { vals[fd.k] = fd.type === 'check' ? false : null; }); checked = false; };
    reset();
    const next = FORMS.cases[ci + 1];

    function fieldHtml(fd) {
      const want = c.values[fd.k];
      const ok = checked && formOk(want, vals[fd.k]);
      const cls = checked ? (ok ? 'ok' : 'bad') : '';
      const sol = checked && !ok ? `<span class="form-sol">${icon.check} Richtig: ${fd.type === 'check' ? (want ? 'ankreuzen' : 'nicht ankreuzen') : esc([].concat(want)[0])}</span>` : '';
      if (fd.type === 'check') {
        return `<label class="form-field form-check ${cls}"><input type="checkbox" data-f="${fd.k}" ${vals[fd.k] ? 'checked' : ''} ${checked ? 'disabled' : ''}><span class="form-box" aria-hidden="true"></span><span>${esc(fd.label)}</span>${sol}</label>`;
      }
      if (fd.type === 'date') {
        return `<label class="form-field form-date ${cls}"><span class="form-label">${esc(fd.label)}</span>
          <select data-f="${fd.k}" ${checked ? 'disabled' : ''}><option value="">– Datum wählen –</option>${f.dates.map((d) => `<option ${vals[fd.k] === d ? 'selected' : ''}>${esc(d)}</option>`).join('')}</select>${sol}</label>`;
      }
      return `<fieldset class="form-field form-choice ${cls}"><legend class="form-label">${esc(fd.label)}</legend>
        <div class="form-opts">${fd.options.map((o) => `<label class="form-opt"><input type="radio" name="f-${fd.k}" data-f="${fd.k}" value="${esc(o)}" ${vals[fd.k] === o ? 'checked' : ''} ${checked ? 'disabled' : ''}><span>${esc(o)}</span></label>`).join('')}</div>${sol}</fieldset>`;
    }

    function draw() {
      const right = f.fields.filter((fd) => formOk(c.values[fd.k], vals[fd.k])).length;
      const open = f.fields.filter((fd) => fd.type !== 'check' && vals[fd.k] === null).length;
      render(`
        ${crumbs([['#/formulare', 'Formular-Trainer'], [null, c.title]])}
        <h1>${esc(c.title)}</h1>
        <section class="panel form-case"><span class="eyebrow">Fall</span><p>${esc(c.text)}</p></section>
        <section class="form-sheet form-${c.form}" aria-label="Übungsformular ${esc(f.title)}">
          <div class="form-head"><strong>${esc(f.title)}</strong><span>Übungsformular · angelehnt an ${esc(f.muster)}</span></div>
          <div class="form-patient"><span>Name, Vorname des Versicherten</span><span>Kostenträger / Versichertennr.</span><span>Datum</span></div>
          <div class="form-body">${f.fields.map(fieldHtml).join('')}</div>
        </section>
        ${checked ? `
          <div class="feedback ${right === f.fields.length ? 'ok' : 'bad'}" role="status">
            <strong>${right} von ${f.fields.length} Feldern richtig.</strong>
            <ul class="form-expl">${Object.entries(c.expl).map(([k, t]) => `<li><strong>${esc(f.fields.find((fd) => fd.k === k)?.label || k)}:</strong> ${esc(t)}</li>`).join('')}</ul>
          </div>
          <div class="hero-actions"><button class="btn" id="form-again" type="button">Noch einmal</button>${next ? `<a class="btn primary" href="#/formulare/${next.id}">Nächster Fall${icon.arrowR}</a>` : '<a class="btn primary" href="#/formulare">Zur Übersicht</a>'}</div>`
        : `<div class="quiz-actions"><span class="muted small">${open ? `Noch ${open} Feld${open === 1 ? '' : 'er'} offen` : 'Alles ausgefüllt'}</span><button class="btn primary" id="form-check" type="button" ${open ? 'disabled' : ''}>Prüfen</button></div>`}
      `, 'formulare');
      if (checked) { $('#form-again').addEventListener('click', () => { reset(); draw(); }); return; }
      $$('[data-f]', view).forEach((el) => el.addEventListener('change', () => {
        const k = el.dataset.f;
        vals[k] = el.type === 'checkbox' ? el.checked : el.value || null;
        const focusSel = el.type === 'radio' ? `[name="f-${k}"][value="${CSS.escape(el.value)}"]` : `[data-f="${k}"]`;
        draw();
        $(focusSel)?.focus();
      }));
      $('#form-check').addEventListener('click', () => {
        checked = true;
        const score = pct(f.fields.filter((fd) => formOk(c.values[fd.k], vals[fd.k])).length, f.fields.length);
        S.formular = S.formular || {};
        const prev = S.formular[id] || { best: 0, rounds: 0 };
        S.formular[id] = { best: Math.max(prev.best, score), last: score, rounds: prev.rounds + 1, at: Date.now() };
        logAct('formular', c.title);
        touchStreak(); save();
        draw();
      });
    }
    draw();
  }

  // ---------------------------------------------------------------------------
  // Telefon-Simulator: Anrufer spricht (Vorlesestimme), du wählst die Antwort
  // ---------------------------------------------------------------------------
  const TEL = window.MFA_TELEFON || [];
  const phoneIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>';
  const telVoiceOn = () => canSpeak && S.telVoice !== false;
  function telSay(text, kind) {
    if (!telVoiceOn()) return;
    speakText(text, kind === 'm' ? { pitch: 0.8, rate: 1, prefer: /(Stefan|Markus|Conrad|Hans|male|Mann)/i } : { pitch: 1.1, rate: 1, prefer: /(Anna|Katja|Hedda|Petra|Marlene|female|Frau)/i });
  }

  function viewTelHome() {
    render(`
      ${crumbs([['#/', 'Übersicht'], [null, 'Telefon-Training']])}
      <h1>Telefon-Training</h1>
      <p class="lead">Das Telefon klingelt – und die Anruferin spricht wirklich. Du wählst, was du antwortest, und bekommst nach jedem Satz eine Rückmeldung: Notfall erkennen, richtig identifizieren, Schweigepflicht, freundlich bleiben.</p>
      ${canSpeak ? `<label class="voice-toggle"><input type="checkbox" id="tel-voice" ${telVoiceOn() ? 'checked' : ''}> Anrufer vorlesen lassen</label>
        <p class="muted small">${voiceIsLocal() ? 'Die Stimme läuft direkt auf deinem Gerät.' : 'Hinweis: Dein Browser nutzt eine Online-Stimme – der vorgelesene Text wird dafür an den Anbieter (z. B. Google) übertragen. Du kannst das Vorlesen ausschalten.'}</p>` : '<p class="muted small">Dein Browser kann nicht vorlesen – die Sätze erscheinen als Text.</p>'}
      <div class="tel-grid">
        ${TEL.map((c) => {
          const st = (S.tel || {})[c.id];
          return `<a class="tel-card" href="#/telefon/${c.id}">
            <span class="tel-ic ${c.prio === 'Notfall' ? 'alarm' : ''}">${phoneIcon}</span>
            <span><strong>${esc(c.title)}</strong><small class="muted">${esc(c.caller)} · ${c.steps.length} Gesprächsschritte</small>
            ${st ? `<span class="pill ${st.best === c.steps.length ? 'ok' : ''}">Bestes: ${st.best} von ${c.steps.length}</span>` : ''}</span>
          </a>`;
        }).join('')}
      </div>
    `, 'telefon');
    $('#tel-voice')?.addEventListener('change', (e) => { S.telVoice = e.target.checked; save(); });
  }

  function viewTel(id) {
    const ci = TEL.findIndex((c) => c.id === id);
    const c = TEL[ci];
    if (!c) return notFound();
    let step; let log; let answered;
    const reset = () => { step = -1; log = []; answered = false; };
    reset();

    function ringing() {
      render(`
        ${crumbs([['#/telefon', 'Telefon-Training'], [null, c.title]])}
        <h1 class="sr-only">Anruf: ${esc(c.title)}</h1>
        <section class="tel-ring panel">
          <span class="tel-ic big ring">${phoneIcon}</span>
          <p class="tel-incoming">Eingehender Anruf</p>
          <p class="muted">Praxis Dr. Berg · ${new Date().getHours() < 12 ? 'Vormittagssprechstunde' : 'Nachmittagssprechstunde'}</p>
          <button class="btn primary" id="tel-accept" type="button">${phoneIcon}Annehmen</button>
        </section>
      `, 'telefon');
      $('#tel-accept').addEventListener('click', () => { step = 0; answered = false; talk(); });
      $('#tel-accept').focus();
    }

    function bubbles() {
      return log.map((l) => `
        <div class="tel-msg them"><span class="tel-who">${esc(c.caller)}</span>${esc(l.say)}</div>
        <div class="tel-msg me ${l.ok ? 'ok' : 'bad'}"><span class="tel-who">Du</span>${esc(l.t)}</div>
        <p class="tel-fb ${l.ok ? 'ok' : 'bad'}">${l.ok ? icon.check : icon.x}<span>${esc(l.fb)}</span></p>`).join('');
    }

    function talk() {
      const s = c.steps[step];
      const opts = shuffle(s.options.map((o, i) => ({ ...o, i })));
      render(`
        ${crumbs([['#/telefon', 'Telefon-Training'], [null, c.title]])}
        <h1 class="sr-only">Anruf: ${esc(c.title)}</h1>
        <div class="quiz-top"><span class="eyebrow tel-live">${phoneIcon}Im Gespräch mit ${esc(c.caller)}</span><span class="muted">Schritt ${step + 1} von ${c.steps.length}</span></div>
        <section class="tel-chat" aria-live="polite">
          ${bubbles()}
          <div class="tel-msg them current"><span class="tel-who">${esc(c.caller)}</span>${esc(s.say)}
            ${canSpeak ? `<button class="read-q tel-replay" id="tel-replay" type="button" aria-label="Noch einmal vorlesen">${speakerIcon}</button>` : ''}</div>
        </section>
        <p class="muted small">Was antwortest du?</p>
        <div class="options">
          ${opts.map((o, k) => `<button class="option" type="button" data-o="${o.i}"><span class="key">${'ABC'[k]}</span><span>${esc(o.t)}</span></button>`).join('')}
        </div>
      `, 'telefon');
      telSay(s.say, c.voice);
      $('#tel-replay')?.addEventListener('click', () => speakText(s.say, c.voice === 'm' ? { pitch: 0.8 } : { pitch: 1.1 }));
      $$('[data-o]', view).forEach((b) => b.addEventListener('click', () => {
        const o = s.options[+b.dataset.o];
        log.push({ say: s.say, t: o.t, ok: !!o.ok, fb: o.fb });
        stopVoice();
        if (step < c.steps.length - 1) { step++; talk(); $('.tel-chat .current')?.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
        else end();
      }));
    }

    function end() {
      const right = log.filter((l) => l.ok).length;
      S.tel = S.tel || {};
      const prev = S.tel[id] || { best: 0, rounds: 0 };
      S.tel[id] = { best: Math.max(prev.best, right), last: right, rounds: prev.rounds + 1, at: Date.now() };
      logAct('tel', c.title);
      touchStreak(); save();
      const next = TEL[ci + 1];
      render(`
        ${crumbs([['#/telefon', 'Telefon-Training'], [null, c.title]])}
        <h1>Gespräch beendet</h1>
        <div class="feedback ${right === c.steps.length ? 'ok' : 'bad'}" role="status">
          <strong>${right} von ${c.steps.length} Antworten optimal.</strong>
          <p>${right === c.steps.length ? 'Professionell geführt!' : 'Lies dir die Rückmeldungen unten noch einmal durch und versuch es erneut.'}</p>
        </div>
        <div class="hero-actions"><button class="btn" id="tel-again" type="button">Noch einmal</button>${next ? `<a class="btn primary" href="#/telefon/${next.id}">Nächster Anruf${icon.arrowR}</a>` : '<a class="btn primary" href="#/telefon">Alle Anrufe</a>'}</div>
        <h2 class="section-title">Gesprächsverlauf</h2>
        <section class="tel-chat">${bubbles()}</section>
      `, 'telefon');
      $('#tel-again').addEventListener('click', () => { reset(); ringing(); });
    }

    ringing();
  }

  // ---------------------------------------------------------------------------
  // Klassen-Link: Lehrkraft erstellt einen Test als Link, Lernende schicken
  // einen Ergebniscode zurück, die Lehrkraft wertet alle Codes gemeinsam aus.
  // Alles steckt in Links und Codes – kein Server, keine Anmeldung.
  // ---------------------------------------------------------------------------
  const KL_PREFIX = 'K1.';
  const klEncode = (o) => b64u.enc(JSON.stringify(o));
  function klDecodeTest(code) {
    try {
      const d = JSON.parse(b64u.dec(code));
      if (d.v !== 1 || !d.id || !Array.isArray(d.q)) return null;
      d.qs = d.q.map((x) => qById.get(x)).filter((q) => q && !q.type);
      return d.qs.length === d.q.length && d.qs.length >= 3 ? d : null;
    } catch (e) { return null; }
  }
  function klDecodeResults(text) {
    const out = [];
    (text.match(/K1\.[A-Za-z0-9_-]+/g) || []).forEach((c) => {
      try {
        const r = JSON.parse(b64u.dec(c.slice(KL_PREFIX.length)));
        if (r && r.i && typeof r.r === 'string') out.push(r);
      } catch (e) { /* ungültigen Code überspringen */ }
    });
    return out;
  }
  const klLink = (t) => `${location.origin}${location.pathname}#/klasse/test/${klEncode({ v: 1, id: t.id, t: t.t, q: t.q, m: t.m })}`;

  function viewKlasse(tab) {
    tab = tab || 'neu';
    const tests = S.klassen || [];
    render(`
      ${crumbs([['#/', 'Übersicht'], [null, 'Für Lehrkräfte']])}
      <h1>Klassen-Link für Lehrkräfte</h1>
      <p class="lead">Stellen Sie einen Test zusammen und teilen Sie den Link mit der Klasse. Die Lernenden bekommen am Ende einen Ergebniscode, den sie Ihnen schicken. Fügen Sie alle Codes ein – Sie sehen sofort, welche Fragen und Lernfelder die Klasse schon beherrscht.</p>
      <div class="kl-tabs" role="tablist">
        <a role="tab" href="#/klasse" aria-selected="${tab === 'neu'}" class="${tab === 'neu' ? 'on' : ''}">Test erstellen</a>
        <a role="tab" href="#/klasse/auswertung" aria-selected="${tab === 'auswertung'}" class="${tab === 'auswertung' ? 'on' : ''}">Auswerten${tests.length ? ` (${tests.length})` : ''}</a>
      </div>
      ${tab === 'neu' ? `
        <section class="panel kl-form">
          <label>Titel des Tests <input id="kl-title" type="text" maxlength="60" placeholder="z. B. MFA 10b – Herz-Kreislauf"></label>
          <fieldset class="kl-lfs"><legend>Lernfelder</legend>
            ${LF.map((lf) => `<label class="kl-lf"><input type="checkbox" value="${lf.id}"> <span>LF ${lf.nr}: ${esc(lf.short || lf.title)}</span></label>`).join('')}
          </fieldset>
          <div class="kl-row">
            <label>Anzahl Fragen <select id="kl-n"><option>10</option><option selected>15</option><option>20</option><option>30</option></select></label>
            <label>Modus <select id="kl-m"><option value="exam">Test – Lösungen erst am Ende</option><option value="practice">Übung – Rückmeldung nach jeder Frage</option></select></label>
          </div>
          <button class="btn primary" id="kl-make" type="button">Link erstellen</button>
          <div id="kl-out"></div>
          <p class="muted small">Datenschutz: Es gibt keinen Server. Der Test steckt im Link, die Ergebnisse in den Codes, die die Lernenden Ihnen selbst schicken. Die Auswertung bleibt auf diesem Gerät.</p>
        </section>` : klEvalHtml(tests)}
    `, 'klasse');
    if (tab === 'neu') bindKlMake(); else bindKlEval(tests);
  }

  function bindKlMake() {
    $('#kl-make').addEventListener('click', () => {
      const lfs = $$('.kl-lf input:checked', view).map((i) => i.value);
      if (!lfs.length) { toast('Bitte mindestens ein Lernfeld wählen.'); return; }
      const pool = shuffle(duelPool().filter((q) => lfs.some((lf) => q.id.startsWith(lf + '-'))));
      const n = Math.min(+$('#kl-n').value, pool.length);
      const t = {
        id: Math.random().toString(36).slice(2, 8),
        t: ($('#kl-title').value || '').trim().slice(0, 60) || `Test vom ${new Date().toLocaleDateString('de-DE')}`,
        q: pool.slice(0, n).map((q) => q.id), m: $('#kl-m').value, at: Date.now()
      };
      S.klassen = (S.klassen || []).concat(t).slice(-30); save();
      $('#kl-out').innerHTML = `<div class="duel-share">
        <h2>Link für „${esc(t.t)}“</h2>
        <p>${n} Fragen · ${t.m === 'exam' ? 'Testmodus' : 'Übungsmodus'}. Teilen Sie diesen Link mit der Klasse (z. B. über die Lernplattform):</p>
        <div class="duel-link"><input id="duel-url" type="text" readonly value="${esc(klLink(t))}" aria-label="Test-Link"><button class="btn primary" id="duel-copy" type="button">Link teilen</button></div>
        <p class="muted small">Der Test ist auf diesem Gerät gespeichert – unter „Auswerten“ fügen Sie später die Ergebniscodes ein.</p>
      </div>`;
      bindShare('Test für die Klasse:');
    });
  }

  function klEvalHtml(tests) {
    if (!tests.length) return `<section class="panel"><p>Noch kein Test auf diesem Gerät erstellt. Sie können auch den Link eines Tests einfügen, der auf einem anderen Gerät erstellt wurde:</p>
      <label class="kl-paste">Test-Link <input id="kl-testlink" type="text" placeholder="https://…#/klasse/test/…"></label><button class="btn" id="kl-import" type="button">Test übernehmen</button></section>`;
    return `<section class="panel kl-form">
      <label>Test <select id="kl-test">${tests.slice().reverse().map((t) => `<option value="${t.id}">${esc(t.t)} · ${new Date(t.at).toLocaleDateString('de-DE')} · ${t.q.length} Fragen</option>`).join('')}</select></label>
      <label>Ergebniscodes der Lernenden <small class="muted">(beliebig viele, einfach alles einfügen)</small>
        <textarea id="kl-codes" rows="6" placeholder="K1.eyJ…"></textarea></label>
      <div class="kl-row"><button class="btn primary" id="kl-eval" type="button">Auswerten</button>
        <label class="kl-paste">oder Test-Link von einem anderen Gerät <input id="kl-testlink" type="text" placeholder="https://…#/klasse/test/…"></label><button class="btn ghost" id="kl-import" type="button">Übernehmen</button></div>
      <div id="kl-result"></div>
    </section>`;
  }

  function bindKlEval(tests) {
    $('#kl-import')?.addEventListener('click', () => {
      const m = ($('#kl-testlink').value || '').match(/#\/klasse\/test\/([\w-]+)/);
      const d = m && klDecodeTest(m[1]);
      if (!d) { toast('Das ist kein gültiger Test-Link.'); return; }
      if (!(S.klassen || []).some((t) => t.id === d.id)) { S.klassen = (S.klassen || []).concat({ id: d.id, t: d.t, q: d.q, m: d.m, at: Date.now() }); save(); }
      viewKlasse('auswertung');
      toast('Test übernommen.');
    });
    $('#kl-eval')?.addEventListener('click', () => {
      const t = tests.find((x) => x.id === $('#kl-test').value);
      const all = klDecodeResults($('#kl-codes').value);
      const mine = all.filter((r) => r.i === t.id && r.r.length === t.q.length);
      // gleiche Person mehrfach: letzter Code zählt
      const byName = new Map(); mine.forEach((r) => byName.set((r.n || '?').toLowerCase(), r));
      const res = [...byName.values()];
      const other = all.length - mine.length;
      if (!res.length) { $('#kl-result').innerHTML = `<p class="feedback bad">Keine passenden Codes für diesen Test gefunden${other ? ` (${other} Code(s) gehören zu einem anderen Test)` : ''}.</p>`; return; }
      const pts = (r) => [...r.r].filter((c) => c === '1').length;
      const n = t.q.length;
      const avg = Math.round(res.reduce((a, r) => a + pts(r), 0) / res.length / n * 100);
      const perQ = t.q.map((id, i) => ({ q: qById.get(id), rate: Math.round(res.filter((r) => r.r[i] === '1').length / res.length * 100) }));
      const lfs = {};
      perQ.forEach((x) => { const lf = x.q.id.split('-')[0]; (lfs[lf] = lfs[lf] || []).push(x.rate); });
      const csv = ['Name;Punkte;Prozent;' + t.q.map((_, i) => `F${i + 1}`).join(';')]
        .concat(res.map((r) => `${(r.n || '').replace(/;/g, ',')};${pts(r)};${pct(pts(r), n)};${[...r.r].join(';')}`)).join('\n');
      $('#kl-result').innerHTML = `
        <div class="kl-sum"><span><strong>${res.length}</strong> Ergebnisse</span><span><strong>${avg} %</strong> im Schnitt</span><span><strong>${res.filter((r) => pct(pts(r), n) >= 50).length}</strong> mit mindestens 50 %</span></div>
        ${other ? `<p class="muted small">${other} Code(s) gehörten nicht zu diesem Test und wurden ignoriert.</p>` : ''}
        <h3>Lernende</h3>
        <div class="table-wrap"><table class="kl-table"><thead><tr><th>Name</th><th>Punkte</th><th>%</th><th>Zeit</th></tr></thead><tbody>
          ${res.sort((a, b) => pts(b) - pts(a)).map((r) => `<tr><td>${esc(r.n || '–')}</td><td>${pts(r)} / ${n}</td><td>${progressBar(pct(pts(r), n), rateColor(pct(pts(r), n)))}</td><td>${Math.floor((r.s || 0) / 60)}:${pad2((r.s || 0) % 60)}</td></tr>`).join('')}
        </tbody></table></div>
        <h3>Nach Lernfeldern</h3>
        <ul class="ready-list">${Object.entries(lfs).map(([lf, rates]) => { const v = Math.round(rates.reduce((a, b) => a + b, 0) / rates.length); const L = lfById.get(lf); return `<li><span class="ready-name">LF ${L.nr} <small class="muted">${esc(L.short || '')}</small></span><span class="ready-bar">${progressBar(v, rateColor(v))}</span><span class="ready-score">${v} %</span><small class="muted ready-cov">${rates.length} Frage${rates.length === 1 ? '' : 'n'}</small></li>`; }).join('')}</ul>
        <h3>Diese Fragen sollten Sie besprechen</h3>
        <ol class="kl-qs">${perQ.map((x, i) => ({ ...x, i })).sort((a, b) => a.rate - b.rate).slice(0, 5).map((x) => `<li><strong>${x.rate} % richtig</strong> – F${x.i + 1}: ${esc(x.q.q)}<br><small class="muted">Richtig: ${esc(x.q.correct.map((c) => x.q.options[c]).join(' / '))}</small></li>`).join('')}</ol>
        <button class="btn" id="kl-csv" type="button">Als Tabelle (CSV) herunterladen</button>`;
      $('#kl-csv').addEventListener('click', () => {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8' }));
        a.download = `${t.t.replace(/[^\wäöüÄÖÜß -]/g, '').trim() || 'Test'}.csv`;
        a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      });
    });
  }

  function viewKlasseTest(code) {
    const d = klDecodeTest(code);
    if (!d) {
      render(`${crumbs([['#/', 'Übersicht'], [null, 'Klassen-Test']])}<section class="panel"><h1>Dieser Test-Link funktioniert nicht</h1><p>Der Link ist unvollständig oder stammt aus einer älteren Version. Bitte frage deine Lehrkraft nach einem neuen Link.</p></section>`, 'klasse');
      return;
    }
    render(`
      ${crumbs([['#/', 'Übersicht'], [null, 'Klassen-Test']])}
      <section class="panel duel-invite">
        <span class="eyebrow">Test deiner Lehrkraft</span>
        <h1>${esc(d.t)}</h1>
        <p class="lead">${d.q.length} Fragen · ${d.m === 'exam' ? 'Die Lösungen siehst du am Ende.' : 'Nach jeder Frage siehst du die Lösung.'} Danach bekommst du einen Ergebniscode, den du deiner Lehrkraft schickst.</p>
        <label class="duel-name">Dein Name <small class="muted">(so, wie deine Lehrkraft dich kennt)</small>
          <input id="kl-name" type="text" maxlength="40" autocomplete="name" value="${esc(S.klName || '')}"></label>
        <button class="btn primary" id="kl-start" type="button">Test starten</button>
      </section>
    `, 'klasse');
    $('#kl-start').addEventListener('click', () => {
      const name = ($('#kl-name').value || '').trim().slice(0, 40);
      if (!name) { toast('Bitte gib deinen Namen ein.'); $('#kl-name').focus(); return; }
      S.klName = name; save();
      let codeOut = '';
      runQuiz({
        title: d.t, questions: d.qs, mode: d.m === 'exam' ? 'exam' : 'practice', back: '#/',
        crumbItems: [['#/', 'Übersicht'], [null, d.t]], navKey: 'klasse',
        restart: () => viewKlasseTest(code),
        onFinish: ({ perItem, seconds }) => { codeOut = KL_PREFIX + klEncode({ i: d.id, n: name, r: perItem.map((x) => (x ? '1' : '0')).join(''), s: seconds }); },
        resultNote: () => {
          queueMicrotask(() => bindShare('Mein Ergebniscode:'));
          return `<section class="panel duel-share">
            <h2>Dein Ergebniscode</h2>
            <p>Schick diesen Code an deine Lehrkraft (z. B. über die Lernplattform oder per Mail):</p>
            <div class="duel-link"><input id="duel-url" type="text" readonly value="${esc(codeOut)}" aria-label="Ergebniscode"><button class="btn primary" id="duel-copy" type="button">Code teilen</button></div>
            <p class="muted small">Der Code enthält deinen Namen, welche Fragen du richtig hattest und deine Zeit – sonst nichts.</p>
          </section>`;
        }
      });
    });
  }

  // ---------------------------------------------------------------------------
  // Hörmodus: Lektionen und Kurzquiz-Fragen vorlesen, Antwort per Antippen,
  // automatisch nach Bedenkzeit oder per Sprachbefehl („A“, „B“, „weiter“)
  // ---------------------------------------------------------------------------
  const ABBR = [[/mg\/dl/gi, 'Milligramm pro Deziliter'], [/mmol\/l/gi, 'Millimol pro Liter'], [/\/min\b/g, ' pro Minute'], [/und\/oder/g, 'und oder'], [/\bv\. ?a\./g, 'vor allem'], [/\bi\. ?v\./g, 'intravenös'], [/\bi\. ?m\./g, 'intramuskulär'], [/\bs\. ?c\./g, 'subkutan'], [/\bi\. ?c\./g, 'intrakutan'], [/\bi\. ?a\./g, 'intraartikulär'],
    [/≥/g, ' mindestens '], [/≤/g, ' höchstens '], [/</g, ' unter '], [/>/g, ' über '], [/×/g, ' mal '], [/÷/g, ' geteilt durch '], [/\s=\s/g, ' entspricht '], [/\s\+\s/g, ' plus '], [/\+(\d)/g, 'plus $1'], [/(\d)\+(\d)/g, '$1 plus $2'], [/(\d) ?min\b\.?/gi, '$1 Minuten'], [/(\d) ?Std\./g, '$1 Stunden'], [/\bz\. ?B\./g, 'zum Beispiel'], [/\bd\. ?h\./g, 'das heißt'], [/\bu\. ?a\./g, 'unter anderem'], [/\bggf\./g, 'gegebenenfalls'],
    [/\bbzw\./g, 'beziehungsweise'], [/\bca\./g, 'circa'], [/\busw\./g, 'und so weiter'], [/\bevtl\./g, 'eventuell'], [/\binkl\./g, 'inklusive'],
    [/\bmind\./g, 'mindestens'], [/\bmax\./g, 'maximal'], [/\bNr\./g, 'Nummer'], [/\bAbs\./g, 'Absatz'], [/\bvgl\./g, 'vergleiche'], [/\bs\. ?u\./g, 'siehe unten'],
    [/\bi\. ?d\. ?R\./g, 'in der Regel'], [/\bo\. ?Ä\./g, 'oder Ähnliches'], [/§§/g, 'Paragrafen'], [/§/g, 'Paragraf'], [/(\d) ?°C/g, '$1 Grad Celsius'],
    [/(\d) ?%/g, '$1 Prozent'], [/(\d) ?mmHg/g, '$1 Millimeter Quecksilbersäule'], [/(\d) ?ml\b/g, '$1 Milliliter'], [/(\d) ?mg\b/g, '$1 Milligramm'],
    [/(\d) ?kg\b/g, '$1 Kilogramm'], [/(\d) ?cm\b/g, '$1 Zentimeter'], [/(\d) ?min\b/gi, '$1 Minuten'], [/(\d) ?[–-] ?(\d)/g, '$1 bis $2'], [/→/g, ', weiter zu '], [/–/g, ', '], [/\//g, ' oder ']];
  const speakable = (t) => ABBR.reduce((s, [re, r]) => s.replace(re, r), t).replace(/\s+/g, ' ').replace(/ ,/g, ',').replace(/\.,/g, '.').trim();
  function lessonSentences(html) {
    const doc = new DOMParser().parseFromString(`<div>${html}</div>`, 'text/html');
    const out = [];
    doc.querySelectorAll('h2, h3, h4, p, li, tr, figcaption, dt, dd').forEach((el) => {
      if (el.closest('li, tr') && el.closest('li, tr') !== el) return; // verschachtelt: nur äußeres Element
      if (el.tagName === 'P' && el.closest('li, td, th')) return;
      let t = el.tagName === 'TR' ? [...el.children].map((c) => c.textContent.trim()).filter((c) => c && !/^[=+×÷→–-]$/.test(c)).map((c, k) => (k ? ', ' : '') + c).join('').replace(/^([^,]+), /, '$1: ') : el.textContent;
      t = t.replace(/\s+/g, ' ').trim();
      if (!t) return;
      const head = /^H\d$/.test(el.tagName);
      // in Sätze teilen, ohne an Abkürzungen zu trennen
      const parts = head ? [t] : speakable(t).split(/(?<=[.!?:])\s+(?=[A-ZÄÖÜ0-9„])/);
      parts.forEach((p) => p.trim() && out.push({ show: head ? t : p.trim(), say: head ? speakable(t) : p.trim(), head }));
    });
    return out;
  }

  let hoerWake = null;
  async function hoerWakeLock(on) {
    try {
      if (on && !hoerWake && navigator.wakeLock) { hoerWake = await navigator.wakeLock.request('screen'); hoerWake.addEventListener('release', () => { hoerWake = null; }); }
      if (!on && hoerWake) { const w = hoerWake; hoerWake = null; await w.release(); }
    } catch (e) { /* nicht erlaubt oder nicht unterstützt */ }
  }

  function viewHoeren() {
    const o = Object.assign({ lf: LF[0].id, lesson: 0, text: true, quiz: true, rate: 1, mode: 'tap' }, S.hoer || {});
    if (!canListen && o.mode === 'voice') o.mode = 'tap';
    render(`
      ${crumbs([['#/', 'Übersicht'], [null, 'Hörmodus']])}
      <h1>Hörmodus für unterwegs</h1>
      <p class="lead">Kopfhörer rein, Lektion läuft: Die App liest Lernstoff und Kurzquiz-Fragen vor. Antworten kannst du per Antippen, per Sprache („A“, „B“, „weiter“) oder du lässt die Lösung nach einer Bedenkzeit einfach ansagen.</p>
      ${!canSpeak ? '<div class="feedback bad"><strong>Dein Browser kann nicht vorlesen.</strong><p>Der Hörmodus braucht die Vorlesefunktion (z. B. in Chrome, Edge, Safari oder Firefox).</p></div>' : `
      <section class="panel hoer-setup" id="hoer-setup">
        <div class="kl-row">
          <label>Lernfeld <select id="h-lf">${LF.map((lf) => `<option value="${lf.id}" ${lf.id === o.lf ? 'selected' : ''}>LF ${lf.nr}: ${esc(lf.short || lf.title)}</option>`).join('')}</select></label>
          <label>Ab Lektion <select id="h-lesson"></select></label>
        </div>
        <div class="kl-row">
          <label class="kl-lf"><input type="checkbox" id="h-text" ${o.text ? 'checked' : ''}> <span>Lektionstext vorlesen</span></label>
          <label class="kl-lf"><input type="checkbox" id="h-quiz" ${o.quiz ? 'checked' : ''}> <span>Kurzquiz-Fragen stellen</span></label>
          <label>Tempo <select id="h-rate">${[[0.85, 'langsam'], [1, 'normal'], [1.15, 'zügig'], [1.3, 'schnell']].map(([v, n]) => `<option value="${v}" ${+o.rate === v ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
        </div>
        <fieldset class="hoer-modes"><legend>Antworten auf Fragen</legend>
          <label class="kl-lf"><input type="radio" name="h-mode" value="tap" ${o.mode === 'tap' ? 'checked' : ''}> <span><strong>Antippen</strong> – die App wartet, bis du A, B, C oder D tippst</span></label>
          <label class="kl-lf"><input type="radio" name="h-mode" value="auto" ${o.mode === 'auto' ? 'checked' : ''}> <span><strong>Freihändig</strong> – 6 Sekunden Bedenkzeit, dann wird die Lösung angesagt</span></label>
          ${canListen ? `<label class="kl-lf"><input type="radio" name="h-mode" value="voice" ${o.mode === 'voice' ? 'checked' : ''}> <span><strong>Per Sprache</strong> – sag „A“, „B“, „C“, „D“, „weiter“ oder „nochmal“</span></label>` : ''}
        </fieldset>
        <div class="hoer-privacy">
          <strong>Datenschutz</strong>
          <ul>
            <li>${voiceIsLocal() ? 'Vorlesen: Die Stimme läuft direkt auf deinem Gerät, der Text verlässt es nicht.' : 'Vorlesen: Dein Browser nutzt eine Online-Stimme – der Text wird dafür an den Anbieter (z. B. Google) übertragen.'}</li>
            ${canListen ? '<li>„Per Sprache“: Die Spracherkennung übernimmt dein Browser. Dafür wird deine Stimme je nach Gerät an dessen Anbieter (z. B. Google oder Apple) übertragen. Bei „Antippen“ und „Freihändig“ wird nie das Mikrofon benutzt.</li>' : ''}
            <li>Die App speichert keine Aufnahmen. Tipp: Lass den Bildschirm an – auf vielen Handys stoppt das Vorlesen bei gesperrtem Bildschirm.</li>
          </ul>
        </div>
        <button class="btn primary" id="h-start" type="button">${speakerIcon}Abspielen</button>
      </section>
      <section class="panel hoer-player" id="hoer-player" hidden></section>`}
    `, 'hoeren');
    if (!canSpeak) return;
    const fillLessons = () => {
      const lf = lfById.get($('#h-lf').value);
      $('#h-lesson').innerHTML = lf.lessons.map((l, i) => `<option value="${i}" ${lf.id === o.lf && i === +o.lesson ? 'selected' : ''}>${i + 1}. ${esc(l.title)}</option>`).join('');
    };
    fillLessons();
    $('#h-lf').addEventListener('change', fillLessons);
    $('#h-start').addEventListener('click', () => {
      Object.assign(o, { lf: $('#h-lf').value, lesson: +$('#h-lesson').value, text: $('#h-text').checked, quiz: $('#h-quiz').checked, rate: +$('#h-rate').value, mode: $('input[name="h-mode"]:checked').value });
      if (!o.text && !o.quiz) { toast('Bitte Lektionstext oder Fragen auswählen.'); return; }
      S.hoer = o; save();
      hoerPlay(o);
    });
  }

  function hoerPlay(o) {
    const lf = lfById.get(o.lf);
    const queue = [];
    lf.lessons.slice(o.lesson).forEach((l) => {
      queue.push({ kind: 'title', l, show: l.title, say: `Lektion ${l.idx + 1}: ${speakable(l.title)}`, log: true });
      if (o.text) lessonSentences(l.content).forEach((s) => queue.push({ kind: 'text', l, ...s }));
      if (o.quiz) l.check.forEach((q, qi) => queue.push({ kind: 'q', l, q, qi, n: l.check.length }));
    });
    queue.push({ kind: 'end', show: `Ende von Lernfeld ${lf.nr}.`, say: `Das war Lernfeld ${lf.nr}. Gut gemacht!` });
    let i = 0; let playing = true; let tok = 0; let timer = null; let right = 0; let asked = 0;
    const box = $('#hoer-player');
    $('#hoer-setup').hidden = true; box.hidden = false;
    const alive = () => box.isConnected;
    cleanup = () => { tok++; clearTimeout(timer); hoerWakeLock(false); };
    hoerWakeLock(true);

    const say = (text, then) => {
      const my = ++tok;
      speakText(text, { rate: o.rate, onend: () => { if (my === tok && alive() && playing) then && then(); } });
    };
    const optText = (q, order) => order.map((oi, pos) => `${'ABCD'[pos]}: ${speakable(q.options[oi])}`).join('. ');

    function draw(extra = '') {
      const it = queue[i];
      const pctDone = Math.round(i / (queue.length - 1) * 100);
      box.innerHTML = `
        <div class="hoer-top"><span class="eyebrow">LF ${lf.nr} · ${it.l ? esc(it.l.title) : 'Fertig'}</span><span class="muted small">${asked ? `${right} von ${asked} Fragen richtig` : ''}</span></div>
        ${progressBar(pctDone, lf.color)}
        <div class="hoer-now ${it.kind}" aria-live="polite">
          ${it.kind === 'q' ? `<p class="eyebrow">Frage ${it.qi + 1} von ${it.n}</p><p class="hoer-q">${esc(it.q.q)}</p>
            <div class="options">${it.order.map((oi, pos) => `<button class="option ${it.done ? (it.q.correct.includes(oi) ? 'correct' : it.sel === oi ? 'wrong' : '') : ''}" type="button" data-pos="${pos}" ${it.done ? 'disabled' : ''}><span class="key">${'ABCD'[pos]}</span><span>${esc(it.q.options[oi])}</span></button>`).join('')}</div>`
            : `<p class="${it.head || it.kind === 'title' ? 'hoer-head' : 'hoer-text'}">${esc(it.show)}</p>`}
          ${extra}
        </div>
        <div class="hoer-ctrl">
          <button class="btn ghost" id="h-prev" type="button" aria-label="Zurück">${icon.arrowL}</button>
          <button class="btn primary hoer-pp" id="h-pp" type="button">${playing ? 'Pause' : 'Weiter abspielen'}</button>
          <button class="btn ghost" id="h-next" type="button" aria-label="Überspringen">${icon.arrowR}</button>
        </div>
        <div class="hoer-foot"><button class="btn ghost" id="h-stop" type="button">Einstellungen</button>${it.l ? `<a class="btn ghost" href="#/lf/${lf.id}/${it.l.id}">Lektion lesen</a>` : ''}</div>`;
      $('#h-pp').addEventListener('click', () => { playing = !playing; if (playing) { hoerWakeLock(true); step(); } else { tok++; clearTimeout(timer); stopVoice(); draw(); } });
      $('#h-prev').addEventListener('click', () => { jump(-1); });
      $('#h-next').addEventListener('click', () => { jump(1); });
      $('#h-stop').addEventListener('click', () => { tok++; clearTimeout(timer); stopVoice(); hoerWakeLock(false); viewHoeren(); });
      $$('[data-pos]', box).forEach((b) => b.addEventListener('click', () => answer(+b.dataset.pos)));
    }

    function jump(d) {
      tok++; clearTimeout(timer); stopVoice();
      // beim Zurückspringen an den Anfang des vorigen Satzes; Fragen werden neu gestellt
      i = Math.max(0, Math.min(queue.length - 1, i + d));
      if (queue[i].kind === 'q') { queue[i].done = false; queue[i].sel = null; }
      playing = true; step();
    }

    function advance() { if (i < queue.length - 1) { i++; step(); } }

    function step() {
      const it = queue[i];
      if (it.kind === 'q') {
        if (!it.order) it.order = shuffle(range(it.q.options.length));
        it.done = false; it.sel = null;
        draw();
        say(`Frage ${it.qi + 1}. ${speakable(it.q.q)} ${optText(it.q, it.order)}.`, () => {
          if (o.mode === 'auto') { draw('<p class="hoer-wait">Bedenkzeit …</p>'); timer = setTimeout(() => alive() && playing && answer(null), 6000); }
          else if (o.mode === 'voice') listen(it);
          else draw('<p class="hoer-wait">Tippe auf A, B, C oder D.</p>');
        });
        return;
      }
      draw();
      if (it.log && !it.logged) { it.logged = true; logAct('hoer', it.l.title, lf.id); save(); }
      if (it.kind === 'end') { say(it.say, () => { playing = false; hoerWakeLock(false); draw(); }); touchStreak(); save(); return; }
      say(it.say, advance);
    }

    function answer(pos) {
      const it = queue[i];
      if (it.kind !== 'q' || it.done) return;
      tok++; clearTimeout(timer); stopVoice();
      it.done = true;
      const corr = it.order.findIndex((oi) => it.q.correct.includes(oi));
      const solution = `${'ABCD'[corr]}: ${speakable(it.q.options[it.order[corr]])}`;
      let msg;
      if (pos === null) { msg = `Die Lösung ist ${solution}.`; }
      else {
        it.sel = it.order[pos];
        const ok = it.q.correct.includes(it.sel);
        asked++; if (ok) right++;
        recordAnswer(it.q, ok); save();
        msg = ok ? 'Richtig!' : `Leider falsch. Richtig ist ${solution}.`;
      }
      const expl = it.q.explanation ? ` ${speakable(it.q.explanation)}` : '';
      draw(`<div class="feedback ${pos === null ? '' : it.q.correct.includes(it.sel) ? 'ok' : 'bad'}"><strong>${esc(msg)}</strong>${it.q.explanation ? `<p>${esc(it.q.explanation)}</p>` : ''}</div>`);
      playing = true;
      say(msg + expl, advance);
    }

    function listen(it) {
      const rec = new SpeechRec();
      rec.lang = 'de-DE'; rec.interimResults = false; rec.maxAlternatives = 3;
      activeRec = rec;
      let handled = false;
      draw(`<p class="hoer-wait">${micIcon}Ich höre zu … sag „A“, „B“, „C“, „D“, „weiter“ oder „nochmal“.</p>`);
      rec.onresult = (e) => {
        const alts = [...e.results[0]].map((a) => a.transcript.toLowerCase().trim());
        const cmd = hoerCommand(alts, it.order.length);
        if (cmd === null) return;
        handled = true;
        if (typeof cmd === 'number') answer(cmd);
        else if (cmd === 'weiter') answer(null);
        else if (cmd === 'nochmal') { it.done = false; step(); }
        else if (cmd === 'stopp') { playing = false; draw(); }
      };
      rec.onend = () => {
        if (activeRec === rec) activeRec = null;
        if (!handled && alive() && playing && queue[i] === it && !it.done) draw('<p class="hoer-wait">Nicht verstanden – tippe auf eine Antwort oder auf „Weiter abspielen“.</p>');
      };
      try { rec.start(); } catch (e) { draw('<p class="hoer-wait">Mikrofon nicht verfügbar – tippe auf A, B, C oder D.</p>'); }
    }

    step();
  }

  // Gesprochenes Wort in Befehl übersetzen: 0–3 für A–D oder 'weiter' / 'nochmal' / 'stopp'
  function hoerCommand(alts, n) {
    const letters = [/^(a|ah|aa|anton|antwort a)$/, /^(b|be|bee|berta|antwort b)$/, /^(c|ce|cee|zeh|tse|cäsar|antwort c)$/, /^(d|de|dee|deh|dora|antwort d)$/];
    for (const raw of alts) {
      const t = raw.replace(/[.,!?]/g, '').replace(/^(ich nehme|ich sage|ich glaube|antwort ist) /, '').trim();
      const li = letters.findIndex((re, k) => k < n && re.test(t));
      if (li >= 0) return li;
      if (/^(weiter|nächste|überspringen|lösung|weiß nicht|keine ahnung)/.test(t)) return 'weiter';
      if (/^(nochmal|noch mal|wiederholen|wiederhole|bitte nochmal)/.test(t)) return 'nochmal';
      if (/^(stopp?|pause|halt|anhalten)/.test(t)) return 'stopp';
    }
    return null;
  }

  // ---------------------------------------------------------------------------
  // Ausbildungsnachweis-Helfer: Wochenentwurf aus dem Lernprotokoll (S.log)
  // plus selbst gewählte Praxistätigkeiten – bearbeitbar und kopierbar
  // ---------------------------------------------------------------------------
  const PRAXIS_TASKS = [
    ['Empfang', ['Patientenaufnahme und Einlesen der Versichertenkarte', 'Terminvergabe am Telefon und vor Ort', 'Rezepte, Überweisungen und AU-Bescheinigungen vorbereitet', 'Post und Befunde sortiert und eingescannt']],
    ['Assistenz', ['Blutentnahmen durchgeführt', 'Ruhe-EKG geschrieben', 'Blutdruck und Vitalwerte gemessen', 'Injektionen nach ärztlicher Anordnung vorbereitet', 'Verbandswechsel assistiert', 'Lungenfunktion (Spirometrie) durchgeführt', 'Laborproben vorbereitet und versandt', 'Impfungen vorbereitet und dokumentiert']],
    ['Hygiene & Organisation', ['Medizinprodukte aufbereitet (Reinigung, Desinfektion, Sterilisation)', 'Flächendesinfektion in den Behandlungsräumen', 'Kühlschranktemperatur kontrolliert und dokumentiert', 'Material bestellt und Lieferung geprüft', 'Notfallkoffer kontrolliert']],
    ['Verwaltung', ['Leistungen in der Praxissoftware erfasst', 'Quartalsabrechnung vorbereitet', 'Privatrechnungen nach GOÄ erstellt', 'Recall-Liste für Vorsorgetermine bearbeitet']]
  ];
  const KIND_TEXT = {
    lesson: 'Lektion', hoer: 'Lektion (angehört)', exam: 'Prüfungssimulation', calc: 'Rechentraining', fall: 'Fallaufgabe', praxis: 'Praktische Prüfungsaufgabe',
    oral: 'Prüfergespräch geübt', tag: 'Praxistag-Simulation', label: 'Abbildung beschriftet', suche: 'Fehlersuchbild', formular: 'Formular ausgefüllt',
    tel: 'Telefongespräch geübt', frei: 'Freitextaufgaben', abr: 'Abrechnungstraining', story: 'Patientenfall Diabetes (Frau Brandt)', pruefer: 'Praktische Prüfung zu zweit geübt', instr: 'Instrumentenkunde', befund: 'Laborbefunde ausgewertet', vers: 'Patientengerechte Sprache geübt', spick: 'Spickzettel erstellt und wiederholt', hyg: 'Händehygiene (5 Momente) geübt', sprache: 'Praxiswörter mehrsprachig geübt', wz: 'Patientenfluss am Empfang organisiert', abl: 'Arbeitsabläufe in der richtigen Reihenfolge geübt', impf: 'Impfpässe geprüft (STIKO)'
  };
  const mondayOf = (d) => { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return x; };
  const isoWeek = (d) => { const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())); const n = t.getUTCDay() || 7; t.setUTCDate(t.getUTCDate() + 4 - n); const y = new Date(Date.UTC(t.getUTCFullYear(), 0, 1)); return Math.ceil(((t - y) / 864e5 + 1) / 7); };
  const fmtD = (d) => `${pad2(d.getDate())}.${pad2(d.getMonth() + 1)}.${d.getFullYear()}`;

  function berichtWeek(mon) {
    const days = range(7).map((i) => { const d = new Date(mon); d.setDate(d.getDate() + i); return d; });
    const lfCount = {}; const did = {}; let q = 0; let ok = 0; const active = [];
    days.forEach((d) => {
      const e = (S.log || {})[dayKey(d)];
      if (!e) return;
      active.push(d);
      q += e.q; ok += e.ok;
      Object.entries(e.lf).forEach(([k, v]) => { lfCount[k] = (lfCount[k] || 0) + v; });
      Object.entries(e.did).forEach(([k, v]) => { did[k] = (did[k] || 0) + v; });
    });
    return { days, active, q, ok, lfCount, did };
  }

  function berichtDraft(w) {
    const lfs = Object.entries(w.lfCount).sort((a, b) => b[1] - a[1]).map(([id]) => lfById.get(id)).filter(Boolean);
    const lessons = Object.keys(w.did).filter((k) => /^(lesson|hoer)\|/.test(k)).map((k) => k.split('|')[1]);
    const uniq = [...new Set(lessons)];
    const other = Object.entries(w.did).filter(([k]) => !/^(lesson|hoer)\|/.test(k));
    const lines = [];
    if (lfs.length) lines.push(`Lernfelder: ${lfs.map((lf) => `LF ${lf.nr} – ${lf.short || lf.title}`).join('; ')}.`);
    if (uniq.length) lines.push(`Erarbeitete Themen: ${uniq.join(', ')}.`);
    const grouped = {};
    other.forEach(([k]) => { const [kind, label] = k.split('|'); (grouped[kind] = grouped[kind] || new Set()).add(label); });
    Object.entries(grouped).forEach(([kind, set]) => {
      const labels = [...set].filter((x) => x && x !== KIND_TEXT[kind]);
      lines.push(`${KIND_TEXT[kind] || kind}${labels.length ? `: ${labels.join(', ')}` : ''}.`);
    });
    if (w.q) lines.push(`Wiederholung mit ${w.q} Übungsfragen (${pct(w.ok, w.q)} % richtig).`);
    return lines.join('\n');
  }

  function viewBericht(offset) {
    offset = +offset || 0;
    const mon = mondayOf(new Date()); mon.setDate(mon.getDate() + offset * 7);
    const fri = new Date(mon); fri.setDate(fri.getDate() + 4);
    const wk = dayKey(mon);
    const w = berichtWeek(mon);
    const saved = (S.bericht || {})[wk] || {};
    const tasks = new Set(saved.tasks || []);
    const lernText = saved.lern != null ? saved.lern : berichtDraft(w);
    const praxisText = saved.praxis != null ? saved.praxis : [...tasks].join('.\n') + (tasks.size ? '.' : '');
    render(`
      ${crumbs([['#/', 'Übersicht'], [null, 'Ausbildungsnachweis']])}
      <h1>Ausbildungsnachweis-Helfer</h1>
      <p class="lead">Die App kennt deine Lernwoche – daraus entsteht ein Entwurf für dein Berichtsheft. Ergänze, was du in der Praxis gemacht hast, passe den Text an und kopiere ihn in deinen Nachweis.</p>
      <div class="bh-week">
        <a class="btn ghost" href="#/berichtsheft/${offset - 1}" aria-label="Vorige Woche">${icon.arrowL}</a>
        <div><strong>KW ${isoWeek(mon)}</strong><span class="muted">${fmtD(mon)} – ${fmtD(fri)}</span></div>
        ${offset < 0 ? `<a class="btn ghost" href="#/berichtsheft/${offset + 1}" aria-label="Nächste Woche">${icon.arrowR}</a>` : '<span class="bh-spacer"></span>'}
      </div>
      <div class="bh-days" aria-label="Lerntage dieser Woche">${w.days.map((d) => { const e = (S.log || {})[dayKey(d)]; const n = e ? e.q + Object.values(e.did).reduce((a, b) => a + b, 0) : 0; return `<span class="bh-day ${n ? 'on' : ''}" title="${n} Lernaktivitäten"><small>${['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'][(d.getDay() + 6) % 7]}</small>${d.getDate()}.</span>`; }).join('')}</div>

      <section class="panel bh-sec">
        <h2>1. Betriebliche Tätigkeiten</h2>
        <p class="muted small">Tippe an, was du diese Woche in der Praxis gemacht hast – oder schreib es direkt in das Textfeld.</p>
        ${PRAXIS_TASKS.map(([g, list]) => `<div class="bh-group"><span class="bh-glabel">${esc(g)}</span><div class="bh-chips">${list.map((t) => `<button type="button" class="bh-chip ${tasks.has(t) ? 'on' : ''}" aria-pressed="${tasks.has(t)}" data-task="${esc(t)}">${esc(t)}</button>`).join('')}</div></div>`).join('')}
        <textarea class="frei-text" id="bh-praxis" rows="5" placeholder="z. B. Blutentnahmen durchgeführt …">${esc(praxisText)}</textarea>
        <button class="btn small-btn" type="button" data-copy="bh-praxis">Kopieren</button>
      </section>

      <section class="panel bh-sec">
        <h2>2. Unterweisungen, Schulungen</h2>
        <p class="muted small">z. B. Hygieneunterweisung, Datenschutzschulung, Notfalltraining im Team.</p>
        <textarea class="frei-text" id="bh-unter" rows="3">${esc(saved.unter || '')}</textarea>
        <button class="btn small-btn" type="button" data-copy="bh-unter">Kopieren</button>
      </section>

      <section class="panel bh-sec">
        <h2>3. Berufsschule und Lernen</h2>
        ${w.active.length ? `<p class="muted small">Automatisch erstellt aus ${w.active.length} Lerntag${w.active.length === 1 ? '' : 'en'} in MediDesk. Ergänze die Themen aus dem Unterricht.</p>` : '<p class="muted small">In dieser Woche hast du nicht in MediDesk gelernt (das Protokoll gibt es seit dieser Version). Trag die Unterrichtsthemen selbst ein.</p>'}
        <textarea class="frei-text" id="bh-lern" rows="6">${esc(lernText)}</textarea>
        <div class="hero-actions"><button class="btn small-btn" type="button" data-copy="bh-lern">Kopieren</button>${w.active.length ? '<button class="btn ghost" type="button" id="bh-regen">Entwurf neu erzeugen</button>' : ''}</div>
      </section>

      <div class="hero-actions"><button class="btn primary" type="button" id="bh-all">Ganze Woche kopieren</button></div>
      <p class="muted small bh-note">Hinweis: Der Ausbildungsnachweis ist Voraussetzung für die Zulassung zur Prüfung und wird regelmäßig von der Ausbilderin oder dem Ausbilder abgezeichnet. Formuliere in eigenen Worten und richte dich nach der Vorlage deiner Ärztekammer – der Entwurf hier ist nur eine Hilfe. Alles bleibt auf diesem Gerät.</p>
    `, 'berichtsheft');

    const store = () => {
      S.bericht = S.bericht || {};
      S.bericht[wk] = { tasks: [...tasks], praxis: $('#bh-praxis').value, unter: $('#bh-unter').value, lern: $('#bh-lern').value };
      save();
    };
    $$('.bh-chip', view).forEach((b) => b.addEventListener('click', () => {
      const t = b.dataset.task; const ta = $('#bh-praxis');
      const has = tasks.has(t);
      if (has) {
        tasks.delete(t);
        ta.value = ta.value.split('\n').filter((line) => line.replace(/\.$/, '').trim() !== t).join('\n');
      } else {
        tasks.add(t);
        ta.value = (ta.value.trim() ? ta.value.trim() + '\n' : '') + t + '.';
      }
      b.classList.toggle('on', !has); b.setAttribute('aria-pressed', String(!has));
      store();
    }));
    ['#bh-praxis', '#bh-unter', '#bh-lern'].forEach((id) => $(id).addEventListener('input', store));
    $('#bh-regen')?.addEventListener('click', () => { $('#bh-lern').value = berichtDraft(w); store(); toast('Entwurf neu erzeugt.'); });
    const copy = async (text, btn) => {
      try { await navigator.clipboard.writeText(text); toast('Kopiert.'); }
      catch (e) { toast('Kopieren nicht möglich – bitte Text markieren und kopieren.'); }
      btn && btn.blur();
    };
    $$('[data-copy]', view).forEach((b) => b.addEventListener('click', () => copy($('#' + b.dataset.copy).value, b)));
    $('#bh-all').addEventListener('click', (e) => copy(
      `Ausbildungsnachweis KW ${isoWeek(mon)} (${fmtD(mon)} – ${fmtD(fri)})\n\nBetriebliche Tätigkeiten:\n${$('#bh-praxis').value.trim() || '–'}\n\nUnterweisungen, Schulungen:\n${$('#bh-unter').value.trim() || '–'}\n\nBerufsschule und Lernen:\n${$('#bh-lern').value.trim() || '–'}`, e.currentTarget));
  }

  // ---------------------------------------------------------------------------
  // Langzeit-Patientin (Story-Modus): ein Jahr mit Frau Brandt, Entscheidungen wirken nach
  // ---------------------------------------------------------------------------
  const STORY = window.MFA_STORY || { patient: {}, chapters: [] };
  const storyState = () => { S.story = S.story || { done: {}, flags: {} }; return S.story; };

  function viewStoryHome() {
    const st = storyState();
    const P = STORY.patient;
    const nDone = STORY.chapters.filter((c) => st.done[c.id]).length;
    const nextC = STORY.chapters.find((c) => !st.done[c.id]);
    render(`
      ${crumbs([['#/', 'Übersicht'], [null, 'Patientin begleiten']])}
      <h1>Ein Jahr mit Frau Brandt</h1>
      <p class="lead">Begleite eine Patientin durch ein ganzes Praxisjahr – vom ersten Verdacht bis zur Jahresabrechnung. Was du in einem Kapitel entscheidest, taucht später wieder auf.</p>
      <section class="panel st-akte">
        <div class="st-akte-head">
          <span class="st-avatar" aria-hidden="true">IB</span>
          <div><strong>${esc(P.name)}</strong><small class="muted">geb. ${esc(P.born)} · ${esc(P.kasse)} · ${esc(P.job)}</small></div>
          <span class="pill ${nDone === STORY.chapters.length ? 'ok' : ''}">${nDone} von ${STORY.chapters.length} Kapiteln</span>
        </div>
        <ol class="st-timeline">
          ${STORY.chapters.map((c, i) => {
            const d = st.done[c.id];
            const open = d || c === nextC;
            return `<li class="${d ? 'done' : open ? 'next' : 'locked'}">
              <span class="st-month">${esc(c.month)}</span>
              <div>
                ${open ? `<a href="#/patientin/${c.id}"><strong>${i + 1}. ${esc(c.title)}</strong></a>` : `<strong>${i + 1}. ${esc(c.title)}</strong> <small class="muted">– noch gesperrt</small>`}
                ${d ? `<p class="st-note">${esc(c.note)}</p><small class="muted">${d.right} von ${c.steps.length} Entscheidungen optimal</small>` : ''}
              </div>
            </li>`;
          }).join('')}
        </ol>
        <div class="hero-actions">
          ${nextC ? `<a class="btn primary" href="#/patientin/${nextC.id}">${nDone ? 'Weiter' : 'Starten'}: ${esc(nextC.title)}${icon.arrowR}</a>` : '<span class="pill ok">Jahr abgeschlossen</span>'}
          ${nDone ? '<button class="btn ghost" id="st-reset" type="button">Von vorn beginnen</button>' : ''}
        </div>
      </section>
    `, 'patientin');
    $('#st-reset')?.addEventListener('click', () => {
      if (!confirm('Die Geschichte von vorn beginnen? Deine bisherigen Entscheidungen werden zurückgesetzt.')) return;
      S.story = { done: {}, flags: {} }; save(); viewStoryHome();
    });
  }

  function viewStory(id) {
    const ci = STORY.chapters.findIndex((c) => c.id === id);
    const c = STORY.chapters[ci];
    if (!c) return notFound();
    const st = storyState();
    if (ci > 0 && !st.done[STORY.chapters[ci - 1].id]) { location.hash = '#/patientin'; return; }
    const flags = { ...st.flags };
    let si = -1; let right = 0; const order = c.steps.map((s) => shuffle(range(s.options.length)));
    const lf = lfById.get(c.lf);
    const extra = (c.introIf || []).filter((x) => (x.not ? !st.flags[x.flag] : st.flags[x.flag]));
    const head = `${crumbs([['#/patientin', 'Ein Jahr mit Frau Brandt'], [null, `${c.month}: ${c.title}`]])}`;

    function intro() {
      render(`${head}
        <section class="panel st-intro">
          <span class="eyebrow">Kapitel ${ci + 1} · ${esc(c.month)}</span>
          <h1>${esc(c.title)}</h1>
          ${extra.map((x) => `<p class="st-flash">${esc(x.text)}</p>`).join('')}
          <p class="lead">${esc(c.intro)}</p>
          <button class="btn primary" id="st-go" type="button">Los geht’s${icon.arrowR}</button>
        </section>`, 'patientin');
      $('#st-go').addEventListener('click', () => { si = 0; step(); });
      $('#st-go').focus();
    }

    function step(answered) {
      const s = c.steps[si];
      const ord = order[si];
      render(`${head}
        <div class="quiz-top"><span class="eyebrow">${esc(c.month)} · ${esc(c.title)}</span><span class="muted">Entscheidung ${si + 1} von ${c.steps.length}</span></div>
        ${progressBar(Math.round((si + (answered != null ? 1 : 0)) / c.steps.length * 100), 'var(--primary)')}
        <h1 class="st-q">${esc(s.q)}</h1>
        <div class="options">
          ${ord.map((oi, pos) => {
            const o = s.options[oi];
            const cls = answered == null ? '' : o.ok ? 'correct' : oi === answered ? 'wrong' : '';
            return `<button class="option ${cls}" type="button" data-oi="${oi}" ${answered != null ? 'disabled' : ''}><span class="key">${'ABC'[pos]}</span><span>${esc(o.t)}</span>${cls === 'correct' ? icon.check : cls === 'wrong' ? icon.x : ''}</button>`;
          }).join('')}
        </div>
        ${answered != null ? `<div class="feedback ${s.options[answered].ok ? 'ok' : 'bad'}" role="status"><strong>${s.options[answered].ok ? 'Gut entschieden!' : 'Nicht optimal.'}</strong><p>${esc(s.options[answered].fb)}</p>${s.options[answered].ok ? '' : `<p><strong>Besser:</strong> ${esc(s.options.find((o) => o.ok).t)}</p>`}</div>
          <div class="quiz-actions"><button class="btn primary" id="st-next" type="button">${si < c.steps.length - 1 ? 'Weiter' : 'Kapitel abschließen'}${icon.arrowR}</button></div>` : ''}
      `, 'patientin');
      if (answered == null) {
        $$('[data-oi]', view).forEach((b) => b.addEventListener('click', () => {
          const oi = +b.dataset.oi; const ok = !!s.options[oi].ok;
          if (ok) right++;
          if (s.flag) flags[s.flag] = ok;
          step(oi);
          $('#st-next')?.focus();
        }));
      } else {
        $('#st-next').addEventListener('click', () => { if (si < c.steps.length - 1) { si++; step(); } else finish(); });
      }
    }

    function finish() {
      const prev = st.done[c.id];
      st.flags = flags;
      st.done[c.id] = { right: prev ? Math.max(prev.right, right) : right, last: right, at: Date.now() };
      logAct('story', c.title, c.lf);
      touchStreak(); save();
      const next = STORY.chapters[ci + 1];
      const later = STORY.chapters.slice(ci + 1).some((x) => (x.introIf || []).some((f) => c.steps.some((s2) => s2.flag === f.flag) && (f.not ? !flags[f.flag] : flags[f.flag])));
      render(`${head}
        <section class="panel st-intro">
          <span class="eyebrow">Kapitel ${ci + 1} abgeschlossen</span>
          <h1>${right} von ${c.steps.length} Entscheidungen optimal</h1>
          <div class="st-entry"><span class="eyebrow">Neuer Eintrag in der Akte · ${esc(c.month)}</span><p>${esc(c.note)}</p></div>
          ${later ? '<p class="st-flash">Eine deiner Entscheidungen hat Folgen – du wirst ihr in einem späteren Kapitel wieder begegnen.</p>' : ''}
          ${lf ? `<p class="muted small">Passt zu LF ${lf.nr}: <a href="#/lf/${lf.id}">${esc(lf.short || lf.title)}</a></p>` : ''}
          <div class="hero-actions">
            ${next ? `<a class="btn primary" href="#/patientin/${next.id}">Nächstes Kapitel: ${esc(next.month)}${icon.arrowR}</a>` : ''}
            <a class="btn ${next ? 'ghost' : 'primary'}" href="#/patientin">Zur Patientenakte</a>
          </div>
        </section>`, 'patientin');
    }

    intro();
  }

  // ---------------------------------------------------------------------------
  // Prüfer-Modus zu zweit: Eine Person prüft (sieht Checkliste und Erwartungshorizont),
  // die andere wird geprüft. Danach Rollen tauschen.
  // ---------------------------------------------------------------------------
  const PR_RATE = { yes: 1, part: 0.5, no: 0 };
  let prSession = null; // { names: [a, b], turn: 0, results: [] } – nur für diese Sitzung
  let prPending = null; // Aufgabe, die beim Aufruf von #/pruefer/pruefung startet
  function viewPrueferRun() {
    if (!prPending || !prSession) { location.replace('#/pruefer'); return; }
    const p = prPending; prPending = null;
    prRun(p.a, p.talkOnly);
  }

  function viewPrueferHome() {
    const s = prSession;
    render(`
      ${crumbs([['#/', 'Übersicht'], [null, 'Prüfer-Modus zu zweit']])}
      <h1>Prüfer-Modus zu zweit</h1>
      <p class="lead">Übt die praktische Prüfung wie echt: Eine Person ist Prüferin oder Prüfer und sieht Checkliste und Erwartungshorizont. Die andere führt die Aufgabe durch und beantwortet das Fachgespräch – ohne Spickzettel. Danach tauscht ihr.</p>
      <section class="panel pr-setup">
        <div class="kl-row">
          <label>Person 1 <input id="pr-n1" type="text" maxlength="30" value="${esc(s ? s.names[0] : '')}" placeholder="z. B. Lea"></label>
          <label>Person 2 <input id="pr-n2" type="text" maxlength="30" value="${esc(s ? s.names[1] : '')}" placeholder="z. B. Mia"></label>
        </div>
        <label>Aufgabe <select id="pr-task">
          <option value="random">Zufällige Aufgabe</option>
          ${PRAXIS.map((a) => `<option value="${a.id}">${esc(a.title)}</option>`).join('')}
        </select></label>
        <label class="kl-lf"><input type="checkbox" id="pr-talk"> <span>Nur Fachgespräch (ohne praktischen Teil)</span></label>
        <button class="btn primary" id="pr-start" type="button">Prüfung starten</button>
        ${s && s.results.length ? `<div class="pr-tally"><strong>Bisher in dieser Runde</strong>${s.results.map((r) => `<span>${esc(r.name)}: ${esc(r.title)} – ${r.score} % ${r.crit ? '(Pflichtpunkt vergessen)' : `(Note ${grade(r.score).note})`}</span>`).join('')}</div>` : ''}
      </section>
    `, 'pruefer');
    $('#pr-start').addEventListener('click', () => {
      const n1 = ($('#pr-n1').value || '').trim() || 'Person 1';
      const n2 = ($('#pr-n2').value || '').trim() || 'Person 2';
      if (!prSession || prSession.names[0] !== n1 || prSession.names[1] !== n2) prSession = { names: [n1, n2], turn: 0, results: [] };
      const v = $('#pr-task').value;
      const a = v === 'random' ? PRAXIS[Math.floor(Math.random() * PRAXIS.length)] : praxisById.get(v);
      prPending = { a, talkOnly: $('#pr-talk').checked };
      location.hash = '#/pruefer/pruefung';
    });
  }

  function prRun(a, talkOnly) {
    const s = prSession;
    const cand = s.names[s.turn % 2];
    const exam = s.names[(s.turn + 1) % 2];
    const crumbItems = [['#/pruefer', 'Prüfer-Modus'], [null, a.title]];
    const ticked = new Set();
    const rated = [];
    const pts = a.gespraech.map(() => new Set());
    let qi = 0; let started = 0; let tick = null;
    cleanup = () => clearInterval(tick);

    // 1) Prüfling liest die Situation
    function brief() {
      render(`${crumbs(crumbItems)}
        <section class="panel pr-role cand">
          <span class="eyebrow">Für ${esc(cand)} – du wirst geprüft</span>
          <h1>${esc(a.title)}</h1>
          <p class="lead">${esc(a.situation)}</p>
          ${talkOnly ? '<p>Heute nur das Fachgespräch: Gleich stellt dir die Prüferin oder der Prüfer Fragen zu dieser Situation.</p>' : `<h2>Deine Aufgabe</h2><ul>${a.auftrag.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
          <p class="muted small">Zeit: etwa ${a.minutes} Minuten. Erkläre laut, was du tust – auch wenn du nur so tust als ob.</p>`}
          <button class="btn primary" id="pr-hand" type="button">Verstanden – Handy an ${esc(exam)} geben</button>
        </section>`, 'pruefer');
      $('#pr-hand').addEventListener('click', handover);
    }

    // 2) Übergabe-Bildschirm, damit der Prüfling nichts sieht
    function handover() {
      render(`${crumbs(crumbItems)}
        <section class="panel pr-handover">
          <span class="pr-big" aria-hidden="true">⇄</span>
          <h1>Handy an ${esc(exam)} geben</h1>
          <p class="lead">${esc(cand)}, ab hier nicht mehr aufs Display schauen – hier stehen die Lösungen.</p>
          <button class="btn primary" id="pr-iam" type="button">Ich bin ${esc(exam)} und prüfe jetzt</button>
        </section>`, 'pruefer');
      $('#pr-iam').addEventListener('click', () => { started = Date.now(); if (talkOnly) talk(); else hands(); });
    }

    const timerHtml = () => '<span class="pr-timer" id="pr-timer">0:00</span>';
    const runTimer = () => {
      clearInterval(tick);
      const upd = () => { const t = $('#pr-timer'); if (!t) return; const sec = Math.floor((Date.now() - started) / 1000); t.textContent = `${Math.floor(sec / 60)}:${pad2(sec % 60)}`; t.classList.toggle('over', !talkOnly && sec > a.minutes * 60); };
      upd(); tick = setInterval(upd, 1000);
    };

    // 3) Prüfer hakt den praktischen Teil ab
    function hands() {
      let idx = 0;
      render(`${crumbs(crumbItems)}
        <div class="quiz-top"><span class="eyebrow pr-exam-tag">Prüferansicht · ${esc(exam)} prüft ${esc(cand)}</span>${timerHtml()}</div>
        <h1>Praktischer Teil</h1>
        <p class="muted">Hake ab, was ${esc(cand)} macht oder richtig erklärt. <span class="pr-crit-key">Pflicht</span> = darf in der Prüfung nicht fehlen. Nicht vorsagen!</p>
        ${a.checklist.map((g) => `<section class="pr-group"><h2>${esc(g.title)}</h2>${g.items.map((it) => { const i = idx++; return `<label class="pr-item ${it.crit ? 'crit' : ''}"><input type="checkbox" data-i="${i}"><span>${esc(it.text)}${it.crit ? ' <span class="pr-crit-key">Pflicht</span>' : ''}</span></label>`; }).join('')}</section>`).join('')}
        ${a.fehler && a.fehler.length ? `<details class="pr-fehler"><summary>Häufige Fehler – darauf achten</summary><ul>${a.fehler.map((f) => `<li>${esc(f)}</li>`).join('')}</ul></details>` : ''}
        <div class="quiz-actions"><span class="muted" id="pr-count">0 von ${a.itemCount} abgehakt</span><button class="btn primary" id="pr-totalk" type="button">Weiter zum Fachgespräch${icon.arrowR}</button></div>
      `, 'pruefer');
      runTimer();
      $$('[data-i]', view).forEach((c) => c.addEventListener('change', () => { const i = +c.dataset.i; if (c.checked) ticked.add(i); else ticked.delete(i); $('#pr-count').textContent = `${ticked.size} von ${a.itemCount} abgehakt`; }));
      $('#pr-totalk').addEventListener('click', () => { qi = 0; talk(); window.scrollTo(0, 0); });
    }

    // 4) Fachgespräch: Frage vorlesen, Kernpunkte abhaken, bewerten
    function talk() {
      const g = a.gespraech[qi];
      const kp = keyPoints(g.a);
      const sel = pts[qi];
      render(`${crumbs(crumbItems)}
        <div class="quiz-top"><span class="eyebrow pr-exam-tag">Prüferansicht · Fachgespräch ${qi + 1} von ${a.gespraech.length}</span>${timerHtml()}</div>
        ${progressBar(pct(qi, a.gespraech.length), a.color)}
        <p class="muted small">Lies die Frage laut vor:</p>
        <h1 class="pr-question">${esc(g.q)}</h1>
        <section class="panel pr-horizon">
          <span class="eyebrow">Erwartungshorizont – tippe an, was genannt wird</span>
          <div class="pr-points">${kp.map((p, k) => `<button type="button" class="bh-chip ${sel.has(k) ? 'on' : ''}" aria-pressed="${sel.has(k)}" data-k="${k}">${esc(p.text)}</button>`).join('')}</div>
          <details><summary>Musterantwort ganz lesen</summary><p>${esc(g.a)}</p></details>
        </section>
        <p><strong>Wie gut war die Antwort?</strong></p>
        <div class="praxis-rate">
          <button class="btn" type="button" data-r="yes">${icon.check}Vollständig</button>
          <button class="btn" type="button" data-r="part">Teilweise</button>
          <button class="btn" type="button" data-r="no">${icon.x}Nicht gewusst</button>
        </div>
        <p class="muted small" id="pr-suggest"></p>
      `, 'pruefer');
      runTimer();
      const suggest = () => { const r = kp.length ? sel.size / kp.length : 0; const sg = r >= 0.7 ? 'yes' : r >= 0.35 ? 'part' : 'no'; $$('[data-r]', view).forEach((b) => b.classList.toggle('primary', b.dataset.r === sg)); $('#pr-suggest').textContent = `${sel.size} von ${kp.length} Kernpunkten genannt – der Vorschlag ist markiert, du entscheidest.`; };
      suggest();
      $$('[data-k]', view).forEach((b) => b.addEventListener('click', () => { const k = +b.dataset.k; if (sel.has(k)) sel.delete(k); else sel.add(k); b.classList.toggle('on', sel.has(k)); b.setAttribute('aria-pressed', String(sel.has(k))); suggest(); }));
      $$('[data-r]', view).forEach((b) => b.addEventListener('click', () => { rated[qi] = b.dataset.r; if (qi < a.gespraech.length - 1) { qi++; talk(); window.scrollTo(0, 0); } else result(); }));
    }

    // 5) Ergebnis für beide
    function result() {
      clearInterval(tick);
      const sec = Math.floor((Date.now() - started) / 1000);
      const handMax = talkOnly ? 0 : a.itemCount;
      const talkPts = rated.reduce((sum, r) => sum + PR_RATE[r], 0);
      const score = pct((talkOnly ? 0 : ticked.size) + talkPts, handMax + a.gespraech.length);
      const items = a.checklist.flatMap((g) => g.items);
      const missed = talkOnly ? [] : items.filter((_, i) => !ticked.has(i));
      const crit = missed.filter((it) => it.crit);
      const gr = grade(score);
      s.results.push({ name: cand, title: a.title, score, crit: crit.length });
      s.turn++;
      logAct('pruefer', a.title);
      touchStreak(); save();
      render(`${crumbs(crumbItems)}
        <section class="panel pr-result">
          <span class="eyebrow">Ergebnis für ${esc(cand)} · geprüft von ${esc(exam)}</span>
          <h1>${score} % · ${crit.length ? 'Pflichtpunkt vergessen' : `Note ${gr.note} <small class="muted">(${esc(gr.label)})</small>`}</h1>
          <p class="muted">${talkOnly ? '' : `Praktischer Teil: ${ticked.size} von ${a.itemCount} Punkten · `}Fachgespräch: ${String(talkPts).replace('.', ',')} von ${a.gespraech.length} · Zeit ${Math.floor(sec / 60)}:${pad2(sec % 60)}${talkOnly ? '' : ` (vorgesehen ${a.minutes} Min.)`}</p>
          ${crit.length ? `<div class="feedback bad"><strong>Pflichtpunkte vergessen</strong><ul>${crit.map((it) => `<li>${esc(it.text)}</li>`).join('')}</ul><p>In der echten Prüfung kann das zum Abbruch oder zu deutlichem Punktabzug führen.</p></div>` : ''}
          ${missed.length > crit.length ? `<details><summary>Weitere fehlende Punkte (${missed.length - crit.length})</summary><ul>${missed.filter((it) => !it.crit).map((it) => `<li>${esc(it.text)}</li>`).join('')}</ul></details>` : ''}
          <p class="muted small">Die Note ist eine Orientierung nach dem üblichen Punkteschlüssel – in der echten Prüfung bewertet der Prüfungsausschuss.</p>
          <div class="hero-actions">
            <button class="btn primary" id="pr-swap" type="button">Rollen tauschen: ${esc(exam)} wird geprüft</button>
            <a class="btn ghost" href="#/pruefer">Andere Aufgabe</a>
          </div>
        </section>`, 'pruefer');
      $('#pr-swap').addEventListener('click', () => {
        const others = PRAXIS.filter((x) => x.id !== a.id);
        prRun(others[Math.floor(Math.random() * others.length)], talkOnly);
      });
    }

    brief();
  }

  // ---------------------------------------------------------------------------
  // Instrumentenkunde: gezeichnete Instrumente mit Lupe aufs Schlüsselmerkmal
  // ---------------------------------------------------------------------------
  const INSTR = window.MFA_INSTRUMENTE || [];
  const instrById = new Map(INSTR.map((x) => [x.id, x]));
  let instrUid = 0;
  const mirrorY = (d) => d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (m, x, y) => `${x} ${+(150 - y).toFixed(1)}`);

  function instrShape(d) {
    const ST = 'class="in-steel"';
    const LN = 'class="in-line"';
    const out = [];
    const lines = (arr) => arr.map(([x1, y1, x2, y2]) => `<line ${LN} x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`).join('');
    // Ringgriffe, Schenkel, Schluss und Raste für scheren- und klemmenartige Instrumente
    const handles = (jx, raste) => {
      const up = `M ${jx} 71 L 322 49 L 330 55 L ${jx} 76 Z`;
      out.push(`<path ${ST} d="${up}"/><path ${ST} d="${mirrorY(up)}"/>`);
      out.push(`<circle class="in-ring" cx="344" cy="42" r="15"/><circle class="in-ring" cx="344" cy="108" r="15"/>`);
      if (raste) {
        const zz = (y, dir) => `M 300 ${y} ${[0, 1, 2, 3, 4].map((k) => `L ${303 + k * 4} ${y + dir * 4} L ${305 + k * 4} ${y}`).join(' ')}`;
        out.push(`<path class="in-raste" d="${zz(60, 1)}"/><path class="in-raste" d="${zz(90, -1)}"/>`);
      }
      out.push(`<circle ${ST} cx="${jx}" cy="75" r="8"/><circle class="in-dark" cx="${jx}" cy="75" r="2.5"/>`);
    };
    switch (d.type) {
      case 'pinzette': {
        const up = d.tip === 'fein' ? 'M 8 66.5 L 160 60 L 372 66 L 372 74 L 160 66 L 9 67.5 Z' : 'M 24 63 L 160 60 L 372 66 L 372 74 L 160 66 L 26 69 Z';
        out.push(`<path ${ST} d="${up}"/><path ${ST} d="${mirrorY(up)}"/>`);
        out.push(`<rect ${ST} x="364" y="62" width="16" height="26" rx="4"/>`);
        const grip = []; for (let x = 228; x <= 300; x += 8) { const y = 60 + (x - 160) * 6 / 212; grip.push([x, y + 1, x, y + 5], [x, 150 - y - 1, x, 150 - y - 5]); }
        out.push(lines(grip));
        if (d.tip === 'zahn') {
          out.push(`<path ${ST} d="M 26 68.8 L 29 75.5 L 32 68.6 Z"/><path ${ST} d="M 23 81.2 L 25.5 74.5 L 28 81.2 Z M 32 81.4 L 34.5 74.5 L 37 81.4 Z"/>`);
        } else if (d.tip === 'riffel') {
          const rf = []; for (let x = 30; x <= 70; x += 4) { const yi = 69 - (x - 26) * 3 / 134; rf.push([x, yi, x - 1.5, yi + 2.2], [x, 150 - yi, x - 1.5, 150 - yi - 2.2]); }
          out.push(`<g class="in-riffel">${lines(rf)}</g>`);
        }
        break;
      }
      case 'schere': {
        const jx = 200; handles(jx, false);
        const blade = (kind) => (kind === 'stumpf' ? `M ${jx} 70 L 66 61.5 Q 53 59.5 54.5 65 Q 56 67.5 62 66.5 L ${jx} 77 Z` : `M ${jx} 70 L 54 62 L 61 66 L ${jx} 77 Z`);
        out.push(`<path ${ST} d="${blade(d.a)}"/><path ${ST} d="${mirrorY(blade(d.b))}"/>`);
        if (d.kehle) out.push('<circle class="in-bg" cx="69" cy="83.6" r="2.6"/>');
        handles(jx, false); // Schluss über die Blätter zeichnen
        break;
      }
      case 'verband': {
        const jx = 210; handles(jx, false);
        const up = `M ${jx} 68 L 80 70 L 72 74 L ${jx} 75 Z`;
        const lo = `M ${jx} 82 L 86 79 L ${jx} 75 Z`;
        out.push(`<g transform="rotate(22 ${jx} 75)"><path ${ST} d="${up}"/><path ${ST} d="${lo}"/><ellipse ${ST} cx="80" cy="79" rx="9" ry="4.5"/><line ${LN} x1="${jx - 6}" y1="75" x2="84" y2="75"/></g>`);
        handles(jx, false);
        break;
      }
      case 'nadelhalter': {
        const jx = 155; handles(jx, true);
        const jaw = `M ${jx} 66 L 98 70 L 94 75 L ${jx} 75 Z`;
        out.push(`<path ${ST} d="${jaw}"/><path ${ST} d="${mirrorY(jaw)}"/>`);
        const ch = []; for (let x = 100; x <= 145; x += 5) ch.push([x, 69, x + 5, 81], [x + 5, 69, x, 81]);
        out.push(`<g class="in-hatch">${lines(ch)}</g>`);
        out.push(`<line ${LN} x1="96" y1="75" x2="${jx - 6}" y2="75"/>`);
        handles(jx, true);
        break;
      }
      case 'klemme': {
        const jx = 190; handles(jx, true);
        const jaw = `M ${jx} 68 L 58 73 L 56 75 L ${jx} 75 Z`;
        out.push(`<path ${ST} d="${jaw}"/><path ${ST} d="${mirrorY(jaw)}"/>`);
        const rf = []; for (let x = 64; x <= 180; x += 6) { const h = 2 + (x - 56) * 5 / 134; rf.push([x, 75 - h, x, 75 + h]); }
        out.push(lines(rf));
        if (d.zahn) out.push('<path class="in-dark" d="M 57 74 L 62 68.5 L 64 74 Z M 57 76 L 60 80 L 62 76 Z M 63 76 L 66 80.5 L 68 76 Z"/>');
        handles(jx, true);
        break;
      }
      case 'kornzange': {
        const jx = 215; handles(jx, true);
        const arm = `M ${jx} 68 L 70 68 L 70 73 L ${jx} 75 Z`;
        out.push(`<path ${ST} d="${arm}"/><path ${ST} d="${mirrorY(arm)}"/>`);
        out.push(`<ellipse ${ST} cx="46" cy="69" rx="26" ry="7"/><ellipse class="in-bg" cx="46" cy="68" rx="16" ry="3"/>`);
        out.push(`<ellipse ${ST} cx="46" cy="81" rx="26" ry="7"/><ellipse class="in-bg" cx="46" cy="82" rx="16" ry="3"/>`);
        const rf = []; for (let x = 26; x <= 66; x += 5) rf.push([x, 74.5, x, 76], [x, 74, x, 75.5]);
        out.push(lines(rf));
        handles(jx, true);
        break;
      }
      case 'skalpell': {
        out.push(`<rect ${ST} x="170" y="68" width="210" height="14" rx="3"/>`);
        const gr = []; for (let x = 230; x <= 320; x += 6) gr.push([x, 70, x, 80]);
        out.push(lines(gr));
        out.push(d.klinge === 11
          ? `<path class="in-blade" d="M 172 69 L 66 69 L 172 81 Z"/>`
          : `<path class="in-blade" d="M 172 69 L 132 69 Q 112 70 114 77 Q 124 82 172 81 Z"/>`);
        out.push(`<line ${LN} x1="160" y1="72" x2="172" y2="72"/>`);
        break;
      }
      case 'loeffel': {
        out.push(`<rect ${ST} x="200" y="69" width="180" height="12" rx="4"/>`);
        out.push(`<path ${ST} d="M 200 72 L 92 74 L 92 76 L 200 78 Z"/>`);
        out.push(`<ellipse ${ST} cx="72" cy="75" rx="22" ry="12"/><ellipse class="in-dark" cx="71" cy="75" rx="17" ry="8"/>`);
        const gr = []; for (let x = 250; x <= 330; x += 8) gr.push([x, 71, x, 79]);
        out.push(lines(gr));
        break;
      }
      case 'sonde': {
        out.push('<path class="in-wire" d="M 36 75 L 364 75"/>');
        out.push(`<circle ${ST} cx="33" cy="75" r="4.5"/><circle ${ST} cx="367" cy="75" r="4.5"/>`);
        break;
      }
      default: break;
    }
    return out.join('');
  }

  // Ganzes Instrument mit Lupe; small = Miniatur ohne Lupe
  function instrSvg(it, small) {
    const u = `in${++instrUid}`;
    const [fx, fy] = it.lens;
    const body = instrShape(it.draw);
    if (small) return `<svg class="in-svg small" viewBox="0 20 400 110" role="img" aria-label="Instrument"><g>${body}</g></svg>`;
    return `<svg class="in-svg" viewBox="0 0 560 150" role="img" aria-label="Zeichnung eines Instruments mit Lupe auf die Spitze">
      <defs><clipPath id="${u}c"><circle cx="482" cy="75" r="62"/></clipPath></defs>
      <g id="${u}">${body}</g>
      <circle class="in-lens-ring" cx="${fx}" cy="${fy}" r="18"/>
      <line class="in-lens-link" x1="${fx + 18}" y1="${fy}" x2="420" y2="75"/>
      <circle class="in-lens-bg" cx="482" cy="75" r="62"/>
      <g clip-path="url(#${u}c)"><use href="#${u}" transform="translate(482 75) scale(3.4) translate(${-fx} ${-fy})"/></g>
      <circle class="in-lens-ring" cx="482" cy="75" r="62"/>
    </svg>`;
  }

  function instrQuestions(n) {
    const pick = shuffle(INSTR.slice()).slice(0, n);
    return pick.map((it, i) => {
      const same = shuffle(INSTR.filter((x) => x.id !== it.id && x.fam === it.fam));
      const other = shuffle(INSTR.filter((x) => x.id !== it.id && x.fam !== it.fam));
      const opts = shuffle([it, ...same.concat(other).slice(0, 3)]);
      return { it, opts, kind: i % 3 === 2 ? 'zweck' : 'bild' };
    });
  }

  function viewInstrHome() {
    const st = S.instr || {};
    render(`
      ${crumbs([['#/', 'Übersicht'], [null, 'Instrumentenkunde']])}
      <h1>Instrumentenkunde</h1>
      <p class="lead">Chirurgische oder anatomische Pinzette? Péan oder Kocher? Erkenne ${INSTR.length} Instrumente der kleinen Chirurgie am Bild – die Lupe zeigt das entscheidende Merkmal. Bei manchen Fragen bekommst du die Situation und wählst das passende Instrument.</p>
      <div class="hero-actions"><a class="btn primary" href="#/instrumente/quiz">${icon.quiz}Quiz starten (10 Fragen)</a>${st.best != null ? `<span class="pill ${st.best >= 90 ? 'ok' : ''}">Bestes Ergebnis: ${st.best} %</span>` : ''}</div>
      <h2 class="section-title">Alle Instrumente</h2>
      <div class="in-grid">
        ${INSTR.map((it) => `<article class="in-card">${instrSvg(it)}<h3>${esc(it.name)}</h3><p><strong>Merkmal:</strong> ${esc(it.merkmal)}</p><p><strong>Verwendung:</strong> ${esc(it.zweck)}</p></article>`).join('')}
      </div>
      <p class="muted small">Die Zeichnungen sind vereinfacht. Formen und Namen unterscheiden sich je nach Hersteller – im Zweifel gilt das, was in deiner Praxis verwendet wird.</p>
    `, 'instrumente');
  }

  function viewInstrQuiz() {
    const qs = instrQuestions(10);
    let i = 0; let right = 0; const started = Date.now();
    const crumbItems = [['#/instrumente', 'Instrumentenkunde'], [null, 'Quiz']];
    function draw(sel) {
      const q = qs[i];
      const done = sel != null;
      const ok = done && q.opts[sel] === q.it;
      render(`${crumbs(crumbItems)}
        <div class="quiz-top"><span class="eyebrow">Instrumentenkunde</span><span class="muted">Frage ${i + 1} von ${qs.length}</span></div>
        ${progressBar(pct(i + (done ? 1 : 0), qs.length), 'var(--primary)')}
        ${q.kind === 'bild'
          ? `<h1 class="in-q">Wie heißt dieses Instrument?</h1><div class="in-stage">${instrSvg(q.it)}</div>
             <div class="options">${q.opts.map((o, k) => `<button class="option ${done ? (o === q.it ? 'correct' : k === sel ? 'wrong' : '') : ''}" type="button" data-k="${k}" ${done ? 'disabled' : ''}><span class="key">${'ABCD'[k]}</span><span>${esc(o.name)}</span></button>`).join('')}</div>`
          : `<h1 class="in-q">${esc(q.it.aufgabe)}</h1><p class="muted">Welches Instrument reichst du an?</p>
             <div class="in-pick">${q.opts.map((o, k) => `<button class="in-opt ${done ? (o === q.it ? 'correct' : k === sel ? 'wrong' : '') : ''}" type="button" data-k="${k}" ${done ? 'disabled' : ''} aria-label="Antwort ${'ABCD'[k]}${done ? ': ' + esc(o.name) : ''}"><span class="key">${'ABCD'[k]}</span>${instrSvg(o)}${done ? `<small>${esc(o.name)}</small>` : ''}</button>`).join('')}</div>`}
        ${done ? `<div class="feedback ${ok ? 'ok' : 'bad'}" role="status"><strong>${ok ? 'Richtig!' : `Das ist: ${esc(q.it.name)}`}</strong><p><strong>Merkmal:</strong> ${esc(q.it.merkmal)} <strong>Verwendung:</strong> ${esc(q.it.zweck)}</p></div>
          <div class="quiz-actions"><button class="btn primary" id="in-next" type="button">${i < qs.length - 1 ? 'Nächste Frage' : 'Auswertung'}${icon.arrowR}</button></div>` : ''}
      `, 'instrumente');
      if (!done) $$('[data-k]', view).forEach((b) => b.addEventListener('click', () => { const k = +b.dataset.k; if (q.opts[k] === q.it) right++; draw(k); $('#in-next')?.focus(); }));
      else $('#in-next').addEventListener('click', () => { if (i < qs.length - 1) { i++; draw(); window.scrollTo(0, 0); } else finish(); });
    }
    function finish() {
      const score = pct(right, qs.length);
      const prev = S.instr || { best: 0, rounds: 0 };
      S.instr = { best: Math.max(prev.best || 0, score), last: score, rounds: (prev.rounds || 0) + 1, at: Date.now() };
      logAct('instr', 'Instrumentenkunde', 'lf10');
      touchStreak(); save();
      const sec = Math.round((Date.now() - started) / 1000);
      render(`${crumbs(crumbItems)}
        <section class="panel st-intro">
          <span class="eyebrow">Ergebnis</span>
          <h1>${right} von ${qs.length} richtig (${score} %)</h1>
          <p class="muted">Zeit: ${Math.floor(sec / 60)}:${pad2(sec % 60)}</p>
          <div class="hero-actions"><a class="btn primary" href="#/instrumente/quiz" id="in-again">Neue Runde</a><a class="btn ghost" href="#/instrumente">Alle Instrumente ansehen</a></div>
        </section>`, 'instrumente');
      $('#in-again').addEventListener('click', (e) => { e.preventDefault(); viewInstrQuiz(); });
    }
    draw();
  }

  // ---------------------------------------------------------------------------
  // Laborbefund-Detektiv: auffällige Werte markieren (↑/↓) und richtig handeln
  // ---------------------------------------------------------------------------
  const BEF = window.MFA_BEFUNDE || [];
  const BEF_NEXT = { '': 'H', H: 'L', L: '' };
  const BEF_SIGN = { '': '', H: '↑ hoch', L: '↓ niedrig' };

  function viewBefundHome() {
    const st = S.befund || {};
    render(`
      ${crumbs([['#/', 'Übersicht'], [null, 'Laborbefund-Detektiv']])}
      <h1>Laborbefund-Detektiv</h1>
      <p class="lead">Ein Befund kommt aus dem Labor. Finde die auffälligen Werte – zu hoch oder zu niedrig – und entscheide, was jetzt zu tun ist: Ablage, Vorlage bei der Ärztin oder sofort melden?</p>
      <label class="kl-lf bef-pro"><input type="checkbox" id="bef-pro" ${S.befundPro ? 'checked' : ''}> <span><strong>Profi-Modus:</strong> Referenzbereiche ausblenden – du musst die Normwerte kennen</span></label>
      <div class="tel-grid">
        ${BEF.map((b) => { const r = st[b.id]; return `<a class="tel-card" href="#/befund/${b.id}"><span class="tel-ic">${icon.flag}</span><span><strong>${esc(b.title)}</strong><small class="muted">${esc(b.patient)}</small>${r ? `<span class="pill ${r.best === 100 ? 'ok' : ''}">Bestes: ${r.best} %</span>` : ''}</span></a>`; }).join('')}
      </div>
      <p class="muted small">Referenzbereiche unterscheiden sich je nach Labor und Methode. Welche Werte als kritisch sofort gemeldet werden, legt jedes Labor selbst fest – hier sind die kritischen Fälle bewusst eindeutig.</p>
    `, 'befund');
    $('#bef-pro').addEventListener('change', (e) => { S.befundPro = e.target.checked; save(); });
  }

  function viewBefund(id) {
    const bi = BEF.findIndex((b) => b.id === id);
    const b = BEF[bi];
    if (!b) return notFound();
    const marks = b.rows.map(() => '');
    let checked = false; let actSel = null;
    const order = shuffle(range(b.options.length));
    const pro = !!S.befundPro;

    function draw() {
      const rowsOk = b.rows.filter((r, i) => marks[i] === r[4]).length;
      render(`
        ${crumbs([['#/befund', 'Laborbefund-Detektiv'], [null, b.title]])}
        <h1 class="sr-only">Laborbefund: ${esc(b.title)}</h1>
        <section class="bef-sheet">
          <div class="bef-head"><strong>Laborbefund</strong><span>Eingang heute, 10:42 Uhr</span></div>
          <div class="bef-pat"><span>${esc(b.patient)}</span><span>${esc(b.note)}</span></div>
          <table class="bef-table">
            <thead><tr><th>Parameter</th><th>Ergebnis</th><th>Einheit</th>${pro && !checked ? '' : '<th>Referenz</th>'}<th>Deine Markierung</th></tr></thead>
            <tbody>
              ${b.rows.map((r, i) => {
                const st = checked ? (marks[i] === r[4] ? 'ok' : 'bad') : '';
                return `<tr class="${st}"><td>${esc(r[0])}</td><td class="bef-val">${esc(r[1])}</td><td>${esc(r[2])}</td>${pro && !checked ? '' : `<td class="muted">${esc(r[3])}</td>`}
                  <td><button type="button" class="bef-mark m${marks[i] || 'N'}" data-i="${i}" ${checked ? 'disabled' : ''} aria-label="${esc(r[0])}: ${marks[i] ? BEF_SIGN[marks[i]] : 'unauffällig'} – tippen zum Ändern">${marks[i] ? BEF_SIGN[marks[i]] : 'unauffällig'}</button>
                  ${checked && marks[i] !== r[4] ? `<small class="bef-sol">Richtig: ${r[4] ? BEF_SIGN[r[4]] : 'unauffällig'}</small>` : ''}</td></tr>`;
              }).join('')}
            </tbody>
          </table>
        </section>
        ${!checked ? `<p class="muted small">Tippe auf eine Markierung, um zwischen „unauffällig“, „↑ hoch“ und „↓ niedrig“ zu wechseln.</p>
          <div class="quiz-actions"><button class="btn primary" id="bef-check" type="button">Markierungen prüfen</button></div>`
          : `<div class="feedback ${rowsOk === b.rows.length ? 'ok' : 'bad'}"><strong>${rowsOk} von ${b.rows.length} Werten richtig eingeordnet.</strong></div>
          <h2 class="st-q">${esc(b.q)}</h2>
          <div class="options">${order.map((oi, pos) => { const o = b.options[oi]; const cls = actSel == null ? '' : o.ok ? 'correct' : oi === actSel ? 'wrong' : ''; return `<button class="option ${cls}" type="button" data-oi="${oi}" ${actSel != null ? 'disabled' : ''}><span class="key">${'ABC'[pos]}</span><span>${esc(o.t)}</span></button>`; }).join('')}</div>
          ${actSel != null ? `<div class="feedback ${b.options[actSel].ok ? 'ok' : 'bad'}" role="status"><strong>${b.options[actSel].ok ? 'Richtig gehandelt!' : 'Nicht optimal.'}</strong><p>${esc(b.options[actSel].fb)}</p></div>
            <div class="hero-actions"><button class="btn" id="bef-again" type="button">Noch einmal</button>${BEF[bi + 1] ? `<a class="btn primary" href="#/befund/${BEF[bi + 1].id}">Nächster Befund${icon.arrowR}</a>` : '<a class="btn primary" href="#/befund">Alle Befunde</a>'}</div>` : ''}`}
      `, 'befund');
      $$('.bef-mark', view).forEach((btn) => btn.addEventListener('click', () => { const i = +btn.dataset.i; marks[i] = BEF_NEXT[marks[i]]; draw(); $(`.bef-mark[data-i="${i}"]`).focus(); }));
      $('#bef-check')?.addEventListener('click', () => { checked = true; draw(); $('.st-q')?.scrollIntoView({ block: 'center', behavior: 'smooth' }); });
      $$('[data-oi]', view).forEach((btn) => btn.addEventListener('click', () => { actSel = +btn.dataset.oi; finish(rowsOk); draw(); }));
      $('#bef-again')?.addEventListener('click', () => viewBefund(id));
    }

    function finish(rowsOk) {
      const score = pct(rowsOk + (b.options[actSel].ok ? 2 : 0), b.rows.length + 2);
      S.befund = S.befund || {};
      const prev = S.befund[id] || { best: 0, rounds: 0 };
      S.befund[id] = { best: Math.max(prev.best, score), last: score, rounds: prev.rounds + 1, at: Date.now() };
      logAct('befund', b.title, 'lf09');
      touchStreak(); save();
    }

    draw();
  }

  // ---------------------------------------------------------------------------
  // „Sag's verständlich“: Fachsätze patientengerecht erklären, die App prüft Kernaussagen und Fachwörter
  // ---------------------------------------------------------------------------
  const VERS = window.MFA_VERSTAENDLICH || [];

  function versCheck(item, text) {
    const t = ` ${text.toLowerCase().replace(/\s+/g, ' ')} `;
    const keys = item.keys.map((k) => ({ ...k, ok: k.any.some((a) => t.includes(a)) }));
    const jargon = item.jargon.filter((j) => t.includes(j.w) && !j.explain.some((e) => t.includes(e)));
    const sentences = text.split(/[.!?]+/).map((x) => x.trim()).filter(Boolean);
    const longOnes = sentences.filter((x) => x.split(/\s+/).length > 20).length;
    const anrede = /\b(sie|ihr\w*|ihnen)\b/i.test(text);
    const score = Math.round((keys.filter((k) => k.ok).length / keys.length) * 80 + (jargon.length ? 0 : 20));
    return { keys, jargon, longOnes, anrede, score };
  }

  function viewVersHome() {
    const st = S.vers || {};
    const done = VERS.filter((v) => st[v.id]).length;
    render(`
      ${crumbs([['#/', 'Übersicht'], [null, 'Sag’s verständlich']])}
      <h1>Sag’s verständlich</h1>
      <p class="lead">Die Ärztin hat es in Fachsprache gesagt – der Patient hat es nicht verstanden. Erkläre den Satz in einfachen Worten. Die App prüft, ob die Kernaussagen drin sind und kein Fachwort unerklärt bleibt.</p>
      <div class="hero-actions"><a class="btn primary" href="#/verstaendlich/${(VERS.find((v) => !st[v.id]) || VERS[0]).id}">${done ? 'Weiter üben' : 'Los geht’s'}${icon.arrowR}</a><span class="pill">${done} von ${VERS.length} geübt</span></div>
      <div class="vs-list">
        ${VERS.map((v) => `<a class="vs-item" href="#/verstaendlich/${v.id}"><span>„${esc(v.satz)}“</span>${st[v.id] ? `<span class="pill ${st[v.id].best >= 80 ? 'ok' : ''}">${st[v.id].best} %</span>` : ''}</a>`).join('')}
      </div>
      <p class="muted small">Tipps: kurze Sätze, Alltagswörter, den Patienten mit „Sie“ ansprechen. Erkläre nur, was die Ärztin gesagt hat – Bewertungen und Prognosen bleiben bei ihr.</p>
    `, 'verstaendlich');
  }

  function viewVers(id) {
    const vi = VERS.findIndex((v) => v.id === id);
    const v = VERS[vi];
    if (!v) return notFound();
    let text = ''; let res = null;
    function draw() {
      const next = VERS[vi + 1];
      render(`
        ${crumbs([['#/verstaendlich', 'Sag’s verständlich'], [null, `Satz ${vi + 1}`]])}
        <div class="quiz-top"><span class="eyebrow">Satz ${vi + 1} von ${VERS.length}</span><span class="muted">${esc(v.wer)}</span></div>
        <section class="vs-doc"><span class="eyebrow">Die Ärztin sagt</span><p>„${esc(v.satz)}“</p></section>
        <p class="vs-ask"><strong>${esc(v.wer.split(',')[0])}</strong> schaut dich ratlos an: „Was heißt das denn?“ Die Ärztin bittet dich, es zu erklären.</p>
        <label class="sr-only" for="vs-text">Deine Erklärung</label>
        <textarea id="vs-text" class="frei-text" rows="4" placeholder="So würde ich es sagen …" ${res ? 'readonly' : ''}>${esc(text)}</textarea>
        ${!res ? `<div class="quiz-actions"><button class="btn primary" id="vs-check" type="button" ${text.trim().length < 8 ? 'disabled' : ''}>Prüfen</button></div>` : `
          <div class="feedback ${res.score >= 80 ? 'ok' : 'bad'}" role="status"><strong>${res.score >= 80 ? 'Gut verständlich!' : res.score >= 50 ? 'Schon nah dran.' : 'Da fehlt noch einiges.'} (${res.score} %)</strong></div>
          <ul class="vs-checks">
            ${res.keys.map((k) => `<li class="${k.ok ? 'ok' : 'bad'}">${k.ok ? icon.check : icon.x}<span>${esc(k.label)}</span></li>`).join('')}
            <li class="${res.jargon.length ? 'bad' : 'ok'}">${res.jargon.length ? icon.x : icon.check}<span>${res.jargon.length ? `Fachwort ohne Erklärung: ${res.jargon.map((j) => `„${esc(j.w)}“`).join(', ')}` : 'Keine unerklärten Fachwörter'}</span></li>
            ${res.longOnes ? `<li class="tip">${icon.flag}<span>Tipp: ${res.longOnes === 1 ? 'Ein Satz ist' : `${res.longOnes} Sätze sind`} sehr lang – kürzere Sätze versteht man leichter.</span></li>` : ''}
            ${!res.anrede ? `<li class="tip">${icon.flag}<span>Tipp: Sprich den Patienten direkt an („Sie“, „Ihr“).</span></li>` : ''}
          </ul>
          <section class="vs-doc muster"><span class="eyebrow">So könnte man es sagen</span><p>${esc(v.muster)}</p></section>
          <div class="hero-actions"><button class="btn" id="vs-again" type="button">Noch einmal</button>${next ? `<a class="btn primary" href="#/verstaendlich/${next.id}">Nächster Satz${icon.arrowR}</a>` : '<a class="btn primary" href="#/verstaendlich">Übersicht</a>'}</div>`}
      `, 'verstaendlich');
      const ta = $('#vs-text');
      if (!res) {
        ta.addEventListener('input', () => { text = ta.value; $('#vs-check').disabled = text.trim().length < 8; });
        $('#vs-check').addEventListener('click', () => {
          res = versCheck(v, text);
          S.vers = S.vers || {};
          const prev = S.vers[v.id] || { best: 0, rounds: 0 };
          S.vers[v.id] = { best: Math.max(prev.best, res.score), last: res.score, rounds: prev.rounds + 1, at: Date.now() };
          logAct('vers', 'Fachsprache patientengerecht erklärt', 'lf02');
          touchStreak(); save();
          draw();
        });
        ta.focus();
      } else {
        $('#vs-again').addEventListener('click', () => { res = null; draw(); });
      }
    }
    draw();
  }

  // ---------------------------------------------------------------------------
  // Spickzettel zum Ausdrucken: pro Lernfeld oder Normwerte, wahlweise nur die eigenen Lücken
  // ---------------------------------------------------------------------------
  function spickMerke(lf) {
    const out = [];
    lf.lessons.forEach((l) => {
      const doc = new DOMParser().parseFromString(`<div>${l.content}</div>`, 'text/html');
      doc.querySelectorAll('.merke').forEach((m) => { const t = m.textContent.replace(/\s+/g, ' ').trim(); if (t) out.push({ lesson: l.title, text: t.replace(/^Merke:?\s*/i, '') }); });
    });
    return out;
  }
  const spickGap = (c) => { const st = S.cards[c.id]; return !st || st.box < 3; };

  function viewSpick() {
    const o = Object.assign({ lf: LF[0].id, mode: 'alle' }, S.spick || {});
    render(`
      <div class="no-print">
        ${crumbs([['#/', 'Übersicht'], [null, 'Spickzettel']])}
        <h1>Spickzettel zum Ausdrucken</h1>
        <p class="lead">Das Wichtigste eines Lernfelds kompakt auf Papier – für die Berufsschule, die Pinnwand oder die letzte Wiederholung vor der Prüfung. Mit „Nur meine Lücken“ kommt nur drauf, was bei dir noch nicht sitzt.</p>
        <section class="panel sz-controls">
          <label>Inhalt <select id="sz-lf">
            ${LF.map((lf) => `<option value="${lf.id}" ${o.lf === lf.id ? 'selected' : ''}>LF ${lf.nr}: ${esc(lf.short || lf.title)}</option>`).join('')}
            <option value="normwerte" ${o.lf === 'normwerte' ? 'selected' : ''}>Normwerte (alle)</option>
          </select></label>
          <fieldset class="sz-mode"><legend>Umfang</legend>
            <label class="kl-lf"><input type="radio" name="sz-mode" value="alle" ${o.mode === 'alle' ? 'checked' : ''}> <span>Alles</span></label>
            <label class="kl-lf"><input type="radio" name="sz-mode" value="luecken" ${o.mode === 'luecken' ? 'checked' : ''}> <span>Nur meine Lücken</span></label>
          </fieldset>
          <button class="btn primary" id="sz-print" type="button">Drucken oder als PDF speichern</button>
        </section>
        <p class="muted small">Tipp: Im Druckdialog kannst du „Als PDF speichern“ wählen. Vorschau:</p>
      </div>
      <article class="sz-sheet" id="sz-sheet"></article>
    `, 'spickzettel');
    const fill = () => {
      o.lf = $('#sz-lf').value; o.mode = $('input[name="sz-mode"]:checked').value;
      S.spick = { lf: o.lf, mode: o.mode }; save();
      $('#sz-sheet').innerHTML = spickHtml(o);
    };
    $('#sz-lf').addEventListener('change', fill);
    $$('input[name="sz-mode"]', view).forEach((r) => r.addEventListener('change', fill));
    $('#sz-print').addEventListener('click', () => { logAct('spick', 'Spickzettel erstellt', o.lf === 'normwerte' ? null : o.lf); save(); window.print(); });
    fill();
  }

  function spickHtml(o) {
    const gaps = o.mode === 'luecken';
    const date = new Date().toLocaleDateString('de-DE');
    if (o.lf === 'normwerte') {
      const nw = window.MFA_NORMWERTE || [];
      const cats = [...new Set(nw.map((x) => x.cat))];
      return `<header class="sz-head"><div><strong>Normwerte</strong><span>Erwachsene, gängige Lehrbuchwerte</span></div><span>MediDesk · ${date}</span></header>
        <div class="sz-cols">${cats.map((c) => `<section class="sz-block"><h2>${esc(c)}</h2><dl>${nw.filter((x) => x.cat === c).map((x) => `<dt>${esc(x.q)}</dt><dd>${esc(x.options[0])}</dd>`).join('')}</dl></section>`).join('')}</div>
        <footer class="sz-foot">Referenzbereiche unterscheiden sich je nach Labor und Methode.</footer>`;
    }
    const lf = lfById.get(o.lf);
    const merke = spickMerke(lf);
    const cards = lf.cards.filter((c) => !gaps || spickGap(c));
    const wrong = gaps ? Object.keys(S.wrong).map((id) => qById.get(id)).filter((q) => q && q.id.startsWith(lf.id + '-') && q.options && q.correct) : [];
    const empty = gaps && !cards.length && !wrong.length;
    return `<header class="sz-head" style="--c:${lf.color}"><div><strong>LF ${lf.nr}: ${esc(lf.title)}</strong><span>${gaps ? 'Meine Lücken' : 'Das Wichtigste auf einen Blick'}</span></div><span>MediDesk · ${date}</span></header>
      ${empty ? '<p class="sz-empty">Keine Lücken gefunden – alle Karteikarten dieses Lernfelds sitzen und der Fehlerkorb ist leer. Stark!</p>' : ''}
      ${!gaps && merke.length ? `<section class="sz-block sz-merke"><h2>Merke</h2><ul>${merke.map((m) => `<li>${esc(m.text)}</li>`).join('')}</ul></section>` : ''}
      ${cards.length ? `<section class="sz-block"><h2>${gaps ? `Karteikarten, die noch nicht sitzen (${cards.length})` : 'Fragen und Antworten'}</h2><dl class="sz-cols">${cards.map((c) => `<div class="sz-qa"><dt>${esc(c.front)}</dt><dd>${esc(c.back)}</dd></div>`).join('')}</dl></section>` : ''}
      ${wrong.length ? `<section class="sz-block"><h2>Aus deinem Fehlerkorb (${wrong.length})</h2><dl class="sz-cols">${wrong.map((q) => `<div class="sz-qa"><dt>${esc(q.q)}</dt><dd>${esc([].concat(q.correct).map((k) => q.options[k]).join(' / '))}</dd></div>`).join('')}</dl></section>` : ''}
      <footer class="sz-foot">Erstellt mit MediDesk. ${gaps ? 'Lücken = Karteikarten, die du noch nicht dreimal in Folge gewusst hast, und Fragen im Fehlerkorb.' : ''}</footer>`;
  }

  // ---------------------------------------------------------------------------
  // Impfplan-Detektiv: Impfpass lesen, fällige Impfungen nach STIKO bestimmen
  // ---------------------------------------------------------------------------
  const IMPF = window.MFA_IMPFEN || { cases: [], vaccines: [], rules: [] };

  function viewImpfHome() {
    const st = S.impf || {};
    const done = IMPF.cases.filter((c) => st[c.id]).length;
    render(`
      ${crumbs([['#/', 'Übersicht'], [null, 'Impfplan-Detektiv']])}
      <h1>Impfplan-Detektiv</h1>
      <p class="lead">Patientinnen und Patienten legen ihren Impfpass auf den Tresen. Lies die Einträge und entscheide, welche Impfungen nach den STIKO-Empfehlungen jetzt fällig sind. Heute ist der ${IMPF.heute} – mitten in der Grippesaison.</p>
      <div class="hero-actions"><a class="btn primary" href="#/impfen/${(IMPF.cases.find((c) => !st[c.id]) || IMPF.cases[0]).id}">${done ? 'Weiter' : 'Ersten Impfpass ansehen'}${icon.arrowR}</a><span class="pill">${done} von ${IMPF.cases.length} gelöst</span></div>
      <div class="tel-grid">
        ${IMPF.cases.map((c) => { const r = st[c.id]; return `<a class="tel-card" href="#/impfen/${c.id}"><span class="tel-ic">${icon.check}</span><span><strong>${esc(c.name)}, ${c.age}</strong><small class="muted">${esc(c.info.split('.')[0])}</small>${r ? `<span class="pill ${r.best === 100 ? 'ok' : ''}">Bestes: ${r.best} %</span>` : ''}</span></a>`; }).join('')}
      </div>
      <details class="panel im-rules"><summary><strong>Die Regeln zum Nachschlagen</strong></summary><ul>${IMPF.rules.map((r) => `<li>${esc(r)}</li>`).join('')}</ul></details>
      <p class="muted small">Vereinfacht nach den STIKO-Empfehlungen 2026 (Epidemiologisches Bulletin 4/2026). Ob und womit geimpft wird, entscheidet immer die Ärztin oder der Arzt. COVID-19, Reise- und berufliche Impfungen sind hier bewusst ausgeklammert, weil sie sich oft ändern oder vom Einzelfall abhängen.</p>
    `, 'impfen');
  }

  function viewImpf(id) {
    const ci = IMPF.cases.findIndex((c) => c.id === id);
    const c = IMPF.cases[ci];
    if (!c) return notFound();
    const sel = new Set();
    let checked = false;
    const next = IMPF.cases[ci + 1];

    function draw() {
      const right = IMPF.vaccines.filter((v) => sel.has(v.id) === c.due.includes(v.id)).length;
      render(`
        ${crumbs([['#/impfen', 'Impfplan-Detektiv'], [null, c.name]])}
        <h1 class="sr-only">Impfpass von ${esc(c.name)}</h1>
        <div class="quiz-top"><span class="muted small">Fall ${ci + 1} von ${IMPF.cases.length}</span><span class="muted small">Heute: ${IMPF.heute}</span></div>
        <section class="im-pass">
          <div class="im-pass-head"><strong>Internationale Bescheinigung über Impfungen</strong><span>${esc(c.name)} · geb. ${c.born} · ${c.age} Jahre</span></div>
          ${c.pass.length ? `<table class="im-table"><thead><tr><th>Datum</th><th>Impfstoff</th><th>gegen</th></tr></thead><tbody>${c.pass.map((p) => `<tr><td>${esc(p[0])}</td><td class="im-hand">${esc(p[1])}</td><td>${esc(p[2])}</td></tr>`).join('')}</tbody></table>` : '<p class="im-empty">Kein Impfpass vorhanden – keine Nachweise.</p>'}
        </section>
        <p class="st-intro">${esc(c.info)}</p>
        <h2 class="st-q">Welche Impfungen sind heute fällig? Tippe alle an, die du der Ärztin vorschlagen würdest.</h2>
        <div class="im-grid">
          ${IMPF.vaccines.map((v) => {
            const on = sel.has(v.id); const should = c.due.includes(v.id);
            const cls = !checked ? (on ? 'on' : '') : (on === should ? 'ok' : 'bad');
            return `<button type="button" class="im-vac ${cls}" data-v="${v.id}" aria-pressed="${on}" ${checked ? 'disabled' : ''}><strong>${esc(v.name)}</strong><small>${esc(v.long)}</small>${checked ? `<span class="im-res">${should ? 'fällig' : 'nicht fällig'}${on !== should ? (should ? ' – vergessen' : ' – zu viel') : ''}</span>` : `<span class="im-res">${on ? 'fällig' : '—'}</span>`}</button>`;
          }).join('')}
        </div>
        ${!checked ? '<div class="quiz-actions"><button class="btn primary" id="im-check" type="button">Prüfen</button></div>'
          : `<div class="feedback ${right === IMPF.vaccines.length ? 'ok' : 'bad'}" role="status"><strong>${right === IMPF.vaccines.length ? 'Alles richtig erkannt!' : `${right} von ${IMPF.vaccines.length} richtig eingeordnet.`}</strong></div>
          <ul class="im-why">${IMPF.vaccines.map((v) => { const ok = sel.has(v.id) === c.due.includes(v.id); return `<li class="${ok ? 'ok' : 'bad'}">${ok ? icon.check : icon.x}<span><strong>${esc(v.name)}:</strong> ${esc(c.why[v.id])}</span></li>`; }).join('')}</ul>
          <div class="hero-actions"><button class="btn" id="im-again" type="button">Noch einmal</button>${next ? `<a class="btn primary" href="#/impfen/${next.id}">Nächster Impfpass${icon.arrowR}</a>` : '<a class="btn primary" href="#/impfen">Alle Fälle</a>'}</div>`}
      `, 'impfen');
      $$('.im-vac', view).forEach((b) => b.addEventListener('click', () => { const v = b.dataset.v; sel.has(v) ? sel.delete(v) : sel.add(v); draw(); $(`.im-vac[data-v="${v}"]`).focus(); }));
      $('#im-check')?.addEventListener('click', () => { checked = true; finish(); draw(); $('.feedback')?.scrollIntoView({ block: 'center', behavior: 'smooth' }); });
      $('#im-again')?.addEventListener('click', () => viewImpf(id));
    }

    function finish() {
      const right = IMPF.vaccines.filter((v) => sel.has(v.id) === c.due.includes(v.id)).length;
      const score = pct(right, IMPF.vaccines.length);
      S.impf = S.impf || {};
      const prev = S.impf[id] || { best: 0, rounds: 0 };
      S.impf[id] = { best: Math.max(prev.best, score), last: score, rounds: prev.rounds + 1, at: Date.now() };
      logAct('impf', 'Impfpass geprüft: ' + c.name, 'lf11');
      touchStreak(); save();
    }

    draw();
  }

  // ---------------------------------------------------------------------------
  // Abläufe sortieren: Arbeitsschritte in die richtige Reihenfolge tippen
  // ---------------------------------------------------------------------------
  const ABL = window.MFA_ABLAEUFE || [];

  // Längste Teilfolge in richtiger Reihenfolge – ein einzelner verrutschter Schritt kostet nur einen Punkt
  function ablInOrder(seq) {
    const n = seq.length; const len = Array(n).fill(1); const prev = Array(n).fill(-1);
    for (let i = 0; i < n; i++) for (let j = 0; j < i; j++) if (seq[j] < seq[i] && len[j] + 1 > len[i]) { len[i] = len[j] + 1; prev[i] = j; }
    let best = 0; for (let i = 1; i < n; i++) if (len[i] > len[best]) best = i;
    const keep = new Set(); for (let i = n ? best : -1; i >= 0; i = prev[i]) keep.add(i);
    return keep;
  }

  function viewAblHome() {
    const st = S.abl || {};
    render(`
      ${crumbs([['#/', 'Übersicht'], [null, 'Abläufe sortieren']])}
      <h1>Abläufe sortieren</h1>
      <p class="lead">In der praktischen Prüfung zählt nicht nur, <em>was</em> du tust, sondern in welcher Reihenfolge. Bring die Arbeitsschritte in die richtige Abfolge – vertauschte Schritte, die gefährlich sind, markiert die App als kritischen Fehler.</p>
      <div class="tel-grid">
        ${ABL.map((a) => { const r = st[a.id]; return `<a class="tel-card" href="#/ablaeufe/${a.id}"><span class="tel-ic">${icon.flag}</span><span><strong>${esc(a.title)}</strong><small class="muted">${a.steps.length} Schritte · LF ${lfById.get(a.lf) ? lfById.get(a.lf).nr : ''}</small>${r ? `<span class="pill ${r.best === 100 ? 'ok' : ''}">Bestes: ${r.best} %</span>` : ''}</span></a>`; }).join('')}
      </div>
      <p class="muted small">Die Abläufe sind die üblichen Lehrbuch-Reihenfolgen. In deiner Praxis kann es kleine Abweichungen geben – richte dich dort nach dem Hygieneplan und den Standards deiner Praxis.</p>
    `, 'ablaeufe');
  }

  function viewAbl(id) {
    const ai = ABL.findIndex((a) => a.id === id);
    const a = ABL[ai];
    if (!a) return notFound();
    const pool = shuffle(range(a.steps.length));
    const placed = [];
    let checked = false;
    const next = ABL[ai + 1];

    function draw() {
      const keep = checked ? ablInOrder(placed) : new Set();
      const crit = checked ? a.rules.filter(([x, y]) => placed.indexOf(x) > placed.indexOf(y)) : [];
      const score = checked ? Math.max(0, pct(keep.size, a.steps.length) - crit.length * 10) : 0;
      render(`
        ${crumbs([['#/ablaeufe', 'Abläufe sortieren'], [null, a.title]])}
        <h1>${esc(a.title)}</h1>
        <p class="muted">${checked ? '' : 'Tippe die Schritte in der richtigen Reihenfolge an. Ein Tipp auf einen eingeordneten Schritt legt ihn zurück.'}</p>
        <ol class="ab-list">
          ${placed.map((si, pos) => `<li><button type="button" class="ab-step placed ${checked ? (keep.has(pos) ? 'ok' : 'bad') : ''}" data-back="${pos}" ${checked ? 'disabled' : ''}><span class="ab-nr">${pos + 1}</span><span>${esc(a.steps[si])}</span>${checked && !keep.has(pos) ? `<small class="ab-sol">gehört an Stelle ${si + 1}</small>` : ''}</button></li>`).join('')}
          ${!checked ? range(a.steps.length - placed.length).map((k) => `<li><span class="ab-slot"><span class="ab-nr">${placed.length + k + 1}</span></span></li>`).join('') : ''}
        </ol>
        ${!checked && pool.length ? `<h2 class="section-title">Noch einzuordnen</h2><div class="ab-pool">${pool.map((si) => `<button type="button" class="ab-step" data-take="${si}">${esc(a.steps[si])}</button>`).join('')}</div>` : ''}
        ${!checked && !pool.length ? '<div class="quiz-actions"><button class="btn primary" id="ab-check" type="button">Reihenfolge prüfen</button></div>' : ''}
        ${checked ? `<div class="feedback ${score === 100 ? 'ok' : 'bad'}" role="status"><strong>${score === 100 ? 'Perfekt – alles in der richtigen Reihenfolge!' : `${keep.size} von ${a.steps.length} Schritten in richtiger Abfolge${crit.length ? ` · ${crit.length} kritische${crit.length === 1 ? 'r' : ''} Fehler` : ''} (${score} %)`}</strong></div>
          ${crit.length ? `<div class="panel ab-crit"><h2 class="section-title">Kritisch vertauscht</h2><ul>${crit.map(([x, y, why]) => `<li><strong>„${esc(a.steps[x])}“</strong> muss vor <strong>„${esc(a.steps[y])}“</strong> kommen. ${esc(why)}</li>`).join('')}</ul></div>` : ''}
          ${score < 100 ? `<details class="panel"><summary><strong>Richtige Reihenfolge anzeigen</strong></summary><ol class="ab-right">${a.steps.map((t) => `<li>${esc(t)}</li>`).join('')}</ol></details>` : ''}
          <div class="hero-actions"><button class="btn" id="ab-again" type="button">Noch einmal</button>${next ? `<a class="btn primary" href="#/ablaeufe/${next.id}">Nächster Ablauf${icon.arrowR}</a>` : '<a class="btn primary" href="#/ablaeufe">Alle Abläufe</a>'}</div>` : ''}
      `, 'ablaeufe');
      $$('[data-take]', view).forEach((b) => b.addEventListener('click', () => { const si = +b.dataset.take; pool.splice(pool.indexOf(si), 1); placed.push(si); draw(); ($('[data-take]') || $('#ab-check'))?.focus(); }));
      $$('[data-back]', view).forEach((b) => b.addEventListener('click', () => { const [si] = placed.splice(+b.dataset.back, 1); pool.push(si); draw(); }));
      $('#ab-check')?.addEventListener('click', () => { checked = true; draw(); finish(); $('.feedback')?.scrollIntoView({ block: 'center', behavior: 'smooth' }); });
      $('#ab-again')?.addEventListener('click', () => viewAbl(id));
      return score;
    }

    function finish() {
      const keep = ablInOrder(placed);
      const crit = a.rules.filter(([x, y]) => placed.indexOf(x) > placed.indexOf(y)).length;
      const score = Math.max(0, pct(keep.size, a.steps.length) - crit * 10);
      S.abl = S.abl || {};
      const prev = S.abl[id] || { best: 0, rounds: 0 };
      S.abl[id] = { best: Math.max(prev.best, score), last: score, rounds: prev.rounds + 1, at: Date.now() };
      logAct('abl', 'Ablauf geübt: ' + a.title, a.lf);
      touchStreak(); save();
    }

    draw();
  }

  // ---------------------------------------------------------------------------
  // Wartezimmer-Manager: Echtzeit – Patienten auf Räume verteilen, Notfälle selbst erkennen
  // ---------------------------------------------------------------------------
  const WZ = window.MFA_WARTEZIMMER || { rooms: [], patients: [], targets: {} };
  const wzTime = (m) => `${pad2(8 + Math.floor(m / 60))}:${pad2(m % 60)}`;

  function viewWz() {
    const st = S.wz || {};
    render(`
      ${crumbs([['#/', 'Übersicht'], [null, 'Wartezimmer-Manager']])}
      <h1>Wartezimmer-Manager</h1>
      <p class="lead">Ein Vormittag am Empfang, in Echtzeit. Patientinnen und Patienten kommen nach und nach an. Du schickst sie in den richtigen Raum – und zwar in der richtigen Reihenfolge der Stationen. Ob jemand ein Notfall ist, steht nirgends: Das musst du selbst erkennen.</p>
      <section class="panel">
        <h2 class="section-title">So geht’s</h2>
        <ol class="wz-how">
          <li>Tippe im Wartezimmer auf eine Person, dann auf einen freien Raum.</li>
          <li>Wer mehrere Stationen braucht (zum Beispiel erst Labor, dann Ärztin), kommt danach zurück ins Wartezimmer.</li>
          <li>Ist ein Raum belegt, kannst du die Behandlung unterbrechen – das lohnt sich aber nur bei einem echten Notfall.</li>
          <li>Ziel: Notfälle in höchstens ${WZ.targets[1]} Minuten in einen Raum, dringende Fälle in ${WZ.targets[2]}, Routine in ${WZ.targets[3]} Minuten Wartezeit.</li>
        </ol>
        <fieldset class="sz-mode"><legend>Tempo</legend>
          <label class="kl-lf"><input type="radio" name="wz-speed" value="1000" checked> <span>Normal (1 Minute = 1 Sekunde)</span></label>
          <label class="kl-lf"><input type="radio" name="wz-speed" value="2000"> <span>Gemütlich</span></label>
          <label class="kl-lf"><input type="radio" name="wz-speed" value="500"> <span>Stoßzeit</span></label>
        </fieldset>
        <div class="hero-actions"><button class="btn primary" id="wz-start" type="button">Praxis öffnen${icon.arrowR}</button>${st.best != null ? `<span class="pill ${st.best >= 90 ? 'ok' : ''}">Bestes Ergebnis: ${st.best} %</span>` : ''}</div>
      </section>
    `, 'wartezimmer');
    $('#wz-start').addEventListener('click', () => wzRun(+$('input[name="wz-speed"]:checked').value));
  }

  function wzRun(speed) {
    const P = WZ.patients.map((p) => ({ ...p, state: 'out', step: 0, left: 0, firstWait: null, waited: 0, since: null }));
    const rooms = Object.fromEntries(WZ.rooms.map((r) => [r.id, null]));
    let now = 0; let sel = null; let paused = false; let timer = null;
    let wrong = 0; let needless = 0; let goodInterrupt = 0;
    const log = [];
    const roomName = (id) => WZ.rooms.find((r) => r.id === id).name;

    render(`
      ${crumbs([['#/wartezimmer', 'Wartezimmer-Manager'], [null, 'Vormittag']])}
      <h1 class="sr-only">Wartezimmer-Manager läuft</h1>
      <div class="wz-top"><span class="wz-clock" id="wz-clock">08:00</span><span class="muted small" id="wz-status" role="status"></span><button class="btn ghost" id="wz-pause" type="button">Pause</button></div>
      <div id="wz-board"></div>
    `, 'wartezimmer');

    function tick() {
      // Ankünfte
      P.forEach((p) => { if (p.state === 'out' && p.t <= now) { p.state = 'wait'; p.since = now; say(`${wzTime(now)}: ${p.name} ist angekommen.`); } });
      // Räume
      Object.keys(rooms).forEach((rid) => {
        const p = rooms[rid]; if (!p) return;
        p.left -= 1;
        if (p.left <= 0) {
          rooms[rid] = null; p.step += 1;
          if (p.step >= p.route.length) { p.state = 'done'; p.doneAt = now; }
          else { p.state = 'wait'; p.since = now; }
        }
      });
      if (P.every((p) => p.state === 'done') || now >= 210) return end();
      draw();
      now += 1;
    }

    function say(t) { const s = $('#wz-status'); if (s) s.textContent = t; }

    function send(p, rid) {
      const need = p.route[p.step][0];
      if (need !== rid) { wrong += 1; say(`${p.name} braucht als Nächstes: ${roomName(need)}.`); toast(`Falsche Station – als Nächstes: ${roomName(need)}`); return; }
      const cur = rooms[rid];
      if (cur) {
        // Unterbrechen
        if (p.prio === 1) goodInterrupt += 1; else needless += 1;
        cur.state = 'wait'; cur.since = now; log.push(`${wzTime(now)}: ${cur.name} unterbrochen für ${p.name}`);
      }
      p.waited += now - p.since;
      if (p.firstWait == null) p.firstWait = now - p.since;
      p.state = 'room'; p.left = p.left > 0 && p.room === rid ? p.left : p.route[p.step][1]; p.room = rid;
      rooms[rid] = p; sel = null;
      say(`${p.name} → ${roomName(rid)}`);
      draw();
    }

    function draw() {
      const board = $('#wz-board'); if (!board) return;
      const focusKey = document.activeElement && (document.activeElement.dataset.p || document.activeElement.dataset.r);
      $('#wz-clock').textContent = wzTime(now);
      const waiting = P.filter((p) => p.state === 'wait');
      const selP = P.find((p) => p.id === sel);
      board.innerHTML = `
        <div class="wz-layout">
          <section class="wz-wait" aria-label="Wartezimmer">
            <h2 class="section-title">Wartezimmer (${waiting.length})</h2>
            ${waiting.length ? waiting.map((p) => `<button type="button" class="wz-pat ${sel === p.id ? 'sel' : ''}" data-p="${p.id}" aria-pressed="${sel === p.id}">
              <span class="wz-name"><strong>${esc(p.name)}</strong><span class="wz-w ${now - p.since > 15 ? 'long' : ''}">wartet ${now - p.since} min</span></span>
              <span class="wz-text">${esc(p.text)}</span>
              <span class="wz-route">${p.route.map(([r], i) => `<span class="${i < p.step ? 'done' : i === p.step ? 'next' : ''}">${esc(roomName(r))}</span>`).join('<span aria-hidden="true">›</span>')}</span>
            </button>`).join('') : '<p class="muted">Gerade wartet niemand.</p>'}
          </section>
          <section class="wz-rooms" aria-label="Räume">
            ${WZ.rooms.map((r) => { const p = rooms[r.id]; return `<button type="button" class="wz-room ${p ? 'busy' : 'free'} ${selP ? 'armed' : ''}" data-r="${r.id}">
              <strong>${esc(r.name)}</strong><small>${esc(r.who)}</small>
              <span class="wz-occ">${p ? `${esc(p.name)} · noch ${p.left} min` : 'frei'}</span>
              ${selP ? `<span class="wz-act">${p ? 'Unterbrechen' : 'Hierher schicken'}</span>` : ''}
            </button>`; }).join('')}
          </section>
        </div>
        <p class="muted small">${P.filter((p) => p.state === 'done').length} von ${P.length} fertig · ${P.filter((p) => p.state === 'out').length} kommen noch</p>`;
      if (focusKey) { const el = board.querySelector(`[data-p="${focusKey}"],[data-r="${focusKey}"]`); if (el) el.focus(); }
    }

    $('#wz-board').addEventListener('click', (e) => {
      const pb = e.target.closest('[data-p]'); const rb = e.target.closest('[data-r]');
      if (pb) { sel = sel === pb.dataset.p ? null : pb.dataset.p; draw(); return; }
      if (rb) {
        const p = P.find((x) => x.id === sel);
        if (!p) { say('Wähle zuerst eine Person im Wartezimmer.'); return; }
        send(p, rb.dataset.r);
      }
    });
    $('#wz-pause').addEventListener('click', () => {
      paused = !paused; $('#wz-pause').textContent = paused ? 'Weiter' : 'Pause';
      if (paused) { clearInterval(timer); say('Pausiert.'); } else timer = setInterval(tick, speed);
    });

    function end() {
      clearInterval(timer); cleanup = null;
      const rows = P.map((p) => {
        const w = p.prio === 1 ? (p.firstWait == null ? 999 : p.firstWait) : p.waited;
        return { p, w, ok: w <= WZ.targets[p.prio] };
      });
      const late = (k) => rows.filter((r) => r.p.prio === k && !r.ok).length;
      const score = Math.max(0, 100 - 20 * late(1) - 6 * late(2) - 3 * late(3) - 3 * wrong - 8 * needless);
      const prev = S.wz || { best: null, rounds: 0 };
      S.wz = { best: Math.max(prev.best || 0, score), last: score, rounds: (prev.rounds || 0) + 1, at: Date.now() };
      logAct('wz', 'Wartezimmer gemanagt', 'lf02');
      touchStreak(); save();
      const g = grade(score);
      $('#wz-board').innerHTML = `
        <div class="feedback ${score >= 80 ? 'ok' : 'bad'}" role="status"><strong>Praxis geschlossen um ${wzTime(now)} – ${score} % (Note ${g.note}).</strong>
          <p>${late(1) ? `${late(1)} Notfall/Notfälle zu spät versorgt. ` : 'Alle Notfälle schnell erkannt. '}${wrong ? `${wrong}× falsche Station. ` : ''}${needless ? `${needless}× unnötig unterbrochen. ` : ''}${goodInterrupt ? `${goodInterrupt}× zu Recht für einen Notfall unterbrochen.` : ''}</p></div>
        <div class="table-wrap"><table class="wz-table"><thead><tr><th>Person</th><th>Wartezeit</th><th>Ziel</th><th>Einschätzung</th></tr></thead><tbody>
          ${rows.map(({ p, w, ok }) => `<tr class="${ok ? 'ok' : 'bad'}"><td><strong>${esc(p.name)}</strong></td><td>${w === 999 ? 'nicht versorgt' : `${w} min`}${p.prio === 1 ? ' bis Raum' : ''}</td><td>≤ ${WZ.targets[p.prio]} min</td><td>${p.prio === 1 ? '<span class="pill wz-p1">Notfall</span> ' : p.prio === 2 ? '<span class="pill">zeitnah</span> ' : ''}${esc(p.flag)}</td></tr>`).join('')}
        </tbody></table></div>
        <div class="hero-actions"><button class="btn primary" id="wz-again" type="button">Neuer Vormittag</button><a class="btn" href="#/wartezimmer">Zur Übersicht</a></div>`;
      $('#wz-again').addEventListener('click', () => wzRun(speed));
      $('#wz-pause').hidden = true;
    }

    cleanup = () => clearInterval(timer);
    tick();
    timer = setInterval(tick, speed);
  }

  // ---------------------------------------------------------------------------
  // Mehrsprachig: Praxiswörter mit Übersetzung, Aussprache und Quiz
  // ---------------------------------------------------------------------------
  const SPR = window.MFA_SPRACHEN || { langs: [], groups: [] };
  const sprIdx = (lang) => 1 + SPR.langs.findIndex((l) => l.id === lang);
  const sprLang = () => SPR.langs.find((l) => l.id === (S.sprache && S.sprache.lang)) || SPR.langs[0];

  function viewSprachen() {
    const L = sprLang(); const li = sprIdx(L.id);
    const st = S.sprache || {};
    render(`
      ${crumbs([['#/', 'Übersicht'], [null, 'Mehrsprachig']])}
      <h1>Mehrsprachig: Praxiswörter</h1>
      <p class="lead">Die wichtigsten Wörter und Sätze aus dem Praxisalltag – auf Deutsch zum Anhören und mit Übersetzung. Zum Lernen, wenn Deutsch nicht deine erste Sprache ist, und als Hilfe am Empfang, wenn eine Patientin wenig Deutsch spricht.</p>
      <div class="sp-langs" role="radiogroup" aria-label="Sprache wählen">
        ${SPR.langs.map((l) => `<button type="button" class="bh-chip ${l.id === L.id ? 'on' : ''}" role="radio" aria-checked="${l.id === L.id}" data-lang="${l.id}"><span lang="${l.id}" dir="${l.dir}">${esc(l.name)}</span> <small>${esc(l.de)}</small></button>`).join('')}
      </div>
      <div class="hero-actions"><a class="btn primary" href="#/sprachen/quiz">Quiz: ${esc(L.de)} ↔ Deutsch${icon.arrowR}</a>${st.best && st.best[L.id] != null ? `<span class="pill ${st.best[L.id] >= 90 ? 'ok' : ''}">Bestes Quiz: ${st.best[L.id]} %</span>` : ''}</div>
      <p class="sp-note">Die Übersetzungen sind sorgfältig erstellt, aber nicht von Muttersprachlerinnen und Muttersprachlern geprüft. Für Aufklärungsgespräche, Einwilligungen und Diagnosen gilt: professionell dolmetschen lassen – nicht mit Wortlisten.</p>
      ${SPR.groups.map((g) => `<section class="sp-group"><h2 class="section-title">${esc(g.title)}</h2><div class="sp-list">
        ${g.words.map((w, wi) => `<div class="sp-row"><button type="button" class="sp-say" data-say="${esc(w[0])}" aria-label="„${esc(w[0])}“ vorlesen" ${canSpeak ? '' : 'hidden'}>${speakerIcon}</button><span class="sp-de">${esc(w[0])}</span><span class="sp-tr" lang="${L.id}" dir="${L.dir}">${esc(w[li])}</span></div>`).join('')}
      </div></section>`).join('')}
    `, 'sprachen');
    $$('[data-lang]', view).forEach((b) => b.addEventListener('click', () => { S.sprache = { ...(S.sprache || {}), lang: b.dataset.lang }; save(); viewSprachen(); $(`[data-lang="${b.dataset.lang}"]`)?.focus(); }));
    $$('[data-say]', view).forEach((b) => b.addEventListener('click', () => speakText(b.dataset.say, { rate: 0.9 })));
  }

  function viewSprQuiz() {
    const L = sprLang(); const li = sprIdx(L.id);
    const pool = SPR.groups.filter((g) => g.id !== 'saetze').flatMap((g) => g.words);
    const qs = shuffle(pool).slice(0, 10).map((w, i) => {
      const toDe = i % 2 === 0; // abwechselnd: Übersetzung → Deutsch, Deutsch → Übersetzung
      const others = shuffle(pool.filter((x) => x !== w)).slice(0, 3);
      const opts = shuffle([w, ...others]);
      return { w, toDe, opts, right: opts.indexOf(w) };
    });
    let i = 0; let ok = 0; let picked = null;

    function draw() {
      if (i >= qs.length) return done();
      const q = qs[i];
      const ask = q.toDe ? `<span lang="${L.id}" dir="${L.dir}">${esc(q.w[li])}</span>` : esc(q.w[0]);
      render(`
        ${crumbs([['#/sprachen', 'Mehrsprachig'], [null, `Quiz ${L.de}`]])}
        <div class="quiz-top"><span class="muted small">Frage ${i + 1} von ${qs.length}</span><span class="muted small">${ok} richtig</span></div>
        ${progressBar(pct(i, qs.length))}
        <h1 class="sp-ask">${ask}</h1>
        <p class="muted">${q.toDe ? 'Welches deutsche Wort ist gemeint?' : `Was heißt das auf ${esc(L.de)}?`}</p>
        <div class="options">${q.opts.map((o, k) => { const cls = picked == null ? '' : k === q.right ? 'correct' : k === picked ? 'wrong' : ''; return `<button class="option ${cls}" type="button" data-k="${k}" ${picked != null ? 'disabled' : ''}><span class="key">${'ABCD'[k]}</span>${q.toDe ? `<span>${esc(o[0])}</span>` : `<span lang="${L.id}" dir="${L.dir}">${esc(o[li])}</span>`}</button>`; }).join('')}</div>
        ${picked != null ? `<div class="quiz-actions">${canSpeak ? `<button class="btn ghost" id="sp-say" type="button">${speakerIcon} Deutsch anhören</button>` : ''}<button class="btn primary" id="sp-next" type="button">${i + 1 < qs.length ? 'Weiter' : 'Auswertung'}${icon.arrowR}</button></div>` : ''}
      `, 'sprachen');
      $$('[data-k]', view).forEach((b) => b.addEventListener('click', () => { picked = +b.dataset.k; if (picked === q.right) ok += 1; draw(); $('#sp-next')?.focus(); }));
      $('#sp-say')?.addEventListener('click', () => speakText(q.w[0], { rate: 0.9 }));
      $('#sp-next')?.addEventListener('click', () => { i += 1; picked = null; draw(); });
    }

    function done() {
      const score = pct(ok, qs.length);
      const best = { ...((S.sprache && S.sprache.best) || {}) };
      best[L.id] = Math.max(best[L.id] || 0, score);
      S.sprache = { ...(S.sprache || {}), lang: L.id, best };
      logAct('sprache', `Praxiswörter ${L.de}–Deutsch geübt`, 'lf02');
      touchStreak(); save();
      render(`
        ${crumbs([['#/sprachen', 'Mehrsprachig'], [null, 'Auswertung']])}
        <h1>${ok} von ${qs.length} richtig</h1>
        <div class="feedback ${score >= 80 ? 'ok' : 'bad'}"><strong>${score >= 80 ? 'Sehr gut!' : 'Weiter üben – die Wörter kommen im Alltag ständig vor.'} (${score} %)</strong></div>
        <div class="hero-actions"><button class="btn primary" id="sp-again" type="button">Neues Quiz</button><a class="btn" href="#/sprachen">Zur Wortliste</a></div>
      `, 'sprachen');
      $('#sp-again').addEventListener('click', viewSprQuiz);
    }

    draw();
  }

  // ---------------------------------------------------------------------------
  // Wochenbericht: druckbare Lernwoche für Azubi und Ausbilder (aus S.log, S.stats, S.wrong)
  // ---------------------------------------------------------------------------
  function wbLfStand() {
    // Gesamtstand je Lernfeld aus allen bisherigen Antworten (mind. 5 Antworten)
    const agg = {};
    Object.entries(S.stats || {}).forEach(([id, st]) => { const lf = lfOfId(id); if (!lf) return; const a = agg[lf] = agg[lf] || [0, 0]; a[0] += st[0]; a[1] += st[1]; });
    return Object.entries(agg).filter(([, a]) => a[1] >= 5).map(([id, a]) => ({ lf: lfById.get(id), rate: pct(a[0], a[1]), n: a[1] })).filter((x) => x.lf).sort((a, b) => b.rate - a.rate);
  }

  function viewWoche(offset) {
    offset = Math.min(0, +offset || 0);
    const mon = mondayOf(new Date()); mon.setDate(mon.getDate() + offset * 7);
    const sun = new Date(mon); sun.setDate(sun.getDate() + 6);
    const w = berichtWeek(mon);
    const name = (S.woche && S.woche.name) || '';
    const stand = wbLfStand();
    const strong = stand.filter((x) => x.rate >= 75).slice(0, 3);
    const weak = stand.filter((x) => x.rate < 75).slice(-3).reverse();
    const lfs = Object.entries(w.lfCount).sort((a, b) => b[1] - a[1]).map(([id, n]) => ({ lf: lfById.get(id), n })).filter((x) => x.lf);
    const acts = {};
    Object.entries(w.did).forEach(([k, n]) => { const [kind, label] = k.split('|'); const t = KIND_TEXT[kind] || kind; (acts[t] = acts[t] || { n: 0, labels: new Set() }).n += n; if (label && kind !== 'lesson' && kind !== 'hoer') acts[t].labels.add(label); });
    const lessons = [...new Set(Object.keys(w.did).filter((k) => /^(lesson|hoer)\|/.test(k)).map((k) => k.split('|')[1]))];
    const wrongN = Object.keys(S.wrong || {}).filter((id) => qById.has(id)).length;
    const dayN = (d) => { const e = (S.log || {})[dayKey(d)]; return e ? e.q + Object.values(e.did).reduce((a, b) => a + b, 0) : 0; };
    const maxN = Math.max(1, ...w.days.map(dayN));
    render(`
      <div class="no-print">
        ${crumbs([['#/', 'Übersicht'], [null, 'Wochenbericht']])}
        <h1>Wochenbericht</h1>
        <p class="lead">Deine Lernwoche auf einer Seite – zum Ausdrucken oder als PDF für das Gespräch mit deiner Ausbilderin oder deinem Ausbilder. Mit Unterschriftszeilen, damit ihr festhalten könnt, dass ihr darüber gesprochen habt.</p>
        <div class="bh-week">
          <a class="btn ghost" href="#/wochenbericht/${offset - 1}" aria-label="Vorige Woche">${icon.arrowL}</a>
          <div><strong>KW ${isoWeek(mon)}</strong><span class="muted">${fmtD(mon)} – ${fmtD(sun)}</span></div>
          ${offset < 0 ? `<a class="btn ghost" href="#/wochenbericht/${offset + 1}" aria-label="Nächste Woche">${icon.arrowR}</a>` : '<span class="bh-spacer"></span>'}
        </div>
        <section class="panel sz-controls">
          <label>Dein Name (nur für den Ausdruck, bleibt auf dem Gerät) <input id="wb-name" type="text" value="${esc(name)}" autocomplete="name" maxlength="60"></label>
          <button class="btn primary" id="wb-print" type="button">Drucken oder als PDF speichern</button>
        </section>
      </div>
      <article class="sz-sheet wb-sheet">
        <header class="sz-head"><div><strong>Wochenbericht · KW ${isoWeek(mon)}</strong><span>${fmtD(mon)} – ${fmtD(sun)}${name ? ` · ${esc(name)}` : ''}</span></div><span>MediDesk</span></header>
        ${w.active.length ? '' : '<p class="sz-empty">In dieser Woche wurde nicht mit MediDesk gelernt.</p>'}
        <section class="sz-block"><h2>Lernaktivität</h2>
          <div class="wb-days">${w.days.map((d) => { const n = dayN(d); return `<div class="wb-day"><div class="wb-bar"><span style="height:${Math.round((n / maxN) * 100)}%"></span></div><small>${['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'][(d.getDay() + 6) % 7]}</small><b>${n}</b></div>`; }).join('')}</div>
          <div class="wb-kpis"><div><b>${w.active.length}</b><small>Lerntage</small></div><div><b>${w.q}</b><small>Fragen beantwortet</small></div><div><b>${w.q ? pct(w.ok, w.q) + ' %' : '–'}</b><small>richtig</small></div><div><b>${wrongN}</b><small>Fragen im Fehlerkorb</small></div></div>
        </section>
        <div class="sz-cols">
          <section class="sz-block"><h2>Bearbeitete Lernfelder</h2>${lfs.length ? `<ul>${lfs.map((x) => `<li>LF ${x.lf.nr}: ${esc(x.lf.short || x.lf.title)} <small>(${x.n})</small></li>`).join('')}</ul>` : '<p>–</p>'}</section>
          <section class="sz-block"><h2>Übungen</h2>${Object.keys(acts).length ? `<ul>${Object.entries(acts).map(([t, a]) => `<li>${esc(t)} <small>(${a.n}×)</small>${a.labels.size ? `<br><small>${esc([...a.labels].slice(0, 3).join(', '))}${a.labels.size > 3 ? ' …' : ''}</small>` : ''}</li>`).join('')}</ul>` : '<p>–</p>'}</section>
        </div>
        ${lessons.length ? `<section class="sz-block"><h2>Gelesene Lektionen</h2><p>${esc(lessons.join(' · '))}</p></section>` : ''}
        <div class="sz-cols">
          <section class="sz-block"><h2>Stärken (Gesamtstand)</h2>${strong.length ? `<ul>${strong.map((x) => `<li>LF ${x.lf.nr}: ${esc(x.lf.short || x.lf.title)} – ${x.rate} %</li>`).join('')}</ul>` : '<p>Noch zu wenige Antworten für eine Auswertung.</p>'}</section>
          <section class="sz-block"><h2>Daran arbeiten</h2>${weak.length ? `<ul>${weak.map((x) => `<li>LF ${x.lf.nr}: ${esc(x.lf.short || x.lf.title)} – ${x.rate} %</li>`).join('')}</ul>` : '<p>Keine Lernfelder unter 75 %.</p>'}</section>
        </div>
        <section class="sz-block wb-talk"><h2>Gespräch mit der Ausbilderin / dem Ausbilder</h2>
          <div class="wb-lines"><span>Was lief gut?</span><span>Was üben wir nächste Woche in der Praxis?</span></div>
          <div class="wb-sign"><div><span></span><small>Datum, Unterschrift Auszubildende/r</small></div><div><span></span><small>Datum, Unterschrift Ausbilder/in</small></div></div>
        </section>
        <footer class="sz-foot">Automatisch erstellt aus dem Lernprotokoll in MediDesk (nur auf diesem Gerät gespeichert). Der Wochenbericht ersetzt nicht den Ausbildungsnachweis nach Vorgabe der Ärztekammer.</footer>
      </article>
    `, 'wochenbericht');
    $('#wb-name').addEventListener('change', (e) => { S.woche = { ...(S.woche || {}), name: e.target.value.trim() }; save(); viewWoche(offset); });
    $('#wb-print').addEventListener('click', () => { S.woche = { ...(S.woche || {}), name: $('#wb-name').value.trim() }; save(); window.print(); });
  }

  // ---------------------------------------------------------------------------
  // Hygiene-Check: Händedesinfektion im Ablauf platzieren und den Moment benennen
  // ---------------------------------------------------------------------------
  const HY = window.MFA_HYGIENE || { moments: [], cases: [] };

  function viewHyHome() {
    const st = S.hyg || {};
    render(`
      ${crumbs([['#/', 'Übersicht'], [null, 'Hygiene-Check']])}
      <h1>Hygiene-Check: Wann Hände desinfizieren?</h1>
      <p class="lead">Ein Arbeitsablauf, Schritt für Schritt. Setze die Händedesinfektion genau dorthin, wo sie hingehört – und benenne, welcher der 5 Momente gilt. Zu viel ist kein Fehler im echten Leben, aber hier zählt, ob du die Momente sicher erkennst.</p>
      <section class="panel hy-moments"><h2 class="section-title">Die 5 Momente der Händedesinfektion</h2><ol>${HY.moments.map((m) => `<li>${esc(m.t)}</li>`).join('')}</ol></section>
      <div class="tel-grid">
        ${HY.cases.map((c) => { const r = st[c.id]; return `<a class="tel-card" href="#/hygiene/${c.id}"><span class="tel-ic">${icon.check}</span><span><strong>${esc(c.title)}</strong><small class="muted">${c.steps.length} Schritte</small>${r ? `<span class="pill ${r.best === 100 ? 'ok' : ''}">Bestes: ${r.best} %</span>` : ''}</span></a>`; }).join('')}
      </div>
      <p class="muted small">Grundlage: das Modell „5 Momente der Händehygiene“ der WHO, wie es die Aktion Saubere Hände auch für Arztpraxen empfiehlt. Maßgeblich ist der Hygieneplan deiner Praxis.</p>
    `, 'hygiene');
  }

  function viewHy(id) {
    const ci = HY.cases.findIndex((c) => c.id === id);
    const c = HY.cases[ci];
    if (!c) return notFound();
    const marks = {}; // Lücke -> gewählter Moment (0 = noch keiner)
    let checked = false;
    const next = HY.cases[ci + 1];
    const req = Object.keys(c.gaps).map(Number);

    function evalGap(g) {
      const need = c.gaps[g]; const on = g in marks; const opt = c.opt.includes(g);
      if (need) return on ? (need.includes(marks[g]) ? 'ok' : 'half') : 'miss';
      if (on && !opt) return 'extra';
      return opt && on ? 'opt' : '';
    }

    function score() {
      let pts = 0;
      req.forEach((g) => { if (g in marks) { pts += 1; if (c.gaps[g].includes(marks[g])) pts += 1; } });
      const extra = Object.keys(marks).map(Number).filter((g) => !c.gaps[g] && !c.opt.includes(g)).length;
      return Math.max(0, pct(pts - extra, req.length * 2));
    }

    function gapHtml(g) {
      const on = g in marks; const ev = checked ? evalGap(g) : '';
      const label = { ok: 'richtig', half: 'Stelle richtig, Moment falsch', miss: 'fehlt', extra: 'hier nicht nötig', opt: 'nicht bewertet' }[ev] || '';
      return `<li class="hy-gap ${on ? 'on' : ''} ${ev}">
        <button type="button" class="hy-toggle" data-g="${g}" aria-pressed="${on}" ${checked ? 'disabled' : ''}>${on ? '✓ Hände desinfizieren' : '+ hier desinfizieren?'}</button>
        ${on ? `<select class="hy-sel" data-sel="${g}" aria-label="Welcher Moment?" ${checked ? 'disabled' : ''}><option value="0">Welcher Moment?</option>${HY.moments.map((m) => `<option value="${m.nr}" ${marks[g] === m.nr ? 'selected' : ''}>${m.nr}: ${esc(m.t)}</option>`).join('')}</select>` : ''}
        ${checked && label ? `<span class="hy-res">${label}${c.gaps[g] && ev !== 'ok' ? ` – Moment ${c.gaps[g].join(' oder ')}` : ''}</span>` : ''}
        ${checked && c.why[g] && (c.gaps[g] || ev === 'opt') ? `<p class="hy-why">${esc(c.why[g])}</p>` : ''}
      </li>`;
    }

    function draw() {
      const sc = checked ? score() : 0;
      render(`
        ${crumbs([['#/hygiene', 'Hygiene-Check'], [null, c.title]])}
        <h1>${esc(c.title)}</h1>
        ${!checked ? '<p class="muted">Tippe zwischen die Schritte, wo die Hände desinfiziert werden müssen, und wähle den passenden Moment.</p>' : ''}
        <ol class="hy-flow">
          ${c.steps.map((s, i) => `${gapHtml(i)}<li class="hy-step"><span class="ab-nr">${i + 1}</span><span>${esc(s)}</span></li>`).join('')}
        </ol>
        ${!checked ? '<div class="quiz-actions"><button class="btn primary" id="hy-check" type="button">Prüfen</button></div>'
          : `<div class="feedback ${sc === 100 ? 'ok' : 'bad'}" role="status"><strong>${sc === 100 ? 'Alle Momente sicher erkannt!' : `${sc} % – schau dir die markierten Stellen an.`}</strong></div>
          <div class="hero-actions"><button class="btn" id="hy-again" type="button">Noch einmal</button>${next ? `<a class="btn primary" href="#/hygiene/${next.id}">Nächster Ablauf${icon.arrowR}</a>` : '<a class="btn primary" href="#/hygiene">Alle Abläufe</a>'}</div>`}
      `, 'hygiene');
      $$('[data-g]', view).forEach((b) => b.addEventListener('click', () => { const g = +b.dataset.g; if (g in marks) delete marks[g]; else marks[g] = 0; draw(); (($(`[data-sel="${g}"]`)) || $(`[data-g="${g}"]`)).focus(); }));
      $$('[data-sel]', view).forEach((s) => s.addEventListener('change', () => { marks[+s.dataset.sel] = +s.value; }));
      $('#hy-check')?.addEventListener('click', () => {
        if (Object.values(marks).some((m) => !m)) { toast('Wähle bei jeder Markierung den Moment aus.'); return; }
        checked = true; draw(); finish(); $('.feedback')?.scrollIntoView({ block: 'center', behavior: 'smooth' });
      });
      $('#hy-again')?.addEventListener('click', () => viewHy(id));
    }

    function finish() {
      const sc = score();
      S.hyg = S.hyg || {};
      const prev = S.hyg[id] || { best: 0, rounds: 0 };
      S.hyg[id] = { best: Math.max(prev.best, sc), last: sc, rounds: prev.rounds + 1, at: Date.now() };
      logAct('hyg', 'Händehygiene: ' + c.title, 'lf03');
      touchStreak(); save();
    }

    draw();
  }

  // ---------------------------------------------------------------------------
  // Freitextaufgaben (ungebundene Aufgaben der schriftlichen Prüfung)
  // ---------------------------------------------------------------------------
  const hashStr = (s) => { let h = 0; for (const ch of s) h = (Math.imul(h, 31) + ch.codePointAt(0)) | 0; return (h >>> 0).toString(36); };
  const FREI = (window.MFA_FREITEXT || []).map((t) => ({ ...t, id: 'ft-' + hashStr(t.q), lfObj: LF.find((x) => x.nr === t.lf) })).filter((t) => t.lfObj);
  const FREI_SIZE = 6;
  // Stichwort-Vorschlag: kurze Stichwörter (bis 3 Zeichen) nur als ganzes Wort, längere als Wortteil bzw. Muster
  function freiHit(text, kws) {
    const t = ' ' + text.toLowerCase().replace(/\s+/g, ' ') + ' ';
    return kws.split('|').some((k) => {
      if (k.length <= 3) return new RegExp(`(^|[^a-zäöüß0-9])${k.replace(/[.*+?^${}()[\]\\]/g, '\\$&')}([^a-zäöüß0-9]|$)`).test(t);
      try { return new RegExp(k).test(t); } catch (e) { return t.includes(k); }
    });
  }
  const freiScore = (t, ticked) => Math.min(ticked, t.need) / t.need;

  function viewFreiHome() {
    const done = FREI.filter((t) => S.frei[t.id]);
    const avg = done.length ? Math.round(done.reduce((s, t) => s + S.frei[t.id].best, 0) / done.length) : null;
    render(`
      ${crumbs([['#/pruefung', 'Prüfungssimulation'], [null, 'Freitextaufgaben']])}
      <h1>Freitextaufgaben</h1>
      <p class="lead">In der schriftlichen Prüfung gibt es neben Ankreuzfragen auch Aufgaben, bei denen du selbst formulierst: „Nennen Sie …“, „Beschreiben Sie …“, „Erklären Sie …“. Hier übst du genau das.</p>
      <div class="exam-start">
        <div class="panel">
          <h3>So funktioniert's</h3>
          <ul class="checklist">
            <li>${icon.check}Antwort in Stichpunkten aufschreiben – wie auf dem Prüfungsbogen</li>
            <li>${icon.check}Danach den Erwartungshorizont abhaken: Welche Punkte hast du genannt?</li>
            <li>${icon.check}Die App schlägt anhand deiner Stichwörter Häkchen vor – du entscheidest</li>
            <li>${icon.check}Achte auf die verlangte Anzahl: Wer „vier“ nennen soll, bekommt für mehr keine Extrapunkte</li>
          </ul>
          <a class="btn primary big" href="#/freitext/mix">${icon.book}${FREI_SIZE} gemischte Aufgaben</a>
        </div>
        <div class="panel">
          <h3>Dein Stand</h3>
          <p>${done.length} von ${FREI.length} Aufgaben bearbeitet${avg != null ? `, im Schnitt ${avg} %` : ''}.</p>
          ${progressBar(pct(done.length, FREI.length))}
        </div>
      </div>
      <h2 class="section-title">Nach Lernfeld</h2>
      <div class="lf-grid">
        ${LF.map((lf) => {
          const ts = FREI.filter((t) => t.lf === lf.nr);
          if (!ts.length) return '';
          const d = ts.filter((t) => S.frei[t.id]);
          const best = d.length ? Math.round(d.reduce((s, t) => s + S.frei[t.id].best, 0) / ts.length) : 0;
          return `<a class="lf-card" href="#/freitext/${lf.id}" style="--c:${lf.color}">
            <div class="lf-card-top">${lfBadge(lf)}<span class="lf-pct">${d.length ? best + '%' : ''}</span></div>
            <h3>${esc(lf.short)}</h3>
            ${progressBar(best, lf.color)}
            <div class="lf-meta"><span>${icon.book}${ts.length} Aufgaben</span><span>${d.length} bearbeitet</span></div>
          </a>`;
        }).join('')}
      </div>
    `, 'pruefung');
  }

  function viewFreiRun(sel) {
    const lf = LF.find((x) => x.id === sel);
    if (sel !== 'mix' && !lf) return notFound();
    const title = lf ? `LF ${lf.nr}: ${lf.short}` : 'Gemischte Aufgaben';
    const crumbItems = [['#/pruefung', 'Prüfungssimulation'], ['#/freitext', 'Freitextaufgaben'], [null, title]];
    const pick = () => {
      if (lf) return FREI.filter((t) => t.lf === lf.nr);
      // Bevorzugt noch nicht bearbeitete bzw. schwache Aufgaben
      const weight = (t) => (S.frei[t.id] ? S.frei[t.id].best : -1);
      return shuffle(FREI).sort((a, b) => weight(a) - weight(b)).slice(0, FREI_SIZE).sort(() => Math.random() - 0.5);
    };
    let items, idx;
    const reset = () => { items = pick().map((t) => ({ t, text: '', ticked: null })); idx = 0; };
    reset();

    function draw() {
      const it = items[idx];
      const t = it.t;
      const evaluated = it.ticked !== null;
      render(`
        ${crumbs(crumbItems)}
        <div class="quiz">
          <div class="quiz-top"><span class="muted">Aufgabe ${idx + 1} von ${items.length}</span>${lfBadge(t.lfObj)}</div>
          ${progressBar(pct(idx + (evaluated ? 1 : 0), items.length))}
          <div class="question">
            <h2>${esc(t.q)}</h2>
            <p class="hint">Verlangt: ${t.need} ${t.need === 1 ? 'Punkt' : 'Punkte'}</p>
            <textarea id="frei-text" class="frei-text" rows="7" placeholder="Deine Antwort in Stichpunkten …" ${evaluated ? 'readonly' : ''}>${esc(it.text)}</textarea>
            ${evaluated ? `
              <div class="frei-eval">
                <p class="eyebrow">Erwartungshorizont – hake ab, was du genannt hast</p>
                ${t.keys.map(([k], i) => `<label class="praxis-item ${it.ticked.has(i) ? 'on' : ''}"><input type="checkbox" data-i="${i}" ${it.ticked.has(i) ? 'checked' : ''}><span>${esc(k)}</span>${it.sugg.has(i) ? '<span class="pill">erkannt</span>' : ''}</label>`).join('')}
                <p class="frei-score" id="frei-score"></p>
                ${t.tip ? `<div class="feedback ok"><strong>Gut zu wissen</strong><p>${esc(t.tip)}</p></div>` : ''}
              </div>` : ''}
          </div>
          <div class="quiz-actions">
            ${idx > 0 ? `<button class="btn ghost" id="prev" type="button">${icon.arrowL}Zurück</button>` : '<span></span>'}
            ${evaluated
              ? `<button class="btn primary" id="next" type="button">${idx < items.length - 1 ? 'Nächste Aufgabe' : 'Auswertung'}${icon.arrowR}</button>`
              : `<button class="btn primary" id="eval" type="button">Lösung zeigen und abhaken</button>`}
          </div>
        </div>
      `, 'pruefung');
      const ta = $('#frei-text');
      ta.addEventListener('input', () => { it.text = ta.value; });
      if (!evaluated) ta.focus();
      const showScore = () => {
        const n = it.ticked.size;
        $('#frei-score').innerHTML = `<strong>${Math.min(n, t.need)} von ${t.need} Punkten</strong>${n > t.need ? ` <span class="muted">(${n} genannt – mehr als verlangt bringt keine Extrapunkte)</span>` : ''}`;
      };
      if (evaluated) {
        showScore();
        $$('.frei-eval input', view).forEach((cb) => cb.addEventListener('change', () => {
          const i = Number(cb.dataset.i);
          cb.checked ? it.ticked.add(i) : it.ticked.delete(i);
          cb.closest('.praxis-item').classList.toggle('on', cb.checked);
          showScore();
        }));
      }
      $('#eval')?.addEventListener('click', () => {
        it.text = ta.value;
        it.sugg = new Set(t.keys.map(([, kws], i) => (it.text.trim() && freiHit(it.text, kws) ? i : -1)).filter((i) => i >= 0));
        it.ticked = new Set(it.sugg);
        draw();
      });
      $('#next')?.addEventListener('click', () => { if (idx < items.length - 1) { idx++; draw(); window.scrollTo(0, 0); } else result(); });
      $('#prev')?.addEventListener('click', () => { idx--; draw(); });
    }

    function result() {
      items.forEach(({ t, ticked }) => {
        const sc = Math.round(freiScore(t, ticked.size) * 100);
        const prev = S.frei[t.id] || { best: 0, attempts: 0 };
        S.frei[t.id] = { best: Math.max(prev.best, sc), last: sc, attempts: prev.attempts + 1, at: Date.now() };
        logAct('frei', 'Freitextaufgaben', t.lf ? 'lf' + String(t.lf).padStart(2, '0') : null);
      });
      touchStreak();
      save();
      const got = items.reduce((s, { t, ticked }) => s + Math.min(ticked.size, t.need), 0);
      const max = items.reduce((s, { t }) => s + t.need, 0);
      const score = pct(got, max);
      render(`
        ${crumbs(crumbItems)}
        <section class="result">
          ${ring(score, 150, `${got} von ${max}`)}
          <div>
            <p class="eyebrow">Freitextaufgaben – ${esc(title)}</p>
            <h1>${score >= 80 ? 'Sehr gut formuliert!' : score >= 50 ? 'Bestanden – da geht noch mehr!' : 'Weiter üben!'}</h1>
            <p class="lead">${got} von ${max} Punkten. In der Prüfung zählt jeder genannte Punkt – schreib lieber kurz und vollständig als ausführlich und lückenhaft.</p>
            <div class="hero-actions">
              <button class="btn primary" id="again" type="button">${lf ? 'Nochmal' : 'Neue Aufgaben'}</button>
              <a class="btn" href="#/freitext">Zur Übersicht</a>
            </div>
          </div>
        </section>
        <h2 class="section-title">Deine Aufgaben</h2>
        <div class="review">
          ${items.map(({ t, text, ticked }) => {
            const ok = ticked.size >= t.need;
            return `<details class="review-item ${ok ? 'ok' : 'bad'}" ${ok ? '' : 'open'}>
              <summary><span class="mark">${ok ? icon.check : icon.x}</span><span>${esc(t.q)} <em class="muted">(${Math.min(ticked.size, t.need)}/${t.need})</em></span></summary>
              ${text.trim() ? `<p class="expl"><strong>Deine Antwort:</strong><br>${esc(text).replace(/\n/g, '<br>')}</p>` : ''}
              <ul>${t.keys.map(([k], i) => `<li class="${ticked.has(i) ? 'is-correct' : ''}">${esc(k)}</li>`).join('')}</ul>
            </details>`;
          }).join('')}
        </div>
      `, 'pruefung');
      $('#again').addEventListener('click', () => { reset(); draw(); });
      window.scrollTo(0, 0);
    }

    draw();
  }

  // ---------------------------------------------------------------------------
  // Abrechnungstrainer (EBM und GOÄ)
  // ---------------------------------------------------------------------------
  const ABR = window.MFA_ABRECHNUNG || { katalog: [], topics: [], fragen: [], ziffern: [], ow: {}, pwGoae: 5.82873 };
  const abrTopic = new Map(ABR.topics.map((t) => [t.id, t]));
  const goaeNr = new Map(ABR.katalog.map((k) => [k.nr, k]));
  const ABR_SIZE = 10;
  const ABR_TYP = {
    a: { label: 'ärztlich', s: 2.3, max: 3.5 },
    t: { label: 'technisch', s: 1.8, max: 2.5 },
    l: { label: 'Labor', s: 1.15, max: 1.3 },
    z: { label: 'Zuschlag', s: 1, max: 1 }
  };
  const abrR2 = (n) => Math.round((n + Number.EPSILON) * 100) / 100;
  const abrNum = (n, d = 2) => n.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d });
  const abrEur = (n) => abrNum(n) + ' €';
  const abrFak = (f) => abrNum(f, f === 1.15 ? 2 : 1);
  const nrLabel = (nr) => (/^\d/.test(nr) ? `Nr. ${nr}` : `Zuschlag ${nr}`);
  const abrPick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  // Sinnvolle Leistungskombinationen, die nach den GOÄ-Regeln nebeneinander stehen dürfen
  const ABR_KOMBIS = [
    ['1', '5'], ['1', '250', '3550'], ['1', '5', '250', '3560'], ['1', '651'], ['1', '375'], ['375', '377'],
    ['1', '5', 'D'], ['1', '5', 'K1'], ['3', '7'], ['3', '5'], ['1', '410', '420'], ['1', '2001'],
    ['1', '250', '3550', '3560'], ['1', '252', '3511'], ['1', '70'], ['1', '5', '200'], ['1', '7', '651']
  ].filter((k) => k.every((nr) => goaeNr.has(nr)));

  function genGoaeRechnung() {
    const items = abrPick(ABR_KOMBIS).map((nr) => goaeNr.get(nr));
    const pw = ABR.pwGoae / 100;
    let sum = 0;
    const steps = items.map((k) => {
      const typ = ABR_TYP[k.typ];
      const g = abrR2(k.p * pw * typ.s);
      sum = abrR2(sum + g);
      return `${nrLabel(k.nr)} (${typ.label}): ${k.p} Punkte × ${abrNum(ABR.pwGoae, 5)} Cent × ${abrFak(typ.s)} = <strong>${abrEur(g)}</strong>`;
    });
    steps.push(`Rechnungsbetrag: <strong>${abrEur(sum)}</strong>`);
    steps.push('Gerundet wird je Leistung erst am Ende auf volle Cent. Wer zuerst den Einfachsatz rundet, kommt auf wenige Cent Abweichung – das wird als richtig gewertet.');
    steps.push('Schwellenwerte: ärztlich 2,3 · technisch (Abschnitte A, E, O, z. B. Nr. 250, 651) 1,8 · Labor 1,15 · Zuschläge immer 1,0.');
    return {
      q: `Privatrechnung: Die Ärztin berechnet jede Leistung mit ihrem <strong>Schwellenwert</strong> (Regelhöchstsatz), Zuschläge mit dem Einfachsatz. Wie hoch ist der Rechnungsbetrag?`,
      list: items.map((k) => `${nrLabel(k.nr)} – ${esc(k.name)} · ${k.p} Punkte · <em>${ABR_TYP[k.typ].label}</em>`),
      formula: `Gebühr je Leistung = Punkte × ${abrNum(ABR.pwGoae, 5)} Cent × Faktor, auf Cent runden · Rechnungsbetrag = Summe`,
      answer: sum, tol: Math.max(0.02, 0.012 * items.length), steps
    };
  }

  function genEbmEuro() {
    const ow = ABR.ow.wert;
    const owTxt = `${abrNum(ow, 4)} Cent`;
    const fest = [
      { name: 'Chronikerpauschale (GOP 03220)', p: 130 },
      { name: 'Unvorhergesehene Inanspruchnahme (GOP 01100)', p: 196 }
    ];
    let parts;
    const r = Math.random();
    if (r < 0.35) parts = [abrPick(fest)];
    else if (r < 0.6) parts = [{ name: 'eine Leistung', p: 10 * (5 + Math.floor(Math.random() * 40)) }];
    else {
      const n = 2 + Math.floor(Math.random() * 2);
      parts = Array.from({ length: n }, (_, i) => ({ name: `Leistung ${i + 1}`, p: 5 * (8 + Math.floor(Math.random() * 60)) }));
    }
    const pts = parts.reduce((a, x) => a + x.p, 0);
    const euro = abrR2(pts * ow / 100);
    const steps = [];
    if (parts.length > 1) steps.push(`Punkte addieren: ${parts.map((x) => x.p).join(' + ')} = ${pts} Punkte`);
    steps.push(`${pts} Punkte × ${owTxt} = ${abrNum(pts * ow, 3)} Cent`);
    steps.push(`In Euro (÷ 100, auf Cent runden): <strong>${abrEur(euro)}</strong>`);
    steps.push('Im EBM gibt es keinen Steigerungsfaktor – jede Leistung hat einen festen Punktwert.');
    const q = parts.length > 1
      ? `Eine Kassenpraxis rechnet bei einem Patienten Leistungen mit ${parts.map((x) => x.p + ' Punkten').join(', ').replace(/, ([^,]*)$/, ' und $1')} ab. Wie viel Euro ergibt das (Orientierungswert ab ${esc(ABR.ow.ab)}: ${owTxt})?`
      : `${parts[0].name === 'eine Leistung' ? 'Eine EBM-Leistung' : 'Die ' + parts[0].name} ist mit ${parts[0].p} Punkten bewertet. Wie viel Euro sind das (Orientierungswert ab ${esc(ABR.ow.ab)}: ${owTxt})?`;
    return { q, list: null, formula: 'Euro = Punkte × Orientierungswert (Cent) ÷ 100, auf Cent gerundet', answer: euro, tol: 0.01, steps };
  }
  const ABR_GEN = { rechnung: genGoaeRechnung, ebmrechnen: genEbmEuro };

  function abrMakeItem(topic, src) {
    if (topic.kind === 'gen') return { topic, kind: 'gen', task: ABR_GEN[topic.id](), input: '', checked: false, right: false };
    if (topic.kind === 'ziffern') return { topic, kind: 'multi', q: src.q, opts: src.o.map((nr) => { const k = goaeNr.get(nr); return `<strong>${nrLabel(nr)}</strong> ${esc(k ? k.name : '')}`; }), correct: src.o.map((nr, i) => (src.c.includes(nr) ? i : -1)).filter((i) => i >= 0), e: src.e, order: shuffle(range(src.o.length)), sel: new Set(), checked: false, right: false };
    const correct = [].concat(src.c);
    return { topic, qid: `abr-q${ABR.fragen.indexOf(src) + 1}`, kind: correct.length > 1 ? 'multi' : 'single', q: src.q, opts: src.o.map(esc), correct, e: src.e, order: shuffle(range(src.o.length)), sel: new Set(), checked: false, right: false };
  }
  function abrPool(topic, n) {
    if (topic.kind === 'gen') return Array.from({ length: n }, () => abrMakeItem(topic));
    const src = topic.kind === 'ziffern' ? ABR.ziffern : ABR.fragen.filter((f) => f.t === topic.id);
    return shuffle(src).slice(0, n).map((s) => abrMakeItem(topic, s));
  }
  const abrStat = (id) => S.abr[id] || { right: 0, total: 0 };

  function viewAbrHome() {
    const all = ABR.topics.reduce((a, t) => ({ right: a.right + abrStat(t.id).right, total: a.total + abrStat(t.id).total }), { right: 0, total: 0 });
    render(`
      <h1>Abrechnungstrainer</h1>
      <p class="lead">Kassen- und Privatabrechnung üben: Wer zahlt? Welche GOÄ-Ziffern passen? Welcher Steigerungsfaktor gilt? Was ergibt die Rechnung?</p>
      <div class="hero-actions">
        <a class="btn primary big" href="#/abrechnung/mix">${icon.calc}Gemischt üben (${ABR_SIZE} Aufgaben)</a>
        ${all.total ? `<span class="muted">Bisher ${all.right} von ${all.total} Aufgaben richtig (${pct(all.right, all.total)} %)</span>` : ''}
      </div>
      <div class="panel abr-facts">
        <div><span class="abr-k">GOÄ-Punktwert</span><strong>${abrNum(ABR.pwGoae, 5)} Cent</strong></div>
        <div><span class="abr-k">EBM-Orientierungswert ab ${esc(ABR.ow.ab || '')}</span><strong>${abrNum(ABR.ow.wert || 0, 4)} Cent</strong><small class="muted">2026: ${abrNum(ABR.ow.vorher || 0, 4)} Cent</small></div>
        <div><span class="abr-k">GOÄ-Schwellenwert / Höchstsatz</span><strong>ärztlich 2,3 / 3,5</strong><small class="muted">technisch 1,8 / 2,5 · Labor 1,15 / 1,3</small></div>
      </div>
      <h2 class="section-title">Themen</h2>
      <div class="lf-grid">
        ${ABR.topics.map((t) => {
          const s = abrStat(t.id);
          const n = t.kind === 'gen' ? 'Zufallsaufgaben' : `${t.kind === 'ziffern' ? ABR.ziffern.length : ABR.fragen.filter((f) => f.t === t.id).length} Aufgaben`;
          return `<a class="lf-card" href="#/abrechnung/${t.id}" style="--c:${t.color}">
            <div class="lf-card-top"><span class="lf-badge" style="--c:${t.color}">${t.id.startsWith('ebm') ? 'EBM' : t.id === 'kosten' ? 'EBM · GOÄ' : 'GOÄ'}</span><span class="lf-pct">${s.total ? pct(s.right, s.total) + '%' : ''}</span></div>
            <h3>${esc(t.title)}</h3>
            <p>${esc(t.desc)}</p>
            ${progressBar(s.total ? pct(s.right, s.total) : 0, t.color)}
            <div class="lf-meta"><span>${icon.quiz}${n}</span><span>${icon.check}${s.right}/${s.total} richtig</span></div>
          </a>`;
        }).join('')}
      </div>
      <details class="panel abr-katalog">
        <summary><strong>GOÄ-Auszug zum Nachschlagen</strong> <span class="muted small">(${ABR.katalog.length} Nummern, die im Trainer vorkommen)</span></summary>
        <div class="table-wrap"><table>
          <thead><tr><th>Nr.</th><th>Leistung</th><th>Punkte</th><th>Einfachsatz</th><th>Art (Schwelle)</th></tr></thead>
          <tbody>${ABR.katalog.map((k) => `<tr><td>${esc(k.nr)}</td><td>${esc(k.name)}</td><td>${k.p}</td><td>${abrEur(abrR2(k.p * ABR.pwGoae / 100))}</td><td>${ABR_TYP[k.typ].label} (${abrFak(ABR_TYP[k.typ].s)})</td></tr>`).join('')}</tbody>
        </table></div>
      </details>
      <p class="muted small">Stand der Zahlen: ${esc(ABR.stand || '')}. Die neue GOÄ ist noch nicht in Kraft; bis dahin gilt die bisherige Gebührenordnung. EBM-Bewertungen und der Orientierungswert ändern sich jährlich.</p>
    `, 'abrechnung');
  }

  function viewAbrRun(sel) {
    const topic = abrTopic.get(sel);
    if (sel !== 'mix' && !topic) return notFound();
    const title = topic ? topic.title : 'Gemischtes Training';
    const crumbItems = [['#/abrechnung', 'Abrechnungstrainer'], [null, title]];
    const MIX = { kosten: 2, goae: 2, ziffern: 2, rechnung: 1, ebm: 2, ebmrechnen: 1 };
    const make = () => (topic ? abrPool(topic, ABR_SIZE) : shuffle(ABR.topics.flatMap((t) => abrPool(t, MIX[t.id] || 1))).slice(0, ABR_SIZE));
    let items = make();
    let idx = 0;
    let finished = false;
    const letters = 'ABCDEFG';

    function record(it) {
      const s = abrStat(it.topic.id);
      S.abr[it.topic.id] = { right: s.right + (it.right ? 1 : 0), total: s.total + 1, at: Date.now() };
      logAct('abr', it.topic.title);
      if (it.qid && qById.has(it.qid)) recordAnswer(qById.get(it.qid), it.right);
      save();
    }
    function feedback(it) {
      if (!it.checked) return '';
      if (it.kind === 'gen') {
        return `<div class="feedback ${it.right ? 'ok' : 'bad'}"><strong>${it.right ? 'Richtig!' : `Leider falsch. Richtig ist: ${abrEur(it.task.answer)}`}</strong><ol class="calc-steps">${it.task.steps.map((s) => `<li>${s}</li>`).join('')}</ol></div>`;
      }
      return `<div class="feedback ${it.right ? 'ok' : 'bad'}"><strong>${it.right ? 'Richtig!' : 'Leider falsch.'}</strong><p>${esc(it.e || '')}</p></div>`;
    }

    function draw() {
      const it = items[idx];
      let body;
      if (it.kind === 'gen') {
        const t = it.task;
        body = `
          <h2 class="calc-q">${t.q}</h2>
          ${t.list ? `<ul class="abr-list">${t.list.map((l) => `<li>${l}</li>`).join('')}</ul>` : ''}
          <details class="calc-formula"><summary>Formel anzeigen</summary><p>${esc(t.formula)}</p></details>
          <form class="calc-form" id="calc-form" autocomplete="off">
            <label class="sr-only" for="calc-in">Dein Ergebnis</label>
            <input id="calc-in" class="calc-input ${it.checked ? (it.right ? 'ok' : 'bad') : ''}" type="text" inputmode="decimal" placeholder="Ergebnis" value="${esc(it.input)}" ${it.checked ? 'disabled' : ''}>
            <span class="calc-unit">€</span>
            ${it.checked ? '' : '<button class="btn primary" type="submit">Prüfen</button>'}
          </form>
          <p class="calc-msg muted small" id="calc-msg" aria-live="polite"></p>`;
      } else {
        const multi = it.kind === 'multi';
        body = `
          ${it.topic.kind === 'ziffern' ? `<div class="fall-situation"><p class="eyebrow">Behandlungssituation</p><p>${esc(it.q)}</p></div><h2>Welche GOÄ-Nummern rechnen Sie ab?</h2>` : `<h2>${esc(it.q)}</h2>`}
          ${multi ? '<p class="hint">Mehrere Antworten sind richtig – wähle alle passenden aus.</p>' : ''}
          <div class="options" role="${multi ? 'group' : 'radiogroup'}">
            ${it.order.map((oi, pos) => {
              const selected = it.sel.has(oi);
              let cls = selected ? 'selected' : '';
              if (it.checked) { if (it.correct.includes(oi)) cls += ' correct'; else if (selected) cls += ' wrong'; }
              return `<button type="button" class="option ${cls}" data-oi="${oi}" role="${multi ? 'checkbox' : 'radio'}" aria-checked="${selected}" ${it.checked ? 'disabled' : ''}>
                <span class="key">${letters[pos]}</span><span>${it.opts[oi]}</span>
                ${it.checked && it.correct.includes(oi) ? icon.check : ''}${it.checked && selected && !it.correct.includes(oi) ? icon.x : ''}
              </button>`;
            }).join('')}
          </div>`;
      }
      render(`
        ${crumbs(crumbItems)}
        <div class="quiz">
          <div class="quiz-top">
            <div>
              <p class="eyebrow">${esc(it.topic.title)}</p>
              <p class="muted">Aufgabe ${idx + 1} von ${items.length}</p>
            </div>
          </div>
          ${progressBar(pct(items.filter((x) => x.checked).length, items.length), it.topic.color)}
          <div class="question">
            ${body}
            ${feedback(it)}
          </div>
          <div class="quiz-actions">
            <span></span>
            ${it.checked
              ? `<button class="btn primary" id="next" type="button">${idx < items.length - 1 ? 'Nächste Aufgabe' : 'Auswertung'}${icon.arrowR}</button>`
              : it.kind === 'gen' ? '' : `<button class="btn primary" id="check" type="button" ${it.sel.size ? '' : 'disabled'}>Antwort prüfen</button>`}
          </div>
          <p class="muted small center kbd-hint">${it.kind === 'gen' ? 'Betrag mit Komma oder Punkt · Enter zum Prüfen' : 'Tastatur: Buchstaben wählen · Enter prüfen/weiter'}</p>
        </div>
      `, 'abrechnung');
      $$('.option', view).forEach((b) => b.addEventListener('click', () => select(Number(b.dataset.oi))));
      $('#check')?.addEventListener('click', check);
      const nextBtn = $('#next');
      nextBtn?.addEventListener('click', next);
      const form = $('#calc-form');
      if (form) {
        form.addEventListener('submit', (e) => {
          e.preventDefault();
          const inp = $('#calc-in');
          const val = inp.value.trim();
          const n = parseNum(val);
          if (Number.isNaN(n)) { $('#calc-msg').textContent = 'Bitte einen Betrag eingeben, z. B. 12,50.'; inp.focus(); return; }
          it.input = val;
          it.right = Math.abs(n - it.task.answer) <= (it.task.tol || 0.02) + 1e-9;
          it.checked = true;
          record(it);
          draw();
        });
        if (!it.checked) $('#calc-in').focus();
      }
      if (nextBtn) nextBtn.focus();
    }
    function select(oi) {
      const it = items[idx];
      if (it.checked || it.kind === 'gen') return;
      if (it.kind === 'multi') { it.sel.has(oi) ? it.sel.delete(oi) : it.sel.add(oi); } else it.sel = new Set([oi]);
      draw();
    }
    function check() {
      const it = items[idx];
      if (it.checked || it.kind === 'gen' || !it.sel.size) return;
      it.checked = true;
      it.right = it.sel.size === it.correct.length && it.correct.every((c) => it.sel.has(c));
      record(it);
      draw();
    }
    function next() {
      if (idx < items.length - 1) { idx++; draw(); window.scrollTo(0, 0); } else result();
    }
    function answerText(x) {
      if (x.kind === 'gen') return `deine Antwort ${esc(x.input)} € · richtig ${abrEur(x.task.answer)}`;
      return `richtig: ${x.correct.map((c) => x.opts[c]).join(' · ')}`;
    }
    function result() {
      finished = true;
      touchStreak();
      save();
      const right = items.filter((x) => x.right).length;
      const score = pct(right, items.length);
      render(`
        ${crumbs(crumbItems)}
        <section class="result">
          ${ring(score, 150, `${right} von ${items.length}`)}
          <div>
            <p class="eyebrow">${esc(title)} – Auswertung</p>
            <h1>${score >= 80 ? 'Abrechnung sitzt!' : score >= 50 ? 'Gut gemacht!' : 'Dranbleiben!'}</h1>
            <p class="lead">${right} von ${items.length} Aufgaben richtig.</p>
            <div class="hero-actions">
              <button class="btn primary" id="again" type="button">Neue Aufgaben</button>
              <a class="btn" href="#/abrechnung">Zurück</a>
            </div>
          </div>
        </section>
        <h2 class="section-title">Alle Aufgaben im Überblick</h2>
        <div class="review">
          ${items.map((x, i) => `<details class="review-item ${x.right ? 'ok' : 'bad'}" ${x.right ? '' : 'open'}>
            <summary><span class="mark">${x.right ? icon.check : icon.x}</span><span>${i + 1}. ${esc(x.topic.title)}: ${x.kind === 'gen' ? answerText(x) : esc(x.q.length > 90 ? x.q.slice(0, 88) + ' …' : x.q)}</span></summary>
            ${x.kind === 'gen'
              ? `<p class="expl">${x.task.q}</p>${x.task.list ? `<ul class="abr-list">${x.task.list.map((l) => `<li>${l}</li>`).join('')}</ul>` : ''}<ol class="calc-steps">${x.task.steps.map((s) => `<li>${s}</li>`).join('')}</ol>`
              : `<p class="expl"><strong>${esc(x.q)}</strong><br>${answerText(x)}<br>${esc(x.e || '')}</p>`}
          </details>`).join('')}
        </div>
      `, 'abrechnung');
      $('#again').addEventListener('click', () => { items = make(); idx = 0; finished = false; draw(); });
      window.scrollTo(0, 0);
    }

    const onKey = (e) => {
      if (finished || isTyping(e)) return;
      const it = items[idx];
      if (it.kind === 'gen') return;
      const k = e.key.toUpperCase();
      const p = letters.indexOf(k) >= 0 ? letters.indexOf(k) : '1234567'.indexOf(e.key);
      if (p >= 0 && p < it.order.length && !it.checked) { e.preventDefault(); select(it.order[p]); return; }
      if (e.key === 'Enter' && !(e.target && e.target.closest && e.target.closest('button, a'))) { e.preventDefault(); it.checked ? next() : check(); }
    };
    document.addEventListener('keydown', onKey);
    cleanup = () => document.removeEventListener('keydown', onKey);
    draw();
  }

  // ---------------------------------------------------------------------------
  // Lernplan bis zum Prüfungstermin
  // ---------------------------------------------------------------------------
  const WEEKDAYS = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
  const WEEKDAYS_LONG = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
  const pad2 = (n) => String(n).padStart(2, '0');
  const dayKey = (d) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
  const keyToDate = (k) => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
  const addDaysD = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const sameDay = (t, d) => dayKey(new Date(t)) === dayKey(d);
  const REVIEW_CAL_DAYS = 14;

  function planSchedule(plan, today = new Date(startOfDay())) {
    const exam = keyToDate(plan.exam);
    const days = [];
    for (let d = today; d < exam; d = addDaysD(d, 1)) {
      if (plan.weekdays.includes(d.getDay())) days.push(d);
    }
    // Schnappschuss der ungelesenen Lektionen zu Tagesbeginn, damit „Heute" stabil bleibt
    const tk = dayKey(today);
    if (!plan.snap || plan.snap.day !== tk) {
      plan.snap = { day: tk, unread: allLessons.filter((l) => !S.read[l.key]).map((l) => l.key) };
      save();
    }
    const unread = plan.snap.unread.map((k) => allLessons.find((l) => l.key === k)).filter(Boolean);

    // Wiederholungsphase: Lerntage in den letzten 14 Kalendertagen
    const reviewStart = addDaysD(exam, -REVIEW_CAL_DAYS);
    let reviewDays = days.filter((d) => d >= reviewStart);
    // Bei knapper Zeit höchstens 30 % der Lerntage zum Wiederholen, damit genug Zeit für neuen Stoff bleibt
    if (unread.length) reviewDays = reviewDays.slice(Math.max(0, reviewDays.length - Math.floor(days.length * 0.3)));
    let learnDays = days.filter((d) => !reviewDays.includes(d));
    if (!unread.length) { reviewDays = days; learnDays = []; }
    if (unread.length && !learnDays.length && days.length) { learnDays = days; reviewDays = []; }

    const out = new Map(days.map((d) => [dayKey(d), { date: d, phase: reviewDays.includes(d) ? 'review' : 'learn', tasks: [] }]));
    const add = (d, task) => out.get(dayKey(d)).tasks.push(task);

    // Lektionen gleichmäßig verteilen, Quiz und Karten nach Abschluss eines Lernfelds
    const n = unread.length;
    learnDays.forEach((d, i) => {
      const from = Math.floor((i * n) / learnDays.length);
      const to = Math.floor(((i + 1) * n) / learnDays.length);
      const chunk = unread.slice(from, to);
      chunk.forEach((l) => add(d, { key: 'read:' + l.key, type: 'read', title: l.title, sub: `LF ${l.lf.nr} · ca. ${l.minutes} Min.`, href: `#/lf/${l.lf.id}/${l.id}`, done: !!S.read[l.key], auto: true }));
      const finished = [...new Set(chunk.map((l) => l.lf))].filter((lf) => !unread.slice(to).some((l) => l.lf === lf));
      finished.forEach((lf) => {
        add(d, { key: 'quiz:' + lf.id, type: 'quiz', title: `Quiz LF ${lf.nr}: ${lf.short}`, sub: `${lf.quiz.length} Fragen`, href: `#/quiz/${lf.id}`, done: !!(S.quiz[lf.id]?.at && sameDay(S.quiz[lf.id].at, d)), auto: true });
        add(d, { key: 'cards:' + lf.id, type: 'cards', title: `Karteikarten LF ${lf.nr} lernen`, sub: `${lf.cards.length} Karten`, href: `#/karten/${lf.id}`, auto: false });
      });
    });
    // Wöchentliche Zusatzaufgaben in der Lernphase: abwechselnd Rechentrainer und Fallaufgabe
    let wk = 0;
    learnDays.forEach((d, i) => {
      const next = learnDays[i + 1];
      const monday = (x) => dayKey(addDaysD(x, -((x.getDay() + 6) % 7)));
      const lastOfWeek = !next || monday(next) !== monday(d);
      if (!lastOfWeek) return;
      if (wk % 2 === 0) add(d, { key: 'calc', type: 'calc', title: 'Rechentrainer: ein gemischter Durchgang', sub: '10 Aufgaben', href: '#/rechnen/mix', auto: false });
      else { const f = FAELLE[Math.floor(wk / 2) % Math.max(1, FAELLE.length)]; if (f) add(d, { key: 'fall:' + f.id, type: 'fall', title: `Fallaufgabe: ${f.title}`, sub: `${f.count} Fragen`, href: `#/faelle/${f.id}`, auto: false }); }
      wk++;
    });
    // Wiederholungsphase
    const weakFaelle = FAELLE.filter((f) => (S.faelle[f.id]?.best || 0) < 80);
    const weakPraxis = PRAXIS.filter((p) => (S.praxis[p.id]?.best || 0) < 80);
    reviewDays.forEach((d, i) => {
      const last = i === reviewDays.length - 1 && reviewDays.length > 1;
      if (last) { add(d, { key: 'light', type: 'light', title: 'Nur noch leicht wiederholen: fällige Karteikarten, Merke-Kästen überfliegen', sub: 'Früh schlafen gehen – morgen ist Prüfung!', href: '#/karten/faellig', auto: false }); return; }
      if (i % 3 === 0) { const b = BEREICHE[(i / 3) % BEREICHE.length]; add(d, { key: 'exam', type: 'exam', title: `Prüfungssimulation: ${b.title}`, sub: `${b.size} Fragen, ${b.min} Minuten`, href: `#/pruefung/${b.id}`, done: S.exams.some((e) => sameDay(e.at, d)), auto: true }); }
      if (i % 3 === 1) { const f = weakFaelle[Math.floor(i / 3) % Math.max(1, weakFaelle.length)] || FAELLE[i % FAELLE.length]; if (f) add(d, { key: 'fall:' + f.id, type: 'fall', title: `Fallaufgabe: ${f.title}`, sub: `${f.count} Fragen`, href: `#/faelle/${f.id}`, auto: false }); add(d, { key: 'calc', type: 'calc', title: 'Rechentrainer: ein gemischter Durchgang', sub: '10 Aufgaben', href: '#/rechnen/mix', auto: false }); }
      if (i % 3 === 2) { const lf = LF[Math.floor(i / 3) % LF.length]; add(d, { key: 'quiz:' + lf.id, type: 'quiz', title: `Wiederholungsquiz LF ${lf.nr}: ${lf.short}`, sub: 'Schwächen auffrischen', href: `#/quiz/${lf.id}`, done: !!(S.quiz[lf.id]?.at && sameDay(S.quiz[lf.id].at, d)), auto: true }); const p = weakPraxis[Math.floor(i / 3) % Math.max(1, weakPraxis.length)] || PRAXIS[i % Math.max(1, PRAXIS.length)]; if (p) add(d, { key: 'praxis:' + p.id, type: 'praxis', title: `Praktische Prüfung: ${p.title}`, sub: `ca. ${p.minutes} Min. mit Fachgespräch`, href: `#/praxis/${p.id}`, done: !!(S.praxis[p.id]?.at && sameDay(S.praxis[p.id].at, d)), auto: true }); }
      add(d, { key: 'wrong', type: 'wrong', title: 'Fehlerkorb wiederholen', sub: 'falsch beantwortete Fragen', href: '#/fehler', auto: false });
    });
    // Jeden Lerntag: fällige Karteikarten
    days.forEach((d) => { const o = out.get(dayKey(d)); if (!o.tasks.some((t) => t.type === 'light')) o.tasks.push({ key: 'due', type: 'due', title: 'Fällige Karteikarten wiederholen', sub: 'Lernkartei', href: '#/karten/faellig', auto: false }); });
    // Abhakstatus für manuelle Aufgaben
    const done = plan.done || {};
    out.forEach((o, k) => o.tasks.forEach((t) => { if (!t.auto) t.done = !!done[k + '|' + t.key]; }));
    return { exam, days, learnDays, reviewDays, unread, perDay: learnDays.length ? n / learnDays.length : 0, byDay: out };
  }

  function planTaskHtml(t, k, small = false) {
    const ic = { read: icon.book, quiz: icon.quiz, cards: icon.cards, due: icon.cards, exam: icon.flag, calc: icon.calc, fall: icon.flag, praxis: icon.clock, wrong: icon.x, light: icon.check }[t.type] || icon.check;
    return `<li class="ptask ${t.done ? 'done' : ''}">
      ${t.auto
        ? `<span class="pcheck ${t.done ? 'on' : ''}" title="Wird automatisch abgehakt">${t.done ? icon.check : ''}</span>`
        : `<button type="button" class="pcheck ${t.done ? 'on' : ''}" data-done="${esc(k + '|' + t.key)}" aria-pressed="${t.done}" aria-label="Als erledigt markieren">${t.done ? icon.check : ''}</button>`}
      <a href="${t.href}" class="ptask-body">${small ? '' : `<span class="pic">${ic}</span>`}<span><strong>${esc(t.title)}</strong>${t.sub ? `<small>${esc(t.sub)}</small>` : ''}</span></a>
    </li>`;
  }

  function bindPlanChecks(root = view) {
    $$('[data-done]', root).forEach((b) => b.addEventListener('click', (e) => {
      e.preventDefault();
      S.plan.done = S.plan.done || {};
      const k = b.dataset.done;
      if (S.plan.done[k]) delete S.plan.done[k]; else { S.plan.done[k] = true; touchStreak(); }
      save();
      route();
    }));
  }

  function fmtDay(d) { return `${WEEKDAYS_LONG[d.getDay()]}, ${fmtDate(d.getTime())}`; }

  function planForm() {
    const p = S.plan || { exam: '', weekdays: [1, 2, 3, 4, 5] };
    const minDate = dayKey(addDaysD(new Date(startOfDay()), 1));
    render(`
      ${crumbs([['#/lernplan', 'Lernplan'], [null, S.plan ? 'Plan ändern' : 'Plan anlegen']])}
      <h1>${S.plan ? 'Lernplan ändern' : 'Lernplan anlegen'}</h1>
      <p class="lead">Gib deinen Prüfungstermin und deine Lerntage an. MediDesk verteilt alle noch nicht gelesenen Lektionen auf die Lerntage und plant die letzten zwei Wochen zum Wiederholen ein.</p>
      <form class="panel plan-form" id="plan-form">
        <label class="field"><span>Termin der schriftlichen Prüfung</span>
          <input type="date" id="plan-exam" required min="${minDate}" value="${esc(p.exam)}"></label>
        <fieldset class="field"><legend>An welchen Tagen lernst du?</legend>
          <div class="wd-pick">${[1, 2, 3, 4, 5, 6, 0].map((w) => `<label class="wd"><input type="checkbox" value="${w}" ${p.weekdays.includes(w) ? 'checked' : ''}><span>${WEEKDAYS[w]}</span></label>`).join('')}</div>
        </fieldset>
        <p class="calc-msg small" id="plan-msg" aria-live="polite"></p>
        <div class="hero-actions">
          <button class="btn primary" type="submit">${icon.check}Plan speichern</button>
          ${S.plan ? `<a class="btn" href="#/lernplan">Abbrechen</a><button class="btn danger" id="plan-del" type="button">Plan löschen</button>` : ''}
        </div>
      </form>
    `, 'lernplan');
    $('#plan-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const exam = $('#plan-exam').value;
      const weekdays = $$('.wd input:checked').map((i) => Number(i.value));
      const msg = $('#plan-msg');
      if (!exam || keyToDate(exam) <= new Date(startOfDay())) { msg.textContent = 'Bitte einen Prüfungstermin in der Zukunft wählen.'; return; }
      if (!weekdays.length) { msg.textContent = 'Bitte mindestens einen Lerntag auswählen.'; return; }
      S.plan = { exam, weekdays, created: Date.now(), done: S.plan?.done || {} };
      save();
      location.hash = '#/lernplan';
      toast('Lernplan gespeichert.');
    });
    $('#plan-del')?.addEventListener('click', () => {
      if (!confirm('Lernplan wirklich löschen? Dein Lernfortschritt bleibt erhalten.')) return;
      S.plan = null;
      save();
      location.hash = '#/lernplan';
    });
  }

  function viewPlan(sub) {
    if (sub === 'bearbeiten' || !S.plan) {
      if (!S.plan && sub !== 'bearbeiten') return planIntro();
      return planForm();
    }
    const today = new Date(startOfDay());
    const exam = keyToDate(S.plan.exam);
    const daysLeft = Math.round((exam - today) / DAY);
    if (daysLeft <= 0) {
      render(`
        <h1>Lernplan</h1>
        <div class="empty">${icon.flag}<h2>${daysLeft === 0 ? 'Heute ist Prüfungstag – viel Erfolg!' : 'Dein Prüfungstermin ist vorbei.'}</h2>
          <p>Prüfungstermin: ${fmtDate(exam.getTime())}</p>
          <a class="btn primary" href="#/lernplan/bearbeiten">Neuen Termin eintragen</a></div>
      `, 'lernplan');
      return;
    }
    const P = planSchedule(S.plan, today);
    const tk = dayKey(today);
    const todayPlan = P.byDay.get(tk);
    const readTotal = allLessons.filter((l) => S.read[l.key]).length;
    // Rückstand: wurden die Lektionen der vergangenen Plan-Tage gelesen?
    const behind = todayPlan ? todayPlan.tasks.filter((t) => t.type === 'read' && !t.done).length : 0;
    const nextDays = [];
    for (let i = 1; nextDays.length < 13 && i < daysLeft; i++) {
      const d = addDaysD(today, i);
      nextDays.push({ d, plan: P.byDay.get(dayKey(d)) });
    }

    render(`
      <div class="plan-head">
        <div>
          <h1>Dein Lernplan</h1>
          <p class="lead">Prüfung am <strong>${fmtDay(exam)}</strong> – noch <strong>${daysLeft} ${daysLeft === 1 ? 'Tag' : 'Tage'}</strong>.</p>
        </div>
        <a class="btn" href="#/lernplan/bearbeiten">Plan ändern</a>
      </div>
      <section class="stats">
        <div class="stat"><span class="stat-v">${P.days.length}</span><span class="stat-l">${P.days.length === 1 ? 'Lerntag' : 'Lerntage'} bis zur Prüfung</span></div>
        <div class="stat"><span class="stat-v">${readTotal}<small>/${allLessons.length}</small></span><span class="stat-l">Lektionen gelesen</span></div>
        <div class="stat"><span class="stat-v">${P.unread.length ? num1(P.perDay) : '–'}</span><span class="stat-l">Lektionen pro Lerntag</span></div>
        <div class="stat"><span class="stat-v">${P.reviewDays.length}</span><span class="stat-l">${P.reviewDays.length === 1 ? 'Wiederholungstag' : 'Wiederholungstage'}</span></div>
      </section>
      ${P.unread.length && P.perDay > 3 ? `<div class="achtung plan-note"><strong>Viel Stoff für wenig Zeit:</strong> Im Schnitt ${num1(P.perDay)} Lektionen pro Lerntag. Wähle mehr Lerntage, wenn möglich.</div>` : ''}
      ${!P.days.length ? '<div class="info plan-note">Bis zur Prüfung liegt kein Lerntag mehr. Unter „Plan ändern" kannst du weitere Wochentage auswählen.</div>' : ''}

      <h2 class="section-title">Heute · ${fmtDay(today)} ${todayPlan ? `<span class="pill ${todayPlan.phase === 'review' ? 'warn' : 'ok'}">${todayPlan.phase === 'review' ? 'Wiederholungsphase' : 'Lernphase'}</span>` : ''}</h2>
      ${todayPlan
        ? `<ul class="ptasks panel">${todayPlan.tasks.map((t) => planTaskHtml(t, tk)).join('')}</ul>
           <p class="muted small">${todayPlan.tasks.filter((t) => t.done).length} von ${todayPlan.tasks.length} Aufgaben erledigt. Lektionen, Quiz und Prüfungssimulation werden automatisch abgehakt, den Rest hakst du selbst ab.${behind ? ' Was heute liegen bleibt, verteilt der Plan morgen neu.' : ''}</p>`
        : '<div class="panel muted">Heute ist kein Lerntag. Gönn dir eine Pause – oder wiederhole freiwillig ein paar fällige Karteikarten.</div>'}

      <h2 class="section-title">Die nächsten Tage</h2>
      <div class="plan-days">
        ${nextDays.map(({ d, plan }) => `
          <div class="pday ${plan ? plan.phase : 'free'}">
            <div class="pday-h"><strong>${WEEKDAYS[d.getDay()]} ${pad2(d.getDate())}.${pad2(d.getMonth() + 1)}.</strong>${plan ? `<span class="pill ${plan.phase === 'review' ? 'warn' : ''}">${plan.phase === 'review' ? 'Wiederholen' : 'Lernen'}</span>` : '<span class="muted small">frei</span>'}</div>
            ${plan ? `<ul>${plan.tasks.filter((t) => t.type !== 'due').map((t) => `<li><a href="${t.href}">${esc(t.title)}</a></li>`).join('') || '<li class="muted">Karteikarten wiederholen</li>'}</ul>` : ''}
          </div>`).join('')}
      </div>
      ${daysLeft > 14 ? `<p class="muted small">Ab ${fmtDay(addDaysD(exam, -REVIEW_CAL_DAYS))} beginnt die Wiederholungsphase mit Prüfungssimulationen, Fallaufgaben, praktischen Prüfungsaufgaben, Rechentrainer und Fehlerkorb.</p>` : ''}
    `, 'lernplan');
    bindPlanChecks();
  }

  function planIntro() {
    render(`
      <h1>Lernplan</h1>
      <p class="lead">Lege deinen Prüfungstermin fest – MediDesk erstellt daraus einen Plan für jeden Lerntag.</p>
      <div class="exam-start">
        <div class="panel">
          <h3>So funktioniert der Plan</h3>
          <ul class="checklist">
            <li>${icon.check}Alle ungelesenen Lektionen werden gleichmäßig auf deine Lerntage verteilt</li>
            <li>${icon.check}Nach jedem Lernfeld: Quiz und Karteikarten</li>
            <li>${icon.check}Jede Woche abwechselnd Rechentrainer und Fallaufgabe</li>
            <li>${icon.check}Die letzten zwei Wochen: Prüfungssimulationen, Fehlerkorb und Wiederholung</li>
            <li>${icon.check}Bleibt etwas liegen, passt sich der Plan am nächsten Tag automatisch an</li>
          </ul>
          <a class="btn primary big" href="#/lernplan/bearbeiten">${icon.clock}Lernplan anlegen</a>
        </div>
      </div>
    `, 'lernplan');
  }

  function homePlanBox() {
    if (!S.plan) return `<a class="plan-cta panel" href="#/lernplan">${icon.clock}<span><strong>Lernplan anlegen</strong><small>Prüfungstermin eintragen und jeden Tag wissen, was dran ist</small></span>${icon.arrowR}</a>`;
    const today = new Date(startOfDay());
    const exam = keyToDate(S.plan.exam);
    const daysLeft = Math.round((exam - today) / DAY);
    if (daysLeft <= 0) return `<a class="plan-cta panel" href="#/lernplan">${icon.flag}<span><strong>${daysLeft === 0 ? 'Heute ist Prüfungstag – viel Erfolg!' : 'Prüfungstermin vorbei'}</strong><small>Lernplan öffnen</small></span>${icon.arrowR}</a>`;
    const P = planSchedule(S.plan, today);
    const tk = dayKey(today);
    const tp = P.byDay.get(tk);
    return `<section class="panel plan-today">
      <div class="plan-today-h"><h2>Heute im Lernplan</h2><a href="#/lernplan" class="muted small">Noch ${daysLeft} ${daysLeft === 1 ? 'Tag' : 'Tage'} bis zur Prüfung ${icon.arrowR}</a></div>
      ${tp ? `<ul class="ptasks">${tp.tasks.slice(0, 5).map((t) => planTaskHtml(t, tk, true)).join('')}</ul>${tp.tasks.length > 5 ? `<a class="muted small" href="#/lernplan">+ ${tp.tasks.length - 5} weitere Aufgaben</a>` : ''}`
        : '<p class="muted">Heute ist kein Lerntag laut Plan.</p>'}
    </section>`;
  }
  const num1 = (n) => n.toLocaleString('de-DE', { maximumFractionDigits: 1 });

  function notFound() {
    render(`<div class="empty"><p>Diese Seite gibt es nicht.</p><a class="btn" href="#/">Zur Übersicht</a></div>`, '');
  }

  function toast(msg) {
    const t = document.createElement('div');
    t.className = 'toast';
    t.textContent = msg;
    document.body.appendChild(t);
    requestAnimationFrame(() => t.classList.add('show'));
    setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 300); }, 2500);
  }

  // ---------------------------------------------------------------------------
  // Router
  // ---------------------------------------------------------------------------
  const routes = [
    [/^#?\/?$/, viewHome],
    [/^#\/lernfelder$/, viewLernfelder],
    [/^#\/lf\/([\w-]+)$/, viewLF],
    [/^#\/lf\/([\w-]+)\/([\w-]+)$/, viewLesson],
    [/^#\/quiz\/([\w-]+)$/, viewQuiz],
    [/^#\/karten$/, viewCardsHome],
    [/^#\/karten\/([\w-]+)$/, viewCardsSession],
    [/^#\/pruefung$/, viewExamHome],
    [/^#\/pruefung\/start$/, viewExamRun],
    [/^#\/pruefung\/(ba|bo|wiso)$/, viewExamBereich],
    [/^#\/freitext$/, viewFreiHome],
    [/^#\/abrechnung$/, viewAbrHome],
    [/^#\/abrechnung\/([\w-]+)$/, viewAbrRun],
    [/^#\/freitext\/([\w-]+)$/, viewFreiRun],
    [/^#\/fehler$/, viewWrong],
    [/^#\/themen$/, viewTopics],
    [/^#\/heute$/, viewDaily],
    [/^#\/merken$/, viewMerk],
    [/^#\/merken\/(normwerte|begriffe)(?:\/([^/]+))?$/, viewMerkRun],
    [/^#\/themen\/([\w-]+)$/, viewTopicRun],
    [/^#\/fehler\/start$/, viewWrongRun],
    [/^#\/lernplan$/, () => viewPlan()],
    [/^#\/lernplan\/(bearbeiten)$/, viewPlan],
    [/^#\/faelle$/, viewFaelleHome],
    [/^#\/faelle\/([\w-]+)$/, viewFall],
    [/^#\/praxis$/, viewPraxisHome],
    [/^#\/pruefergespraech$/, viewOral],
    [/^#\/praxistag$/, viewPraxistag],
    [/^#\/beschriften$/, viewLabelHome],
    [/^#\/duell$/, viewDuelHome],
    [/^#\/suchbild$/, viewSuchHome],
    [/^#\/formulare$/, viewFormHome],
    [/^#\/telefon$/, viewTelHome],
    [/^#\/hoeren$/, viewHoeren],
    [/^#\/patientin$/, viewStoryHome],
    [/^#\/pruefer$/, viewPrueferHome],
    [/^#\/instrumente$/, viewInstrHome],
    [/^#\/befund$/, viewBefundHome],
    [/^#\/verstaendlich$/, viewVersHome],
    [/^#\/hygiene$/, viewHyHome],
    [/^#\/hygiene\/([\w-]+)$/, viewHy],
    [/^#\/wochenbericht$/, () => viewWoche(0)],
    [/^#\/wochenbericht\/(-?\d+)$/, viewWoche],
    [/^#\/sprachen$/, viewSprachen],
    [/^#\/sprachen\/quiz$/, viewSprQuiz],
    [/^#\/wartezimmer$/, viewWz],
    [/^#\/ablaeufe$/, viewAblHome],
    [/^#\/ablaeufe\/([\w-]+)$/, viewAbl],
    [/^#\/impfen$/, viewImpfHome],
    [/^#\/impfen\/([\w-]+)$/, viewImpf],
    [/^#\/spickzettel$/, viewSpick],
    [/^#\/verstaendlich\/([\w-]+)$/, viewVers],
    [/^#\/befund\/([\w-]+)$/, viewBefund],
    [/^#\/instrumente\/quiz$/, viewInstrQuiz],
    [/^#\/pruefer\/pruefung$/, viewPrueferRun],
    [/^#\/patientin\/([\w-]+)$/, viewStory],
    [/^#\/berichtsheft$/, () => viewBericht(0)],
    [/^#\/berichtsheft\/(-?\d+)$/, viewBericht],
    [/^#\/klasse$/, () => viewKlasse('neu')],
    [/^#\/klasse\/auswertung$/, () => viewKlasse('auswertung')],
    [/^#\/klasse\/test\/([\w-]+)$/, viewKlasseTest],
    [/^#\/telefon\/([\w-]+)$/, viewTel],
    [/^#\/formulare\/([\w-]+)$/, viewForm],
    [/^#\/suchbild\/([\w-]+)$/, viewSuch],
    [/^#\/duell\/([\w-]+)$/, viewDuel],
    [/^#\/beschriften\/([\w-]+)$/, viewLabel],
    [/^#\/praxis\/([\w-]+)$/, viewPraxis],
    [/^#\/rechnen$/, viewCalcHome],
    [/^#\/rechnen\/([\w-]+)$/, viewCalcRun],
    [/^#\/glossar$/, viewGlossary],
    [/^#\/suche\/(.*)$/, (q) => viewSearch(decodeURIComponent(q))],
    [/^#\/fortschritt(\/daten)?$/, viewProgress]
  ];

  function route() {
    if (cleanup) { cleanup(); cleanup = null; }
    stopVoice();
    const hash = location.hash || '#/';
    for (const [re, fn] of routes) {
      const m = hash.match(re);
      if (m) { fn(...m.slice(1)); view.focus({ preventScroll: true }); return; }
    }
    notFound();
  }

  // ---------------------------------------------------------------------------
  // Globale Bedienelemente
  // ---------------------------------------------------------------------------
  const sidebar = $('#sidebar');
  const scrim = $('#scrim');
  const menuBtn = $('#menu-btn');
  function openMenu() { sidebar.classList.add('open'); scrim.hidden = false; menuBtn.setAttribute('aria-expanded', 'true'); }
  function closeMenu() { sidebar.classList.remove('open'); scrim.hidden = true; menuBtn.setAttribute('aria-expanded', 'false'); }
  menuBtn.addEventListener('click', () => (sidebar.classList.contains('open') ? closeMenu() : openMenu()));
  scrim.addEventListener('click', closeMenu);
  // Menügruppen: zugeklappte Gruppen merken (nur Anzeige, keine Lerndaten)
  const NAV_KEY = 'medidesk.nav';
  let navClosed = [];
  try { navClosed = JSON.parse(localStorage.getItem(NAV_KEY) || '[]'); } catch (e) { navClosed = []; }
  $$('#nav details').forEach((d) => {
    if (navClosed.includes(d.dataset.group) && !d.querySelector('a.active')) d.open = false;
    d.addEventListener('toggle', () => {
      const closed = $$('#nav details').filter((x) => !x.open).map((x) => x.dataset.group);
      try { localStorage.setItem(NAV_KEY, JSON.stringify(closed)); } catch (e) { /* z. B. privater Modus */ }
    });
  });

  function applyTheme() {
    const t = S.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.dataset.theme = t;
    const lbl = $('#theme-toggle span');
    if (lbl) lbl.textContent = t === 'dark' ? 'Helles Design' : 'Dunkles Design';
  }
  $('#theme-toggle').addEventListener('click', () => {
    S.theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    save();
    applyTheme();
  });

  const search = $('#search');
  let searchTimer;
  search.addEventListener('input', () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      const v = search.value.trim();
      if (!v) { if (location.hash.startsWith('#/suche/')) history.back(); return; }
      const target = '#/suche/' + encodeURIComponent(v);
      if (location.hash.startsWith('#/suche/')) { history.replaceState(null, '', target); route(); }
      else location.hash = target;
    }, 200);
  });
  $('#search-form').addEventListener('submit', (e) => { e.preventDefault(); search.blur(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && !isTyping(e)) { e.preventDefault(); search.focus(); }
    if (e.key === 'Escape') closeMenu();
  });

  // Abbildungen per Klick/Antippen vergrößern
  let figZoom = null;
  function closeFigZoom() {
    if (!figZoom) return;
    figZoom.remove();
    figZoom = null;
    document.body.classList.remove('no-scroll');
  }
  function openFigZoom(fig) {
    closeFigZoom();
    const svg = fig.querySelector('svg');
    if (!svg) return;
    const cap = fig.querySelector('figcaption');
    figZoom = document.createElement('div');
    figZoom.className = 'fig-zoom';
    figZoom.setAttribute('role', 'dialog');
    figZoom.setAttribute('aria-modal', 'true');
    figZoom.setAttribute('aria-label', svg.getAttribute('aria-label') || 'Abbildung');
    figZoom.innerHTML = `<div class="fig-zoom-bar"><span>${cap ? esc(cap.textContent) : ''}</span><button class="btn" type="button" data-close>${icon.x}Schließen</button></div><div class="fig-zoom-body fig"></div>`;
    const clone = svg.cloneNode(true);
    clone.querySelectorAll('[id]').forEach((el) => { el.id = 'z-' + el.id; });
    clone.querySelectorAll('[marker-end]').forEach((el) => { el.setAttribute('marker-end', el.getAttribute('marker-end').replace('url(#', 'url(#z-')); });
    figZoom.querySelector('.fig-zoom-body').appendChild(clone);
    figZoom.addEventListener('click', (e) => { if (e.target.closest('[data-close]') || e.target === figZoom) closeFigZoom(); });
    document.body.appendChild(figZoom);
    document.body.classList.add('no-scroll');
    figZoom.querySelector('[data-close]').focus();
  }
  view.addEventListener('click', (e) => {
    const fig = e.target.closest('figure.fig');
    if (fig && !e.target.closest('a, button')) openFigZoom(fig);
  });
  view.addEventListener('keydown', (e) => {
    const fig = e.target.closest && e.target.closest('figure.fig');
    if (fig && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openFigZoom(fig); }
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeFigZoom(); }, true);
  window.addEventListener('hashchange', closeFigZoom);
  new MutationObserver(() => { $$('figure.fig:not([tabindex])', view).forEach((f) => { f.tabIndex = 0; f.title = 'Zum Vergrößern antippen'; }); }).observe(view, { childList: true, subtree: true });

  window.addEventListener('hashchange', () => {
    if (!location.hash.startsWith('#/suche/')) search.value = '';
    route();
  });

  // Offline-Fähigkeit, wenn über http(s) ausgeliefert
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }

  applyTheme();
  updateBadges();
  route();
})();
