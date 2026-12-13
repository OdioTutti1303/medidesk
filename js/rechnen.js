// Rechentrainer: Aufgabengeneratoren mit zufälligen Zahlen.
// Jeder Generator liefert { q, type: 'num'|'date', answer, tol, unit, money, decimals, steps: [] }.
(function () {
  'use strict';

  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const r2 = (n) => Math.round((n + Number.EPSILON) * 100) / 100;
  const r1 = (n) => Math.round((n + Number.EPSILON) * 10) / 10;
  const num = (n, d = 2) => n.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d });
  const eur = (n) => num(n, 2) + ' €';
  const pad = (n) => String(n).padStart(2, '0');
  const dstr = (d) => `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()}`;
  const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const monthEnd = (d) => new Date(d.getFullYear(), d.getMonth() + 1, 0);
  const randDate = (y1, y2) => new Date(rnd(y1, y2), rnd(0, 11), rnd(1, 28));
  const WD = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];

  const topics = [
    {
      id: 'zuzahlung', title: 'Zuzahlung Arzneimittel', lf: 2, color: '#0f766e',
      desc: '10 % des Preises, mit Mindest- und Höchstbetrag',
      formula: 'Zuzahlung = 10 % des Preises, mind. 7,50 €, max. 15 € – nie mehr als der Preis (Regel ab 2027)',
      gen() {
        const n = pick([1, 1, 1, 2, 3]);
        const price = pick([rnd(400, 7400), rnd(7500, 15000), rnd(15000, 30000), rnd(500, 900)]) / 100;
        const ten = r2(price * 0.1);
        let per = Math.min(Math.max(ten, 7.5), 15);
        let note = ten < 7.5 ? `Das liegt unter dem Mindestbetrag → ${eur(7.5)}` : ten > 15 ? `Das liegt über dem Höchstbetrag → ${eur(15)}` : `Das liegt zwischen 7,50 € und 15 € → ${eur(ten)}`;
        if (per > price) { per = price; note += `, aber nie mehr als der Preis → ${eur(price)}`; }
        per = r2(per);
        const steps = [`10 % von ${eur(price)} = ${eur(ten)}`, note];
        if (n > 1) steps.push(`Zuzahlung gilt je Packung: ${n} × ${eur(per)} = ${eur(r2(per * n))}`);
        return {
          q: `Eine erwachsene GKV-Versicherte löst ein Rezept über ${n === 1 ? 'eine Packung' : n + ' Packungen'} eines Arzneimittels ein (Preis je Packung ${eur(price)}). Wie hoch ist ihre Zuzahlung insgesamt? (Regel ab 2027: 10 %, mind. 7,50 €, max. 15 €)`,
          type: 'num', answer: r2(per * n), tol: 0.01, money: true, steps
        };
      }
    },
    {
      id: 'belastungsgrenze', title: 'Belastungsgrenze', lf: 1, color: '#0369a1',
      desc: '2 % bzw. 1 % der Bruttoeinnahmen',
      formula: 'Belastungsgrenze = 2 % der jährlichen Bruttoeinnahmen (chronisch Kranke: 1 %)',
      gen() {
        const brutto = rnd(16, 62) * 1000 + rnd(0, 9) * 100;
        const chron = Math.random() < 0.5;
        const p = chron ? 0.01 : 0.02;
        return {
          q: `Ein Patient hat jährliche Bruttoeinnahmen von ${eur(brutto)}. Er ist ${chron ? '' : '<strong>nicht</strong> '}schwerwiegend chronisch krank. Bis zu welchem Betrag muss er im Jahr Zuzahlungen leisten? (Freibeträge für Angehörige bleiben unberücksichtigt.)`,
          type: 'num', answer: r2(brutto * p), tol: 0.01, money: true,
          steps: [`${chron ? 'Chronisch krank → 1 %' : 'Nicht chronisch krank → 2 %'}`, `${eur(brutto)} × ${chron ? '1' : '2'} % = ${eur(r2(brutto * p))}`, 'Ist der Betrag erreicht, kann er sich für den Rest des Jahres befreien lassen.']
        };
      }
    },
    {
      id: 'bezugspreis', title: 'Bezugspreis', lf: 6, color: '#b45309',
      desc: 'Listenpreis − Rabatt − Skonto + Bezugskosten',
      formula: 'Listenpreis − Rabatt = Zieleinkaufspreis − Skonto = Bareinkaufspreis + Bezugskosten = Bezugspreis',
      gen() {
        const liste = rnd(8, 120) * 10;
        const rab = pick([5, 10, 15, 20]);
        const sko = pick([2, 3]);
        const bk = pick([0, 4.9, 6.5, 9.9, 12, 15]);
        const ziel = r2(liste * (1 - rab / 100));
        const bar = r2(ziel * (1 - sko / 100));
        const bez = r2(bar + bk);
        return {
          q: `Die Praxis bestellt Verbrauchsmaterial: Listenpreis ${eur(liste)}, ${rab} % Rabatt, ${sko} % Skonto, Versandkosten ${eur(bk)}. Wie hoch ist der Bezugspreis?`,
          type: 'num', answer: bez, tol: 0.01, money: true,
          steps: [`${eur(liste)} − ${rab} % Rabatt (${eur(r2(liste - ziel))}) = ${eur(ziel)} Zieleinkaufspreis`, `− ${sko} % Skonto (${eur(r2(ziel - bar))}) = ${eur(bar)} Bareinkaufspreis`, `+ ${eur(bk)} Bezugskosten = <strong>${eur(bez)}</strong> Bezugspreis`, 'Reihenfolge merken: erst Rabatt, dann Skonto, dann Bezugskosten.']
        };
      }
    },
    {
      id: 'meldebestand', title: 'Meldebestand', lf: 6, color: '#a16207',
      desc: 'Wann muss nachbestellt werden?',
      formula: 'Meldebestand = Tagesverbrauch × Lieferzeit + Mindestbestand',
      gen() {
        const item = pick(['Packungen Einmalhandschuhe', 'Packungen Tupfer', 'Rollen Liegenpapier', 'Packungen Kanülen', 'Flaschen Händedesinfektionsmittel']);
        const v = rnd(2, 12), l = rnd(2, 10), m = rnd(1, 8) * 5;
        return {
          q: `Täglicher Verbrauch: ${v} ${item}. Lieferzeit: ${l} Tage. Mindestbestand: ${m}. Wie hoch ist der Meldebestand?`,
          type: 'num', answer: v * l + m, tol: 0, unit: item.split(' ')[0], decimals: 0,
          steps: [`Verbrauch während der Lieferzeit: ${v} × ${l} = ${v * l}`, `+ Mindestbestand ${m} = <strong>${v * l + m}</strong>`, 'Sinkt der Bestand auf diesen Wert, wird bestellt – die Lieferung kommt an, bevor der Mindestbestand angegriffen wird.']
        };
      }
    },
    {
      id: 'bmi', title: 'Body-Mass-Index', lf: 9, color: '#15803d',
      desc: 'Gewicht ÷ Größe²',
      formula: 'BMI = Körpergewicht (kg) ÷ Körpergröße² (m²), auf eine Nachkommastelle runden',
      gen() {
        const h = rnd(150, 198), w = rnd(45, 135);
        const m = h / 100;
        const bmi = r1(w / (m * m));
        const cls = bmi < 18.5 ? 'Untergewicht' : bmi < 25 ? 'Normalgewicht' : bmi < 30 ? 'Übergewicht (Präadipositas)' : bmi < 35 ? 'Adipositas Grad I' : bmi < 40 ? 'Adipositas Grad II' : 'Adipositas Grad III';
        return {
          q: `Eine Patientin wiegt ${w} kg und ist ${num(m, 2)} m groß. Berechne den BMI (eine Nachkommastelle).`,
          type: 'num', answer: bmi, tol: 0.1, unit: 'kg/m²', decimals: 1,
          steps: [`${num(m, 2)} m × ${num(m, 2)} m = ${num(m * m, 4)} m²`, `${w} kg ÷ ${num(m * m, 4)} m² = <strong>${num(bmi, 1)}</strong>`, `Einordnung (WHO): ${cls}`]
        };
      }
    },
    {
      id: 'schockindex', title: 'Schockindex', lf: 5, color: '#b91c1c',
      desc: 'Puls ÷ systolischer Blutdruck',
      formula: 'Schockindex = Puls ÷ systolischer Blutdruck (normal ca. 0,5; über 1 = Schockgefahr)',
      gen() {
        const p = rnd(55, 140), s = rnd(75, 160);
        const si = r2(p / s);
        return {
          q: `Puls ${p}/min, Blutdruck ${s}/${rnd(45, Math.min(100, s - 25))} mmHg. Berechne den Schockindex (zwei Nachkommastellen).`,
          type: 'num', answer: si, tol: 0.01, decimals: 2,
          steps: [`${p} ÷ ${s} = <strong>${num(si, 2)}</strong>`, si > 1 ? 'Über 1 → Hinweis auf einen drohenden Schock: sofort Ärztin informieren!' : si >= 0.8 ? 'Erhöht – Patient beobachten.' : 'Im Normbereich (ca. 0,5).']
        };
      }
    },
    {
      id: 'goae', title: 'GOÄ-Rechnung', lf: 2, color: '#7c3aed',
      desc: 'Punktzahl × Punktwert × Steigerungsfaktor',
      formula: 'Einfachsatz = Punktzahl × 5,82873 Cent (auf Cent runden); Gebühr = Einfachsatz × Steigerungsfaktor (auf Cent runden)',
      gen() {
        const L = [
          { nr: '1', name: 'Beratung', p: 80 },
          { nr: '3', name: 'Eingehende Beratung', p: 150 },
          { nr: '5', name: 'Symptombezogene Untersuchung', p: 80 },
          { nr: '7', name: 'Vollständige Untersuchung eines Organsystems', p: 160 },
          { nr: '250', name: 'Blutentnahme aus der Vene', p: 40 }
        ];
        const f = pick([1.0, 2.3, 2.3, 3.5]);
        const sel = Math.random() < 0.5 ? [pick(L)] : (() => { const a = pick(L); let b; do { b = pick(L); } while (b === a); return [a, b]; })();
        const steps = [];
        let sum = 0;
        sel.forEach((x) => {
          const e = r2(x.p * 0.0582873);
          const g = r2(e * f);
          sum = r2(sum + g);
          steps.push(`Nr. ${x.nr}: ${x.p} Punkte × 5,82873 Cent = ${eur(e)} × ${num(f, 1)} = ${eur(g)}`);
        });
        if (sel.length > 1) steps.push(`Summe: <strong>${eur(sum)}</strong>`);
        steps.push(f > 2.3 ? 'Über dem Schwellenwert 2,3 ist eine schriftliche, verständliche Begründung nötig.' : f === 2.3 ? '2,3 ist der Schwellenwert für persönliche ärztliche Leistungen.' : 'Faktor 1,0 = Einfachsatz.');
        return {
          q: `Privatpatientin: ${sel.map((x) => `GOÄ Nr. ${x.nr} (${x.name}, ${x.p} Punkte)`).join(' und ')}, ${sel.length > 1 ? 'jeweils ' : ''}mit dem Faktor ${num(f, 1)}. Wie hoch ist der Rechnungsbetrag? (Punktwert 5,82873 Cent)`,
          type: 'num', answer: sum, tol: 0.02, money: true, steps
        };
      }
    },
    {
      id: 'naegele', title: 'Entbindungstermin', lf: 8, color: '#db2777',
      desc: 'Naegele-Regel, auch bei abweichendem Zyklus',
      formula: 'ET = 1. Tag der letzten Regel + 7 Tage − 3 Monate + 1 Jahr (± Abweichung vom 28-Tage-Zyklus)',
      gen() {
        let lmp, cyc, d;
        do {
          lmp = new Date(rnd(2026, 2027), rnd(0, 11), rnd(1, 28));
          cyc = pick([28, 28, 28, 25, 30, 32]);
          d = addDays(lmp, 7 + (cyc - 28));
        } while (d.getDate() > 28);
        const et = new Date(d.getFullYear() + 1, d.getMonth() - 3, d.getDate());
        const steps = [];
        steps.push(`${dstr(lmp)} + 7 Tage${cyc !== 28 ? ` ${cyc > 28 ? '+' : '−'} ${Math.abs(cyc - 28)} Tage (Zyklus ${cyc} statt 28 Tage)` : ''} = ${dstr(d)}`);
        steps.push(`− 3 Monate + 1 Jahr = <strong>${dstr(et)}</strong>`);
        return {
          q: `Erster Tag der letzten Regel: ${dstr(lmp)}. Zykluslänge: ${cyc} Tage. Berechne den voraussichtlichen Entbindungstermin.`,
          type: 'date', answer: et, steps
        };
      }
    },
    {
      id: 'verjaehrung', title: 'Verjährung', lf: 6, color: '#475569',
      desc: 'Regelmäßige Verjährung einer Privatrechnung',
      formula: 'Regelmäßige Verjährung: 3 Jahre, Beginn am Ende des Jahres, in dem der Anspruch entstanden ist (→ 31.12.)',
      gen() {
        const d = randDate(2022, 2026);
        const end = new Date(d.getFullYear() + 3, 11, 31);
        return {
          q: `Eine Privatrechnung wurde am ${dstr(d)} gestellt (Anspruch entstanden). An welchem Tag ist die Forderung verjährt (Ablauf der Frist)?`,
          type: 'date', answer: end,
          steps: [`Fristbeginn: Ende des Jahres ${d.getFullYear()} (31.12.${d.getFullYear()})`, `+ 3 Jahre = <strong>31.12.${d.getFullYear() + 3}</strong>`, 'Mahnungen hemmen die Verjährung nicht – erst z. B. ein gerichtlicher Mahnbescheid.']
        };
      }
    },
    {
      id: 'kuendigung', title: 'Kündigungsfristen', lf: 12, color: '#334155',
      desc: 'Probezeit, Grundfrist und verlängerte Fristen',
      formula: 'Probezeit: 2 Wochen · Grundfrist: 4 Wochen zum 15. oder Monatsende · Arbeitgeber ab 2/5/8 Jahren: 1/2/3 Monate zum Monatsende',
      gen() {
        const z = new Date(rnd(2026, 2027), rnd(0, 11), rnd(1, 28));
        const v = pick(['probe', 'grund', 'grund', 'ag']);
        if (v === 'probe') {
          const t = addDays(z, 14);
          return {
            q: `Eine MFA in der Probezeit erhält die Kündigung am ${WD[z.getDay()]}, ${dstr(z)}. Wann endet das Arbeitsverhältnis frühestens?`,
            type: 'date', answer: t,
            steps: ['In der Probezeit gilt eine Frist von 2 Wochen – ohne festen Endtermin.', `Der Tag des Zugangs zählt nicht mit: ${dstr(z)} + 14 Tage = <strong>${dstr(t)}</strong>`]
          };
        }
        if (v === 'grund') {
          const min = addDays(z, 28);
          const t = min.getDate() <= 15 ? new Date(min.getFullYear(), min.getMonth(), 15) : monthEnd(min);
          return {
            q: `Eine MFA (seit 1 Jahr in der Praxis) kündigt selbst; die Kündigung geht dem Arzt am ${WD[z.getDay()]}, ${dstr(z)} zu. Zu welchem Termin endet das Arbeitsverhältnis frühestens (gesetzliche Frist)?`,
            type: 'date', answer: t,
            steps: ['Grundfrist: 4 Wochen zum 15. oder zum Ende eines Kalendermonats.', `4 Wochen ab Zugang: ${dstr(z)} + 28 Tage = ${dstr(min)}`, `Nächster zulässiger Termin (15. oder Monatsende) = <strong>${dstr(t)}</strong>`]
          };
        }
        const yrs = pick([3, 6, 9]);
        const mon = yrs >= 8 ? 3 : yrs >= 5 ? 2 : 1;
        const lastDay = new Date(z.getFullYear(), z.getMonth() + mon + 1, 0).getDate();
        const plus = new Date(z.getFullYear(), z.getMonth() + mon, Math.min(z.getDate(), lastDay));
        const t = monthEnd(plus);
        return {
          q: `Der Praxisinhaber kündigt einer MFA, die seit ${yrs} Jahren in der Praxis arbeitet. Die Kündigung geht ihr am ${dstr(z)} zu. Wann endet das Arbeitsverhältnis frühestens (gesetzliche Frist)?`,
          type: 'date', answer: t,
          steps: [`Kündigung durch den Arbeitgeber nach ${yrs} Jahren: ${mon} Monat${mon > 1 ? 'e' : ''} zum Monatsende.`, `${dstr(z)} + ${mon} Monat${mon > 1 ? 'e' : ''} = ${dstr(plus)}`, `→ zum Ende dieses Monats: <strong>${dstr(t)}</strong>`]
        };
      }
    },
    {
      id: 'dosierung', title: 'Dosierung nach Gewicht', lf: 6, color: '#0891b2',
      desc: 'mg/kg → mg → ml',
      formula: 'Dosis (mg) = Körpergewicht × mg/kg; Volumen (ml) = Dosis ÷ Konzentration (mg/ml)',
      gen() {
        const kg = rnd(8, 40);
        const mgkg = pick([5, 10, 15, 20]);
        const c = pick([{ mg: 200, ml: 5 }, { mg: 125, ml: 5 }, { mg: 250, ml: 5 }, { mg: 100, ml: 5 }]);
        const conc = c.mg / c.ml;
        const dose = kg * mgkg;
        const ml = r1(dose / conc);
        return {
          q: `Übungsbeispiel: Ein Kind wiegt ${kg} kg. Verordnet sind ${mgkg} mg pro kg Körpergewicht als Einzeldosis. Der Saft enthält ${c.mg} mg in ${c.ml} ml. Wie viele ml sind abzumessen? (eine Nachkommastelle)`,
          type: 'num', answer: ml, tol: 0.1, unit: 'ml', decimals: 1,
          steps: [`Dosis: ${kg} kg × ${mgkg} mg/kg = ${dose} mg`, `Konzentration: ${c.mg} mg ÷ ${c.ml} ml = ${num(conc, 0)} mg/ml`, `${dose} mg ÷ ${num(conc, 0)} mg/ml = <strong>${num(ml, 1)} ml</strong>`, 'In der Praxis gilt immer die ärztliche Anordnung – Dosis vor der Gabe doppelt kontrollieren.']
        };
      }
    }
  ];

  window.MFA_RECHNEN = { topics, fmt: { num, eur, dstr } };
})();
