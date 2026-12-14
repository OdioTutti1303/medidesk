# MediDesk – Lernapp für Medizinische Fachangestellte

Web-App für das Theoriewissen der MFA-Ausbildung, angelehnt an die 12 Lernfelder des Rahmenlehrplans.

## Funktionen

- **71 Lektionen** zu allen 12 Lernfeldern, mit Tabellen, Merke-Kästen und 8 schematischen Abbildungen (Herz, Kreislauf, Rettungskette, EKG-Elektroden, EKG-Kurve, Infektionskette, Wirbelsäule, Neunerregel)
- **Kurzquiz nach jeder Lektion**: 3 Verständnisfragen (213 insgesamt) mit Sofort-Feedback; falsche Antworten landen im Fehlerkorb
- **Quiz je Lernfeld** (344 Aufgaben) mit Erklärung zu jeder Antwort: Einfach- und Mehrfachauswahl sowie 48 Zuordnungs- und Reihenfolge-Aufgaben wie in der Kammerprüfung (z. B. Röhrchen-Reihenfolge, EKG-Elektroden, Instrumentenaufbereitung); sie kommen auch in der Prüfungssimulation und im Fehlerkorb vor
- **Prüfungssimulation**: die drei schriftlichen Prüfungsbereiche (Behandlungsassistenz, Betriebsorganisation und -verwaltung, Wirtschafts- und Sozialkunde) einzeln mit Timer; Gesamtergebnis gewichtet 40 : 40 : 20 mit den Bestehensregeln nach § 9 MedFAngAusbV und Hinweis auf die mündliche Ergänzungsprüfung; dazu ein gemischter Schnelltest
- **Lernplan**: Prüfungstermin und Lerntage eintragen – die App verteilt alle offenen Lektionen, plant Quiz, Karteikarten, Rechentrainer und Fallaufgaben ein und reserviert die letzten zwei Wochen für Wiederholung und Prüfungssimulationen
- **Fallaufgaben**: 6 durchgehende Patientenfälle (42 Fragen) vom Empfang bis zur Abrechnung, wie in der praktischen Prüfung
- **Freitextaufgaben**: 38 ungebundene Aufgaben wie in der schriftlichen Prüfung („Nennen Sie …“) – Antwort schreiben, Erwartungshorizont abhaken, die App schlägt Häkchen anhand der eigenen Stichwörter vor
- **Abrechnungstrainer**: EBM und GOÄ – Kostenträger, GOÄ-Regeln, passende Ziffern auswählen, GOÄ-Rechnungen mit dem richtigen Schwellenwert und EBM-Beträge mit dem Orientierungswert 2027
- **Ausbildungsnachweis-Helfer**: Wochenentwurf fürs Berichtsheft aus dem lokalen Lernprotokoll (Lernfelder, Lektionen, Übungen, Quote) plus antippbare Praxistätigkeiten; drei bearbeitbare Abschnitte, einzeln oder als ganze Woche kopierbar, Wochen blätterbar
- **Hörmodus für unterwegs**: liest Lektionen Satz für Satz und die Kurzquiz-Fragen vor (Abkürzungen, Einheiten und Zeichen werden ausgesprochen); Antworten per Antippen, freihändig mit Bedenkzeit oder per Sprachbefehl („A“, „B“, „weiter“, „nochmal“); bevorzugt Stimmen, die auf dem Gerät laufen, mit Datenschutzhinweis
- **Klassen-Link für Lehrkräfte**: Test aus Lernfeldern zusammenstellen und als Link teilen; Lernende schicken einen Ergebniscode zurück; die Lehrkraft fügt alle Codes ein und sieht Ergebnisse je Person, je Lernfeld und die schwierigsten Fragen, mit CSV-Export – ohne Server und ohne Anmeldung
- **Telefon-Training**: 5 Anrufe (Terminwunsch, Notfall, Befundnachfrage, Folgerezept, verärgerte Patientin) – die Anrufer sprechen per Vorlesestimme (bevorzugt eine Stimme auf dem Gerät), du wählst die Antwort, Rückmeldung nach jedem Satz (Daten: `js/data/telefon.js`)
- **Formular-Trainer**: 9 Fälle für Überweisungsschein, Arbeitsunfähigkeitsbescheinigung und Rezept – Übungsformulare angelehnt an Muster 6, 1 und 16 ausfüllen, Feld für Feld prüfen, mit Begründung (Daten: `js/data/formulare.js`)
- **Hygiene-Check**: 5 Arbeitsabläufe, in denen man die Händedesinfektion an die richtige Stelle setzt und den passenden der 5 Momente (WHO, Aktion Saubere Hände) benennt (Daten: `js/data/hygiene.js`)
- **Wochenbericht**: druckbare Lernwoche (Lerntage, Fragen, Quote, Lernfelder, Übungen, Stärken und Schwächen) mit Gesprächs- und Unterschriftszeilen für Azubi und Ausbilder
- **Mehrsprachig**: rund 50 Praxiswörter und Sätze am Empfang auf Türkisch, Arabisch (von rechts nach links), Ukrainisch, Russisch und Polnisch, mit deutscher Aussprache und Quiz in beide Richtungen; Übersetzungen als „nicht muttersprachlich geprüft“ gekennzeichnet (Daten: `js/data/sprachen.js`)
- **Wartezimmer-Manager**: ein Praxisvormittag in Echtzeit mit 14 Personen und 4 Räumen; Notfälle selbst erkennen, Stationen in richtiger Reihenfolge belegen, nur bei echten Notfällen unterbrechen; Auswertung mit Wartezeiten und Warnzeichen (Daten: `js/data/wartezimmer.js`)
- **Abläufe sortieren**: 6 praktische Abläufe (Blutzucker, Blutentnahme, EKG, Verbandwechsel, Instrumentenaufbereitung, Blutdruck) Schritt für Schritt in die richtige Reihenfolge tippen; gefährliche Vertauschungen werden als kritischer Fehler erklärt (Daten: `js/data/ablaeufe.js`)
- **Impfplan-Detektiv**: 7 Impfpässe lesen und entscheiden, welche Impfungen nach STIKO 2026 fällig sind (Td/Tdap, MMR, Grippe, Pneumokokken, Gürtelrose, RSV), mit Begründung pro Impfung (Daten: `js/data/impfen.js`)
- **Spickzettel zum Ausdrucken**: pro Lernfeld (Merksätze und Karteikarten) oder alle Normwerte als kompaktes A4-Blatt; Modus „Nur meine Lücken“ druckt nur Karten, die noch nicht sitzen, und Fragen aus dem Fehlerkorb; Drucken oder als PDF speichern
- **Sag’s verständlich**: 10 Fachsätze der Ärztin patientengerecht erklären; die App prüft Kernaussagen, unerklärte Fachwörter, Satzlänge und Anrede und zeigt eine Musterformulierung (Daten: `js/data/verstaendlich.js`)
- **Laborbefund-Detektiv**: 6 Laborbefunde (Check-up, Anämie, INR unter Marcumar, kritisches Kalium per Telefon, hämolytische Probe, Infekt) – auffällige Werte als ↑/↓ markieren, dann richtig handeln; Profi-Modus ohne Referenzbereiche (Daten: `js/data/befunde.js`)
- **Instrumentenkunde**: 15 selbst gezeichnete Instrumente der kleinen Chirurgie (Pinzetten, Scheren, Klemmen, Nadelhalter, Kornzange, Skalpelle, scharfer Löffel, Knopfsonde) mit Lupe auf das Schlüsselmerkmal; Quiz „Wie heißt das?“ und „Welches Instrument reichst du an?“ mit Bildauswahl (Daten: `js/data/instrumente.js`)
- **Prüfer-Modus zu zweit**: eine Person prüft (Checkliste mit Pflichtpunkten, Zeit, Erwartungshorizont des Fachgesprächs zum Antippen), die andere wird geprüft; Übergabe-Bildschirm, damit niemand spickt; danach Rollen tauschen mit Rundenstand
- **Ein Jahr mit Frau Brandt** (Story-Modus): eine Patientin mit neu entdecktem Typ-2-Diabetes durch ein Praxisjahr begleiten – 6 Kapitel von März bis Dezember (Erstbesuch, Diagnose, Augen und Messgerät, Unterzuckerung, Fuß und Impfung, Jahresabrechnung); Entscheidungen setzen Merker, die spätere Kapitel verändern; Patientenakte mit Zeitleiste (Daten: `js/data/story.js`)
- **Fehlersuchbilder**: gezeichnete Praxisszenen (Behandlungsraum: Hygiene und Arbeitsschutz; Empfang: Datenschutz und Schweigepflicht) mit je 8 versteckten Fehlern – antippen, Erklärung mit Regel, Tipp- und Auflösen-Funktion (Daten: `js/data/suchbilder.js`)
- **Fachwörter per Antippen**: In jeder Lektion sind Fachwörter markiert – Antippen zeigt den Glossar-Eintrag oder zerlegt das Wort in seine Bausteine (z. B. Tachy- + -kardie = schnell + Herzschlag); abschaltbar pro Gerät (Bausteine: `MORPH` in `js/app.js`)
- **Duell per Link**: 10 Fragen spielen, Link weiterschicken – die andere Person bekommt dieselben Fragen; Sieg nach Punkten, bei Gleichstand nach Zeit. Ergebnis-Link zurück, Bilanz wird gespeichert. Kein Server: alles steckt im `#`-Teil des Links
- **Abbildungen beschriften**: 11 Lektionsabbildungen (Herz, Kreislauf, EKG, Rettungskette, Gelenk, Wirbelsäule, Infektionskette, Verdauung, Harnorgane, Haut) mit ausgeblendeten Beschriftungen – Begriffe per Antippen setzen; Link direkt unter der Abbildung in der Lektion (Konfiguration: `LABEL_FIGS` in `js/app.js`, Indizes der `<text>`-Elemente)
- **Praxistag-Simulator**: 3 Wellen mit je 3 Situationen am Empfang (Notfall, Telefon, Wartezimmer, Team, Posteingang) – erst Ersteinschätzung „Wer zuerst?“, dann die Entscheidung; Anzeigen für Patientensicherheit, Zufriedenheit und Praxisablauf, am Ende ein Schichtbericht (Daten: `js/data/praxistag.js`)
- **Prüfergespräch mit Spracheingabe**: Fachgesprächsfragen werden vorgelesen, die Antwort wird gesprochen (Spracherkennung des Browsers) oder getippt; die App zeigt, welche Kernpunkte der Musterantwort genannt wurden, und schlägt eine Bewertung vor
- **Praktische Prüfung**: 10 Prüfungsaufgaben (z. B. Blutentnahme, EKG, Impfung, Reanimation, Instrumentenaufbereitung) zum Durchspielen mit mitlaufender Uhr, Selbstcheck nach Prüfer-Checkliste (156 Prüfpunkte, wichtige Punkte markiert) und Fachgespräch-Training (50 Fragen mit Musterantwort)
- **Rechentrainer**: 11 Aufgabentypen mit immer neuen Zahlen (Zuzahlung, Belastungsgrenze, Bezugspreis, Meldebestand, BMI, Schockindex, GOÄ, Entbindungstermin, Verjährung, Kündigungsfristen, Dosierung) samt Rechenweg
- **Fehlerkorb**: falsch beantwortete Fragen gezielt wiederholen
- **Prüfungsreife-Prognose**: „Wenn die Prüfung morgen wäre …“ – geschätzte Punkte je Prüfungsbereich aus allen bisherigen Antworten, bewertet nach den Bestehensregeln (Startseite und Prüfungssimulation)
- **Tagesration**: jeden Tag 12 Aufgaben (ca. 10 Minuten) aus Fehlerkorb, schwächsten Themen und neuen Aufgaben des schwächsten Bereichs
- **Stärken und Schwächen**: Auswertung aller Antworten nach 19 Themen (z. B. Fristen, Labor, Abrechnung, Hygiene) mit Quote und „Üben“-Runden, die zuerst Fehler und unsichere Fragen bringen
- **Merk-Trainer**: kurze Runden zu 29 Normwerten (Vitalwerte, Blutbild, klinische Chemie, Gerinnung, Urin) und zu den 88 Fachbegriffen
- **Karteikarten** (357 Karten inkl. Fachsprache) mit Lernkartei-Prinzip (5 Fächer, Wiederholung nach 1/2/4/8/16 Tagen)
- **Fachsprache**: 88 Vorsilben, Nachsilben, Lagebezeichnungen, Organe und Begriffe
- Volltextsuche (Taste `/`), helles/dunkles Design, Handy-tauglich, Fortschritt per Übertragungscode oder Datei sichern und auf andere Geräte übertragen (mit Erinnerung, wenn die letzte Sicherung über 30 Tage her ist)

