/* Impfplan-Detektiv: Impfpass lesen und entscheiden, was nach STIKO jetzt fällig ist.
   Stand der Regeln: STIKO-Empfehlungen 2026 (Epid. Bull. 4/2026), vereinfacht für die Ausbildung.
   Bewusst ausgelassen, weil sich Details häufig ändern: COVID-19, Impfstoffnamen, Reiseimpfungen.
   „Heute“ ist in allen Fällen der 14. Oktober 2026 – also Grippesaison. */
window.MFA_IMPFEN = {
  heute: '14.10.2026',
  vaccines: [
    { id: 'td', name: 'Td', long: 'Tetanus + Diphtherie (Auffrischung)' },
    { id: 'tdap', name: 'Tdap', long: 'Tetanus + Diphtherie + Keuchhusten' },
    { id: 'mmr', name: 'MMR', long: 'Masern, Mumps, Röteln' },
    { id: 'flu', name: 'Grippe', long: 'Influenza (jährlich)' },
    { id: 'pneumo', name: 'Pneumokokken', long: 'Pneumokokken' },
    { id: 'zoster', name: 'Gürtelrose', long: 'Herpes zoster (Totimpfstoff)' },
    { id: 'rsv', name: 'RSV', long: 'RS-Virus' }
  ],
  rules: [
    'Tetanus und Diphtherie: Auffrischung alle 10 Jahre.',
    'Keuchhusten: als Erwachsener einmal – meist mit der nächsten fälligen Auffrischung als Tdap. Schwangere in jeder Schwangerschaft.',
    'Masern: Wer nach 1970 geboren ist und als Erwachsener einen unklaren Impfstatus hat oder nur einmal geimpft ist, bekommt einmal MMR.',
    'Grippe: jährlich im Herbst ab 60, für Schwangere, chronisch Kranke und Menschen mit erhöhter Gefährdung.',
    'Pneumokokken: Standardimpfung ab 60.',
    'Gürtelrose: ab 60 (bei erhöhter Gefährdung schon früher), Totimpfstoff in zwei Dosen im Abstand von 2 bis 6 Monaten.',
    'RSV: einmal ab 75; zwischen 60 und 74 bei schweren Grunderkrankungen oder im Pflegeheim.'
  ],
  cases: [
    {
      id: 'wolf', name: 'Lena Wolf', age: 34, born: 1992, sex: 'w',
      info: 'Bürokauffrau, gesund, nicht schwanger. „Die Firma macht eine Dienstreise nach Polen – bin ich eigentlich durchgeimpft?“',
      pass: [['12.06.1993', 'MMR', 'Masern, Mumps, Röteln'], ['03.09.2012', 'Td', 'Tetanus, Diphtherie']],
      due: ['tdap', 'mmr'],
      why: {
        td: 'Die Auffrischung ist fällig (2012 + 10 Jahre). Weil sie als Erwachsene noch nie gegen Keuchhusten geimpft wurde, nimmt man aber Tdap statt Td.',
        tdap: 'Td ist seit 2022 fällig, und gegen Keuchhusten wurde sie als Erwachsene noch nie geimpft – also Tdap.',
        mmr: 'Nach 1970 geboren und nur eine MMR-Dosis im Pass: einmal MMR nachholen.',
        flu: 'Mit 34, gesund und nicht schwanger gehört sie nicht zur Standardgruppe für die Grippeimpfung.',
        pneumo: 'Pneumokokken sind Standard erst ab 60.',
        zoster: 'Gürtelrose ist Standard erst ab 60 – bei ihr liegt kein erhöhtes Risiko vor.',
        rsv: 'RSV ist Standard ab 75.'
      }
    },
    {
      id: 'hahn', name: 'Werner Hahn', age: 67, born: 1959, sex: 'm',
      info: 'Rentner, Bluthochdruck gut eingestellt, sonst gesund. Kommt zur Blutdruckkontrolle.',
      pass: [['20.02.2019', 'Tdap', 'Tetanus, Diphtherie, Keuchhusten'], ['05.11.2025', 'Influenza', 'Grippe 2025/26']],
      due: ['flu', 'pneumo', 'zoster'],
      why: {
        td: 'Die letzte Auffrischung war 2019 – fällig erst 2029.',
        tdap: 'Keuchhusten hat er 2019 schon als Erwachsener bekommen, und Td ist erst 2029 wieder dran.',
        mmr: 'Vor 1970 geboren – die MMR-Nachholimpfung gilt für nach 1970 Geborene.',
        flu: 'Ab 60 jedes Jahr – die Impfung von 2025 schützt nicht für die neue Saison.',
        pneumo: 'Ab 60 Standard und im Pass noch nicht vorhanden.',
        zoster: 'Ab 60 Standard und noch nicht geimpft.',
        rsv: 'Mit 67 ohne schwere Grunderkrankung und nicht im Pflegeheim: RSV erst ab 75.'
      }
    },
    {
      id: 'sommer', name: 'Elfriede Sommer', age: 79, born: 1947, sex: 'w',
      info: 'Lebt allein, rüstig. Bringt ihren Impfpass mit: „Die Nachbarin hat gesagt, es gibt was Neues für Ältere.“',
      pass: [['14.04.2010', 'Td', 'Tetanus, Diphtherie'], ['10.03.2022', 'Zoster (1)', 'Gürtelrose'], ['02.06.2022', 'Zoster (2)', 'Gürtelrose'], ['15.11.2023', 'Pneumokokken', 'Pneumokokken'], ['28.10.2025', 'Influenza', 'Grippe 2025/26']],
      due: ['tdap', 'flu', 'rsv'],
      why: {
        td: 'Fällig seit 2020 – aber ohne Keuchhustenimpfung als Erwachsene nimmt man Tdap.',
        tdap: 'Td seit 2020 überfällig und noch nie Keuchhusten als Erwachsene: Tdap.',
        mmr: 'Vor 1970 geboren – keine MMR-Nachholimpfung.',
        flu: 'Ab 60 jährlich – die neue Saison braucht eine neue Impfung.',
        pneumo: 'Die Pneumokokkenimpfung ab 60 hat sie 2023 bereits bekommen.',
        zoster: 'Beide Zoster-Dosen sind im Pass – vollständig.',
        rsv: 'Ab 75 einmal RSV – das ist das „Neue für Ältere“.'
      }
    },
    {
      id: 'yilmaz', name: 'Sarah Yilmaz', age: 29, born: 1997, sex: 'w',
      info: 'Schwanger in der 29. Schwangerschaftswoche, zweites Kind. Gesund.',
      pass: [['10.05.1998', 'MMR (1)', 'Masern, Mumps, Röteln'], ['22.06.1999', 'MMR (2)', 'Masern, Mumps, Röteln'], ['08.02.2022', 'Tdap', 'in der 1. Schwangerschaft']],
      due: ['tdap', 'flu'],
      why: {
        td: 'Nicht Td: In der Schwangerschaft geht es gerade um den Keuchhustenschutz für das Baby.',
        tdap: 'Keuchhusten in jeder Schwangerschaft – egal, wann die letzte Impfung war. Empfohlen zu Beginn des letzten Schwangerschaftsdrittels, also jetzt.',
        mmr: 'Zwei MMR-Dosen im Pass – vollständig. Außerdem ist MMR ein Lebendimpfstoff und in der Schwangerschaft nicht erlaubt.',
        flu: 'Schwanger in der Grippesaison: Grippeimpfung empfohlen (ab dem 2. Schwangerschaftsdrittel).',
        pneumo: 'Pneumokokken sind Standard erst ab 60.',
        zoster: 'Gürtelrose ist Standard erst ab 60.',
        rsv: 'Die RSV-Impfung für Erwachsene gilt ab 60 bzw. 75. Den RSV-Schutz für Babys bespricht die Ärztin gesondert.'
      }
    },
    {
      id: 'becker', name: 'Jonas Becker', age: 45, born: 1981, sex: 'm',
      info: 'Hat sich beim Gartenarbeiten an der Hand geschnitten (Wunde schon versorgt). Impfpass „irgendwo verloren“, er erinnert sich an nichts.',
      pass: [],
      due: ['tdap', 'mmr'],
      why: {
        td: 'Tetanusschutz ist bei einer Wunde und unklarem Status nötig – aber ohne nachweisbare Keuchhustenimpfung nimmt man Tdap.',
        tdap: 'Unklarer Status und eine Verletzung: Tetanusschutz jetzt, sinnvollerweise als Tdap. Ob weitere Dosen nötig sind, entscheidet die Ärztin.',
        mmr: 'Nach 1970 geboren und unklarer Status: einmal MMR.',
        flu: 'Mit 45 und gesund nicht in der Standardgruppe.',
        pneumo: 'Erst ab 60 Standard.',
        zoster: 'Erst ab 60 Standard.',
        rsv: 'Erst ab 75 Standard.'
      }
    },
    {
      id: 'richter', name: 'Klaus Richter', age: 63, born: 1963, sex: 'm',
      info: 'Schwere COPD, braucht regelmäßig Sauerstoff. Kommt zur Quartalskontrolle.',
      pass: [['15.01.2020', 'Tdap', 'Tetanus, Diphtherie, Keuchhusten'], ['02.03.2024', 'Zoster (1)', 'Gürtelrose'], ['14.06.2024', 'Zoster (2)', 'Gürtelrose']],
      due: ['flu', 'pneumo', 'rsv'],
      why: {
        td: 'Letzte Auffrischung 2020 – fällig erst 2030.',
        tdap: 'Keuchhusten hat er 2020 als Erwachsener bekommen.',
        mmr: '1963 geboren, also vor 1970 – keine MMR-Nachholimpfung.',
        flu: 'Ab 60 und chronisch krank – jährlich.',
        pneumo: 'Ab 60 Standard, noch nicht im Pass.',
        zoster: 'Beide Dosen 2024 – vollständig.',
        rsv: 'Zwischen 60 und 74 mit schwerer Grunderkrankung wie COPD: RSV empfohlen.'
      }
    },
    {
      id: 'lorenz', name: 'Heinz Lorenz', age: 71, born: 1955, sex: 'm',
      info: 'Gesund, sportlich. „Im Mai war ich schon wegen der Gürtelrose hier.“',
      pass: [['30.04.2015', 'Tdap', 'Tetanus, Diphtherie, Keuchhusten'], ['18.10.2022', 'Pneumokokken', 'Pneumokokken'], ['21.10.2025', 'Influenza', 'Grippe 2025/26'], ['20.05.2026', 'Zoster (1)', 'Gürtelrose']],
      due: ['td', 'flu', 'zoster'],
      why: {
        td: '2015 + 10 Jahre: seit 2025 fällig. Keuchhusten hat er als Erwachsener schon bekommen – also reicht Td.',
        tdap: 'Keuchhusten als Erwachsener hat er 2015 schon bekommen – die einmalige Dosis ist erledigt, Td genügt.',
        mmr: 'Vor 1970 geboren.',
        flu: 'Ab 60 jährlich.',
        pneumo: '2022 bereits geimpft.',
        zoster: 'Erste Dosis im Mai – die zweite ist nach 2 bis 6 Monaten fällig, also jetzt.',
        rsv: 'Mit 71 und gesund: erst ab 75.'
      }
    }
  ]
};
