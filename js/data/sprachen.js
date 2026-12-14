/* Mehrsprachig: wichtige Praxiswörter mit Übersetzung.
   Reihenfolge der Übersetzungen: tr, ar, uk, ru, pl.
   Hinweis: Die Übersetzungen sind sorgfältig erstellt, aber nicht von Muttersprachlerinnen geprüft – in der App so gekennzeichnet. */
window.MFA_SPRACHEN = {
  langs: [
    { id: 'tr', name: 'Türkçe', de: 'Türkisch', dir: 'ltr' },
    { id: 'ar', name: 'العربية', de: 'Arabisch', dir: 'rtl' },
    { id: 'uk', name: 'Українська', de: 'Ukrainisch', dir: 'ltr' },
    { id: 'ru', name: 'Русский', de: 'Russisch', dir: 'ltr' },
    { id: 'pl', name: 'Polski', de: 'Polnisch', dir: 'ltr' }
  ],
  groups: [
    { id: 'empfang', title: 'Am Empfang', words: [
      ['der Termin', 'randevu', 'موعد', 'запис на прийом', 'запись на приём', 'wizyta (termin)'],
      ['die Versichertenkarte', 'sağlık sigortası kartı', 'بطاقة التأمين الصحي', 'картка медичного страхування', 'карта медицинского страхования', 'karta ubezpieczenia zdrowotnego'],
      ['die Krankenkasse', 'sağlık sigortası kurumu', 'شركة التأمين الصحي', 'лікарняна каса', 'больничная касса', 'kasa chorych'],
      ['das Rezept', 'reçete', 'وصفة طبية', 'рецепт', 'рецепт', 'recepta'],
      ['die Überweisung', 'sevk belgesi', 'تحويل إلى طبيب مختص', 'направлення', 'направление', 'skierowanie'],
      ['die Krankschreibung', 'iş göremezlik raporu', 'شهادة مرضية', 'лікарняний', 'больничный лист', 'zwolnienie lekarskie'],
      ['das Wartezimmer', 'bekleme odası', 'غرفة الانتظار', 'зала очікування', 'комната ожидания', 'poczekalnia'],
      ['nüchtern', 'aç karnına', 'على معدة فارغة', 'натщесерце', 'натощак', 'na czczo'],
      ['der Notfall', 'acil durum', 'حالة طارئة', 'невідкладний випадок', 'экстренный случай', 'nagły wypadek']
    ] },
    { id: 'koerper', title: 'Der Körper', words: [
      ['der Kopf', 'baş', 'الرأس', 'голова', 'голова', 'głowa'],
      ['das Herz', 'kalp', 'القلب', 'серце', 'сердце', 'serce'],
      ['die Lunge', 'akciğer', 'الرئة', 'легені', 'лёгкие', 'płuca'],
      ['der Magen', 'mide', 'المعدة', 'шлунок', 'желудок', 'żołądek'],
      ['der Bauch', 'karın', 'البطن', 'живіт', 'живот', 'brzuch'],
      ['die Niere', 'böbrek', 'الكلية', 'нирка', 'почка', 'nerka'],
      ['die Leber', 'karaciğer', 'الكبد', 'печінка', 'печень', 'wątroba'],
      ['der Rücken', 'sırt', 'الظهر', 'спина', 'спина', 'plecy'],
      ['der Knochen', 'kemik', 'العظم', 'кістка', 'кость', 'kość'],
      ['das Blut', 'kan', 'الدم', 'кров', 'кровь', 'krew'],
      ['die Haut', 'deri', 'الجلد', 'шкіра', 'кожа', 'skóra']
    ] },
    { id: 'beschwerden', title: 'Beschwerden', words: [
      ['die Schmerzen', 'ağrı', 'ألم', 'біль', 'боль', 'ból'],
      ['das Fieber', 'ateş', 'حمى', 'гарячка, температура', 'жар, температура', 'gorączka'],
      ['der Husten', 'öksürük', 'سعال', 'кашель', 'кашель', 'kaszel'],
      ['die Übelkeit', 'mide bulantısı', 'غثيان', 'нудота', 'тошнота', 'nudności'],
      ['das Erbrechen', 'kusma', 'قيء', 'блювання', 'рвота', 'wymioty'],
      ['der Durchfall', 'ishal', 'إسهال', 'діарея', 'диарея', 'biegunka'],
      ['der Schwindel', 'baş dönmesi', 'دوخة', 'запаморочення', 'головокружение', 'zawroty głowy'],
      ['die Atemnot', 'nefes darlığı', 'ضيق التنفس', 'задишка', 'одышка', 'duszność'],
      ['die Allergie', 'alerji', 'حساسية', 'алергія', 'аллергия', 'alergia'],
      ['die Entzündung', 'iltihap', 'التهاب', 'запалення', 'воспаление', 'zapalenie'],
      ['der Bluthochdruck', 'yüksek tansiyon', 'ارتفاع ضغط الدم', 'високий тиск', 'высокое давление', 'nadciśnienie'],
      ['die Zuckerkrankheit', 'şeker hastalığı', 'مرض السكري', 'цукровий діабет', 'сахарный диабет', 'cukrzyca'],
      ['schwanger', 'hamile', 'حامل', 'вагітна', 'беременна', 'w ciąży'],
      ['der Knochenbruch', 'kemik kırığı', 'كسر في العظم', 'перелом', 'перелом', 'złamanie']
    ] },
    { id: 'behandlung', title: 'Untersuchung und Behandlung', words: [
      ['die Blutentnahme', 'kan alma', 'سحب الدم', 'забір крові', 'забор крови', 'pobranie krwi'],
      ['den Blutdruck messen', 'tansiyon ölçmek', 'قياس ضغط الدم', 'виміряти тиск', 'измерить давление', 'zmierzyć ciśnienie'],
      ['die Spritze', 'iğne', 'حقنة', 'укол', 'укол', 'zastrzyk'],
      ['die Impfung', 'aşı', 'تطعيم', 'щеплення', 'прививка', 'szczepienie'],
      ['die Tablette', 'hap', 'قرص دواء', 'таблетка', 'таблетка', 'tabletka'],
      ['der Verband', 'sargı', 'ضمادة', 'пов’язка', 'повязка', 'opatrunek'],
      ['die Wunde', 'yara', 'جرح', 'рана', 'рана', 'rana'],
      ['die Urinprobe', 'idrar örneği', 'عينة بول', 'зразок сечі', 'проба мочи', 'próbka moczu'],
      ['der Ultraschall', 'ultrason', 'الموجات فوق الصوتية', 'УЗД', 'УЗИ', 'USG']
    ] },
    { id: 'saetze', title: 'Sätze am Empfang', words: [
      ['Haben Sie Ihre Versichertenkarte dabei?', 'Sağlık sigortası kartınız yanınızda mı?', 'هل معك بطاقة التأمين الصحي؟', 'У вас є з собою картка медичного страхування?', 'У вас с собой карта медицинского страхования?', 'Czy ma Pan/Pani przy sobie kartę ubezpieczenia?'],
      ['Bitte nehmen Sie im Wartezimmer Platz.', 'Lütfen bekleme odasında oturun.', 'تفضل بالجلوس في غرفة الانتظار.', 'Будь ласка, зачекайте в залі очікування.', 'Пожалуйста, подождите в комнате ожидания.', 'Proszę usiąść w poczekalni.'],
      ['Haben Sie Schmerzen?', 'Ağrınız var mı?', 'هل تشعر بألم؟', 'У вас щось болить?', 'У вас что-нибудь болит?', 'Czy coś Pana/Panią boli?'],
      ['Sind Sie gegen etwas allergisch?', 'Herhangi bir şeye alerjiniz var mı?', 'هل لديك حساسية من أي شيء؟', 'У вас є алергія на щось?', 'У вас есть на что-нибудь аллергия?', 'Czy ma Pan/Pani na coś alergię?'],
      ['Bitte kommen Sie nüchtern.', 'Lütfen aç karnına gelin.', 'من فضلك تعال على معدة فارغة.', 'Будь ласка, приходьте натщесерце.', 'Пожалуйста, приходите натощак.', 'Proszę przyjść na czczo.'],
      ['Bitte machen Sie den Oberkörper frei.', 'Lütfen belden yukarısını açın.', 'من فضلك اخلع ملابسك العلوية.', 'Будь ласка, роздягніться до пояса.', 'Пожалуйста, разденьтесь до пояса.', 'Proszę rozebrać się do pasa.']
    ] }
  ]
};