Der Fortschritt wird nur lokal im Browser gespeichert (`localStorage`).

## Starten

Ohne Installation: `index.html` per Doppelklick im Browser öffnen.

Mit lokalem Server (dann auch offline als App installierbar):

```powershell
python -m http.server 8123
```

und http://localhost:8123 öffnen.

## Auf dem Handy nutzen (GitHub Pages)

MediDesk ist eine reine Web-App ohne Server-Code und lässt sich kostenlos über GitHub Pages veröffentlichen:

1. Kostenloses Konto auf github.com anlegen und ein neues Repository erstellen (z. B. `medidesk`, ohne README).
2. Den Code hochladen:

   ```powershell
   git remote add origin https://github.com/DEIN-NAME/medidesk.git
   ```

   ```powershell
   git push -u origin main
   ```

3. Auf GitHub im Repository: **Settings → Pages → Source: „Deploy from a branch“, Branch `main`, Ordner `/ (root)`** → Save.
4. Nach 1–2 Minuten ist die App unter `https://DEIN-NAME.github.io/medidesk/` erreichbar.
5. Auf dem Handy öffnen und installieren:
   - **Android (Chrome):** Menü ⋮ → „App installieren“ bzw. „Zum Startbildschirm hinzufügen“
   - **iPhone (Safari):** Teilen-Symbol → „Zum Home-Bildschirm“

