/* Formular-Trainer: Übungsformulare (angelehnt an die Vordrucke der vertragsärztlichen Versorgung)
 * und Fälle mit richtigen Einträgen. Stand: Dezember 2026.
 * Faktencheck: noctu (Notdienstgebühr übernimmt die Kasse), D-Arzt-Vorstellung bei AU über den Unfalltag hinaus (DGUV),
 * BG-Rezepte zuzahlungsfrei, Kinder unter 18 zuzahlungsfrei.
 * Feldtypen: check (Kästchen), choice (eine Auswahl), date (Auswahl aus Daten).
 */
window.MFA_FORMULARE = {
  forms: {
    ueberweisung: {
      title: 'Überweisungsschein', muster: 'Muster 6',
      fields: [
        { k: 'art', label: 'Art', type: 'choice', options: ['Kurativ', 'Präventiv', 'Bei belegärztlicher Behandlung'] },
        { k: 'unfall', label: 'Unfall, Unfallfolgen', type: 'check' },
        { k: 'an', label: 'Überweisung an', type: 'choice', options: ['Radiologie', 'Orthopädie und Unfallchirurgie', 'Kardiologie', 'Augenheilkunde', 'Laboratoriumsmedizin'] },
        { k: 'auftrag', label: 'Auftrag', type: 'choice', options: ['Auftragsleistung: Definitionsauftrag', 'Auftragsleistung: Indikationsauftrag', 'Konsiliaruntersuchung', 'Mitbehandlung', 'Weiterbehandlung'] }
      ]
    },
    au: {
      title: 'Arbeitsunfähigkeitsbescheinigung', muster: 'Muster 1 / eAU',
      fields: [
        { k: 'typ', label: 'Bescheinigung', type: 'choice', options: ['Erstbescheinigung', 'Folgebescheinigung'] },
        { k: 'unfall', label: 'Arbeitsunfall, Arbeitsunfallfolgen, Berufskrankheit', type: 'check' },
        { k: 'darzt', label: 'dem Durchgangsarzt zugewiesen', type: 'check' },
        { k: 'seit', label: 'arbeitsunfähig seit', type: 'date' },
        { k: 'bis', label: 'voraussichtlich arbeitsunfähig bis einschließlich', type: 'date' },
        { k: 'fest', label: 'festgestellt am', type: 'date' }
      ],
      dates: ['(nicht ausgefüllt)', 'Mo 14.12.2026', 'Di 15.12.2026', 'Mi 16.12.2026', 'Do 17.12.2026', 'Fr 18.12.2026', 'Mo 21.12.2026', 'Mi 23.12.2026']
    },
    rezept: {
      title: 'Arzneiverordnung (Rezept)', muster: 'Muster 16 / E-Rezept',
      fields: [
        { k: 'traeger', label: 'Kostenträger', type: 'choice', options: ['Krankenkasse', 'Unfallversicherungsträger (BG)'] },
        { k: 'gebuehr', label: 'Zuzahlung', type: 'choice', options: ['Gebühr frei', 'Gebühr pflichtig'] },
        { k: 'noctu', label: 'noctu (Notdienst)', type: 'check' },
        { k: 'unfall', label: 'Unfall', type: 'check' },
        { k: 'arbeitsunfall', label: 'Arbeitsunfall', type: 'check' },
        { k: 'autidem', label: 'aut idem (Austausch ausgeschlossen)', type: 'check' }
      ]
    }
  },
  cases: [
    {
      id: 'ue-roentgen', form: 'ueberweisung', title: 'Röntgen bei Lungenentzündungs-Verdacht',
      text: 'Frau Köhler (54, gesetzlich versichert) hat seit Tagen Fieber und Husten. Die Ärztin vermutet eine Lungenentzündung und möchte ein Röntgenbild des Brustkorbs in zwei Ebenen.',
      values: { art: 'Kurativ', unfall: false, an: 'Radiologie', auftrag: 'Auftragsleistung: Definitionsauftrag' },
      expl: {
        art: 'Es geht um die Abklärung einer Erkrankung – also kurativ. Präventiv wäre eine Vorsorge- oder Früherkennungsleistung.',
        an: 'Röntgenaufnahmen macht die Radiologie; sie wird nur auf Überweisung tätig.',
        auftrag: 'Die Ärztin legt die Leistung genau fest (Thorax in zwei Ebenen) – das ist ein Definitionsauftrag.'
      }
    },
    {
      id: 'ue-handgelenk', form: 'ueberweisung', title: 'Sturz beim Joggen',
      text: 'Herr Demir (31, gesetzlich versichert) ist am Wochenende beim Joggen gestürzt, das Handgelenk ist geschwollen. Die Ärztin schreibt als Auftrag: „Ausschluss Fraktur“ – welche Bildgebung sinnvoll ist, soll die Radiologie entscheiden.',
      values: { art: 'Kurativ', unfall: true, an: 'Radiologie', auftrag: 'Auftragsleistung: Indikationsauftrag' },
      expl: {
        unfall: 'Ein Sturz in der Freizeit ist ein Unfall, aber kein Arbeitsunfall – deshalb das Kästchen „Unfall, Unfallfolgen“ ankreuzen.',
        auftrag: 'Die Ärztin nennt nur die Fragestellung, die Radiologie wählt die Methode – das ist ein Indikationsauftrag.'
      }
    },
    {
      id: 'ue-knie', form: 'ueberweisung', title: 'Knieverletzung beim Fußball',
      text: 'Lukas Brandt (17, gesetzlich versichert) hat sich beim Vereinsfußball am Knie verletzt. Die Hausärztin überweist ihn in die Orthopädie, die die Behandlung vollständig übernehmen soll.',
      values: { art: 'Kurativ', unfall: true, an: 'Orthopädie und Unfallchirurgie', auftrag: 'Weiterbehandlung' },
      expl: {
        unfall: 'Eine Sportverletzung im Verein ist ein Unfall (kein Arbeitsunfall).',
        auftrag: 'Die Orthopädie übernimmt die Behandlung komplett – Weiterbehandlung. Bei Mitbehandlung bliebe die Hausärztin parallel zuständig.'
      }
    },
    {
      id: 'au-grippe', form: 'au', title: 'Grippe am Montag',
      text: 'Frau Wagner (gesetzlich versichert, angestellt) kommt am Montag, 14.12., mit hohem Fieber in die Praxis. Die Ärztin stellt eine Grippe fest und schreibt sie voraussichtlich bis einschließlich Freitag krank.',
      values: { typ: 'Erstbescheinigung', unfall: false, darzt: false, seit: 'Mo 14.12.2026', bis: 'Fr 18.12.2026', fest: 'Mo 14.12.2026' },
      expl: {
        typ: 'Erste Bescheinigung für diese Erkrankung – Erstbescheinigung.',
        seit: 'Die Arbeitsunfähigkeit beginnt am Tag der Feststellung.',
        bis: 'Eingetragen wird der letzte voraussichtliche Tag der Arbeitsunfähigkeit (einschließlich).'
      }
    },
    {
      id: 'au-folge', form: 'au', title: 'Noch nicht gesund',
      text: 'Frau Wagner kommt am Freitag, 18.12., wieder. Sie ist noch nicht arbeitsfähig, die Ärztin verlängert die Arbeitsunfähigkeit bis einschließlich Mittwoch, 23.12.',
      values: { typ: 'Folgebescheinigung', unfall: false, darzt: false, seit: ['Mo 14.12.2026', '(nicht ausgefüllt)'], bis: 'Mi 23.12.2026', fest: 'Fr 18.12.2026' },
      expl: {
        typ: 'Die Arbeitsunfähigkeit wird ohne Unterbrechung verlängert – Folgebescheinigung.',
        seit: 'Üblich ist der ursprüngliche Beginn der Arbeitsunfähigkeit (14.12.). Nach den Ausfüllhinweisen darf das Feld auf einer Folgebescheinigung auch leer bleiben – beides gilt hier als richtig.',
        fest: '„Festgestellt am“ ist der Tag der heutigen Untersuchung.'
      }
    },
    {
      id: 'au-arbeitsunfall', form: 'au', title: 'Schnittverletzung in der Werkstatt',
      text: 'Herr Kaya (Schreiner) hat sich am Mittwoch, 16.12., bei der Arbeit tief in die Hand geschnitten. Er wird voraussichtlich bis einschließlich Montag, 21.12., nicht arbeiten können. Die Hausärztin versorgt ihn erstversorgend.',
      values: { typ: 'Erstbescheinigung', unfall: true, darzt: true, seit: 'Mi 16.12.2026', bis: 'Mo 21.12.2026', fest: 'Mi 16.12.2026' },
      expl: {
        unfall: 'Verletzung bei der Arbeit – Arbeitsunfall. Kostenträger ist die Berufsgenossenschaft.',
        darzt: 'Dauert die Arbeitsunfähigkeit über den Unfalltag hinaus, muss die verletzte Person einem Durchgangsarzt (D-Arzt) vorgestellt werden.'
      }
    },
    {
      id: 'rz-kind', form: 'rezept', title: 'Antibiotikum für ein Kind',
      text: 'Mia (8 Jahre, gesetzlich familienversichert) hat eine Mittelohrentzündung. Die Ärztin verordnet einen Antibiotikasaft. Ein Austausch gegen ein wirkstoffgleiches Präparat ist in Ordnung.',
      values: { traeger: 'Krankenkasse', gebuehr: 'Gebühr frei', noctu: false, unfall: false, arbeitsunfall: false, autidem: false },
      expl: {
        gebuehr: 'Kinder und Jugendliche unter 18 Jahren sind von der Zuzahlung zu Arzneimitteln befreit.',
        autidem: 'Kein Kreuz bei aut idem: Die Apotheke darf ein wirkstoffgleiches, günstigeres Präparat abgeben.'
      }
    },
    {
      id: 'rz-arbeitsunfall', form: 'rezept', title: 'Schmerzmittel nach Arbeitsunfall',
      text: 'Herr Kaya (Schreiner, 42) bekommt nach seinem Arbeitsunfall ein Schmerzmittel verordnet.',
      values: { traeger: 'Unfallversicherungsträger (BG)', gebuehr: 'Gebühr frei', noctu: false, unfall: false, arbeitsunfall: true, autidem: false },
      expl: {
        traeger: 'Bei Arbeitsunfällen zahlt die gesetzliche Unfallversicherung (Berufsgenossenschaft), nicht die Krankenkasse.',
        gebuehr: 'Verordnungen zulasten der Unfallversicherung sind zuzahlungsfrei.',
        arbeitsunfall: 'Das Kästchen „Arbeitsunfall“ wird angekreuzt (mit Unfalltag und Unfallbetrieb). „Unfall“ ist für sonstige Unfälle gedacht.'
      }
    },
    {
      id: 'rz-notdienst', form: 'rezept', title: 'Sonntagnacht im Notdienst',
      text: 'Herr Lang (63, gesetzlich versichert, nicht befreit) wird am Sonntag um 23 Uhr im ärztlichen Bereitschaftsdienst behandelt und braucht sofort ein Medikament. Die Ärztin möchte, dass genau das verordnete Präparat abgegeben wird.',
      values: { traeger: 'Krankenkasse', gebuehr: 'Gebühr pflichtig', noctu: true, unfall: false, arbeitsunfall: false, autidem: true },
      expl: {
        gebuehr: 'Erwachsene ohne Befreiung zahlen die gesetzliche Zuzahlung.',
        noctu: '„noctu“ wird bei dringender Verordnung außerhalb der Öffnungszeiten angekreuzt – dann übernimmt die Kasse die Notdienstgebühr der Apotheke.',
        autidem: 'Kreuz bei aut idem: Die Apotheke darf das Präparat nicht austauschen.'
      }
    }
  ]
};
