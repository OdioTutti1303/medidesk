/* Normwerte-Trainer: options[0] ist jeweils die richtige Antwort (die App mischt).
 * Werte für Erwachsene, abgestimmt auf die Lektionen. Referenzbereiche unterscheiden sich je nach Labor
 * und Methode leicht – in der Prüfung zählen die gängigen Lehrbuchwerte. Stand: Dezember 2026.
 */
window.MFA_NORMWERTE = [
  // Vitalwerte
  { cat: 'Vitalwerte', q: 'Normaler Ruhepuls eines Erwachsenen', options: ['60–100 Schläge/min', '40–60 Schläge/min', '100–140 Schläge/min', '120–160 Schläge/min'], explanation: 'Unter 60/min: Bradykardie, über 100/min: Tachykardie. 120–160/min ist bei Neugeborenen normal.' },
  { cat: 'Vitalwerte', q: 'Normale Atemfrequenz eines Erwachsenen in Ruhe', options: ['12–20 Atemzüge/min', '6–10 Atemzüge/min', '25–35 Atemzüge/min', '40–60 Atemzüge/min'], explanation: 'Zu langsam: Bradypnoe, zu schnell: Tachypnoe. 40–60/min ist bei Neugeborenen normal.' },
  { cat: 'Vitalwerte', q: 'Optimaler Blutdruck', options: ['Unter 120/80 mmHg', 'Unter 140/90 mmHg', '130–139/85–89 mmHg', 'Unter 100/60 mmHg'], explanation: '130–139/85–89 mmHg gilt als „hoch normal“. Hypertonie beginnt bei 140/90 mmHg.' },
  { cat: 'Vitalwerte', q: 'Ab diesem Praxiswert spricht man von Hypertonie', options: ['140/90 mmHg', '120/80 mmHg', '130/85 mmHg', '160/100 mmHg'], explanation: 'Hypertonie Grad 1: 140–159/90–99 mmHg, Grad 2 ab 160/100, Grad 3 ab 180/110 mmHg.' },
  { cat: 'Vitalwerte', q: 'Normale Sauerstoffsättigung (SpO₂)', options: ['95 % und mehr', '85–90 %', '75–85 %', 'Genau 100 %'], explanation: 'Werte unter 90 % sind kritisch. Bei COPD-Patienten können niedrigere Zielwerte gelten.' },
  { cat: 'Vitalwerte', q: 'Normale Körpertemperatur', options: ['Ca. 36,3–37,4 °C', 'Ca. 35,0–36,0 °C', 'Ca. 37,5–38,0 °C', 'Ca. 38,0–38,5 °C'], explanation: 'Bis 38 °C spricht man von subfebrilen Temperaturen, darüber von Fieber. Rektal gemessen liegt der Wert etwa 0,5 °C höher.' },
  { cat: 'Vitalwerte', q: 'Normaler Schockindex (Puls geteilt durch systolischen Blutdruck)', options: ['Etwa 0,5', 'Etwa 1,5', 'Etwa 2', 'Etwa 3'], explanation: 'Ein Schockindex über 1 (Puls höher als systolischer Druck) weist auf einen Schock hin.' },
  { cat: 'Vitalwerte', q: 'Normalgewicht nach BMI (Erwachsene)', options: ['18,5–24,9 kg/m²', '15–18,4 kg/m²', '25–29,9 kg/m²', 'Ab 30 kg/m²'], explanation: 'Unter 18,5: Untergewicht; 25–29,9: Übergewicht (Präadipositas); ab 30: Adipositas.' },

  // Blutbild
  { cat: 'Blutbild', q: 'Leukozyten (weiße Blutkörperchen)', options: ['4.000–10.000/µl', '150.000–400.000/µl', '4–6 Mio./µl', '400–1.000/µl'], explanation: 'Erhöht z. B. bei Infektionen (Leukozytose), erniedrigt z. B. unter Chemotherapie (Leukopenie).' },
  { cat: 'Blutbild', q: 'Thrombozyten (Blutplättchen)', options: ['150.000–400.000/µl', '4.000–10.000/µl', '1–2 Mio./µl', '20.000–50.000/µl'], explanation: 'Bei stark erniedrigten Thrombozyten steigt die Blutungsneigung.' },
  { cat: 'Blutbild', q: 'Erythrozyten (rote Blutkörperchen)', options: ['Ca. 4–6 Mio./µl', 'Ca. 4.000–10.000/µl', 'Ca. 150.000–400.000/µl', 'Ca. 10–12 Mio./µl'], explanation: 'Frauen liegen etwas niedriger als Männer.' },
  { cat: 'Blutbild', q: 'Hämoglobin (Hb) bei Frauen', options: ['12–16 g/dl', '8–10 g/dl', '17–20 g/dl', '4–6 g/dl'], explanation: 'Bei Männern ca. 13,5–17,5 g/dl. Ein erniedrigter Hb-Wert bedeutet Anämie.' },
  { cat: 'Blutbild', q: 'Hämatokrit bei Männern', options: ['40–52 %', '20–30 %', '60–70 %', '10–15 %'], explanation: 'Bei Frauen ca. 37–47 %. Der Hämatokrit ist der Anteil der Blutzellen am Blutvolumen.' },
  { cat: 'Blutbild', q: 'MCV (mittleres Erythrozytenvolumen)', options: ['80–96 fl', '40–60 fl', '110–130 fl', '150–200 fl'], explanation: 'MCV erniedrigt (mikrozytär) z. B. bei Eisenmangel, erhöht (makrozytär) z. B. bei Vitamin-B12-Mangel.' },
  { cat: 'Blutbild', q: 'Anteil der neutrophilen Granulozyten an den Leukozyten', options: ['50–70 %', '1–4 %', '20–40 %', '0–1 %'], explanation: 'Lymphozyten machen ca. 20–40 % aus, Eosinophile 1–4 %, Basophile 0–1 %.' },

  // Klinische Chemie
  { cat: 'Klinische Chemie', q: 'Nüchtern-Blutzucker (Plasma)', options: ['70–99 mg/dl', '40–60 mg/dl', '126–160 mg/dl', '200–250 mg/dl'], explanation: 'Ab 126 mg/dl nüchtern (bestätigt) liegt ein Diabetes vor. Unter 70 mg/dl spricht man von Hypoglykämie.' },
  { cat: 'Klinische Chemie', q: 'HbA1c-Wert, ab dem ein Diabetes mellitus vorliegt', options: ['6,5 %', '4,0 %', '5,0 %', '9,0 %'], explanation: 'Der HbA1c spiegelt den Blutzucker der letzten 2–3 Monate. 5,7–6,4 % gilt als erhöhtes Risiko.' },
  { cat: 'Klinische Chemie', q: 'Kalium im Serum', options: ['3,5–5,0 mmol/l', '135–145 mmol/l', '0,5–1,0 mmol/l', '8–10 mmol/l'], explanation: 'Kalium ist für den Herzrhythmus entscheidend. 135–145 mmol/l ist der Normbereich für Natrium.' },
  { cat: 'Klinische Chemie', q: 'Natrium im Serum', options: ['135–145 mmol/l', '3,5–5,0 mmol/l', '95–105 mmol/l', '160–180 mmol/l'], explanation: 'Natrium steuert vor allem den Wasserhaushalt.' },
  { cat: 'Klinische Chemie', q: 'Kreatinin im Serum (Frauen)', options: ['Ca. 0,5–0,9 mg/dl', 'Ca. 3–5 mg/dl', 'Ca. 10–15 mg/dl', 'Ca. 0,05–0,1 mg/dl'], explanation: 'Männer haben wegen der größeren Muskelmasse etwas höhere Werte (ca. 0,7–1,2 mg/dl). Ein Anstieg zeigt eine eingeschränkte Nierenfunktion.' },
  { cat: 'Klinische Chemie', q: 'Zielwert für das Gesamtcholesterin', options: ['Unter 200 mg/dl', 'Unter 100 mg/dl', 'Unter 300 mg/dl', 'Unter 400 mg/dl'], explanation: 'Wichtiger für das Herz-Kreislauf-Risiko ist das LDL-Cholesterin; dessen Zielwert hängt vom persönlichen Risiko ab.' },
  { cat: 'Klinische Chemie', q: 'Triglyzeride (nüchtern)', options: ['Unter 150 mg/dl', 'Unter 50 mg/dl', 'Unter 400 mg/dl', 'Unter 1.000 mg/dl'], explanation: 'Für Triglyzeride ist eine Nüchtern-Blutentnahme wichtig, da sie nach dem Essen stark ansteigen.' },
  { cat: 'Klinische Chemie', q: 'CRP (C-reaktives Protein)', options: ['Unter 5 mg/l', 'Unter 50 mg/l', '100–200 mg/l', 'Über 500 mg/l'], explanation: 'Das CRP steigt bei Entzündungen, besonders bei bakteriellen Infektionen, stark an.' },
  { cat: 'Klinische Chemie', q: 'TSH (Thyreoidea-stimulierendes Hormon)', options: ['Ca. 0,4–4,0 mU/l', 'Ca. 10–20 mU/l', 'Ca. 0,01–0,05 mU/l', 'Ca. 50–100 mU/l'], explanation: 'TSH erniedrigt: Hinweis auf Überfunktion; erhöht: Hinweis auf Unterfunktion der Schilddrüse.' },

  // Gerinnung und Urin
  { cat: 'Gerinnung und Urin', q: 'Quick-Wert ohne gerinnungshemmende Therapie', options: ['70–120 %', '20–30 %', '40–50 %', '150–200 %'], explanation: 'Unter Phenprocoumon sinkt der Quick-Wert gewollt. Zur Steuerung wird heute meist der INR verwendet.' },
  { cat: 'Gerinnung und Urin', q: 'INR ohne gerinnungshemmende Therapie', options: ['Etwa 1,0', 'Etwa 2,0–3,0', 'Etwa 0,1', 'Etwa 5,0'], explanation: 'Unter Phenprocoumon (Marcumar) liegt der Zielbereich meist bei INR 2–3, je nach Indikation.' },
  { cat: 'Gerinnung und Urin', q: 'Normale Urinmenge eines Erwachsenen in 24 Stunden', options: ['Ca. 1,5 Liter', 'Ca. 0,3 Liter', 'Ca. 5 Liter', 'Ca. 10 Liter'], explanation: 'Unter 500 ml: Oligurie, unter 100 ml: Anurie, über 3 Liter: Polyurie.' },
  { cat: 'Gerinnung und Urin', q: 'Befund von Nitrit, Glukose und Eiweiß im Urin-Teststreifen beim Gesunden', options: ['Negativ', 'Stark positiv', 'Nitrit positiv, Rest negativ', 'Glukose positiv, Rest negativ'], explanation: 'Nitrit spricht für Bakterien, Glukose für einen erhöhten Blutzucker, Eiweiß für eine Nierenschädigung.' },
  { cat: 'Gerinnung und Urin', q: 'Spezifisches Gewicht des Urins (Normalbereich)', options: ['1,015–1,025 g/ml', '0,900–0,950 g/ml', '1,100–1,200 g/ml', 'Genau 1,000 g/ml'], explanation: 'Konzentrierter Urin (wenig getrunken) hat ein höheres spezifisches Gewicht.' }
];
