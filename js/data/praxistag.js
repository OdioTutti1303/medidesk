/* Praxistag-Simulator: Situationen am Empfang.
 * prio: 1 = akut/lebensbedrohlich, 2 = dringend, 3 = Routine (bestimmt die richtige Reihenfolge bei der Ersteinschätzung).
 * ch: Kanal (tel, empfang, wartezimmer, team, post).
 * Optionen: best = beste Entscheidung; s/k/a = Auswirkung auf Patientensicherheit, Patientenzufriedenheit, Praxisablauf;
 * min = Minuten, die die Entscheidung kostet; fb = Rückmeldung.
 * Stand: Dezember 2026. Faktencheck: eGK-Frist (BMV-Ä), GOÄ-Faktoren (GOÄ 1982 gilt weiter), erste Kopie kostenlos (EuGH C-307/22),
 * IGeL schriftlich vorab (§ 18 Abs. 8 BMV-Ä, § 630c BGB), Radiologie nur auf Überweisung (§ 13 Abs. 4 BMV-Ä),
 * HIV-PEP ≤ 2 h ideal / ≤ 24 h perkutan (AWMF 055-004), Giftnotruf: kein Erbrechen, keine Milch.
 */
window.MFA_PRAXISTAG = [
  // ---------- Priorität 1: akut ----------
  { id: 'brust', prio: 1, ch: 'tel', lf: 5, teaser: 'Ein Anrufer klingt sehr aufgeregt.',
    title: 'Brustschmerz am Telefon',
    text: 'Ein Mann ruft an: „Mein Vater, 72, hat seit 20 Minuten starken Druck auf der Brust, er schwitzt und ist ganz grau im Gesicht.“',
    options: [
      { t: 'Sofort 112 wählen lassen, beim Vater bleiben, Oberkörper hoch lagern und die Ärztin parallel informieren.', best: true, s: 15, k: 5, a: 0, min: 3, fb: 'Richtig: Verdacht auf Herzinfarkt. Jede Minute zählt – der Rettungsdienst wird sofort alarmiert, nicht erst ein Praxistermin vereinbart.' },
      { t: 'Ihn bitten, den Vater sofort mit dem Auto in die Praxis zu bringen – Sie halten einen Raum frei.', s: -20, k: 0, a: -5, min: 3, fb: 'Gefährlich: Ein Transport im Privatauto bei Infarktverdacht kostet Zeit und ist riskant. Bei solchen Symptomen gilt immer: 112.' },
      { t: 'Zur Ärztin durchstellen und am Telefon warten, bis sie aus dem Behandlungsraum kommt.', s: -10, k: -5, a: -5, min: 6, fb: 'Zu langsam: Die Ärztin ist wichtig, aber der Notruf darf nicht warten. Erst 112, dann die Ärztin informieren.' }
    ] },
  { id: 'kollaps', prio: 1, ch: 'wartezimmer', lf: 5, teaser: 'Im Wartezimmer poltert es laut.',
    title: 'Zusammenbruch im Wartezimmer',
    text: 'Eine Patientin ist im Wartezimmer vom Stuhl gerutscht und liegt am Boden. Sie reagiert nicht auf Ansprache.',
    options: [
      { t: 'Ansprechen und anfassen, um Hilfe rufen (112, AED), Atmung prüfen – fehlt sie, sofort Herzdruckmassage.', best: true, s: 15, k: 5, a: 0, min: 10, fb: 'Richtig: Das ist der Basic Life Support. Bewusstsein, Hilfe, Atmung, Notruf und AED, Herzdruckmassage 30 : 2.' },
      { t: 'Beine hochlegen, ein Glas Wasser holen und abwarten, ob sie gleich von selbst wieder zu sich kommt.', s: -25, k: -5, a: 0, min: 4, fb: 'Gefährlich: Ohne Prüfung der Atmung kann ein Kreislaufstillstand übersehen werden. Wasser bei Bewusstlosen: Erstickungsgefahr.' },
      { t: 'Wartende Patienten bitten, bei ihr zu bleiben, und dann die Ärztin per Haustelefon benachrichtigen.', s: -15, k: -10, a: 0, min: 4, fb: 'Falsch: Als MFA übernehmen Sie selbst die Erste Hilfe und organisieren Hilfe – Laien dürfen nicht allein gelassen werden.' }
    ] },
  { id: 'anaphylaxie', prio: 1, ch: 'wartezimmer', lf: 5, teaser: 'Ein frisch geimpfter Patient ruft nach Ihnen.',
    title: 'Reaktion nach der Impfung',
    text: 'Ein Patient sitzt nach seiner Impfung im Wartezimmer. Er hat Quaddeln am Hals, sagt, er bekomme schlecht Luft, und wirkt unruhig.',
    options: [
      { t: 'Sofort die Ärztin rufen, Notfallset holen lassen, bei ihm bleiben, Oberkörper hoch, Vitalzeichen messen.', best: true, s: 15, k: 5, a: 0, min: 8, fb: 'Richtig: Verdacht auf anaphylaktische Reaktion. Die Ärztin gibt Adrenalin; bis dahin überwachen und Notfallmedikamente bereithalten.' },
      { t: 'Ihm ein Antihistaminikum aus dem Medikamentenschrank geben und ihn weitere 30 Minuten beobachten.', s: -20, k: 0, a: 0, min: 3, fb: 'Falsch: Medikamente gibt nur die Ärztin bzw. auf ihre Anordnung. Und bei Atemnot reicht Beobachten nicht – sie muss sofort kommen.' },
      { t: 'Ihn nach Hause schicken, damit er sich hinlegt – bei Verschlechterung soll er den Notdienst rufen.', s: -30, k: -5, a: 0, min: 2, fb: 'Sehr gefährlich: Eine Anaphylaxie kann innerhalb von Minuten lebensbedrohlich werden.' }
    ] },
  { id: 'putzmittel', prio: 1, ch: 'tel', lf: 5, teaser: 'Eine Mutter ruft weinend an.',
    title: 'Kind hat etwas getrunken',
    text: 'Eine Mutter ruft an: Ihr Sohn (3) hat vor ein paar Minuten einen Schluck Reinigungsmittel getrunken. Er ist wach und weint.',
    options: [
      { t: 'Kind nicht erbrechen lassen, sofort den Giftnotruf anrufen lassen, bei Atemnot 112, Verpackung bereithalten.', best: true, s: 15, k: 10, a: 0, min: 4, fb: 'Richtig: Der Giftnotruf weiß, wie gefährlich das Mittel ist. Erbrechen kann die Speiseröhre zusätzlich verätzen.' },
      { t: 'Dem Kind sofort viel Milch zu trinken geben und es dann vorsichtig zum Erbrechen bringen lassen.', s: -25, k: 0, a: 0, min: 2, fb: 'Gefährlich: Erbrechen lässt die Substanz erneut die Speiseröhre passieren; Milch kann die Aufnahme mancher Stoffe sogar fördern.' },
      { t: 'Einen Termin in einer Stunde anbieten, falls der Junge bis dahin noch Beschwerden zeigen sollte.', s: -20, k: -5, a: 0, min: 2, fb: 'Zu spät: Vergiftungen müssen sofort fachlich eingeschätzt werden – Giftnotruf oder 112.' }
    ] },

  // ---------- Priorität 2: dringend ----------
  { id: 'tia', prio: 2, ch: 'tel', lf: 5, teaser: 'Ein Patient schildert seltsame Beschwerden.',
    title: 'Beschwerden „wieder weg“',
    text: 'Ein Patient (67) ruft an: Heute Morgen konnte er den rechten Arm kaum heben und der Mundwinkel hing. „Jetzt ist es aber schon wieder besser.“',
    options: [
      { t: 'Notfall: 112 wählen lassen, damit er sofort in eine Klinik mit Stroke Unit kommt, und die Ärztin informieren.', best: true, s: 15, k: 5, a: 0, min: 3, fb: 'Richtig: Verdacht auf TIA oder Schlaganfall. Auch rückläufige Symptome müssen sofort abgeklärt werden – das Schlaganfallrisiko ist danach stark erhöht.' },
      { t: 'Einen Termin gleich morgen früh vergeben, weil die Beschwerden ja schon von selbst besser werden.', s: -25, k: 0, a: 0, min: 2, fb: 'Gefährlich: Eine TIA ist ein Warnsignal für einen drohenden Schlaganfall. „Wieder besser“ heißt nicht „harmlos“.' },
      { t: 'Ihm raten, sich hinzulegen und eine Aspirin zu nehmen, und ihn bitten, sich morgen noch einmal zu melden.', s: -20, k: 0, a: 0, min: 2, fb: 'Falsch: Medikamentenempfehlungen gibt die MFA nicht – und ohne Abklärung (Blutung ausschließen!) kann Aspirin schaden.' }
    ] },
  { id: 'fieber', prio: 2, ch: 'tel', lf: 2, teaser: 'Eine Patientin möchte einen Termin.',
    title: 'Fieber und Halsschmerzen',
    text: 'Eine Patientin (28) ruft an: seit gestern 39 °C Fieber und starke Halsschmerzen. Sie möchte einen Termin.',
    options: [
      { t: 'Heute einen Termin in der Infektsprechstunde geben und sie bitten, mit Maske zu kommen.', best: true, s: 5, k: 10, a: 5, min: 2, fb: 'Richtig: zeitnah, aber geordnet. Infektsprechstunde und Maske schützen die anderen Patienten.' },
      { t: 'Einen Termin in der nächsten Woche anbieten, weil heute leider alles ausgebucht ist.', s: -10, k: -10, a: 0, min: 2, fb: 'Zu spät: Hohes Fieber mit Halsschmerzen sollte zeitnah ärztlich angesehen werden.' },
      { t: 'Ein Antibiotikum-Rezept vorbereiten, damit sie mit Fieber nicht extra kommen muss.', s: -15, k: 5, a: 0, min: 2, fb: 'Falsch: Ob ein Antibiotikum nötig ist, entscheidet die Ärztin nach Untersuchung. Die MFA stellt keine Diagnose.' }
    ] },
  { id: 'ohne-egk', prio: 2, ch: 'empfang', lf: 2, teaser: 'Ein neuer Patient steht am Tresen.',
    title: 'Ohne Versichertenkarte',
    text: 'Ein neuer, gesetzlich versicherter Patient kommt mit akuten Rückenschmerzen. Seine Gesundheitskarte hat er zu Hause vergessen.',
    options: [
      { t: 'Behandeln lassen; er muss die eGK innerhalb von 10 Tagen nachreichen, sonst ist eine Privatrechnung zulässig.', best: true, s: 5, k: 10, a: 5, min: 4, fb: 'Richtig: Nach dem Bundesmantelvertrag kann die Karte nachgereicht werden. Wird sie bis Quartalsende vorgelegt, muss die Praxis eine schon bezahlte Privatrechnung zurückzahlen.' },
      { t: 'Ihn freundlich nach Hause schicken, die Karte zu holen, und ihm danach einen neuen Termin geben.', s: -10, k: -15, a: 0, min: 2, fb: 'Falsch: Eine akute Behandlung darf nicht an der fehlenden Karte scheitern.' },
      { t: 'Sofort eine Privatrechnung ausstellen und vor der Behandlung eine Barzahlung als Sicherheit verlangen.', s: 0, k: -15, a: -5, min: 4, fb: 'Zu früh: Erst wenn die Karte nicht innerhalb von 10 Tagen vorgelegt wird, darf privat abgerechnet werden.' }
    ] },
  { id: 'stich', prio: 2, ch: 'team', lf: 3, teaser: 'Eine Kollegin ruft aus dem Labor nach Ihnen.',
    title: 'Nadelstichverletzung',
    text: 'Ihre Kollegin hat sich beim Aufräumen an einer gebrauchten Kanüle gestochen. Sie will „nur schnell ein Pflaster drauf“.',
    options: [
      { t: 'Blutung fördern, desinfizieren, sofort zur Ärztin bzw. zum D-Arzt, ins Verbandbuch eintragen und der BG melden.', best: true, s: 15, k: 0, a: -5, min: 8, fb: 'Richtig: Eine schnelle Abklärung ist entscheidend: Serostatus prüfen und ggf. eine HIV-Postexpositionsprophylaxe beginnen – möglichst innerhalb von 2 Stunden, nach einem Stich spätestens nach 24 Stunden.' },
      { t: 'Pflaster drauf und weiterarbeiten – Kanülen werden ja vor dem Wegwerfen ohnehin kaum noch benutzt.', s: -20, k: 0, a: 5, min: 1, fb: 'Gefährlich: Hepatitis B, C und HIV können übertragen werden. Ohne Meldung gibt es auch keinen Versicherungsschutz.' },
      { t: 'Die Wunde kräftig ausdrücken, mit Wasser abspülen und den Vorfall nach Feierabend in Ruhe melden.', s: -5, k: 0, a: 0, min: 3, fb: 'Teilweise: Quetschen kann Erreger tiefer drücken. Und die Ärztin muss sofort Bescheid wissen – eine HIV-Prophylaxe sollte möglichst innerhalb von 2 Stunden beginnen.' }
    ] },
  { id: 'kuehlschrank', prio: 2, ch: 'team', lf: 6, teaser: 'Der Kühlschrank im Labor piept.',
    title: 'Impfstoff-Kühlschrank zu warm',
    text: 'Das Thermometer im Impfstoff-Kühlschrank zeigt 12 °C. Der Sollbereich liegt bei 2 bis 8 °C. Gleich kommen Impftermine.',
    options: [
      { t: 'Impfstoffe sperren und kennzeichnen, Ärztin informieren, Verlauf dokumentieren, Verwendbarkeit beim Hersteller klären.', best: true, s: 15, k: 0, a: -5, min: 8, fb: 'Richtig: Nach einer Kühlkettenunterbrechung entscheidet die Herstellerauskunft, ob die Impfstoffe noch wirksam sind.' },
      { t: 'Die Tür fest schließen, kurz warten, bis die Temperatur sinkt, und die Impfungen wie geplant durchführen.', s: -20, k: 0, a: 5, min: 1, fb: 'Gefährlich: Möglicherweise unwirksamer Impfstoff – die Patienten wären nicht geschützt.' },
      { t: 'Alle Impfstoffe sofort entsorgen und für die heutigen Impftermine beim Großhandel neue nachbestellen.', s: 5, k: 0, a: -10, min: 4, fb: 'Übereilt: Viele Impfstoffe vertragen kurze Abweichungen. Erst klären, dann entscheiden – sonst entstehen unnötige Kosten.' }
    ] },
  { id: 'kalium', prio: 2, ch: 'post', lf: 9, teaser: 'Ein Laborbefund ist eingegangen.',
    title: 'Auffälliger Laborbefund',
    text: 'Im Laborbefund eines Patienten steht ein Kaliumwert von 6,8 mmol/l, vom Labor als kritischer Wert markiert. Die Ärztin ist im Gespräch.',
    options: [
      { t: 'Den Befund sofort der Ärztin vorlegen – auch wenn sie gerade im Gespräch ist.', best: true, s: 15, k: 0, a: 0, min: 2, fb: 'Richtig: Ein Kalium von 6,8 mmol/l (normal 3,5–5,0) kann Herzrhythmusstörungen auslösen. Kritische Werte gehen sofort an die Ärztin.' },
      { t: 'Den Befund in die Akte einsortieren, die Ärztin sieht ihn heute Abend durch.', s: -25, k: 0, a: 5, min: 1, fb: 'Gefährlich: Kritische Laborwerte dürfen nicht liegen bleiben.' },
      { t: 'Den Patienten selbst anrufen und ihm den erhöhten Wert schon einmal mitteilen.', s: -10, k: -5, a: 0, min: 3, fb: 'Falsch: Befunde bespricht die Ärztin. Sie entscheidet auch, was jetzt zu tun ist.' }
    ] },
  { id: 'tbc', prio: 2, ch: 'wartezimmer', lf: 3, teaser: 'Im vollen Wartezimmer hustet jemand stark.',
    title: 'Husten seit Wochen',
    text: 'Ein Patient sitzt im vollen Wartezimmer. Er erzählt Ihnen, er huste seit 5 Wochen, schwitze nachts und habe 6 kg abgenommen.',
    options: [
      { t: 'Ihm einen Mund-Nasen-Schutz geben, ihn in einen separaten Raum setzen und die Ärztin informieren.', best: true, s: 10, k: 5, a: 0, min: 3, fb: 'Richtig: Die Kombination spricht für eine mögliche Tuberkulose. Schutz der anderen Patienten hat Vorrang.' },
      { t: 'Ihn im Wartezimmer lassen, ihm Taschentücher geben und ihn bitten, in die Armbeuge zu husten.', s: -15, k: 0, a: 0, min: 1, fb: 'Falsch: Bei Verdacht auf eine aerogen übertragbare Erkrankung muss er getrennt von anderen warten.' },
      { t: 'Ihn bitten, lieber morgen früh wiederzukommen, wenn das Wartezimmer nicht so voll ist.', s: -15, k: -10, a: 0, min: 1, fb: 'Falsch: Der Verdacht muss heute abgeklärt werden – und er sollte nicht unkontrolliert weiter Kontakte haben.' }
    ] },
  { id: 'unterzucker', prio: 2, ch: 'wartezimmer', lf: 9, teaser: 'Ein Patient wirkt plötzlich verwirrt.',
    title: 'Zittern und Schwitzen',
    text: 'Ein Diabetiker sitzt seit 40 Minuten im Wartezimmer. Er zittert, schwitzt, ist etwas verwirrt, aber ansprechbar und kann schlucken.',
    options: [
      { t: 'Traubenzucker oder ein zuckerhaltiges Getränk geben, Blutzucker messen und die Ärztin informieren.', best: true, s: 15, k: 5, a: 0, min: 4, fb: 'Richtig: typische Unterzuckerung. Solange er sicher schlucken kann, schnell wirksame Kohlenhydrate geben.' },
      { t: 'Ihn auf die Liege legen und abwarten, bis er an der Reihe ist – dann sieht ihn die Ärztin ohnehin.', s: -15, k: -5, a: 0, min: 1, fb: 'Gefährlich: Eine Unterzuckerung kann bis zur Bewusstlosigkeit fortschreiten.' },
      { t: 'Ihm seine Insulinspritze aus der Tasche reichen, damit er sich wie gewohnt selbst spritzen kann.', s: -30, k: 0, a: 0, min: 2, fb: 'Sehr gefährlich: Insulin senkt den Blutzucker weiter.' }
    ] },
  { id: 'saeugling', prio: 2, ch: 'empfang', lf: 11, teaser: 'Eine Mutter mit Baby wartet am Tresen.',
    title: 'Säugling mit Fieber',
    text: 'Eine Mutter kommt ohne Termin mit ihrem 2 Monate alten Baby: Fieber 38,6 °C, es trinkt schlecht.',
    options: [
      { t: 'Sofort die Ärztin informieren und das Baby vor den anderen Patienten drannehmen lassen.', best: true, s: 15, k: 10, a: -5, min: 3, fb: 'Richtig: Fieber bei Säuglingen unter 3 Monaten ist immer dringlich – es kann eine ernste Infektion dahinterstecken.' },
      { t: 'Sie freundlich ins Wartezimmer setzen – ohne Termin kommt sie nach den anderen dran.', s: -20, k: -10, a: 5, min: 1, fb: 'Falsch: Bei jungen Säuglingen mit Fieber zählt die Dringlichkeit, nicht der Termin.' },
      { t: 'Ein Fieberzäpfchen empfehlen und für morgen früh einen festen Termin vereinbaren.', s: -20, k: 0, a: 0, min: 2, fb: 'Falsch: Die Ursache muss heute ärztlich abgeklärt werden; Dosierungsempfehlungen gibt die MFA nicht.' }
    ] },
  { id: 'phishing', prio: 2, ch: 'post', lf: 7, teaser: 'Eine dringende E-Mail ist gekommen.',
    title: 'Verdächtige E-Mail',
    text: 'Am Empfangsrechner kommt eine E-Mail: „Ihr Zugang zum Praxisverwaltungssystem wird in 1 Stunde gesperrt – hier Passwort bestätigen“.',
    options: [
      { t: 'Nichts anklicken, nichts eingeben, nicht weiterleiten und den IT-Verantwortlichen informieren.', best: true, s: 10, k: 0, a: 5, min: 2, fb: 'Richtig: typischer Phishing-Versuch. Seriöse Anbieter fragen nie per Mail nach Passwörtern.' },
      { t: 'Schnell das Passwort bestätigen, damit der Zugang erhalten bleibt und der Betrieb weiterläuft.', s: -25, k: 0, a: -10, min: 1, fb: 'Gefährlich: Angreifer könnten an Patientendaten kommen oder die Praxis-IT verschlüsseln.' },
      { t: 'Die Mail an alle Kolleginnen weiterleiten und fragen, ob jemand diese Meldung schon kennt.', s: -10, k: 0, a: -5, min: 2, fb: 'Ungünstig: So verbreitet sich der gefährliche Link nur weiter.' }
    ] },
  { id: 'blut-liege', prio: 2, ch: 'team', lf: 3, teaser: 'Im Behandlungsraum 2 ist noch nicht aufgeräumt.',
    title: 'Blut auf der Liege',
    text: 'Auf der Liege im Behandlungsraum sind nach einer Wundversorgung Blutspritzer. Der nächste Patient wartet schon.',
    options: [
      { t: 'Handschuhe an, Blut mit getränktem Zellstoff aufnehmen, dann wischdesinfizieren und Einwirkzeit abwarten.', best: true, s: 10, k: 0, a: 0, min: 4, fb: 'Richtig: Sichtbare Verschmutzungen erst aufnehmen, dann desinfizieren. Die Einwirkzeit muss eingehalten werden.' },
      { t: 'Mit einem trockenen Tuch abwischen und eine frische Papierauflage über die Liege ziehen.', s: -20, k: 0, a: 5, min: 1, fb: 'Falsch: Blut kann Erreger übertragen. Die Fläche muss desinfiziert werden.' },
      { t: 'Desinfektionsmittel großzügig aufsprühen und den nächsten Patienten gleich hereinbitten.', s: -5, k: 0, a: 5, min: 1, fb: 'Teilweise: Ohne Wischen und ohne Einwirkzeit ist die Desinfektion nicht sicher. Sprühen allein reicht nicht.' }
    ] },

  // ---------- Priorität 3: Routine ----------
  { id: 'folgerezept', prio: 3, ch: 'empfang', lf: 2, teaser: 'Ein Stammpatient wartet am Tresen.',
    title: 'Folgerezept',
    text: 'Ein Stammpatient braucht ein Folgerezept für seine Blutdrucktabletten.',
    options: [
      { t: 'Medikationsplan prüfen und das E-Rezept vorbereiten – die Ärztin prüft und signiert es.', best: true, s: 5, k: 10, a: 5, min: 3, fb: 'Richtig: Die MFA bereitet vor, die Ärztin prüft und signiert.' },
      { t: 'Das E-Rezept selbst ausstellen und signieren, weil die Ärztin gerade beschäftigt ist.', s: -15, k: 5, a: 5, min: 2, fb: 'Falsch: Verordnungen unterschreibt bzw. signiert nur die Ärztin.' },
      { t: 'Ihn bitten, für das Rezept einen regulären Termin in der nächsten Woche zu machen.', s: 0, k: -10, a: -5, min: 2, fb: 'Unnötig: Bei stabiler Dauermedikation reicht meist ein Folgerezept nach ärztlicher Prüfung.' }
    ] },
  { id: 'kasse-anruf', prio: 3, ch: 'tel', lf: 1, teaser: 'Jemand von einer Krankenkasse ist am Telefon.',
    title: 'Anfrage einer Krankenkasse',
    text: 'Eine Person stellt sich als Mitarbeiterin einer Krankenkasse vor und möchte am Telefon die Diagnose eines Patienten wissen.',
    options: [
      { t: 'Am Telefon keine Auskunft geben und um eine schriftliche Anfrage auf dem vorgesehenen Weg bitten.', best: true, s: 5, k: 0, a: 5, min: 2, fb: 'Richtig: Die Identität am Telefon ist nicht sicher. Auskünfte an Kassen laufen über vorgesehene Formulare und nur im zulässigen Umfang.' },
      { t: 'Die Diagnose nennen, weil die Krankenkasse die Behandlung ja schließlich auch bezahlt.', s: -15, k: -5, a: 5, min: 1, fb: 'Falsch: Das wäre ein möglicher Bruch der Schweigepflicht – die Anruferin ist nicht sicher identifiziert.' },
      { t: 'Kurz die Versichertennummer abgleichen lassen und danach die gewünschte Diagnose nennen.', s: 0, k: -5, a: 0, min: 1, fb: 'Falsch: Eine Versichertennummer kann jeder kennen – die Anruferin ist damit nicht sicher identifiziert.' }
    ] },
  { id: 'ehemann', prio: 3, ch: 'empfang', lf: 1, teaser: 'Ein Mann möchte etwas abholen.',
    title: 'Befund für die Ehefrau',
    text: 'Ein Mann möchte den Befund seiner erwachsenen Ehefrau abholen. Eine Vollmacht hat er nicht dabei.',
    options: [
      { t: 'Erklären, dass Sie den Befund nur mit schriftlicher Vollmacht der Ehefrau herausgeben dürfen.', best: true, s: 5, k: 0, a: 5, min: 2, fb: 'Richtig: Auch Ehepartner sind Dritte. Die Schweigepflicht gilt ihnen gegenüber genauso.' },
      { t: 'Den Befund mitgeben, weil er als Ehemann zum engsten Familienkreis der Patientin gehört.', s: -15, k: 5, a: 5, min: 1, fb: 'Falsch: Ohne Einwilligung ist das ein Verstoß gegen die Schweigepflicht.' },
      { t: 'Ihm den Befund am Tresen vorlesen, ihn aber nicht in Papierform aus der Hand geben.', s: -15, k: 5, a: 0, min: 2, fb: 'Falsch: Auch Vorlesen ist eine unzulässige Weitergabe.' }
    ] },
  { id: 'beschwerde', prio: 3, ch: 'empfang', lf: 2, teaser: 'Ein Patient wird am Tresen laut.',
    title: 'Beschwerde über die Wartezeit',
    text: 'Ein Patient beschwert sich lautstark: Er warte schon 45 Minuten, obwohl er einen Termin habe.',
    options: [
      { t: 'Ruhig bleiben, Verständnis zeigen, den Grund kurz nennen und eine realistische Wartezeit anbieten.', best: true, s: 0, k: 15, a: 5, min: 3, fb: 'Richtig: Ernst nehmen, Ich-Botschaften, Transparenz – so beruhigt sich die Lage meist schnell.' },
      { t: '„Die anderen warten auch alle. Bitte setzen Sie sich wieder hin, Sie kommen schon dran.“', s: 0, k: -15, a: 0, min: 1, fb: 'Ungünstig: Das eskaliert eher. Der Patient fühlt sich nicht ernst genommen.' },
      { t: 'Ihn sofort vor allen anderen drannehmen lassen, damit im Wartezimmer wieder Ruhe einkehrt.', s: -5, k: 5, a: -10, min: 2, fb: 'Ungünstig: Wer laut wird, darf nicht bevorzugt werden – das ist unfair und bringt den Ablauf durcheinander.' }
    ] },
  { id: 'faktor', prio: 3, ch: 'tel', lf: 2, teaser: 'Eine Privatpatientin hat eine Frage zur Rechnung.',
    title: 'Frage zur GOÄ-Rechnung',
    text: 'Eine Privatpatientin fragt, warum auf ihrer Rechnung bei der Beratung der Faktor 2,3 steht.',
    options: [
      { t: 'Erklären: 2,3 ist der Schwellenwert der GOÄ; mehr wäre nur mit schriftlicher Begründung zulässig.', best: true, s: 0, k: 10, a: 5, min: 3, fb: 'Richtig: Ärztliche Leistungen: Schwellenwert 2,3, Höchstsatz 3,5. Technische Leistungen 1,8/2,5, Labor 1,15/1,3.' },
      { t: 'Erklären: 2,3 ist der Höchstsatz der GOÄ – mehr darf für ärztliche Leistungen nie berechnet werden.', s: 0, k: -5, a: 0, min: 1, fb: 'Falsch: Der Höchstsatz für ärztliche Leistungen ist 3,5 – 2,3 ist der Schwellenwert.' },
      { t: 'Erklären, dass den Faktor allein die Ärztin festlegt und Sie dazu leider nichts sagen können.', s: 0, k: -10, a: 0, min: 1, fb: 'Schwach: Die MFA kann und soll die Grundlagen der GOÄ erklären können.' }
    ] },
  { id: 'igel', prio: 3, ch: 'empfang', lf: 2, teaser: 'Eine Patientin hat eine Frage zur Vorsorge.',
    title: 'Wunschleistung',
    text: 'Eine Kassenpatientin ohne Beschwerden möchte „zur Sicherheit“ eine Augeninnendruckmessung – eine IGeL-Leistung.',
    options: [
      { t: 'Vorher einen schriftlichen Vertrag mit den voraussichtlichen Kosten unterschreiben lassen; Abrechnung nach GOÄ.', best: true, s: 0, k: 10, a: 5, min: 4, fb: 'Richtig: Bei Selbstzahlerleistungen muss die Patientin vorher schriftlich über die Kosten informiert werden.' },
      { t: 'Die Messung über die Gesundheitskarte abrechnen, weil Vorsorge zu den Leistungen der Kasse gehört.', s: 0, k: 5, a: -10, min: 2, fb: 'Falsch: Ohne medizinischen Anlass ist sie keine Kassenleistung – das wäre eine Falschabrechnung.' },
      { t: 'Die Messung durchführen und der Patientin hinterher eine Rechnung nach GOÄ nach Hause schicken.', s: 0, k: -10, a: 0, min: 3, fb: 'Falsch: Ohne vorherige schriftliche Vereinbarung muss die Patientin unter Umständen nicht zahlen.' }
    ] },
  { id: 'azubi', prio: 3, ch: 'team', lf: 1, teaser: 'Die Auszubildende hat eine Frage.',
    title: 'Erste Blutentnahme',
    text: 'Die neue Auszubildende soll heute eine Blutentnahme machen. Sie hat das noch nie geübt und ist unsicher.',
    options: [
      { t: 'Anbieten, es gemeinsam zu machen: Sie zeigen die Blutentnahme, danach übt sie unter Aufsicht.', best: true, s: 10, k: 5, a: -5, min: 6, fb: 'Richtig: Delegierte Leistungen setzen voraus, dass die Person sie sicher beherrscht. Anleiten gehört zur Ausbildung.' },
      { t: 'Ihr Mut machen: Einfach selbst probieren, so etwas lernt man am besten direkt am Patienten.', s: -15, k: -5, a: 5, min: 1, fb: 'Falsch: Unsicheres Arbeiten gefährdet den Patienten und die Azubi.' },
      { t: 'Ihr raten, Blutentnahmen ganz zu lassen und heute stattdessen nur am Empfang zu helfen.', s: 0, k: 0, a: 0, min: 1, fb: 'Schwach: Sicher – aber sie muss es lernen. Anleitung unter Aufsicht ist der bessere Weg.' }
    ] },
  { id: 'vertreter', prio: 3, ch: 'tel', lf: 7, teaser: 'Ein Außendienstmitarbeiter ruft an.',
    title: 'Pharmavertreter',
    text: 'Ein Pharmavertreter ruft an und möchte „nur kurz fünf Minuten“ mit der Ärztin sprechen – jetzt in der Sprechstunde.',
    options: [
      { t: 'Name und Anliegen notieren und einen Termin außerhalb der Sprechstunde anbieten.', best: true, s: 0, k: 0, a: 10, min: 2, fb: 'Richtig: Die Sprechstunde gehört den Patienten. Solche Termine liegen in Randzeiten.' },
      { t: 'Direkt zur Ärztin durchstellen, fünf Minuten halten den Betrieb ja kaum auf.', s: 0, k: -5, a: -10, min: 1, fb: 'Ungünstig: Das unterbricht die Behandlung und verlängert die Wartezeit.' },
      { t: 'Ihm sagen, dass die Praxis keine Vertreter empfängt, und das Gespräch beenden.', s: 0, k: 0, a: 0, min: 1, fb: 'Unnötig schroff: Viele Praxen empfangen Vertreter – nur nicht in der Sprechstunde. Freundlich einen Termin anbieten.' }
    ] },
  { id: 'akte', prio: 3, ch: 'empfang', lf: 1, teaser: 'Ein Patient hat ein Anliegen zu seinen Unterlagen.',
    title: 'Kopie der Patientenakte',
    text: 'Ein Patient möchte eine Kopie seiner Patientenakte. Er fragt, was das kostet.',
    options: [
      { t: 'Identität prüfen, die Ärztin informieren und erklären: Er hat ein Einsichtsrecht, die erste Kopie ist kostenlos.', best: true, s: 5, k: 10, a: 5, min: 3, fb: 'Richtig: Einsichtsrecht nach § 630g BGB; die erste Kopie ist nach der DSGVO unentgeltlich (EuGH, Urteil von 2023).' },
      { t: 'Erklären, dass die Akte Eigentum der Praxis ist und Patienten sie grundsätzlich nicht einsehen dürfen.', s: 0, k: -15, a: 0, min: 1, fb: 'Falsch: Patienten haben ein gesetzliches Einsichtsrecht.' },
      { t: 'Sofort alles kopieren und mitgeben – er kennt sich ja aus, ein Ausweis ist bei Stammpatienten unnötig.', s: -10, k: 5, a: 0, min: 5, fb: 'Falsch: Ohne Identitätsprüfung könnten Daten an Unbefugte gelangen.' }
    ] },
  { id: 'ueberweisung', prio: 3, ch: 'empfang', lf: 2, teaser: 'Eine Patientin hat eine Bitte.',
    title: 'Überweisung zum Facharzt',
    text: 'Eine Patientin möchte eine Überweisung zur Radiologie für eine Sonografie, die die Ärztin letzte Woche besprochen hat.',
    options: [
      { t: 'Die Überweisung (Muster 6) mit Auftrag vorbereiten und von der Ärztin unterschreiben lassen.', best: true, s: 5, k: 10, a: 5, min: 3, fb: 'Richtig: Radiologen werden nur auf Überweisung tätig. Die MFA bereitet vor, die Ärztin unterschreibt.' },
      { t: 'Ihr erklären, dass sie zur Radiologie auch ganz ohne Überweisung direkt gehen kann.', s: 0, k: -5, a: -5, min: 1, fb: 'Falsch: Radiologie gehört zu den Fachgebieten, die nur auf Überweisung tätig werden.' },
      { t: 'Eine Überweisung ohne Diagnose und Auftrag ausdrucken, das ergänzt die Radiologie selbst.', s: -5, k: 0, a: -5, min: 2, fb: 'Ungünstig: Ohne Fragestellung weiß die Radiologie nicht, was untersucht werden soll.' }
    ] }
];
