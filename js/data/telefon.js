/* Telefon-Simulator: Anrufe in der Praxis. Jeder Schritt: Anrufer sagt etwas (say),
 * du wählst eine Antwort (options: t = Text, ok = richtig, fb = Rückmeldung).
 * Stand: Dezember 2026. Faktencheck: Check-up ab 35 alle drei Jahre; E-Folgerezept ohne Besuch,
 * wenn die eGK im Quartal eingelesen wurde; nicht wegdrückbare Hautblutungen mit Fieber = Notfall (112).
 */
window.MFA_TELEFON = [
  {
    id: 'checkup', title: 'Terminwunsch', caller: 'Herr Schröder', voice: 'm', prio: 'Routine',
    steps: [
      { say: 'Guten Morgen, hier ist Schröder.', options: [
        { t: '„Praxis Dr. Berg, Sie sprechen mit Frau Lange. Guten Morgen, Herr Schröder, was kann ich für Sie tun?“', ok: true, fb: 'Richtig: Praxisname, eigener Name, Begrüßung mit Namen – so weiß der Anrufer, dass er richtig ist.' },
        { t: '„Ja, hallo? Hier ist die Anmeldung, was gibt es denn? Ich habe gerade ziemlich viel zu tun.“', fb: 'Zu knapp: Melde dich immer mit Praxisname und eigenem Namen.' },
        { t: '„Einen Moment bitte, ich bin gleich für Sie da“ – und den Anrufer ohne Rückfrage in die Warteschleife legen.', fb: 'Unhöflich: Erst das Anliegen erfragen, dann ggf. kurz um Geduld bitten.' }
      ] },
      { say: 'Ich bin 52 und hätte gern einen Termin für den Gesundheits-Check-up.', options: [
        { t: '„Gern. Ihr Geburtsdatum bitte? Ich prüfe kurz Ihren letzten Check-up – ab 35 geht er alle drei Jahre.“', ok: true, fb: 'Richtig: Mit Name und Geburtsdatum eindeutig identifizieren und den Anspruch prüfen. Ab 35 übernimmt die Kasse den Check-up alle drei Jahre.' },
        { t: '„Den Check-up können Sie jedes Jahr machen, das zahlt die Kasse. Kommen Sie doch einfach morgen früh vorbei.“', fb: 'Falsch: Ab 35 ist der Check-up alle drei Jahre Kassenleistung, nicht jährlich.' },
        { t: '„Der Check-up ist eine Selbstzahlerleistung. Ich schicke Ihnen gern vorab einen Kostenvoranschlag zu.“', fb: 'Falsch: Der Check-up ist eine Leistung der gesetzlichen Krankenkasse.' }
      ] },
      { say: 'Prima, dann nehme ich Dienstag um acht. Muss ich etwas beachten?', options: [
        { t: '„Dienstag, 8 Uhr, ist notiert. Bitte nüchtern zur Blutabnahme kommen und die Karte mitbringen.“', ok: true, fb: 'Richtig: Termin wiederholen, Hinweise zur Vorbereitung geben – das vermeidet Missverständnisse und Doppeltermine.' },
        { t: '„Nein, da müssen Sie nichts beachten. Bis Dienstag dann, und einen schönen Tag noch, Herr Schröder.“', fb: 'Unvollständig: Für die Blutabnahme sollte er nüchtern kommen, und der Termin sollte noch einmal bestätigt werden.' },
        { t: '„Frühstücken Sie bitte vorher ordentlich, damit Ihnen bei der Blutabnahme nicht schwindelig wird.“', fb: 'Falsch: Für Blutzucker und Blutfette kommt man in der Regel nüchtern.' }
      ] }
    ]
  },
  {
    id: 'petechien', title: 'Kind mit Fieber', caller: 'Frau Neumann', voice: 'f', prio: 'Notfall',
    steps: [
      { say: 'Hallo, hier Neumann! Mein Sohn ist vier, er hat fast vierzig Fieber, ist ganz schlapp, und er hat so kleine rote Punkte am Bein.', options: [
        { t: '„Gehen die roten Punkte weg, wenn man mit einem Glas oder dem Finger draufdrückt?“', ok: true, fb: 'Richtig: Gezielt nachfragen. Nicht wegdrückbare punktförmige Blutungen mit Fieber können auf eine lebensbedrohliche Infektion (z. B. Meningokokken) hindeuten.' },
        { t: '„Das klingt nach einem Infekt, der gerade umgeht. Morgen früh um acht hätten wir noch einen Termin frei.“', fb: 'Gefährlich: Erst die Warnzeichen klären – hohes Fieber, Schlappheit und Hautblutungen können ein Notfall sein.' },
        { t: '„Geben Sie ihm einen Fiebersaft und viel zu trinken – wenn es heute Abend nicht besser ist, melden Sie sich.“', fb: 'Falsch: Keine Medikamentenempfehlung, und die Warnzeichen wären übersehen.' }
      ] },
      { say: 'Nein, die gehen nicht weg, wenn ich draufdrücke. Er ist auch kaum wach zu kriegen.', options: [
        { t: '„Das ist ein Notfall. Bitte legen Sie auf und wählen Sie sofort die 112. Ich informiere die Ärztin.“', ok: true, fb: 'Richtig: Nicht wegdrückbare Hautblutungen mit Fieber und Bewusstseinsstörung – sofort Rettungsdienst. Jede Minute zählt.' },
        { t: '„Dann kommen Sie bitte so schnell wie möglich mit dem Auto vorbei, ich halte ein Zimmer für Sie frei.“', fb: 'Zu riskant: Das Kind braucht sofort den Rettungsdienst mit Notarzt, nicht die Fahrt in die Praxis.' },
        { t: '„Ich verbinde Sie gleich mit der Ärztin, sobald sie aus dem Behandlungszimmer kommt. Bleiben Sie dran.“', fb: 'Zu langsam: Bei diesen Zeichen wird nicht gewartet – 112.' }
      ] },
      { say: 'Okay ... soll ich nicht doch lieber zu Ihnen kommen?', options: [
        { t: '„Nein, die 112 ist schneller und der Notarzt kann sofort behandeln. Legen Sie jetzt auf und rufen Sie an.“', ok: true, fb: 'Richtig: Klar und ruhig bleiben, die Anweisung wiederholen.' },
        { t: '„Wie Sie meinen – wir sind heute bis 18 Uhr da. Melden Sie sich einfach am Empfang, wenn Sie kommen.“', fb: 'Falsch: In einem Notfall muss die MFA klar zum Notruf raten.' },
        { t: '„Rufen Sie am besten zuerst noch beim Kinderarzt an, der kennt Ihren Sohn ja schon länger als wir.“', fb: 'Falsch: Das kostet Zeit. Bei Lebensgefahr gilt immer die 112.' }
      ] }
    ]
  },
  {
    id: 'befund', title: 'Frage nach Blutwerten', caller: 'Frau Hartmann', voice: 'f', prio: 'Routine',
    steps: [
      { say: 'Hallo, Hartmann hier. Ich war letzte Woche zur Blutabnahme. Sind meine Werte schon da?', options: [
        { t: '„Darf ich zur Sicherheit Ihr Geburtsdatum haben? Dann schaue ich nach.“', ok: true, fb: 'Richtig: Vor jeder Auskunft die Identität prüfen (Name und Geburtsdatum).' },
        { t: '„Ja, die sind da, Frau Hartmann. Ich lese sie Ihnen gleich vor, Moment, ich muss nur das Programm öffnen.“', fb: 'Zu schnell: Erst die Identität prüfen, und Befunde bespricht die Ärztin.' },
        { t: '„Am Telefon dürfen wir grundsätzlich keinerlei Auskünfte geben. Bitte kommen Sie persönlich vorbei.“', fb: 'Zu streng: Nach Identitätsprüfung und ärztlicher Freigabe sind Auskünfte möglich – sonst gibt es einen Rückruf oder Termin.' }
      ] },
      { say: '14. März 1961. Und, ist alles in Ordnung?', options: [
        { t: '„Die Werte sind da. Die Ärztin ruft Sie heute Nachmittag dazu zurück – ist Ihre Nummer noch aktuell?“', ok: true, fb: 'Richtig: Befunde bewertet und bespricht die Ärztin. Die MFA organisiert den Rückruf und prüft die Rückrufnummer.' },
        { t: '„Ihr Cholesterin ist etwas zu hoch, aber das ist nicht so schlimm. Ansonsten ist alles im grünen Bereich.“', fb: 'Falsch: Bewertungen von Befunden sind Aufgabe der Ärztin.' },
        { t: '„Dazu kann ich Ihnen leider gar nichts sagen, das ist Sache der Ärztin. Einen schönen Tag noch.“', fb: 'Unfreundlich: Biete einen Rückruf oder Termin an.' }
      ] },
      { say: 'Ach, und meine Tochter ruft vielleicht noch an – können Sie ihr die Werte sagen?', options: [
        { t: '„Das geht nur, wenn Sie uns das erlauben – am besten schriftlich. Sonst darf ich Ihrer Tochter nichts sagen.“', ok: true, fb: 'Richtig: Die Schweigepflicht gilt auch gegenüber Angehörigen. Ohne Einwilligung keine Auskunft.' },
        { t: '„Klar, Familie ist ja kein Problem. Sagen Sie Ihrer Tochter einfach, dass sie Ihr Geburtsdatum nennen soll.“', fb: 'Falsch: Auch erwachsene Kinder sind Dritte – ohne Einwilligung wäre das ein Bruch der Schweigepflicht.' },
        { t: '„Nein, Angehörige bekommen bei uns grundsätzlich niemals Auskunft, auch nicht mit Ihrer Erlaubnis.“', fb: 'Zu streng: Mit Einwilligung der Patientin ist das möglich.' }
      ] }
    ]
  },
  {
    id: 'folgerezept', title: 'Rezept bestellen', caller: 'Herr Yilmaz', voice: 'm', prio: 'Routine',
    steps: [
      { say: 'Yilmaz hier, guten Tag. Ich brauche wieder meine Blutdrucktabletten.', options: [
        { t: '„Gern, Herr Yilmaz. Ihr Geburtsdatum bitte, und welches Medikament in welcher Stärke nehmen Sie?“', ok: true, fb: 'Richtig: Identität prüfen und das Medikament genau erfragen (Name, Stärke, Packungsgröße) – mit dem Medikationsplan abgleichen.' },
        { t: '„Die üblichen Tabletten wie immer? Alles klar, die mache ich Ihnen fertig, Herr Yilmaz.“', fb: 'Zu ungenau: Medikament und Stärke immer genau klären – Verwechslungsgefahr.' },
        { t: '„Dafür müssen Sie leider in die Sprechstunde kommen – Rezepte gibt es bei uns nur nach Termin.“', fb: 'Nicht nötig: Ein Folgerezept geht ohne Besuch, wenn die Karte im Quartal schon eingelesen wurde.' }
      ] },
      { say: 'Ramipril, 5 Milligramm. Muss ich vorbeikommen und meine Karte bringen?', options: [
        { t: '„Ihre Karte wurde dieses Quartal schon eingelesen – Sie bekommen ein E-Rezept, ohne vorbeizukommen.“', ok: true, fb: 'Richtig: Wurde die eGK im laufenden Quartal eingelesen, kann das E-Folgerezept ohne Praxisbesuch ausgestellt werden.' },
        { t: '„Ja, ohne Ihre Karte geht leider gar nichts. Kommen Sie bitte vorbei, dann lesen wir sie neu ein.“', fb: 'Nicht ganz: Wurde die Karte im Quartal schon eingelesen, ist kein Besuch nötig.' },
        { t: '„Nein, ich schicke Ihnen das Rezept einfach als PDF per E-Mail, das drucken Sie dann für die Apotheke aus.“', fb: 'Falsch: Rezepte werden nicht per E-Mail verschickt. Das E-Rezept liegt auf dem Fachdienst und wird mit der eGK oder der App eingelöst.' }
      ] },
      { say: 'Und wie komme ich dann an die Tabletten?', options: [
        { t: '„Nach der Signatur der Ärztin stecken Sie in der Apotheke einfach Ihre Karte – oder nutzen die App.“', ok: true, fb: 'Richtig: Das E-Rezept wird mit der eGK in der Apotheke oder über die E-Rezept-App eingelöst.' },
        { t: '„Den Ausdruck können Sie morgen ab 8 Uhr hier am Empfang abholen und damit dann zur Apotheke gehen.“', fb: 'Unnötig: Das E-Rezept kann direkt mit der Karte in der Apotheke eingelöst werden.' },
        { t: '„Ich unterschreibe es Ihnen gleich selbst, dann können Sie in einer halben Stunde in die Apotheke.“', fb: 'Falsch: Rezepte signiert nur die Ärztin.' }
      ] }
    ]
  },
  {
    id: 'aerger', title: 'Verärgerte Patientin', caller: 'Frau Fischer', voice: 'f', prio: 'Routine',
    steps: [
      { say: 'Das ist ja wohl unglaublich! Mein Termin heute wurde einfach abgesagt, und ich habe mir extra freigenommen!', options: [
        { t: '„Das tut mir sehr leid, Frau Fischer. Ich verstehe, dass Sie sich ärgern – Sie hatten sich extra freigenommen.“', ok: true, fb: 'Richtig: Erst Verständnis zeigen und die Gefühle anerkennen (aktives Zuhören). Dann sachlich weiter.' },
        { t: '„Da kann ich leider nichts für, Frau Fischer. Das hat die Ärztin so entschieden, nicht ich.“', fb: 'Ungünstig: Schuld zuweisen eskaliert. Du sprichst für die ganze Praxis.' },
        { t: '„Frau Fischer, jetzt beruhigen Sie sich doch erst mal, so kann ich Ihnen ja gar nicht helfen.“', fb: 'Ungünstig: „Beruhigen Sie sich“ wirkt oft wie Bevormundung und verstärkt den Ärger.' }
      ] },
      { say: 'Und jetzt? Ich brauche den Termin wirklich!', options: [
        { t: '„Die Ärztin musste zu einem Notfall. Passt Ihnen morgen um 7:30 oder Donnerstag um 17 Uhr?“', ok: true, fb: 'Richtig: Kurz den Grund nennen (ohne Details über andere Patienten) und konkrete Alternativen zur Wahl anbieten.' },
        { t: '„Ich schaue mal ... der nächste freie Termin ist leider erst in drei Wochen, am Dienstagvormittag.“', fb: 'Ungünstig: Bei einem von der Praxis abgesagten Termin sollte man sich um eine schnelle Lösung bemühen.' },
        { t: '„Die Ärztin musste zu Herrn Weber, der hatte einen Herzinfarkt. Morgen um 7:30 wäre noch frei.“', fb: 'Falsch: Das verletzt die Schweigepflicht. „Ein Notfall“ reicht als Begründung.' }
      ] },
      { say: 'Gut, dann Donnerstag um fünf.', options: [
        { t: '„Donnerstag, 17 Uhr, ist eingetragen. Vielen Dank für Ihr Verständnis, Frau Fischer.“', ok: true, fb: 'Richtig: Termin wiederholen und freundlich abschließen – so endet das Gespräch versöhnlich.' },
        { t: '„Okay, ist notiert.“ – und das Gespräch ohne Verabschiedung beenden.', fb: 'Zu knapp: Den Termin bestätigen und freundlich verabschieden.' },
        { t: '„Donnerstag um fünf, eingetragen. Aber kommen Sie diesmal bitte pünktlich!“', fb: 'Unpassend: Die Absage kam von der Praxis.' }
      ] }
    ]
  }
];