Danach funktioniert die App auch offline. Der Lernstand wird je Gerät gespeichert; zum Übertragen unter **Fortschritt** „Code kopieren“ und auf dem anderen Gerät „Code einfügen“ (oder als Datei).

Updates: Änderungen committen, `CACHE` in `sw.js` erhöhen und `git push`. Installierte Apps laden die neue Version beim nächsten Öffnen im Hintergrund und zeigen sie beim übernächsten Start an.

## Inhalte bearbeiten

Jedes Lernfeld liegt in einer eigenen Datei unter `js/data/lfXX.js`:

- Kurzquiz-Fragen stehen in `js/data/kurzquiz.js`, Schlüssel `lf-id/lektion-id`
- Freitextaufgaben stehen in `js/data/freitext.js` (`need` = verlangte Anzahl, `keys` = Erwartungspunkte mit Stichwörtern)
- Der Abrechnungstrainer steht in `js/data/abrechnung.js`. **Jedes Jahr prüfen:** EBM-Orientierungswert (`ow`), Pauschalen und ob die neue GOÄ in Kraft getreten ist
- Praktische Prüfungsaufgaben stehen in `js/data/praxis.js`; Checklisten-Punkte mit führendem `!` gelten als besonders wichtig
- `lessons`: Lektionen mit HTML-Inhalt (Kästen: `<div class="merke">`, `<div class="info">`, `<div class="achtung">`)
- `cards`: Karteikarten `{ q, a }`
- `quiz`: Fragen `{ q, options, correct, explanation }`; `correct` ist ein Index oder bei Mehrfachauswahl ein Array
- Zusätzliche Lernfeld-Fragen stehen in `js/data/fragen-extra.js` und werden hinten an das Quiz des Lernfelds angehängt (neue Fragen immer ans Ende, damit die Fortschritts-IDs gleich bleiben)
- Zuordnungs- und Reihenfolge-Aufgaben stehen in `js/data/typen.js` (`type: 'order'` mit `items` in richtiger Reihenfolge, `type: 'match'` mit `pairs` und optional `extra`); jede Aufgabe hat einen festen Schlüssel `k`
- Normwerte für den Merk-Trainer stehen in `js/data/normwerte.js` (`options[0]` ist die richtige Antwort)

Nach Änderungen an Dateien die Versionsnummer `CACHE` in `sw.js` erhöhen, damit installierte Apps die neuen Inhalte laden.

## Hinweis

Die Inhalte sind sorgfältig zusammengestellt, ersetzen aber keine Lehrbücher oder Unterlagen der Berufsschule. Fristen, Grenzwerte und Richtlinien (z. B. STIKO, G-BA, Beitragssätze) ändern sich: im Zweifel die aktuelle Quelle prüfen.
