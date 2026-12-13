// Fallaufgaben: durchgehende Patientenfälle in mehreren Stationen (wie in der praktischen Prüfung).
// Format je Frage wie im Quiz: { q, options, correct (Index oder Array), explanation }
window.MFA_FAELLE = [
  {
    id: 'bauchschmerzen',
    title: 'Neue Patientin mit Bauchschmerzen',
    short: 'Empfang, Ersteinschätzung, Blutentnahme, Überweisung und Abrechnung',
    lfs: [1, 2, 3, 9],
    color: '#0f766e',
    intro: 'Frau Selin Arslan (34 Jahre, gesetzlich versichert) kommt am Montagmorgen ohne Termin in die Hausarztpraxis. Sie war noch nie bei Ihnen und klagt über Bauchschmerzen seit gestern Abend.',
    stations: [
      {
        title: 'Am Empfang',
        text: 'Frau Arslan steht am Tresen. Hinter ihr warten zwei weitere Patienten.',
        questions: [
          {
            q: 'Was benötigen Sie, um Frau Arslan als neue GKV-Patientin aufzunehmen? (2 Antworten)',
            options: ['Ihre elektronische Gesundheitskarte (eGK)', 'Ihren Arbeitsvertrag', 'Einen ausgefüllten Anamnesebogen bzw. Stammdaten', 'Eine Überweisung vom Facharzt'],
            correct: [0, 2],
            explanation: 'Die eGK wird eingelesen (Versichertenstammdatenabgleich), dazu kommen Stammdaten und Anamnesebogen. Für den Hausarzt ist keine Überweisung nötig.'
          },
          {
            q: 'Wie fragen Sie nach dem Grund des Besuchs, ohne die Schweigepflicht zu verletzen?',
            options: ['Laut nachfragen, damit sie es nicht wiederholen muss', 'Leise nachfragen bzw. etwas abseits, sodass die Wartenden nicht mithören', 'Gar nicht fragen – das geht nur die Ärztin etwas an', 'Sie bitten, die Beschwerden auf einen Zettel zu schreiben und an die Pinnwand zu hängen'],
            correct: 1,
            explanation: 'Für die Ersteinschätzung muss die MFA den Grund kennen – aber diskret. Diskretionszonen und leises Sprechen schützen die Patientendaten.'
          }
        ]
      },
      {
        title: 'Ersteinschätzung',
        text: 'Auf Nachfrage berichtet Frau Arslan: Die Schmerzen haben im Oberbauch begonnen und sitzen jetzt im rechten Unterbauch. Ihr ist übel, sie fühlt sich warm. Sie ist blass, kann aber gehen und sprechen.',
        questions: [
          {
            q: 'Wie gehen Sie vor?',
            options: ['Normal ins Wartezimmer setzen, sie kommt in etwa 90 Minuten dran', 'Ärztin zeitnah informieren und Patientin vorziehen bzw. hinlegen lassen', 'Sie mit einem Termin für nächste Woche nach Hause schicken', 'Ihr eine Schmerztablette aus dem Praxisbestand geben'],
            correct: 1,
            explanation: 'Wandernder Schmerz in den rechten Unterbauch mit Übelkeit und Fieber ist ein Warnzeichen (z. B. Blinddarmentzündung). Die Ärztin entscheidet über die Dringlichkeit; MFA geben keine Medikamente ohne Anordnung.'
          },
          {
            q: 'Sie messen die Vitalwerte. Welche Werte sind auffällig? (2 Antworten)',
            options: ['Temperatur 38,4 °C', 'Blutdruck 118/76 mmHg', 'Puls 104/min', 'Atemfrequenz 14/min'],
            correct: [0, 2],
            explanation: 'Fieber (über 38 °C) und ein Puls über 100/min (Tachykardie) sind auffällig. Blutdruck und Atemfrequenz liegen im Normbereich.'
          }
        ]
      },
      {
        title: 'Blutentnahme',
        text: 'Die Ärztin untersucht Frau Arslan und ordnet ein kleines Blutbild, CRP und eine Gerinnung an.',
        questions: [
          {
            q: 'In welcher Reihenfolge füllen Sie die Röhrchen?',
            options: ['EDTA → Citrat → Serum', 'Citrat → Serum → EDTA', 'Serum → EDTA → Citrat', 'Reihenfolge ist egal'],
            correct: 1,
            explanation: 'Empfohlene Reihenfolge: Blutkultur, Citrat, Serum, Heparin, EDTA, Fluorid. So werden Zusätze nicht in das nächste Röhrchen verschleppt.'
          },
          {
            q: 'Was ist bei der Blutentnahme richtig? (2 Antworten)',
            options: ['Stauung nach spätestens 1 Minute lösen', 'Nach der Hautdesinfektion die Einstichstelle noch einmal abtasten', 'Benutzte Kanüle sofort in den Abwurfbehälter, kein Recapping', 'Das Röhrchen kräftig schütteln, damit sich der Zusatz verteilt'],
            correct: [0, 2],
            explanation: 'Zu langes Stauen verfälscht Werte, nach der Desinfektion wird nicht nachgetastet, Röhrchen werden nur vorsichtig geschwenkt (Hämolysegefahr).'
          }
        ]
      },
      {
        title: 'Weiterleitung und Abrechnung',
        text: 'Die Leukozyten und das CRP sind erhöht. Die Ärztin vermutet eine Appendizitis und weist Frau Arslan ins Krankenhaus ein. Sie ist berufstätig.',
        questions: [
          {
            q: 'Welche Formulare bereiten Sie vor? (2 Antworten)',
            options: ['Verordnung von Krankenhausbehandlung (Muster 2)', 'Heilmittelverordnung (Muster 13)', 'Arbeitsunfähigkeitsbescheinigung (eAU)', 'BtM-Rezept'],
            correct: [0, 2],
            explanation: 'Für die Einweisung wird Muster 2 ausgestellt, für den Arbeitgeber eine Arbeitsunfähigkeitsbescheinigung (eAU).'
          },
          {
            q: 'Welche Pauschale rechnen Sie für Frau Arslan in diesem Quartal ab?',
            options: ['Versichertenpauschale (einmal im Behandlungsfall)', 'Eine Pauschale bei jedem Kontakt', 'Nichts – Neupatienten sind im ersten Quartal kostenlos', 'Eine GOÄ-Rechnung an die Patientin'],
            correct: 0,
            explanation: 'Die hausärztliche Versichertenpauschale wird einmal pro Behandlungsfall (Quartal) nach EBM abgerechnet.'
          }
        ]
      }
    ]
  },
  {
    id: 'notfall-wartezimmer',
    title: 'Notfall im Wartezimmer',
    short: 'Bewusstlosigkeit, Wiederbelebung, AED und Dokumentation',
    lfs: [5, 3],
    color: '#b91c1c',
    intro: 'Herr Klaus Brenner (67 Jahre, bekannte koronare Herzkrankheit) sitzt im Wartezimmer. Plötzlich sackt er auf dem Stuhl zusammen. Eine andere Patientin ruft Sie.',
    stations: [
      {
        title: 'Erste Einschätzung',
        text: 'Herr Brenner reagiert nicht auf Ansprache und Schütteln an den Schultern.',
        questions: [
          {
            q: 'Was tun Sie als Nächstes?',
            options: ['Blutdruck messen', 'Laut um Hilfe rufen, Atemwege freimachen und die Atmung höchstens 10 Sekunden prüfen', 'Ihm ein Glas Wasser holen', 'In die stabile Seitenlage bringen und abwarten'],
            correct: 1,
            explanation: 'Reagiert der Patient nicht: Hilfe holen, Kopf überstrecken, Kinn anheben und maximal 10 Sekunden prüfen, ob er normal atmet.'
          },
          {
            q: 'Herr Brenner atmet nur noch schnappend und unregelmäßig. Wie bewerten Sie das?',
            options: ['Er atmet – stabile Seitenlage reicht', 'Schnappatmung gilt als keine normale Atmung: Kreislaufstillstand, Wiederbelebung beginnen', 'Er schläft, man sollte ihn nicht stören', 'Zuerst den Puls 1 Minute lang tasten'],
            correct: 1,
            explanation: 'Schnappatmung ist ein typisches Zeichen eines Kreislaufstillstands und wird wie fehlende Atmung behandelt.'
          }
        ]
      },
      {
        title: 'Notruf und Herzdruckmassage',
        text: 'Ihre Kollegin kommt dazu. Die Ärztin ist im Behandlungszimmer und wird informiert.',
        questions: [
          {
            q: 'Wie verteilen Sie die Aufgaben sinnvoll? (2 Antworten)',
            options: ['Kollegin setzt den Notruf 112 ab und holt den AED', 'Beide holen zusammen den AED, Herr Brenner bleibt kurz allein', 'Sie beginnen sofort mit der Herzdruckmassage', 'Sie warten mit der Herzdruckmassage, bis die Ärztin da ist'],
            correct: [0, 2],
            explanation: 'Notruf und AED parallel organisieren und ohne Verzögerung mit der Herzdruckmassage beginnen – jede Minute ohne Kreislauf senkt die Überlebenschance.'
          },
          {
            q: 'Wie führen Sie die Herzdruckmassage beim Erwachsenen durch?',
            options: ['60/min, 2–3 cm tief, auf dem Stuhl', '100–120/min, 5–6 cm tief, auf harter Unterlage, 30 : 2', '150/min, so tief wie möglich, 15 : 2', '80/min, 4 cm tief, 5 : 1'],
            correct: 1,
            explanation: 'Patient auf den Boden legen, Druckpunkt Mitte des Brustkorbs, 100–120/min, 5–6 cm, Verhältnis 30 : 2 (oder durchgehend drücken, wenn man nicht beatmen kann).'
          }
        ]
      },
      {
        title: 'AED',
        text: 'Der AED ist da und wird eingeschaltet.',
        questions: [
          {
            q: 'Wo kleben Sie die Elektroden auf?',
            options: ['Beide auf den Rücken', 'Rechts unterhalb des Schlüsselbeins und links seitlich unter der Achsel', 'Auf beide Oberarme', 'Auf Bauch und Stirn'],
            correct: 1,
            explanation: 'So fließt der Strom quer durch das Herz. Die Abbildungen auf den Elektroden zeigen die Position.'
          },
          {
            q: 'Der AED kündigt einen Schock an. Was ist richtig?',
            options: ['Herzdruckmassage während des Schocks fortsetzen', 'Niemand berührt den Patienten, dann Schock auslösen und sofort mit der Herzdruckmassage weitermachen', 'Erst den Rettungsdienst abwarten', 'Nach dem Schock 2 Minuten lang den Puls fühlen'],
            correct: 1,
            explanation: 'Während Analyse und Schock darf niemand den Patienten berühren. Danach sofort 2 Minuten Herzdruckmassage, bis der AED erneut analysiert.'
          }
        ]
      },
      {
        title: 'Nach dem Einsatz',
        text: 'Der Rettungsdienst übernimmt Herrn Brenner, er hat wieder einen Kreislauf. Im Wartezimmer sitzen noch mehrere Patienten.',
        questions: [
          {
            q: 'Was gehört jetzt zu Ihren Aufgaben? (2 Antworten)',
            options: ['Zeitpunkte und Maßnahmen dokumentieren', 'Den Einsatz in der Teamrunde nicht mehr ansprechen', 'Notfallausrüstung prüfen und den AED wieder einsatzbereit machen (Elektroden nachbestellen)', 'Die Wartenden über die Diagnose von Herrn Brenner informieren'],
            correct: [0, 2],
            explanation: 'Dokumentation und das Auffüllen der Notfallausrüstung sind Pflicht. Über Herrn Brenner wird mit anderen Patienten nicht gesprochen (Schweigepflicht). Eine Nachbesprechung im Team ist sinnvoll.'
          }
        ]
      }
    ]
  },
  {
    id: 'arbeitsunfall',
    title: 'Schnittverletzung bei der Arbeit',
    short: 'Arbeitsunfall, D-Arzt, Wundversorgung, Tetanus und UV-GOÄ',
    lfs: [1, 2, 4, 10, 11],
    color: '#b45309',
    intro: 'Herr Jonas Weber (28 Jahre, Koch) kommt in die chirurgische Praxis, die auch Durchgangsarztpraxis ist. Er hat sich vor einer Stunde in der Restaurantküche mit einem Messer in die linke Handfläche geschnitten. Die Wunde ist mit einem Küchentuch umwickelt.',
    stations: [
      {
        title: 'Aufnahme',
        text: 'Herr Weber legt seine Gesundheitskarte auf den Tresen.',
        questions: [
          {
            q: 'Wer ist für die Behandlung zuständig?',
            options: ['Seine Krankenkasse', 'Die gesetzliche Unfallversicherung (Berufsgenossenschaft)', 'Er selbst als Privatzahler', 'Die Haftpflichtversicherung des Restaurants'],
            correct: 1,
            explanation: 'Unfälle bei der Arbeit sind Arbeitsunfälle. Zuständig ist die Berufsgenossenschaft, nicht die Krankenkasse.'
          },
          {
            q: 'Welche Angaben brauchen Sie für den Durchgangsarztbericht? (2 Antworten)',
            options: ['Name und Anschrift des Arbeitgebers', 'Unfallzeitpunkt, Unfallort und Unfallhergang', 'Seinen Kontostand', 'Den Namen seiner Hausärztin als einzige Angabe'],
            correct: [0, 1],
            explanation: 'Für die BG sind Arbeitgeber, Zeit, Ort und Hergang des Unfalls entscheidend.'
          }
        ]
      },
      {
        title: 'Wundversorgung',
        text: 'Der Arzt beurteilt eine 3 cm lange, glattrandige Schnittwunde und will sie nähen.',
        questions: [
          {
            q: 'Was bereiten Sie vor? (2 Antworten)',
            options: ['Steriles Nahtset, Hautantiseptikum und Lokalanästhetikum', 'Einen Kompressionsverband für das Bein', 'Steriles Abdeckmaterial und sterile Handschuhe', 'Ein BtM-Rezept'],
            correct: [0, 2],
            explanation: 'Für die chirurgische Wundversorgung wird steril gearbeitet: Nahtset, Antiseptik, Lokalanästhesie, sterile Abdeckung und Handschuhe.'
          },
          {
            q: 'Wo werden die benutzten Kanülen und das Skalpell entsorgt?',
            options: ['Im normalen Praxismüll', 'Im durchstichsicheren Abwurfbehälter', 'Im gelben Sack', 'Sie werden in der Nierenschale gesammelt und später sortiert'],
            correct: 1,
            explanation: 'Spitze und scharfe Gegenstände kommen sofort in einen durchstichsicheren, verschließbaren Abwurfbehälter.'
          }
        ]
      },
      {
        title: 'Impfschutz',
        text: 'Im Impfausweis steht: Grundimmunisierung gegen Tetanus als Kind vollständig, letzte Auffrischung vor 12 Jahren.',
        questions: [
          {
            q: 'Was ist richtig?',
            options: ['Kein Handlungsbedarf', 'Auffrischimpfung gegen Tetanus (kombiniert mit Diphtherie, ggf. Pertussis) ist nötig', 'Er muss die Grundimmunisierung komplett neu beginnen', 'Nur Tetanus-Immunglobulin geben'],
            correct: 1,
            explanation: 'Die letzte Dosis liegt mehr als 10 Jahre zurück: Auffrischung. Bei vollständiger Grundimmunisierung ist kein Immunglobulin nötig, und es muss nichts neu begonnen werden.'
          }
        ]
      },
      {
        title: 'Abschluss',
        text: 'Herr Weber kann einige Tage nicht arbeiten.',
        questions: [
          {
            q: 'Nach welcher Gebührenordnung wird die Behandlung abgerechnet?',
            options: ['EBM', 'GOÄ', 'UV-GOÄ', 'GOZ'],
            correct: 2,
            explanation: 'Arbeits- und Wegeunfälle werden nach der UV-GOÄ mit dem Unfallversicherungsträger abgerechnet.'
          },
          {
            q: 'Wer zahlt die Beiträge zur gesetzlichen Unfallversicherung?',
            options: ['Arbeitnehmer und Arbeitgeber je zur Hälfte', 'Allein der Arbeitgeber', 'Allein der Arbeitnehmer', 'Die Krankenkasse'],
            correct: 1,
            explanation: 'Die Beiträge zur gesetzlichen Unfallversicherung trägt allein der Arbeitgeber.'
          }
        ]
      }
    ]
  },
  {
    id: 'diabetes',
    title: 'Diabetiker zur Kontrolle',
    short: 'Blutzucker, Fußkontrolle, Hypoglykämie und Rezept',
    lfs: [2, 5, 6, 9, 10],
    color: '#15803d',
    intro: 'Herr Dieter Krüger (71 Jahre, Typ-2-Diabetes, nimmt Metformin und Insulin) kommt zur Quartalskontrolle in die Hausarztpraxis.',
    stations: [
      {
        title: 'Vorbereitung der Untersuchung',
        text: 'Die Ärztin hat Blutzucker, HbA1c und eine Fußuntersuchung angeordnet.',
        questions: [
          {
            q: 'Welcher Wert zeigt die durchschnittliche Blutzuckereinstellung der letzten 2–3 Monate?',
            options: ['Nüchternblutzucker', 'HbA1c', 'Kalium', 'CRP'],
            correct: 1,
            explanation: 'Der HbA1c (Langzeitblutzucker) spiegelt den Durchschnitt der letzten etwa 8–12 Wochen wider. Er wird aus EDTA-Blut bestimmt.'
          },
          {
            q: 'Was ist bei der kapillaren Blutzuckermessung richtig? (2 Antworten)',
            options: ['Hände vorher waschen und trocknen', 'Fingerbeere kräftig quetschen, bis genug Blut austritt', 'Seitlich an der Fingerbeere stechen', 'Den ersten Tropfen immer mit Desinfektionsmittel verdünnen'],
            correct: [0, 2],
            explanation: 'Saubere, trockene Hände und ein seitlicher Einstich sind richtig. Starkes Quetschen verdünnt die Probe mit Gewebsflüssigkeit.'
          }
        ]
      },
      {
        title: 'Fußkontrolle',
        text: 'Beim Ausziehen der Strümpfe sehen Sie an der Fußsohle unter dem Großzehenballen eine kleine Wunde. Herr Krüger hat davon nichts bemerkt.',
        questions: [
          {
            q: 'Warum bemerkt er die Wunde nicht?',
            options: ['Er ist unaufmerksam', 'Eine diabetische Nervenschädigung (Neuropathie) vermindert das Schmerzempfinden', 'Wunden an der Fußsohle tun nie weh', 'Das Insulin betäubt die Füße'],
            correct: 1,
            explanation: 'Die Neuropathie gehört zum diabetischen Fußsyndrom. Deshalb sind tägliche Fußkontrollen so wichtig.'
          },
          {
            q: 'Was gehört in die Wunddokumentation? (2 Antworten)',
            options: ['Größe und Lage der Wunde', 'Beschaffenheit von Wundgrund und Wundrand', 'Die Schuhgröße des Arztes', 'Die Telefonnummer der Krankenkasse'],
            correct: [0, 1],
            explanation: 'Lokalisation, Größe, Wundgrund, Exsudat, Wundrand und Umgebung werden dokumentiert, möglichst mit Foto.'
          }
        ]
      },
      {
        title: 'Im Wartezimmer',
        text: 'Während er auf die Ärztin wartet, wird Herr Krüger unruhig, zittert, schwitzt stark und ist etwas verwirrt. Er hat heute früh Insulin gespritzt, aber kaum gefrühstückt.',
        questions: [
          {
            q: 'Woran denken Sie und was tun Sie zuerst?',
            options: ['Hyperglykämie – sofort Insulin geben', 'Hypoglykämie – Blutzucker messen und ihm bei Bewusstsein Traubenzucker oder ein zuckerhaltiges Getränk geben, Ärztin informieren', 'Herzinfarkt – sofort Herzdruckmassage', 'Er ist nur nervös – beruhigen und warten lassen'],
            correct: 1,
            explanation: 'Insulin plus wenig Essen sowie Zittern, Schwitzen und Verwirrtheit sprechen für eine Unterzuckerung. Ist er bewusstlos, nichts in den Mund geben, sondern Notruf bzw. Ärztin (Glukose i.v.).'
          }
        ]
      },
      {
        title: 'Rezept und Zuzahlung',
        text: 'Die Ärztin verordnet Metformin (Preis 18,40 €) als E-Rezept. Herr Krüger hat bereits eine Befreiungsbescheinigung seiner Krankenkasse für dieses Jahr.',
        questions: [
          {
            q: 'Wie hoch ist seine Zuzahlung für das Metformin?',
            options: ['0 €', '1,84 €', '7,50 €', '15 €'],
            correct: 0,
            explanation: 'Mit Befreiungsbescheinigung (Belastungsgrenze erreicht) zahlt er für den Rest des Kalenderjahres keine Zuzahlungen.'
          },
          {
            q: 'Herr Krüger ist schwerwiegend chronisch krank. Wie hoch ist seine Belastungsgrenze?',
            options: ['1 % der jährlichen Bruttoeinnahmen', '2 % der jährlichen Bruttoeinnahmen', '5 % der jährlichen Bruttoeinnahmen', 'Es gibt keine Grenze'],
            correct: 0,
            explanation: 'Für schwerwiegend chronisch Kranke liegt die Belastungsgrenze bei 1 %, sonst bei 2 % der Bruttoeinnahmen.'
          }
        ]
      }
    ]
  },
  {
    id: 'impfung-saeugling',
    title: 'Impftermin beim Säugling',
    short: 'Impfkalender, Kühlkette, Aufklärung, Injektion und Nachbeobachtung',
    lfs: [6, 11, 4],
    color: '#7c3aed',
    intro: 'Frau Nowak kommt mit ihrer Tochter Mia (2 Monate alt) zur ersten Impfung und zur U4 in die Kinderarztpraxis.',
    stations: [
      {
        title: 'Vorbereitung',
        text: 'Sie holen die Impfstoffe aus dem Medikamentenkühlschrank. Das Min-Max-Thermometer zeigt seit der letzten Kontrolle Werte zwischen 3 °C und 7 °C.',
        questions: [
          {
            q: 'Ist die Kühlkette in Ordnung?',
            options: ['Ja, Impfstoffe werden bei +2 bis +8 °C gelagert', 'Nein, Impfstoffe müssen eingefroren werden', 'Nein, sie müssen bei Raumtemperatur lagern', 'Das ist egal, solange das Verfallsdatum stimmt'],
            correct: 0,
            explanation: 'Impfstoffe werden bei +2 bis +8 °C gelagert. Die Temperatur wird täglich kontrolliert und dokumentiert.'
          },
          {
            q: 'Welche Impfungen stehen mit 2 Monaten nach STIKO typischerweise an? (2 Antworten)',
            options: ['6-fach-Impfung', 'Masern-Mumps-Röteln-Varizellen', 'Pneumokokken', 'HPV'],
            correct: [0, 2],
            explanation: 'Mit 2 Monaten: 6-fach-, Pneumokokken- und Meningokokken-B-Impfung, Rotaviren als Schluckimpfung. MMRV folgt mit 11 Monaten, HPV ab 9 Jahren.'
          }
        ]
      },
      {
        title: 'Aufklärung',
        text: 'Frau Nowak fragt, ob die Impfung gefährlich ist.',
        questions: [
          {
            q: 'Wer führt die Impfaufklärung durch?',
            options: ['Die MFA allein', 'Die Ärztin bzw. der Arzt – die MFA kann Merkblätter aushändigen und unterstützen', 'Die Apotheke', 'Eine Aufklärung ist bei Kindern nicht nötig'],
            correct: 1,
            explanation: 'Die Aufklärung ist ärztliche Aufgabe. Die MFA kann Aufklärungsbögen vorbereiten und Fragen an die Ärztin weitergeben.'
          },
          {
            q: 'Welche Reaktionen nach der Impfung sind häufig und meist harmlos? (2 Antworten)',
            options: ['Rötung und Schwellung an der Einstichstelle', 'Leichtes Fieber und Unruhe für 1–3 Tage', 'Atemnot und Kreislaufversagen', 'Bleibende Lähmungen'],
            correct: [0, 1],
            explanation: 'Lokalreaktionen und leichte Allgemeinreaktionen sind normale Impfreaktionen. Schwere allergische Reaktionen sind sehr selten.'
          }
        ]
      },
      {
        title: 'Die Impfung',
        text: 'Die Ärztin impft, Sie assistieren.',
        questions: [
          {
            q: 'Wo wird bei Säuglingen bevorzugt intramuskulär geimpft?',
            options: ['Im Gesäßmuskel (dorsogluteal)', 'Im Oberschenkel außen (M. vastus lateralis)', 'In den Bauch', 'Unter die Zunge'],
            correct: 1,
            explanation: 'Bei Säuglingen und Kleinkindern ist der M. vastus lateralis am Oberschenkel die bevorzugte Injektionsstelle.'
          },
          {
            q: 'Was wird nach der Impfung dokumentiert? (2 Antworten)',
            options: ['Impfstoff mit Chargennummer und Datum im Impfausweis', 'Impfung in der Patientenakte', 'Die Lieblingsfarbe des Kindes', 'Der Kühlschrankhersteller'],
            correct: [0, 1],
            explanation: 'Impfausweis und Akte erhalten Impfstoff, Chargennummer, Datum und die impfende Ärztin.'
          }
        ]
      },
      {
        title: 'Abschluss',
        text: 'Mia weint kurz und beruhigt sich dann. Frau Nowak möchte gleich nach Hause.',
        questions: [
          {
            q: 'Was empfehlen Sie?',
            options: ['Sofort gehen, es kann nichts passieren', 'Etwa 15 Minuten in der Praxis bleiben zur Nachbeobachtung', 'Das Kind 24 Stunden in der Praxis lassen', 'Das Kind sofort baden, damit der Impfstoff abgewaschen wird'],
            correct: 1,
            explanation: 'Eine kurze Nachbeobachtung von etwa 15 Minuten ist üblich, um seltene Sofortreaktionen zu erkennen.'
          }
        ]
      }
    ]
  },
  {
    id: 'privatrechnung',
    title: 'Privatpatient, Rechnung und Datenschutz',
    short: 'GOÄ, Mahnwesen, Verjährung und Auskunft am Telefon',
    lfs: [2, 6, 7],
    color: '#0369a1',
    intro: 'Frau Dr. Lehmann behandelt den Privatpatienten Herrn Andreas Vogt (52 Jahre). Sie sind für die Abrechnung und das Telefon zuständig.',
    stations: [
      {
        title: 'Die Rechnung',
        text: 'Herr Vogt erhielt eine Beratung (GOÄ Nr. 1, 80 Punkte) und eine Blutentnahme (Nr. 250, 40 Punkte), jeweils zum 2,3-fachen Satz.',
        questions: [
          {
            q: 'Wie hoch ist der Rechnungsbetrag? (Punktwert 5,82873 Cent)',
            options: ['6,99 €', '10,72 €', '16,08 €', '21,44 €'],
            correct: 2,
            explanation: 'Nr. 1: 4,66 € × 2,3 = 10,72 €; Nr. 250: 2,33 € × 2,3 = 5,36 €; Summe 16,08 €.'
          },
          {
            q: 'Die Ärztin will die Beratung mit Faktor 3,0 berechnen. Was ist nötig?',
            options: ['Nichts, bis 3,5 ist alles frei wählbar', 'Eine schriftliche, für den Patienten verständliche Begründung auf der Rechnung', 'Die Zustimmung der Ärztekammer', 'Eine Unterschrift des Patienten vor der Behandlung'],
            correct: 1,
            explanation: 'Wird der Schwellenwert 2,3 überschritten, muss das auf der Rechnung verständlich begründet werden (z. B. besondere Schwierigkeit oder hoher Zeitaufwand).'
          }
        ]
      },
      {
        title: 'Zahlung bleibt aus',
        text: 'Die Rechnung vom 12.03.2025 ist auch nach 6 Wochen nicht bezahlt.',
        questions: [
          {
            q: 'Was ist ein sinnvoller nächster Schritt?',
            options: ['Sofort ein Inkassobüro beauftragen', 'Eine freundliche Zahlungserinnerung schicken', 'Herrn Vogt nicht mehr behandeln', 'Die Rechnung stornieren'],
            correct: 1,
            explanation: 'Im außergerichtlichen Mahnverfahren beginnt man meist mit einer freundlichen Zahlungserinnerung, dann folgen Mahnungen.'
          },
          {
            q: 'Wann ist die Forderung aus der Rechnung vom 12.03.2025 verjährt (regelmäßige Verjährung)?',
            options: ['12.03.2028', '31.12.2027', '31.12.2028', '31.12.2025'],
            correct: 2,
            explanation: 'Die Frist beträgt 3 Jahre und beginnt am Ende des Jahres der Entstehung: 31.12.2025 + 3 Jahre = 31.12.2028.'
          }
        ]
      },
      {
        title: 'Ein Anruf',
        text: 'Eine Frau ruft an: „Ich bin die Ehefrau von Andreas Vogt. Können Sie mir sagen, was bei seiner Blutuntersuchung herausgekommen ist?"',
        questions: [
          {
            q: 'Wie reagieren Sie richtig?',
            options: ['Die Werte vorlesen – sie ist ja die Ehefrau', 'Keine Auskunft geben, solange keine Schweigepflichtentbindung bzw. Einwilligung von Herrn Vogt vorliegt', 'Nur sagen, dass die Werte schlecht sind', 'Den Befund per E-Mail an die Adresse schicken, die sie nennt'],
            correct: 1,
            explanation: 'Die Schweigepflicht gilt auch gegenüber Angehörigen. Ohne Einwilligung des Patienten gibt es keine Auskunft – außerdem lässt sich am Telefon die Identität nicht sicher prüfen.'
          },
          {
            q: 'Herr Vogt möchte eine Kopie seiner Patientenakte. Was gilt? (2 Antworten)',
            options: ['Er hat ein Recht auf Einsicht in seine Patientenakte', 'Er hat keinerlei Anspruch auf Einsicht', 'Die Behandlungsunterlagen werden in der Regel 10 Jahre aufbewahrt', 'Die Akte wird nach Abschluss der Behandlung sofort vernichtet'],
            correct: [0, 2],
            explanation: 'Patienten haben ein Einsichtsrecht (§ 630g BGB, Kopie nach DSGVO). Die Aufbewahrungsfrist beträgt in der Regel 10 Jahre nach Abschluss der Behandlung.'
          }
        ]
      }
    ]
  }
];
