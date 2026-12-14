/* Wartezimmer-Manager: ein Vormittag in Echtzeit.
   t = Ankunft in Minuten nach 8:00; route = Stationen in Reihenfolge [Raum, Dauer in Minuten];
   prio 1 = Notfall (sofort), 2 = zeitnah, 3 = Routine. flag = woran man es erkennt (Auflösung am Ende). */
window.MFA_WARTEZIMMER = {
  rooms: [
    { id: 'arzt', name: 'Sprechzimmer', who: 'Ärztin' },
    { id: 'labor', name: 'Labor', who: 'Blutentnahme, Urin' },
    { id: 'ekg', name: 'Funktionsraum', who: 'EKG, Lungenfunktion' },
    { id: 'beh', name: 'Behandlungsraum', who: 'Verband, Injektion, Impfung' }
  ],
  targets: { 1: 3, 2: 25, 3: 45 },
  patients: [
    { id: 'albers', t: 0, name: 'Frau Albers, 58', text: 'Nüchtern zur Blutentnahme, Cholesterinkontrolle. „Ich hab seit gestern Abend nichts gegessen.“', route: [['labor', 6]], prio: 3, flag: 'Routine – aber nüchtern: zügig abnehmen ist freundlich.' },
    { id: 'okafor', t: 2, name: 'Herr Okafor, 44', text: 'Rückenschmerzen seit drei Tagen nach dem Umzug, kann normal laufen.', route: [['arzt', 7]], prio: 3, flag: 'Routine – keine Warnzeichen wie Lähmung oder Taubheit.' },
    { id: 'lindner', t: 6, name: 'Frau Lindner, 66', text: 'Seit einer halben Stunde Engegefühl in der Brust, kalter Schweiß, ist blass.', route: [['ekg', 4], ['arzt', 8]], prio: 1, flag: 'Notfall: Brustenge, Schweiß, Blässe – Verdacht auf Herzinfarkt. Sofort EKG und Ärztin, Rettungsdienst nach Anweisung.' },
    { id: 'mia', t: 10, name: 'Mia, 5 (mit Mutter)', text: 'Fieber 38,5 °C seit gestern, trinkt gut, spielt im Wartezimmer.', route: [['arzt', 6]], prio: 2, flag: 'Zeitnah: Kind mit Fieber, aber munter und trinkt – kein Notfall.' },
    { id: 'schulze', t: 12, name: 'Herr Schulze, 72', text: 'Gerinnungskontrolle (INR) wie jeden Monat.', route: [['labor', 4]], prio: 3, flag: 'Routine.' },
    { id: 'demir', t: 16, name: 'Herr Demir, 35', text: 'Braucht eine Folgebescheinigung der Arbeitsunfähigkeit, Erkältung klingt ab.', route: [['arzt', 4]], prio: 3, flag: 'Routine.' },
    { id: 'weiss', t: 20, name: 'Frau Weiß, 51', text: 'Check-up: Blut, EKG und danach Gespräch mit der Ärztin.', route: [['labor', 6], ['ekg', 8], ['arzt', 7]], prio: 3, flag: 'Routine – drei Stationen in fester Reihenfolge.' },
    { id: 'braun', t: 26, name: 'Herr Braun, 60', text: 'Vor zehn Minuten von einer Wespe gestochen, bekannte Allergie, die Lippen schwellen an, Stimme wird heiser.', route: [['arzt', 8]], prio: 1, flag: 'Notfall: Allergie mit Schwellung im Mund und Heiserkeit – drohender anaphylaktischer Schock.' },
    { id: 'neumann', t: 30, name: 'Frau Neumann, 29', text: 'Brennen beim Wasserlassen seit gestern, bringt Urin mit.', route: [['labor', 3], ['arzt', 6]], prio: 2, flag: 'Zeitnah: Verdacht auf Harnwegsinfekt – erst Urinstix, dann Ärztin.' },
    { id: 'vogel', t: 34, name: 'Herr Vogel, 80', text: 'Verbandwechsel am Unterschenkel, wie vereinbart.', route: [['beh', 8]], prio: 3, flag: 'Routine.' },
    { id: 'kaya', t: 40, name: 'Frau Kaya, 45', text: 'Möchte sich gegen Grippe impfen lassen.', route: [['arzt', 3], ['beh', 4]], prio: 3, flag: 'Routine – erst Aufklärung durch die Ärztin, dann impfen.' },
    { id: 'roth', t: 46, name: 'Herr Roth, 55', text: 'Plötzlich stärkste Kopfschmerzen seines Lebens, wie ein Schlag, ihm ist übel.', route: [['arzt', 8]], prio: 1, flag: 'Notfall: „Vernichtungskopfschmerz“ – Verdacht auf Hirnblutung.' },
    { id: 'jonas', t: 52, name: 'Jonas, 17', text: 'Beim Fußball umgeknickt, Knöchel geschwollen, kann noch etwas auftreten.', route: [['arzt', 6]], prio: 2, flag: 'Zeitnah: Verletzung, aber stabil.' },
    { id: 'hoffmann', t: 58, name: 'Frau Hoffmann, 39', text: 'Holt ihre Verordnung für Physiotherapie ab, die Ärztin muss nur noch unterschreiben – „dauert nur eine Minute“.', route: [['arzt', 2]], prio: 3, flag: 'Routine.' }
  ]
};
