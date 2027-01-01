// İngilizce Ortak Sınav (Ünite 1-6) — Soru Bankası, Çalışma Kartları ve Konu Özetleri
window.EXAM_DATA = {
  UNITS: [
    { id: 'all', label: 'Tümü' },
    { id: 'u1', label: '📘 Ünite 1 (Be & İyelik)' },
    { id: 'u2', label: '📙 Ünite 2 (Çoğul, Sıfat, Emir)' },
    { id: 'u3', label: '📗 Ünite 3 (Present Simple)' },
    { id: 'u4', label: '📕 Ünite 4 (\'s, Edat, Sıklık)' },
    { id: 'u5', label: '📓 Ünite 5 (Can & Continuous)' },
    { id: 'u6', label: '📒 Ünite 6 (Zamir, -ing, Be/Do)' },
    { id: 'hard', label: '🔁 Zorlandıklarım' }
  ],

  QUESTIONS: [
    // ================= ÜNİTE 1 (24 Soru) =================
    {
      id: 'u1_01', unit: 'u1', topic: '1A • verb be',
      q: 'Where ___ their teacher? She is ___ the classroom.',
      opts: ['is / on', 'are / in', 'is / in', 'are / next'],
      ans: 2,
      exp: '"Their teacher" tekil olduğu için "is", sınıfın içinde demek için "in the classroom" kullanılır.'
    },
    {
      id: 'u1_02', unit: 'u1', topic: '1A-2A • a/an + be (-)',
      q: 'Tom is ___ honest man, but his brother ___.',
      opts: ['a / isn\'t', 'an / isn\'t', 'the / isn\'t', 'an / aren\'t'],
      ans: 1,
      exp: '"Honest" kelimesinde "h" okunmadığı (sesli başladığı) için "an honest man"; tekil özne "his brother" için olumsuz "isn\'t" gelir.'
    },
    {
      id: 'u1_03', unit: 'u1', topic: '1A • verb be (+)',
      q: 'We ___ from Córdoba, and my friend Carla ___ from Madrid.',
      opts: ['is / are', 'are / is', 'am / is', 'are / are'],
      ans: 1,
      exp: '"We" ile "are", tekil kişi "Carla" (she) ile "is" kullanılır.'
    },
    {
      id: 'u1_04', unit: 'u1', topic: '1A • subject pronouns',
      q: 'Sam and I are in Class 2. ___ students.',
      opts: ['They\'re', 'We\'re', 'Our', 'You\'re'],
      ans: 1,
      exp: '"Sam and I" = "We" (biz). Kısaltılmış olumlu hali "We\'re" (We are).'
    },
    {
      id: 'u1_05', unit: 'u1', topic: '1A • verb be (+)',
      q: 'Today ___ Wednesday and I ___ in Room 402.',
      opts: ['is / am', 'are / am', 'is / is', 'am / are'],
      ans: 0,
      exp: '"Today" (it) için "is", "I" öznesi için "am" kullanılır.'
    },
    {
      id: 'u1_06', unit: 'u1', topic: '1B • short answers',
      q: 'A: Is Mehmet a Turkish name?  B: Yes, ___.',
      opts: ['it\'s', 'it is', 'he is', 'it isn\'t'],
      ans: 1,
      exp: '⚠️ Sınav tuzağı! Olumlu kısa cevaplarda kısaltma yapılmaz: "Yes, it is." ("Yes, it\'s" YANLIŞTIR).'
    },
    {
      id: 'u1_07', unit: 'u1', topic: '1B • short answers',
      q: 'A: Are Eda and Ayça cashiers?  B: ___.',
      opts: ['Yes, they\'re.', 'No, their not.', 'No, they aren\'t.', 'Yes, we are.'],
      ans: 2,
      exp: 'Olumlu kısa cevapta "they\'re" kısaltması olmaz; "their" iyelik sıfatıdır. Doğru kısa cevap: "No, they aren\'t."'
    },
    {
      id: 'u1_08', unit: 'u1', topic: '1B • verb be (?)',
      q: 'A: ___ you Spanish, Maria?  B: No, I ___ not.',
      opts: ['Is / am', 'Are / \'m', 'Am / \'m', 'Do / am'],
      ans: 1,
      exp: 'Soru yaparken "be" özneden önce gelir: "Are you...?" Cevap: "No, I\'m not."'
    },
    {
      id: 'u1_09', unit: 'u1', topic: '1B • verb be (?)',
      q: 'A: ___?  B: No, his name is Richard.',
      opts: ['What\'s his name', 'Who is he', 'Is his name George', 'How is he'],
      ans: 2,
      exp: 'Cevap "No, ..." ile başladığı için soru Yes/No sorusu olmalıdır: "Is his name George?"'
    },
    {
      id: 'u1_10', unit: 'u1', topic: '1B • verb be (?)',
      q: 'A: ___?  B: They are at the theatre.',
      opts: ['Where is he', 'Where are Brian and Jane', 'Who are they', 'Where is Suzan'],
      ans: 1,
      exp: 'Cevapta "They are" (çoğul) ve yer ("at the theatre") var; bu yüzden "Where are Brian and Jane?" sorulmalıdır.'
    },
    {
      id: 'u1_11', unit: 'u1', topic: '1B • verb be (-)',
      q: 'Tijuana ___ near Mexico City. It ___ in the north.',
      opts: ['aren\'t / is', 'isn\'t / is', 'isn\'t / are', 'not / is'],
      ans: 1,
      exp: 'Şehir adı tekil (it) olduğu için olumsuzda "isn\'t", olumluda "is" gelir.'
    },
    {
      id: 'u1_12', unit: 'u1', topic: '1C • possessive adjectives',
      q: 'What\'s ___ job? ___ is a teacher.',
      opts: ['her / She', 'his / She', 'she / She', 'hers / He'],
      ans: 0,
      exp: 'İsimden ("job") önce iyelik sıfatı "her", fiilden ("is") önce özne zamiri "She" gelir (cinsiyet uyumu!).'
    },
    {
      id: 'u1_13', unit: 'u1', topic: '1C • possessive adjectives',
      q: 'She\'s a new student. ___ name is İpek.',
      opts: ['She', 'His', 'Her', 'Hers'],
      ans: 2,
      exp: '"Name" isim olduğu için önüne kadınlar için iyelik sıfatı "Her" gelir.'
    },
    {
      id: 'u1_14', unit: 'u1', topic: '1C • its vs it\'s',
      q: 'London is famous for ___ red buses.',
      opts: ['it\'s', 'its', 'their', 'his'],
      ans: 1,
      exp: '⚠️ Klasik tuzak! "its" = onun (iyelik), "it\'s" = it is. Londra tekil yer olduğu için "its red buses".'
    },
    {
      id: 'u1_15', unit: 'u1', topic: '1C • its vs it\'s',
      q: '___ a language school. ___ name is English House.',
      opts: ['Its / It\'s', 'It\'s / Its', 'It\'s / It\'s', 'Its / Its'],
      ans: 1,
      exp: 'İlk boşluk "It is" (It\'s a language school), ikinci boşluk iyelik "Its name" (Onun adı).'
    },
    {
      id: 'u1_16', unit: 'u1', topic: '1C • possessive adjectives',
      q: 'The students are from Italy. ___ names are Susanna and Tito.',
      opts: ['They', 'They\'re', 'Their', 'Our'],
      ans: 2,
      exp: '"The students" (onlar) -> iyelik sıfatı "Their" (onların isimleri).'
    },
    {
      id: 'u1_17', unit: 'u1', topic: '1C • possessive adjectives',
      q: 'We\'re in Class 2. ___ teacher is Richard.',
      opts: ['We', 'Ours', 'Our', 'Us'],
      ans: 2,
      exp: 'İyelik sıfatları çoğul -s almaz ("ours teacher" YANLIŞ). Doğrusu: "Our teacher".'
    },
    {
      id: 'u1_18', unit: 'u1', topic: '1C • possessive adjectives',
      q: 'What ___ email address?',
      opts: ['are yours', 'you are', 'is your', 'your is'],
      ans: 2,
      exp: '"email address" tekil olduğu için soru sırası: "What is your email address?"'
    },
    {
      id: 'u1_19', unit: 'u1', topic: 'Ünite 1 • Countries',
      q: 'I am from ___.',
      opts: ['Italian', 'Polish', 'Denmark', 'Dutch'],
      ans: 2,
      exp: '"from" edatından sonra ÜLKE gelir. Denmark = ülke; Italian, Polish, Dutch = milliyet.'
    },
    {
      id: 'u1_20', unit: 'u1', topic: 'Ünite 1 • Nationalities',
      q: 'I am ___.',
      opts: ['Ireland', 'Hungary', 'Dutch', 'Russia'],
      ans: 2,
      exp: '"from" yoksa doğrudan MİLLİYET (sıfat) gelir: "I am Dutch." (Diğerleri ülke adıdır).'
    },
    {
      id: 'u1_21', unit: 'u1', topic: 'Ünite 1 • Spelling',
      q: 'A: How do you ___ your name?  B: It is C-A-R-O-L.',
      opts: ['say', 'ask', 'tell', 'spell'],
      ans: 3,
      exp: 'Harf harf kodlama sorusu: "How do you spell your name?"'
    },
    {
      id: 'u1_22', unit: 'u1', topic: 'Ünite 1 • Jobs',
      q: 'A: ___?  B: I am an engineer.',
      opts: ['Where are you from', 'What is your nationality', 'What is your occupation', 'Where do you live'],
      ans: 2,
      exp: '"occupation" = job (meslek). "I am an engineer" cevabının sorusu "What is your occupation?"'
    },
    {
      id: 'u1_23', unit: 'u1', topic: 'Ünite 1 • Greetings',
      q: 'A: What ___?  B: My name is Jane.  A: ___ you, Jane.',
      opts: ['your name is / Nice meet', 'is your name / Nice to meet', 'are your name / Glad to meet', 'is your name / Nice meeting'],
      ans: 1,
      exp: 'Tanışma kalıbı: "What is your name?" ve "Nice to meet you."'
    },
    {
      id: 'u1_24', unit: 'u1', topic: 'Ünite 1 • Personal Info',
      q: '___ is your ___ name? — It\'s Garcia.',
      opts: ['What / last', 'Why / that', 'Where / first', 'When / so'],
      ans: 0,
      exp: 'Soyadı sormak için: "What is your last name?" (veya surname).'
    },

    // ================= ÜNİTE 2 (24 Soru) =================
    {
      id: 'u2_01', unit: 'u2', topic: '2A • a / an',
      q: 'It\'s raining. Take ___ umbrella with you.',
      opts: ['a', 'an', 'the', '—'],
      ans: 1,
      exp: '"umbrella" sesli harf ve sesli okunuşla (/ʌ/) başladığı için "an umbrella" olur.'
    },
    {
      id: 'u2_02', unit: 'u2', topic: '2A • a / an (/juː/)',
      q: 'My sister studies at ___ university in Ankara.',
      opts: ['an', 'a', 'some', 'these'],
      ans: 1,
      exp: '⚠️ Sınav tuzağı! "university" ve "euro" kelimeleri /juː/ (ünsüz y sesi) ile okunduğu için "a university" olur!'
    },
    {
      id: 'u2_03', unit: 'u2', topic: '2A • a / an',
      q: 'Please show me ___ identity card at the door.',
      opts: ['a', 'an', 'these', 'those'],
      ans: 1,
      exp: '"identity" sesli okunuşla başladığı için "an identity card" kullanılır.'
    },
    {
      id: 'u2_04', unit: 'u2', topic: '2A • plurals',
      q: 'They\'re ___.',
      opts: ['a books', 'watchs', 'watches', 'a watch'],
      ans: 2,
      exp: 'Çoğul isimlerle "a/an" kullanılmaz. "-ch, -sh, -s, -x" ile bitenlere "-es" gelir: "watches".'
    },
    {
      id: 'u2_05', unit: 'u2', topic: '2A • plurals (-ies)',
      q: 'Spain and Brazil are big ___.',
      opts: ['countrys', 'countries', 'country', 'a country'],
      ans: 1,
      exp: 'Ünsüz + y ile biten isimlerde y düşer, "-ies" gelir: "country -> countries".'
    },
    {
      id: 'u2_06', unit: 'u2', topic: '2A • irregular plurals',
      q: 'Where are the ___? They are in the garden.',
      opts: ['childs', 'childrens', 'children', 'child'],
      ans: 2,
      exp: 'Düzensiz çoğul: "a child -> children" ("childs" veya "childrens" OLMAZ).'
    },
    {
      id: 'u2_07', unit: 'u2', topic: '2A • irregular plurals',
      q: 'There are ten ___ in the room.',
      opts: ['person', 'persons', 'peoples', 'people'],
      ans: 3,
      exp: '"a person" kelimesinin düzensiz çoğulu "people"dır.'
    },
    {
      id: 'u2_08', unit: 'u2', topic: '2A • two-word nouns',
      q: 'I have two ___ in my wallet.',
      opts: ['credits cards', 'credit cards', 'credit card', 'credits card'],
      ans: 1,
      exp: 'İki kelimelik isim tamlamalarında çoğul "-s" sadece İKİNCİ kelimeye gelir: "credit cards".'
    },
    {
      id: 'u2_09', unit: 'u2', topic: '2A • always plural',
      q: 'Where are my ___? They are on the table.',
      opts: ['briefcase', 'credit card', 'glasses', 'purse'],
      ans: 2,
      exp: '"Where ARE my ___?" çoğul fiil aldığı için çoğul bir isim gerekir: "glasses" (gözlük).'
    },
    {
      id: 'u2_10', unit: 'u2', topic: '2B • adjectives',
      q: 'My uncle has ___.',
      opts: ['a house very big', 'a very big house', 'very big a house', 'a very bigs house'],
      ans: 1,
      exp: 'Sıfat isimden önce gelir ve "very" sıfatın önüne konur: "a very big house".'
    },
    {
      id: 'u2_11', unit: 'u2', topic: '2B • adjectives + a/an',
      q: 'It\'s ___.',
      opts: ['a watch expensive', 'a expensive watch', 'an expensive watch', 'expensive a watch'],
      ans: 2,
      exp: 'Sıfat ("expensive") isimden önce ve sesli başladığı için "an expensive watch" olur.'
    },
    {
      id: 'u2_12', unit: 'u2', topic: '2B • adjectives (no -s)',
      q: 'These questions are very ___.',
      opts: ['difficults', 'difficult', 'a difficult', 'difficulty'],
      ans: 1,
      exp: 'İngilizcede sıfatlar çoğul olsa bile ASLA "-s" almaz: "very difficult".'
    },
    {
      id: 'u2_13', unit: 'u2', topic: '2B • adjectives word order',
      q: '___ Spanish?',
      opts: ['Is Spanish your girlfriend', 'Is your girlfriend', 'Your girlfriend is', 'Are your girlfriend'],
      ans: 1,
      exp: 'Soru sırası: be + özne + sıfat -> "Is your girlfriend Spanish?"'
    },
    {
      id: 'u2_14', unit: 'u2', topic: '2B • vocab adjectives',
      q: 'This T-shirt is $2. It is really ___.',
      opts: ['expensive', 'cheap', 'delicious', 'crowded'],
      ans: 1,
      exp: '2 dolarlık bir tişört ucuzdur: "cheap" (ucuz).'
    },
    {
      id: 'u2_15', unit: 'u2', topic: '2B • vocab adjectives',
      q: 'The opposite of "big" is ___.',
      opts: ['low', 'small', 'old', 'tall'],
      ans: 1,
      exp: '"big" (büyük) sıfatının zıt anlamlısı "small" (küçük) kelimesidir.'
    },
    {
      id: 'u2_16', unit: 'u2', topic: '2B • vocab adjectives',
      q: 'The people in Turkey are ___. They always talk to you and help you.',
      opts: ['crowded', 'friendly', 'cheap', 'boring'],
      ans: 1,
      exp: 'İnsanlarla konuşan, sıcakkanlı = "friendly" (dost canlısı).'
    },
    {
      id: 'u2_17', unit: 'u2', topic: '2C • imperatives (+)',
      q: 'It\'s a dangerous street. ___ careful!',
      opts: ['Are', 'Be', 'You be', 'To be'],
      ans: 1,
      exp: 'Emir cümlesinde özne ("you") olmaz ve sıfatla "Be + sıfat" kullanılır: "Be careful!"'
    },
    {
      id: 'u2_18', unit: 'u2', topic: '2C • imperatives (-)',
      q: 'This is an English class. Please ___ Spanish.',
      opts: ['not speak', 'no speak', 'don\'t speak', 'aren\'t speak'],
      ans: 2,
      exp: 'Olumsuz emir cümlesi "Don\'t + fiil (yalın)" ile kurulur: "Don\'t speak Spanish."'
    },
    {
      id: 'u2_19', unit: 'u2', topic: '2C • imperatives (-)',
      q: 'A: I\'m very sorry!  B: ___. It isn\'t a problem.',
      opts: ['Don\'t worry', 'Not worry', 'Worry not', 'Isn\'t worry'],
      ans: 0,
      exp: '"Merak etme / Endişelenme" kalıbı: "Don\'t worry."'
    },
    {
      id: 'u2_20', unit: 'u2', topic: '2C • Let\'s / Let\'s not',
      q: '___ a taxi. They\'re very expensive. The bus is fine.',
      opts: ['Let\'s take', 'Let\'s not take', 'Don\'t let\'s', 'Let\'s to take'],
      ans: 1,
      exp: 'Olumsuz öneri "Let\'s not + fiil (yalın)" ile yapılır: "Let\'s not take a taxi."'
    },
    {
      id: 'u2_21', unit: 'u2', topic: '2C • Let\'s',
      q: 'Come on, it\'s very late. ___ home!',
      opts: ['Let\'s going', 'Let\'s to go', 'Let\'s go', 'Let go'],
      ans: 2,
      exp: 'Öneri kalıbı: "Let\'s + yalın fiil" ("Let\'s go home!").'
    },
    {
      id: 'u2_22', unit: 'u2', topic: 'Ünite 2 • this/that/these/those',
      q: 'Can I see ___ umbrellas over there, please?',
      opts: ['those', 'these', 'that', 'this'],
      ans: 0,
      exp: '"umbrellas" çoğul ve "over there" (uzakta) olduğu için "those" kullanılır.'
    },
    {
      id: 'u2_23', unit: 'u2', topic: 'Ünite 2 • this/that/these/those',
      q: 'How much are ___ bags here?',
      opts: ['this', 'these', 'that', 'it'],
      ans: 1,
      exp: '"bags" çoğul ve "here" (yakında) olduğu için "these" kullanılır.'
    },
    {
      id: 'u2_24', unit: 'u2', topic: 'Ünite 2 • Ages & Family',
      q: 'How old ___ ___ brother?',
      opts: ['is / your', 'are / your', 'do / you', 'are / you'],
      ans: 0,
      exp: '"your brother" tekil (he) olduğu için "How old is your brother?" sorulur.'
    },

    // ================= ÜNİTE 3 (24 Soru) =================
    {
      id: 'u3_01', unit: 'u3', topic: '3A • Present Simple (+)',
      q: 'My father and my mother ___ for a walk in the morning.',
      opts: ['goes', 'go', 'going', 'visits'],
      ans: 1,
      exp: '"My father and my mother" çoğul (they) olduğu için fiil -s almaz: "go for a walk".'
    },
    {
      id: 'u3_02', unit: 'u3', topic: '3A • Present Simple (+)',
      q: 'Julia ___ three children.',
      opts: ['have', 'haves', 'has', 'is have'],
      ans: 2,
      exp: '⚠️ Düzensiz 3. tekil şahıs! "have" -> "he/she/it has" ("haves" YANLIŞTIR).'
    },
    {
      id: 'u3_03', unit: 'u3', topic: '3A • Present Simple (+)',
      q: 'My sister ___ French at university.',
      opts: ['study', 'studys', 'studies', 'studying'],
      ans: 2,
      exp: 'Ünsüz + y ile biten fiillerde he/she/it ile y düşer "-ies" gelir: "studies".'
    },
    {
      id: 'u3_04', unit: 'u3', topic: '3A • Present Simple (+)',
      q: 'The supermarket ___ at 5:30 every day.',
      opts: ['close', 'closes', 'closing', 'to close'],
      ans: 1,
      exp: '"The supermarket" tekil (it) olduğu için Present Simple\'da "-s" alır: "closes".'
    },
    {
      id: 'u3_05', unit: 'u3', topic: '3A • Present Simple (+)',
      q: 'My husband ___ housework every evening.',
      opts: ['do', 'dos', 'does', 'is do'],
      ans: 2,
      exp: '"do" fiili he/she/it ile "-es" alır: "does" ("does housework").'
    },
    {
      id: 'u3_06', unit: 'u3', topic: '3A • Present Simple (-)',
      q: 'Pedro ___ in an office. He works in a hospital.',
      opts: ['don\'t work', 'doesn\'t works', 'doesn\'t work', 'isn\'t work'],
      ans: 2,
      exp: '⚠️ Çok sık çıkan tuzak! "doesn\'t" geldikten sonra fiil YALIN kalır (-s düşer): "doesn\'t work".'
    },
    {
      id: 'u3_07', unit: 'u3', topic: '3A • Present Simple (-)',
      q: 'We ___ milk products.',
      opts: ['not like', 'no like', 'don\'t like', 'doesn\'t like'],
      ans: 2,
      exp: '"We" öznesi ile Present Simple olumsuz "don\'t + V1" şeklinde kurulur: "don\'t like".'
    },
    {
      id: 'u3_08', unit: 'u3', topic: '3A • Present Simple (-)',
      q: 'My dad ___ cold weather.',
      opts: ['don\'t like', 'doesn\'t like', 'doesn\'t likes', 'isn\'t like'],
      ans: 1,
      exp: '"My dad" (he) -> "doesn\'t" + yalın fiil ("like").'
    },
    {
      id: 'u3_09', unit: 'u3', topic: '3A • Present Simple (+)',
      q: 'Sarah and Jordan ___ butter for breakfast.',
      opts: ['eat', 'eats', 'eating', 'is eat'],
      ans: 0,
      exp: '"Sarah and Jordan" çoğul (they) olduğu için fiil yalın kalır: "eat".'
    },
    {
      id: 'u3_10', unit: 'u3', topic: '3A • Present Simple (+)',
      q: 'We ___ dinner at nine o\'clock in the evening.',
      opts: ['drink', 'play', 'drive', 'have'],
      ans: 3,
      exp: 'Öğünlerle "have" kullanılır: "have breakfast / lunch / dinner".'
    },
    {
      id: 'u3_11', unit: 'u3', topic: '3B • Present Simple (?)',
      q: '___ your husband cook?',
      opts: ['Do', 'Does', 'Is', 'Are'],
      ans: 1,
      exp: '"your husband" tekil (he) ve ana fiil "cook" olduğu için soru "Does" ile başlar.'
    },
    {
      id: 'u3_12', unit: 'u3', topic: '3B • Present Simple (?)',
      q: '___ the students in this class speak good English?',
      opts: ['Does', 'Are', 'Do', 'Is'],
      ans: 2,
      exp: '"the students" çoğul (they) ve fiil "speak" olduğu için "Do" kullanılır.'
    },
    {
      id: 'u3_13', unit: 'u3', topic: '3B • Present Simple (?)',
      q: '___ it rain a lot in your country?',
      opts: ['Do', 'Is', 'Does', 'Are'],
      ans: 2,
      exp: '"it" öznesi ve "rain" fiili ile Present Simple sorusu: "Does it rain...?"'
    },
    {
      id: 'u3_14', unit: 'u3', topic: '3B • short answers',
      q: 'A: Do you buy books in a market?  B: ___.',
      opts: ['Yes, I\'m', 'No, he isn\'t', 'Yes, I do', 'Yes, we are'],
      ans: 2,
      exp: '"Do you...?" sorusuna "Yes, I do." / "No, I don\'t." diye cevap verilir.'
    },
    {
      id: 'u3_15', unit: 'u3', topic: '3B • short answers',
      q: 'A: Does Angela like her job?  B: Yes, ___.',
      opts: ['she likes', 'she does', 'she is', 'she do'],
      ans: 1,
      exp: '"Does she...?" sorusunun kısa cevabı: "Yes, she does."'
    },
    {
      id: 'u3_16', unit: 'u3', topic: '3C • word order (QuASI)',
      q: 'Where ___ your brother ___?',
      opts: ['does / works', 'do / work', 'does / work', 'is / work'],
      ans: 2,
      exp: 'QuASI kuralı: Question (Where) + Auxiliary (does) + Subject (your brother) + Infinitive (work).'
    },
    {
      id: 'u3_17', unit: 'u3', topic: '3C • question words',
      q: 'A: ___ do you buy books?  B: On the internet.',
      opts: ['When', 'How', 'Where', 'What time'],
      ans: 2,
      exp: 'Cevap yer ("On the internet") belirttiği için soru kelimesi "Where" (Nerede) olur.'
    },
    {
      id: 'u3_18', unit: 'u3', topic: '3C • question words',
      q: 'A: ___ do they study at school?  B: They study English.',
      opts: ['What', 'How', 'Where', 'When'],
      ans: 0,
      exp: 'Cevap "English" (ne çalıştıkları) olduğu için "What" sorulur.'
    },
    {
      id: 'u3_19', unit: 'u3', topic: '3C • question words',
      q: 'A: ___ do you contact your friends?  B: I use my phone.',
      opts: ['Where', 'How', 'When', 'Who'],
      ans: 1,
      exp: 'Yöntem ("telefon kullanarak") sorduğu için "How" (Nasıl) kullanılır.'
    },
    {
      id: 'u3_20', unit: 'u3', topic: '3C • word order (QuASI)',
      q: 'How many children ___ you ___?',
      opts: ['are / have', 'do / have', 'does / have', 'do / has'],
      ans: 1,
      exp: '"you" ile yardımcı fiil "do" ve yalın fiil "have": "How many children do you have?"'
    },
    {
      id: 'u3_21', unit: 'u3', topic: 'Ünite 3 • Offers & Polite Phrases',
      q: 'A: Would you like tea?  B: Yes, ___.',
      opts: ['I do', 'thank you', 'please', 'thank'],
      ans: 2,
      exp: 'İkramı kabul ederken "Yes, please." (reddederken "No, thanks.") denir.'
    },
    {
      id: 'u3_22', unit: 'u3', topic: 'Ünite 3 • Polite Phrases',
      q: 'A: Thank you very much!  B: ___.',
      opts: ['You welcome', 'Welcome you', 'You\'re welcome', 'Please'],
      ans: 2,
      exp: '"Teşekkürler" cevabı "You\'re welcome." (Rica ederim) kalıbıdır.'
    },
    {
      id: 'u3_23', unit: 'u3', topic: 'Ünite 3 • Conjunctions',
      q: 'I eat a lot of fish, ___ I don\'t eat meat.',
      opts: ['and', 'but', 'is', 'because'],
      ans: 1,
      exp: 'İki zıt durum (balık yerim AMA et yemem) "but" ile bağlanır.'
    },
    {
      id: 'u3_24', unit: 'u3', topic: 'Ünite 3 • Home & Drinks',
      q: 'A: Sugar?  B: Yes, please. ___.',
      opts: ['One just', 'Just one', 'Just sugar', 'One sugar just'],
      ans: 1,
      exp: 'Ünite 3 / Örnek sınav kalıbı: "Just one." (Sadece bir tane).'
    },

    // ================= ÜNİTE 4 (24 Soru) =================
    {
      id: 'u4_01', unit: 'u4', topic: '4A • possessive \'s',
      q: 'Today is ___.',
      opts: ['my birthday\'s mother', 'my mother\'s birthday', 'the birthday of my mother\'s', 'my mothers birthday'],
      ans: 1,
      exp: 'Kişilerde iyelik: Kişi + \'s + şey -> "my mother\'s birthday" (annemin doğum günü).'
    },
    {
      id: 'u4_02', unit: 'u4', topic: '4A • plural possessive s\'',
      q: 'That is ___ house. (both mother and father)',
      opts: ['her parent\'s', 'her parents\'', 'her parents\'s', 'the house of parents'],
      ans: 1,
      exp: '⚠️ Sınav tuzağı! Düzenli çoğul isimlerde (-s ile biten) kesme işareti S\'DEN SONRA konur: "her parents\' house".'
    },
    {
      id: 'u4_03', unit: 'u4', topic: '4A • irregular plural \'s',
      q: 'Those are the ___ toys.',
      opts: ['childrens\'', 'children\'s', 'childrens', 'children'],
      ans: 1,
      exp: '"children" düzensiz çoğul olduğu için (sonunda -s yok) normal "\'s" alır: "children\'s toys".'
    },
    {
      id: 'u4_04', unit: 'u4', topic: '4A • things (of)',
      q: 'I\'m very tired when I go home at ___.',
      opts: ['the day\'s end', 'the end of the day', 'day\'s end', 'the end\'s day'],
      ans: 1,
      exp: 'Cansız varlıklarda/zamanlarda "\'s" yerine "of" kullanılır: "the end of the day", "the door of the classroom".'
    },
    {
      id: 'u4_05', unit: 'u4', topic: '4A • Whose vs Who\'s',
      q: '___ book is this? — It\'s Maria\'s.',
      opts: ['Who\'s', 'Whose', 'Who', 'Which'],
      ans: 1,
      exp: '⚠️ Büyük tuzak! Sahiplik ("Kimin kitabı?") = "Whose". "Who\'s" = Who is (Kimdir?).'
    },
    {
      id: 'u4_06', unit: 'u4', topic: '4A • Whose vs Who\'s',
      q: '___ the man with dark hair? — He\'s my uncle.',
      opts: ['Whose', 'Who\'s', 'Who are', 'What\'s'],
      ans: 1,
      exp: '"O koyu saçlı adam KİM?" -> "Who is" = "Who\'s the man with dark hair?"'
    },
    {
      id: 'u4_07', unit: 'u4', topic: '4A • Whose vs Who\'s',
      q: '___ your favourite singer?',
      opts: ['Whose', 'Who\'s', 'Who do', 'Which'],
      ans: 1,
      exp: '"En sevdiğin şarkıcı KİMDİR?" -> "Who\'s" (Who is).'
    },
    {
      id: 'u4_08', unit: 'u4', topic: '4A • Whose vs Who\'s',
      q: '___ phone is that on the desk?',
      opts: ['Who\'s', 'Whose', 'Who', 'Whom'],
      ans: 1,
      exp: '"Kimin telefonu?" -> "Whose phone is that?"'
    },
    {
      id: 'u4_09', unit: 'u4', topic: '4B • prepositions of time',
      q: 'I usually watch TV ___ the evening.',
      opts: ['on', 'at', 'in', 'to'],
      ans: 2,
      exp: 'Günün bölümleriyle "in" kullanılır: "in the morning / in the afternoon / in the evening" (istisna: at night!).'
    },
    {
      id: 'u4_10', unit: 'u4', topic: '4B • prepositions of time',
      q: 'Her birthday is ___ 22nd September.',
      opts: ['in', 'at', 'on', 'to'],
      ans: 2,
      exp: 'Günler ve tam tarihlerle HER ZAMAN "on" kullanılır: "on Monday", "on 22nd September".'
    },
    {
      id: 'u4_11', unit: 'u4', topic: '4B • prepositions of time',
      q: 'We always go to the beach ___ the summer.',
      opts: ['on', 'at', 'in', 'for'],
      ans: 2,
      exp: 'Mevsimler, aylar ve yıllarla "in" kullanılır: "in the summer", "in January", "in 2027".'
    },
    {
      id: 'u4_12', unit: 'u4', topic: '4B • prepositions of time',
      q: 'I get up ___ 7:30 and I don\'t work ___ night.',
      opts: ['in / at', 'at / at', 'on / in', 'at / in'],
      ans: 1,
      exp: 'Saatlerle ve "night" ile "at" kullanılır: "at 7:30", "at night".'
    },
    {
      id: 'u4_13', unit: 'u4', topic: '4B • prepositions of time',
      q: 'We have English class ___ Wednesday afternoon.',
      opts: ['in', 'at', 'on', 'to'],
      ans: 2,
      exp: '⚠️ Tuzak! "the afternoon" tek başına "in" alır ama önünde GÜN varsa "on" olur: "on Wednesday afternoon".'
    },
    {
      id: 'u4_14', unit: 'u4', topic: '4B • prepositions of time',
      q: 'What do you usually do ___ the weekend?',
      opts: ['in', 'at', 'to', 'for'],
      ans: 1,
      exp: 'English File 4B kuralı: "at the weekend", "at Christmas", "at lunchtime".'
    },
    {
      id: 'u4_15', unit: 'u4', topic: '4B • prepositions of place',
      q: 'Sorry, John isn\'t here. He\'s ___ work.',
      opts: ['in', 'to', 'at', 'on'],
      ans: 2,
      exp: 'Sabit kalıp: "at work", "at home", "at school", "at university".'
    },
    {
      id: 'u4_16', unit: 'u4', topic: '4B • prepositions of place',
      q: 'My father is a doctor. He works ___ a hospital.',
      opts: ['at', 'to', 'in', 'on'],
      ans: 2,
      exp: 'Bina/kapalı alanlarda çalışma: "in an office", "in a factory", "in a hospital", "in a flat".'
    },
    {
      id: 'u4_17', unit: 'u4', topic: '4B • movement (to)',
      q: 'I go ___ the gym on Tuesdays and Thursdays.',
      opts: ['at', 'in', 'to', 'on'],
      ans: 2,
      exp: 'Hareket/yönelme fiilleriyle ("go") "to" kullanılır: "go to the gym", "go to work".'
    },
    {
      id: 'u4_18', unit: 'u4', topic: '4B • go home (NO to!)',
      q: 'It\'s 11 o\'clock. Let\'s go ___.',
      opts: ['to home', 'at home', 'home', 'in home'],
      ans: 2,
      exp: '⚠️ Klasik sınav tuzağı! "home" kelimesinden önce ASLA "to" kullanılmaz: "go home" (NOT go to home!).'
    },
    {
      id: 'u4_19', unit: 'u4', topic: '4C • adverbs of frequency',
      q: 'I ___ to work in the morning.',
      opts: ['walk always', 'always walk', 'am always walk', 'always walks'],
      ans: 1,
      exp: 'Sıklık zarfları (always, usually, often, never) ANA FİİLDEN ÖNCE gelir: "I always walk."'
    },
    {
      id: 'u4_20', unit: 'u4', topic: '4C • adverbs with be',
      q: 'My girlfriend ___ stressed.',
      opts: ['never is', 'is never', 'isn\'t never', 'doesn\'t never'],
      ans: 1,
      exp: '⚠️ İki kural birden! Sıklık zarfı "be" fiilinden SONRA gelir ve "never" ile olumlu fiil kullanılır: "is never".'
    },
    {
      id: 'u4_21', unit: 'u4', topic: '4C • hardly ever',
      q: 'We ___ fast food.',
      opts: ['don\'t hardly ever eat', 'hardly ever eat', 'eat hardly ever', 'aren\'t hardly ever eat'],
      ans: 1,
      exp: '"hardly ever" (neredeyse hiç) olumsuz anlamlıdır, olumlu fiille ve fiilden önce kullanılır: "hardly ever eat".'
    },
    {
      id: 'u4_22', unit: 'u4', topic: '4C • negative + frequency',
      q: 'My parents ___ out at night.',
      opts: ['often don\'t go', 'don\'t go often', 'don\'t often go', 'aren\'t often go'],
      ans: 2,
      exp: 'Olumsuz cümlede sıklık zarfı "don\'t / doesn\'t" ile ana fiilin ARASINA girer: "don\'t often go".'
    },
    {
      id: 'u4_23', unit: 'u4', topic: '4C • expressions of frequency',
      q: 'I have English classes ___.',
      opts: ['twice a week', 'two times week', 'a week twice', 'every weeks'],
      ans: 0,
      exp: 'Sıklık ifadeleri ("every day", "twice a week", "once a month") cümlenin sonuna gelir.'
    },
    {
      id: 'u4_24', unit: 'u4', topic: 'Ünite 4 • Technology verbs',
      q: 'I often ___ music and ___ photos on my cell phone.',
      opts: ['hear / send', 'listen to / post', 'watch / read', 'listen / play'],
      ans: 1,
      exp: 'Ünite 4 fiil kalıpları: "listen to music" ("to" unutulmaz!) ve "post photos".'
    },

    // ================= ÜNİTE 5 (24 Soru) =================
    {
      id: 'u5_01', unit: 'u5', topic: '5A • can / can\'t',
      q: 'My girlfriend ___ French, but she can\'t speak Spanish.',
      opts: ['cans speak', 'can to speak', 'can speak', 'can speaking'],
      ans: 2,
      exp: '"can" tüm öznelerde aynıdır (-s almaz) ve sonrasında "to" olmadan yalın fiil gelir: "can speak".'
    },
    {
      id: 'u5_02', unit: 'u5', topic: '5A • can (request)',
      q: '___ you ___ me? This box is very heavy.',
      opts: ['Can / to help', 'Can / help', 'Do / can help', 'Are / help'],
      ans: 1,
      exp: 'Rica sorusu: "Can + özne + yalın fiil?" -> "Can you help me?"'
    },
    {
      id: 'u5_03', unit: 'u5', topic: '5A • can\'t (permission)',
      q: 'It says "No parking". We ___ here.',
      opts: ['can park', 'can\'t park', 'don\'t can park', 'can\'t to park'],
      ans: 1,
      exp: 'Yasak / izin yok anlamında "can\'t + V1": "We can\'t park here."'
    },
    {
      id: 'u5_04', unit: 'u5', topic: '5A • can\'t (ability)',
      q: 'Andy doesn\'t want to go to the beach because he ___.',
      opts: ['can\'t swims', 'can\'t swim', 'doesn\'t can swim', 'isn\'t swim'],
      ans: 1,
      exp: 'Yetenek eksikliği: "can\'t + yalın fiil" -> "he can\'t swim".'
    },
    {
      id: 'u5_05', unit: 'u5', topic: '5A • can (permission ?)',
      q: '___ I ___ the window? It\'s cold in here.',
      opts: ['Can / close', 'Do / close', 'Can / closing', 'Am / close'],
      ans: 0,
      exp: 'İzin isteme sorusu: "Can I close the window?"'
    },
    {
      id: 'u5_06', unit: 'u5', topic: '5A • can short answer',
      q: 'A: Can your brother ski?  B: No, ___.',
      opts: ['he doesn\'t', 'he isn\'t', 'he can\'t', 'he not can'],
      ans: 2,
      exp: '"Can...?" sorusuna "Yes, he can." / "No, he can\'t." diye cevap verilir.'
    },
    {
      id: 'u5_07', unit: 'u5', topic: '5B • Present Continuous (+)',
      q: 'Oh no! The baby ___.',
      opts: ['cries', 'is crying', 'crying', 'are crying'],
      ans: 1,
      exp: 'Şu an olan olay: "am/is/are + V-ing". "The baby" (tekil) -> "is crying".'
    },
    {
      id: 'u5_08', unit: 'u5', topic: '5B • Present Continuous (+)',
      q: 'They ___ a party next door right now.',
      opts: ['have', 'are haveing', 'are having', 'is having'],
      ans: 2,
      exp: '"e" ile biten fiillerde "-ing" eklenirken "e" düşer: "have -> having". "They are having".'
    },
    {
      id: 'u5_09', unit: 'u5', topic: '5B • Present Continuous (spelling)',
      q: 'Look! She ___ in the pool.',
      opts: ['is swiming', 'is swimming', 'swims', 'swimming'],
      ans: 1,
      exp: 'Tek sesli + tek ünsüzle biten kısa fiillerde son harf çift yazılır: "swim -> swimming", "shop -> shopping".'
    },
    {
      id: 'u5_10', unit: 'u5', topic: '5B • Present Continuous (?)',
      q: 'A: What ___ you ___ at the moment?  B: I\'m reading a good book.',
      opts: ['do / do', 'are / doing', 'is / doing', 'are / do'],
      ans: 1,
      exp: '"at the moment" (şu sıralar/şu an) Present Continuous ister: "What are you doing?"'
    },
    {
      id: 'u5_11', unit: 'u5', topic: '5B • Present Continuous (temporary)',
      q: 'I ___ at home this week because my daughter isn\'t well.',
      opts: ['work', 'am working', 'works', 'working'],
      ans: 1,
      exp: '"this week / today / this month" geçici durum bildirir -> Present Continuous: "am working".'
    },
    {
      id: 'u5_12', unit: 'u5', topic: '5B • Present Continuous (-)',
      q: 'She works in a café, but she ___ it much.',
      opts: ['doesn\'t enjoying', 'isn\'t enjoying', 'not enjoying', 'aren\'t enjoying'],
      ans: 1,
      exp: 'Present Continuous olumsuz: "isn\'t / aren\'t + V-ing" -> "she isn\'t enjoying".'
    },
    {
      id: 'u5_13', unit: 'u5', topic: '5B • Present Continuous (?)',
      q: '___ she still ___ drama at university?',
      opts: ['Does / studying', 'Is / studying', 'Is / studing', 'Are / studying'],
      ans: 1,
      exp: '"study" fiiline "-ing" gelirken "y" DÜŞMEZ: "studying". Tekil soru: "Is she studying?"'
    },
    {
      id: 'u5_14', unit: 'u5', topic: '5C • Simple vs Continuous',
      q: 'Don\'t make a noise! Your father ___!',
      opts: ['sleeps', 'is sleeping', 'sleep', 'sleeping'],
      ans: 1,
      exp: '"Don\'t make a noise!" şu an uyumakta olduğunu gösterir -> "is sleeping".'
    },
    {
      id: 'u5_15', unit: 'u5', topic: '5C • Simple vs Continuous',
      q: 'Is he OK? He ___ in the afternoon.',
      opts: ['isn\'t usually sleeping', 'doesn\'t usually sleep', 'usually doesn\'t sleeps', 'not usually sleep'],
      ans: 1,
      exp: '"usually" alışkanlık/rutin bildirir -> Present Simple: "doesn\'t usually sleep".'
    },
    {
      id: 'u5_16', unit: 'u5', topic: '5C • Simple vs Continuous',
      q: 'Listen! The neighbours ___ a party again!',
      opts: ['have', 'are having', 'has', 'having'],
      ans: 1,
      exp: '"Listen!" / "Look!" şu an gerçekleşen eylemi gösterir -> Present Continuous: "are having".'
    },
    {
      id: 'u5_17', unit: 'u5', topic: '5C • Simple vs Continuous',
      q: 'They ___ a party every weekend!',
      opts: ['are having', 'have', 'has', 'is having'],
      ans: 1,
      exp: '"every weekend" düzenli alışkanlık bildirir -> Present Simple: "They have".'
    },
    {
      id: 'u5_18', unit: 'u5', topic: '5C • What do you do vs doing',
      q: 'A: What ___ your boyfriend ___?  B: He\'s a teacher.',
      opts: ['is / doing', 'does / do', 'do / does', 'is / do'],
      ans: 1,
      exp: '⚠️ Klasik sınav farkı! Meslek sorarken "What does he do?" (= What\'s his job?). Şu an ne yaptığını sorarken "What is he doing?"'
    },
    {
      id: 'u5_19', unit: 'u5', topic: '5C • What do you do vs doing',
      q: 'A: Hi, Sarah! What ___ you ___ here?  B: I\'m waiting for a friend.',
      opts: ['do / do', 'are / doing', 'do / doing', 'are / do'],
      ans: 1,
      exp: 'Cevap "I\'m waiting" (şu an) olduğu için soru Present Continuous: "What are you doing here?"'
    },
    {
      id: 'u5_20', unit: 'u5', topic: '5C • Simple vs Continuous',
      q: 'It always ___ here in winter, and look — it ___ now!',
      opts: ['is snowing / snows', 'snows / is snowing', 'snows / snows', 'snow / is snowing'],
      ans: 1,
      exp: '"always" -> Present Simple ("snows"); "look / now" -> Present Continuous ("is snowing").'
    },
    {
      id: 'u5_21', unit: 'u5', topic: '5C • Simple vs Continuous',
      q: 'How often ___ you ___ to the hairdresser\'s?',
      opts: ['are / going', 'do / go', 'does / go', 'are / go'],
      ans: 1,
      exp: '"How often" (ne sıklıkla) rutin sorduğu için Present Simple kullanılır: "do you go".'
    },
    {
      id: 'u5_22', unit: 'u5', topic: '5C • Stative verb (like)',
      q: 'Let\'s have lunch. ___ you ___ hamburgers?',
      opts: ['Are / liking', 'Do / like', 'Does / like', 'Are / like'],
      ans: 1,
      exp: '"like / love / want / need" gibi duygu-durum fiilleri Present Simple ile kullanılır: "Do you like...?"'
    },
    {
      id: 'u5_23', unit: 'u5', topic: 'Ünite 5 • Telling the time',
      q: 'It\'s 5:15. = It\'s a ___ five.',
      opts: ['quarter to', 'quarter after', 'half past', 'ten to'],
      ans: 1,
      exp: 'Ünite 5 saatler: 5:15 = "a quarter after five" (veya quarter past five). 10:45 = "a quarter to eleven".'
    },
    {
      id: 'u5_24', unit: 'u5', topic: 'Ünite 5 • Agreeing',
      q: 'A: I don\'t like getting up early.  B: ___.',
      opts: ['Me, too', 'Me, neither', 'I do', 'Yes, I am'],
      ans: 1,
      exp: 'Olumlu cümleye katılırken "Me, too.", OLUMSUZ cümleye ("don\'t like") katılırken "Me, neither." denir.'
    },

    // ================= ÜNİTE 6 (24 Soru) =================
    {
      id: 'u6_01', unit: 'u6', topic: '6A • object pronouns',
      q: 'I can\'t find my wallet. I can\'t find ___.',
      opts: ['him', 'her', 'it', 'them'],
      ans: 2,
      exp: '"my wallet" tekil cansız nesne olduğu için nesne zamiri "it" olur.'
    },
    {
      id: 'u6_02', unit: 'u6', topic: '6A • object pronouns',
      q: 'She speaks to her father in German. She speaks to ___.',
      opts: ['he', 'his', 'him', 'her'],
      ans: 2,
      exp: 'Edattan ("to") sonra özne zamiri değil, nesne zamiri gelir: "he -> him".'
    },
    {
      id: 'u6_03', unit: 'u6', topic: '6A • object pronouns',
      q: 'He meets his friends after work. He meets ___ every day.',
      opts: ['they', 'their', 'them', 'us'],
      ans: 2,
      exp: 'Fiilden ("meets") sonra "his friends" (çoğul) yerine nesne zamiri "them" gelir.'
    },
    {
      id: 'u6_04', unit: 'u6', topic: '6A • object pronouns',
      q: 'Can you help my friend and me? Can you help ___?',
      opts: ['we', 'our', 'us', 'them'],
      ans: 2,
      exp: '"my friend and me" = biz (nesne konumunda) -> "us" (Can you help us?).'
    },
    {
      id: 'u6_05', unit: 'u6', topic: '6A • object pronouns',
      q: 'Ivan is angry with his girlfriend. He is angry with ___.',
      opts: ['she', 'her', 'hers', 'him'],
      ans: 1,
      exp: 'Edattan ("with") sonra kadınlar için nesne zamiri "her" gelir ("with she" YANLIŞTIR).'
    },
    {
      id: 'u6_06', unit: 'u6', topic: '6A • subject vs object',
      q: 'Mark loves Ruth, but ___ doesn\'t love ___.',
      opts: ['her / him', 'she / he', 'she / him', 'her / he'],
      ans: 2,
      exp: 'Fiilden önce ÖZNE ("she"), fiilden sonra NESNE ("him") kullanılır: "she doesn\'t love him".'
    },
    {
      id: 'u6_07', unit: 'u6', topic: '6A • object pronouns',
      q: 'Give this money to ___.',
      opts: ['he', 'him', 'his', 'they'],
      ans: 1,
      exp: 'Edattan ("to") sonra nesne zamiri: "to him" (NOT "to he").'
    },
    {
      id: 'u6_08', unit: 'u6', topic: '6A • subject vs object',
      q: 'My brother has two dogs. ___ takes ___ for a walk twice a day.',
      opts: ['He / they', 'Him / them', 'He / them', 'His / them'],
      ans: 2,
      exp: 'İlk boşluk özne "He" (my brother), ikinci boşluk nesne "them" (two dogs).'
    },
    {
      id: 'u6_09', unit: 'u6', topic: '6B • like + V-ing',
      q: 'I love ___ at the weekend.',
      opts: ['shop', 'shopping', 'shoping', 'to shopping'],
      ans: 1,
      exp: '"love / like / hate / don\'t mind" sonrası fiil "-ing" alır; "shop" -> çift p ile "shopping".'
    },
    {
      id: 'u6_10', unit: 'u6', topic: '6B • hate + V-ing',
      q: 'My father hates ___ at night.',
      opts: ['drive', 'driveing', 'driving', 'drives'],
      ans: 2,
      exp: '"hate + V-ing". Sonu "-e" ile biten "drive" -> "e" düşer, "driving" olur.'
    },
    {
      id: 'u6_11', unit: 'u6', topic: '6B • don\'t mind + V-ing',
      q: 'I don\'t mind ___ up early on weekdays.',
      opts: ['get', 'geting', 'getting', 'gets'],
      ans: 2,
      exp: '"don\'t mind + V-ing". "get" tek sesli+tek ünsüz -> "getting" (çift t).'
    },
    {
      id: 'u6_12', unit: 'u6', topic: '6B • enjoy / prefer + V-ing',
      q: 'I enjoy ___ football on TV, but I prefer ___ at the stadium.',
      opts: ['watch / be', 'watching / being', 'watching / be', 'to watch / being'],
      ans: 1,
      exp: '"enjoy" ve "prefer" fiillerinden sonra da "verb + -ing" kullanılır: "watching / being".'
    },
    {
      id: 'u6_13', unit: 'u6', topic: '6B • don\'t like + V-ing',
      q: 'Matt doesn\'t like ___ housework.',
      opts: ['do', 'does', 'doing', 'make'],
      ans: 2,
      exp: '"like / don\'t like + V-ing" ve "do housework" kalıbı -> "doing housework".'
    },
    {
      id: 'u6_14', unit: 'u6', topic: '6C • be or do?',
      q: 'Where ___ Gemma going right now?',
      opts: ['do', 'does', 'is', 'are'],
      ans: 2,
      exp: 'Fiil "-ing" ("going") aldığı için Present Continuous yardımcı fiili "be" gerekir: "Where is Gemma going?"'
    },
    {
      id: 'u6_15', unit: 'u6', topic: '6C • be or do?',
      q: 'A: ___ you play tennis?  B: Yes, but I ___ play very well.',
      opts: ['Are / am not', 'Do / don\'t', 'Does / doesn\'t', 'Do / am not'],
      ans: 1,
      exp: 'Yalın ana fiil ("play") olduğu için Present Simple yardımcı fiili "Do / don\'t" kullanılır.'
    },
    {
      id: 'u6_16', unit: 'u6', topic: '6C • be or do?',
      q: 'A: ___ Matt like shopping?  B: He ___ mind it.',
      opts: ['Is / isn\'t', 'Does / doesn\'t', 'Do / don\'t', 'Does / isn\'t'],
      ans: 1,
      exp: 'Ana fiil "like" ve "mind" olduğu için 3. tekil şahısta "Does / doesn\'t" gelir.'
    },
    {
      id: 'u6_17', unit: 'u6', topic: '6C • be or do?',
      q: 'A: Why ___ you crying?  B: Because I ___ sad.',
      opts: ['do / am', 'are / am', 'are / do', 'do / do'],
      ans: 1,
      exp: '"crying" (-ing) ve "sad" (sıfat) her ikisi de "be" fiili ile kullanılır: "are / am".'
    },
    {
      id: 'u6_18', unit: 'u6', topic: '6C • be or do?',
      q: 'A: ___ your boyfriend cook?  B: Yes. He ___ making dinner right now.',
      opts: ['Is / is', 'Does / is', 'Does / does', 'Is / does'],
      ans: 1,
      exp: '1. cümle genel soru ("cook" yalın fiil) -> "Does"; 2. cümle şu an ("making") -> "is".'
    },
    {
      id: 'u6_19', unit: 'u6', topic: '6C • be or do?',
      q: 'A: ___ you busy?  B: Yes, we ___ doing our homework.',
      opts: ['Do / are', 'Are / are', 'Are / do', 'Do / do'],
      ans: 1,
      exp: '"busy" bir sıfattır ("Are you busy?"), "doing" (-ing) de "be" ister ("we are doing").'
    },
    {
      id: 'u6_20', unit: 'u6', topic: '6C • be or do?',
      q: 'How old ___ your father? — He\'s 66, but he ___ want to retire.',
      opts: ['does / doesn\'t', 'is / isn\'t', 'is / doesn\'t', 'is / don\'t'],
      ans: 2,
      exp: 'Yaş sorarken "be" ("How old is...?"), "want" fiilinin olumsuzunda "doesn\'t want" kullanılır.'
    },
    {
      id: 'u6_21', unit: 'u6', topic: 'Ünite 6 • There is / There are',
      q: '___ a nice café near here.',
      opts: ['There are', 'There\'s', 'They are', 'It has'],
      ans: 1,
      exp: 'Tekil isim ("a nice café") için "There is" (There\'s) kullanılır.'
    },
    {
      id: 'u6_22', unit: 'u6', topic: 'Ünite 6 • There are + some',
      q: '___ some interesting museums near the park.',
      opts: ['There is', 'There are', 'There\'s', 'It is'],
      ans: 1,
      exp: 'Çoğul isim ("some interesting museums") için "There are" kullanılır.'
    },
    {
      id: 'u6_23', unit: 'u6', topic: 'Ünite 6 • no / some / a lot of',
      q: 'There are ___ oceans near Ankara. (= zero)',
      opts: ['a', 'an', 'no', 'some'],
      ans: 2,
      exp: 'Ünite 6 özeti: "no = zero". Olumlu fiille birlikte "There are no oceans" (Hiç okyanus yok) denir.'
    },
    {
      id: 'u6_24', unit: 'u6', topic: 'Ünite 6 • Giving directions',
      q: 'Excuse me! Go straight one block, then ___ left. It\'s ___ the right.',
      opts: ['turn / on', 'go / in', 'turn / at', 'take / in'],
      ans: 0,
      exp: 'Yön tarifi kalıpları: "Go straight", "turn left / right", "It\'s on the left / right."'
    }
  ],

  CARDS: [
    // Ünite 1 (10 kart)
    { id: 'c1_01', unit: 'u1', tag: '1A • Kural', front: 'Özne zamiri olmadan fiil yazılır mı?\n"___ a school." / "___ teachers."', answer: 'It\'s a school. / They\'re teachers.', rule: 'İngilizcede fiilden önce MUTLAKA özne (I, you, he, she, it, we, they) gerekir.', trap: '"Is a school" veya "Are teachers" YANLIŞTIR!' },
    { id: 'c1_02', unit: 'u1', tag: '1B • Tuzak', front: 'A: Are you Turkish?\nB: Yes, ___ . (Kısaltma yapılır mı?)', answer: 'Yes, I am. (Kısaltma YAPILMAZ!)', rule: 'Olumlu kısa cevaplarda kısaltma yasaktır: Yes, I am / Yes, it is / Yes, they are.', trap: '"Yes, I\'m" veya "Yes, it\'s" veya "Yes, they\'re" SINAVDA YANLIŞ ŞIKTIR!' },
    { id: 'c1_03', unit: 'u1', tag: '1B • Soru Sırası', front: '"be" fiili ile soru nasıl yapılır?\n"___ you from Tokyo?" / "Where ___ you from?"', answer: 'Are you from Tokyo? / Where are you from?', rule: 'Soruda am / is / are özneden ÖNCE gelir.', trap: '"Where you are from?" YANLIŞTIR!' },
    { id: 'c1_04', unit: 'u1', tag: '1C • Tuzak', front: 'it\'s mi, its mi?\n"___ a big city. ___ flag is red."', answer: 'It\'s a big city. Its flag is red.', rule: 'it\'s = it is (o ...dır) | its = onun (iyelik sıfatı, isimden önce gelir).', trap: 'Kesme işareti varsa açıp "it is" diye oku; uymuyorsa "its" seç!' },
    { id: 'c1_05', unit: 'u1', tag: '1C • İyelik Sıfatları', front: 'my, your, his, her, its, our, their\nÇoğul isimle "-s" alır mı? ("___ students")', answer: 'our students (ASLA -s almaz!)', rule: 'İyelik sıfatları çoğul isimden önce değişmez.', trap: '"ours students" veya "theirs cars" YANLIŞTIR!' },
    { id: 'c1_06', unit: 'u1', tag: 'Ünite 1 • Ülke/Milliyet', front: '"I am from ___" vs "I am ___"\n(Denmark / Dutch)', answer: 'I am from Denmark. / I am Dutch.', rule: '"from" varsa ÜLKE (Brazil, Japan, Spain, Denmark); "from" yoksa MİLLİYET (Brazilian, Japanese, Spanish, Dutch).', trap: 'Sınavda 4 milliyet 1 ülke (veya tersi) verip "from" kelimesine dikkat etmeni isterler!' },
    { id: 'c1_07', unit: 'u1', tag: 'Ünite 1 • Kalıp', front: 'A: How do you ___ your name?\nB: C-A-R-O-L.', answer: 'spell (How do you spell your name?)', rule: 'Harf harf kodlama fiili: spell.', trap: 'say / tell / ask ile karıştırma!' },
    { id: 'c1_08', unit: 'u1', tag: 'Ünite 1 • Kalıp', front: 'Meslek sorma kalıpları nelerdir?\n(Cevap: I am an engineer.)', answer: 'What is your job? / What is your occupation? / What do you do?', rule: 'Üçü de "Mesleğin ne?" demektir.', trap: '"What are you doing?" = Şu an ne yapıyorsun? (Meslek sormaz!)' },
    { id: 'c1_09', unit: 'u1', tag: '1A • Büyük Harf', front: '"I" zamiri cümle ortasında küçük yazılır mı?', answer: 'HAYIR! "I" her zaman BÜYÜK yazılır.', rule: 'He\'s Ben and I\'m Sally. (Diğer zamirler sadece cümle başında büyük olur.)', trap: '"i\'m" her zaman yanlıştır.' },
    { id: 'c1_10', unit: 'u1', tag: 'Ünite 1 • Tanışma', front: 'A: What\'s your name?  B: Jane.\nA: ___ you, Jane.', answer: 'Nice to meet you / Glad to meet you.', rule: 'Tanışma kalıbında "to" mutlaka bulunur: Nice TO meet you.', trap: '"Nice meet you" veya "Glad to met" YANLIŞTIR!' },

    // Ünite 2 (10 kart)
    { id: 'c2_01', unit: 'u2', tag: '2A • a / an Tuzağı', front: 'a mı, an mi?\n___ honest man | ___ university | ___ umbrella | ___ euro', answer: 'an honest man | a university | an umbrella | a euro', rule: 'Yazılışa değil OKUNUŞA bak! "honest" (o-) -> an; "university / euro" (/yu:/) -> a.', trap: 'Sınavların favori sorusudur: "an honest man" ve "a university"!' },
    { id: 'c2_02', unit: 'u2', tag: '2A • Düzensiz Çoğul', front: 'Çoğul halleri nelerdir?\nman | woman | child | person', answer: 'men | women | children | people', rule: 'Bu 4 kelime düzensiz çoğuldur, sonuna "-s" almaz.', trap: '"childs", "childrens", "peoples", "mans" YANLIŞTIR!' },
    { id: 'c2_03', unit: 'u2', tag: '2A • Çoğul Yazım', front: 'Çoğul halleri:\nwatch | box | country | dictionary | credit card', answer: 'watches | boxes | countries | dictionaries | credit cards', rule: '-ch/-sh/-s/-x -> +es; ünsüz+y -> -ies; iki kelimeli isimde sadece 2. kelime -s alır.', trap: '"credits cards" ve "They\'re a books" YANLIŞTIR!' },
    { id: 'c2_04', unit: 'u2', tag: '2B • Sıfat Sırası', front: 'Hangisi doğru?\n"a watch expensive" mi, "an expensive watch" mı?', answer: 'an expensive watch', rule: 'Sıfat HER ZAMAN isimden önce gelir. Sıfat sesliyle başlıyorsa a -> an olur.', trap: 'Türkçedeki gibi düşün: "pahalı bir saat" -> an expensive watch.' },
    { id: 'c2_05', unit: 'u2', tag: '2B • Sıfat + Çoğul', front: 'Hangisi doğru?\n"blues jeans" mi, "blue jeans" mi?', answer: 'blue jeans (Sıfatlar ASLA -s almaz!)', rule: 'Çoğul isimlerden önce sıfatlar değişmez: cheap tickets, new glasses, difficult questions.', trap: '"difficults", "cheaps", "news" YANLIŞTIR!' },
    { id: 'c2_06', unit: 'u2', tag: '2C • Emir Cümlesi', front: 'Olumlu ve olumsuz emir nasıl kurulur?\n"___ quiet!" / "___ worry!"', answer: 'Be quiet! / Don\'t worry!', rule: 'Olumlu: Yalın fiil (veya Be + sıfat) | Olumsuz: Don\'t + yalın fiil. Özne ("you") KONMAZ!', trap: '"You be quiet" ve "Not worry" YANLIŞTIR!' },
    { id: 'c2_07', unit: 'u2', tag: '2C • Let\'s', front: 'Öneri olumlu ve olumsuz:\n"___ go home." / "___ stop."', answer: 'Let\'s go home. / Let\'s not stop.', rule: 'Let\'s + yalın fiil | Olumsuz öneri: Let\'s not + yalın fiil.', trap: '"Let\'s to go" veya "Don\'t let\'s" YANLIŞTIR!' },
    { id: 'c2_08', unit: 'u2', tag: 'Ünite 2 • İşaret Sıfatları', front: 'this / that / these / those farkı nedir?', answer: 'Yakın: this (tekil), these (çoğul)\nUzak: that (tekil), those (çoğul)', rule: '"here" -> this/these | "over there" -> that/those.', trap: '"these umbrellas here" vs "those umbrellas there"!' },
    { id: 'c2_09', unit: 'u2', tag: 'Ünite 2 • Sıra Sayıları', front: '1st, 2nd, 3rd, 5th, 12th, 20th, 21st nasıl yazılır?', answer: 'first, second, third, fifth, twelfth, twentieth, twenty-first', rule: 'Doğum günü ve tarihlerde kullanılır: March twenty-first (on March 21).', trap: 'fiveth (X) -> fifth | twelveth (X) -> twelfth.' },
    { id: 'c2_10', unit: 'u2', tag: 'Ünite 2 • Zıt Sıfatlar', front: 'Zıt anlamlıları eşleştir:\nbig ↔ ? | cheap ↔ ? | old ↔ ? | tall ↔ ?', answer: 'big ↔ small | cheap ↔ expensive | old ↔ young/new | tall ↔ short', rule: 'Ünite 2-3 sıfat soruları sınavda doğrudan çıkar.', trap: 'Örnek sınav sorusu: "The opposite of big is small."' },

    // Ünite 3 (10 kart)
    { id: 'c3_01', unit: 'u3', tag: '3A • He/She/It -s', front: 'Present Simple (+): he/she/it ile fiiller nasıl değişir?\nwork | watch | study | have | go | do', answer: 'works | watches | studies | has | goes | does', rule: 'He/She/It olumlu cümlede fiile -s/-es/-ies eklenir. have -> has!', trap: '"he haves" YANLIŞTIR -> "he has"!' },
    { id: 'c3_02', unit: 'u3', tag: '3A • Olumsuz Tuzağı', front: '"He doesn\'t ___ in an office." (work)', answer: 'He doesn\'t work. (-s DÜŞER!)', rule: 'don\'t / doesn\'t + YALIN FİİL (V1).', trap: '"He doesn\'t works" EN YAYGIN SINAV TUZAĞIDIR!' },
    { id: 'c3_03', unit: 'u3', tag: '3B • ASI Soru Formülü', front: 'Present Simple Yes/No soru sırası (ASI) nedir?\n"___ she ___ here?" (live)', answer: 'Does she live here?', rule: 'A (Do/Does) + S (Subject) + I (Infinitive - yalın fiil).', trap: '"Does she lives?" YANLIŞTIR, fiil yalın kalır!' },
    { id: 'c3_04', unit: 'u3', tag: '3C • QuASI Formülü', front: 'Wh- sorusu nasıl kurulur?\n"Where ___ your father ___?" (work)', answer: 'Where does your father work?', rule: 'Qu (Question word) + A (do/does) + S (subject) + I (infinitive).', trap: '"Where works your father?" YANLIŞTIR!' },
    { id: 'c3_05', unit: 'u3', tag: '3B • Kısa Cevaplar', front: 'A: Does he work at night?\nB: Yes, ___ . / No, ___ .', answer: 'Yes, he does. / No, he doesn\'t.', rule: 'Do/Does ile sorulan soruya yine do/does/don\'t/doesn\'t ile cevap verilir.', trap: '"Yes, he is" veya "Yes, he works" (kısa cevapta) YANLIŞTIR!' },
    { id: 'c3_06', unit: 'u3', tag: '3B • Ana Fiil "do"', front: '"do" hem yardımcı fiil hem ana fiil olabilir!\n"What ___ you ___?" / "He ___ housework."', answer: 'What do you do? / He does housework.', rule: '1. do = yardımcı fiil, 2. do = "yapmak" (do homework, do housework, do exercise).', trap: '"What are you do?" YANLIŞTIR!' },
    { id: 'c3_07', unit: 'u3', tag: '3C • Soru Kelimeleri', front: 'Ne zaman hangi soru kelimesi?\nYer? | Zaman? | Nesne/İş? | Yöntem?', answer: 'Yer: Where | Zaman: When / What time | Nesne: What | Yöntem: How', rule: 'B cevabına bak: "On the internet" -> Where | "English" -> What | "I use the phone" -> How.', trap: 'B cevabındaki ipucunu mutlaka oku!' },
    { id: 'c3_08', unit: 'u3', tag: 'Ünite 3 • İkram Kalıpları', front: 'A: Would you like tea?\nB: Yes, ___ . / No, ___ .', answer: 'Yes, please. / No, thanks (thank you).', rule: 'İkram kabulü "Yes, please", reddi "No, thanks".', trap: '"Yes, thank you" yerine İngilizcede "Yes, please" tercih edilir!' },
    { id: 'c3_09', unit: 'u3', tag: 'Ünite 3 • Rica Ederim', front: 'A: Thank you!\nB: ___ .', answer: 'You\'re welcome.', rule: 'Teşekkür karşılığı: You\'re welcome.', trap: '"You welcome" veya "Welcome you" YANLIŞTIR!' },
    { id: 'c3_10', unit: 'u3', tag: 'Ünite 3 • Öğün Fiilleri', front: 'Kahvaltı / öğle / akşam yemeği yemek için hangi fiil kullanılır?', answer: 'have (veya eat): have breakfast / have lunch / have dinner', rule: 'We have dinner at 9 o\'clock. / I drink tea at breakfast.', trap: '"do dinner" veya "drink dinner" olmaz!' },

    // Ünite 4 (10 kart)
    { id: 'c4_01', unit: 'u4', tag: '4A • \'s vs s\'', front: 'Tekil kişi vs düzenli çoğul kişi iyeliği:\n"my mother___ car" vs "my parents___ car"', answer: 'my mother\'s car | my parents\' car', rule: 'Tekil kişi -> +\'s | Sonu -s ile biten düzenli çoğul -> sadece kesme işareti (s\').', trap: 'Düzensiz çoğullarda (-s yok): children\'s room, men\'s clothes!' },
    { id: 'c4_02', unit: 'u4', tag: '4A • Cansızlar (of)', front: 'Hangisi doğru?\n"the class\'s end" mi, "the end of the class" mı?', answer: 'the end of the class', rule: 'Cansız nesne ve yerlerde genelde "\'s" değil "of" kullanılır (the door of the classroom, the end of the day).', trap: '"the day\'s end" ve "the classroom\'s door" yerine "of" kullan!' },
    { id: 'c4_03', unit: 'u4', tag: '4A • Whose / Who\'s', front: 'Aynı okunurlar ama anlamları farklı!\n"___ bag is this?" vs "___ that girl?"', answer: 'Whose bag is this? (Kimin) | Who\'s that girl? (Kim)', rule: 'Whose = Kimin (sahiplik) | Who\'s = Who is (Kimdir).', trap: 'Boşluktan sonra "is" yoksa ve "Kimdir?" diyorsa Who\'s; "Kimin + isim?" diyorsa Whose!' },
    { id: 'c4_04', unit: 'u4', tag: '4B • Zaman: IN', front: 'Hangi zamanlarla "in" kullanılır?', answer: 'in the morning / afternoon / evening | in the summer | in January | in 2027', rule: 'Günün bölümleri, mevsimler, aylar ve yıllar -> IN.', trap: 'İstisna: AT night! (in night YANLIŞTIR!)' },
    { id: 'c4_05', unit: 'u4', tag: '4B • Zaman: ON', front: 'Hangi zamanlarla "on" kullanılır?', answer: 'on Monday | on Wednesday afternoon | on 22nd September | on my birthday', rule: 'Tüm günler ve tam tarihler -> ON.', trap: 'Gün + günün bölümü varsa yine ON: "on Monday morning"!' },
    { id: 'c4_06', unit: 'u4', tag: '4B • Zaman: AT', front: 'Hangi zamanlarla "at" kullanılır?', answer: 'at 7:30 | at midday / midnight | at lunchtime | at night | at the weekend | at Christmas', rule: 'Saatler, gece, hafta sonu ve bayramlar -> AT.', trap: 'at night & at the weekend en çok sorulan ikilidir!' },
    { id: 'c4_07', unit: 'u4', tag: '4B • Yer: AT vs IN', front: 'at mi, in mi?\n___ work / home / school / university\n___ an office / a flat / a hospital', answer: 'AT work, home, school, university\nIN an office, a flat, a hospital, a factory', rule: 'Sabit yerler (work, home, school, university) -> AT; kapalı alan/binalar -> IN.', trap: '"in work" yerine "at work", "at an office" yerine "in an office"!' },
    { id: 'c4_08', unit: 'u4', tag: '4B • go home Tuzağı', front: 'Hangisi doğru?\n"go to the gym" / "go ___ home"', answer: 'go to the gym | go home ("to" YOK!)', rule: 'Hareket yönü için "to" kullanılır AMA "home" önünde ASLA "to" olmaz!', trap: '"go to home" EN MEŞHUR SINAV TUZAĞIDIR!' },
    { id: 'c4_09', unit: 'u4', tag: '4C • Sıklık Zarfları Yeri', front: 'always, usually, often, sometimes, hardly ever, never nereye konur?', answer: '1) Ana fiilden ÖNCE: I always walk.\n2) "be" fiilinden SONRA: She is never late.', rule: 'Olumsuz cümlede don\'t/doesn\'t ile fiil ARASINA: She doesn\'t often go.', trap: '"He isn\'t never stressed" YANLIŞ -> "He is never stressed" (çift olumsuz olmaz!).' },
    { id: 'c4_10', unit: 'u4', tag: '4C • Sıklık İfadeleri', front: '"every day", "twice a week", "once a month" cümlenin neresine gelir?', answer: 'Cümlenin SONUNA: I have English classes twice a week.', rule: 'Tek kelimelik zarflar fiilin yanına, çok kelimelik ifadeler cümle sonuna gider.', trap: '"I twice a week have..." YANLIŞTIR!' },

    // Ünite 5 (10 kart)
    { id: 'c5_01', unit: 'u5', tag: '5A • can / can\'t', front: '"can" fiilinin 3 altın kuralı nedir?', answer: '1) Tüm öznelerde aynı (he can, NOT he cans)\n2) "to" almaz (can swim, NOT can to swim)\n3) Soru/olumsuzda do/does kullanılmaz!', trap: '"He cans swim", "I can to swim", "Do you can?" HEPSİ YANLIŞ!' },
    { id: 'c5_02', unit: 'u5', tag: '5A • can Anlamları', front: '"can" hangi 4 anlamda kullanılır?', answer: '1) Yetenek (I can sing)\n2) İmkân (I can come Tuesday)\n3) İzin (You can\'t park here)\n4) Rica (Can you help me?)', rule: 'Olumsuz kısaltma: can\'t = cannot.', trap: 'Kısa cevap: Yes, I can. / No, I can\'t.' },
    { id: 'c5_03', unit: 'u5', tag: '5B • Present Continuous', front: 'Present Continuous nasıl kurulur ve ne zaman kullanılır?', answer: 'am / is / are + V-ing\nŞu an (now, at the moment) ve geçici durumlar (today, this week).', rule: 'The baby\'s crying. / I\'m working at home this week.', trap: 'Yardımcı fiil am/is/are\'ı unutma! "She crying" YANLIŞTIR!' },
    { id: 'c5_04', unit: 'u5', tag: '5B • -ing Yazım Kuralları', front: '-ing eklerken nasıl yazılır?\ndance | live | have | shop | swim | study', answer: 'dancing | living | having | shopping | swimming | studying', rule: 'Sonu -e ise e düşer | Tek sesli+tek ünsüz -> son harf çift | -y düşmez!', trap: '"haveing", "swiming", "studing" YANLIŞTIR!' },
    { id: 'c5_05', unit: 'u5', tag: '5C • Zaman İpuçları', front: 'Hangi kelimeler Present Simple, hangileri Present Continuous ister?', answer: 'Simple: always, usually, often, every day, once a week\nContinuous: now, right now, at the moment, Look!, Listen!, today, this week', rule: 'Cümledeki zaman zarfı veya "Look!/Listen!" ünlemi cevabı anında verir!', trap: '"Listen! They have a party" (X) -> "Listen! They are having a party!"' },
    { id: 'c5_06', unit: 'u5', tag: '5C • En Büyük Fark', front: '"What do you do?" ile "What are you doing?" arasındaki fark nedir?', answer: 'What do you do? = Mesleğin ne? (I\'m a teacher.)\nWhat are you doing? = Şu an ne yapıyorsun? (I\'m waiting.)', rule: 'Sınavda B cevabına bakarak ikisinden birini seçeceksin!', trap: 'B: "He\'s a doctor" -> What DOES he DO?' },
    { id: 'c5_07', unit: 'u5', tag: '5C • Durum Fiilleri', front: 'like, love, want, need, know fiilleri -ing alır mı?', answer: 'HAYIR! Genelde Present Simple ile kullanılırlar.', rule: 'Do you like hamburgers? / My hair needs a cut.', trap: '"Are you liking...?" veya "is needing" YANLIŞTIR!' },
    { id: 'c5_08', unit: 'u5', tag: 'Ünite 5 • Saatler', front: '5:15 | 10:45 | 12:00 p.m. | 12:00 a.m. nasıl söylenir?', answer: '5:15: a quarter after five\n10:45: a quarter to eleven\n12:00 p.m.: noon | 12:00 a.m.: midnight', rule: 'after/past = geçiyor, to = var.', trap: 'noon = öğle 12 (p.m.), midnight = gece yarısı 12 (a.m.).' },
    { id: 'c5_09', unit: 'u5', tag: 'Ünite 5 • Katılma', front: '"Me, too." ve "Me, neither." farkı nedir?', answer: 'Olumlu cümleye: Me, too.\nOlumsuz cümleye: Me, neither.', rule: 'I love coffee -> Me, too. | I don\'t like coffee -> Me, neither.', trap: 'Olumsuz cümleye "Me, too" deme!' },
    { id: 'c5_10', unit: 'u5', tag: 'Ünite 5 • Zaman Edatları', front: '___ night | ___ the morning | ___ weekdays | ___ Monday', answer: 'at night | in the morning | on weekdays | on Monday', rule: 'Ünite 5 özetindeki zaman edatlarını tek pakette ezberle.', trap: '"on the weekend" (ABD) / "at the weekend" (İngiltere) ikisi de doğru olabilir; English File "at the weekend" kullanır.' },

    // Ünite 6 (10 kart)
    { id: 'c6_01', unit: 'u6', tag: '6A • Nesne Zamirleri', front: 'Özne -> Nesne zamirlerini say:\nI | you | he | she | it | we | they', answer: 'me | you | him | her | it | us | them', rule: 'Nesne zamirleri FİİLDEN SONRA ve EDATTAN SONRA (with, to, for, from) gelir.', trap: '"I love he" veya "Wait for we" YANLIŞTIR -> "him", "us"!' },
    { id: 'c6_02', unit: 'u6', tag: '6A • Edat + Zamir', front: 'Boşlukları doldur:\n"I\'m in love with ___ (she)." / "Give this to ___ (he)."', answer: 'with her | to him', rule: 'Preposition (with, to, for, at, from) sonrası her zaman Object Pronoun gelir.', trap: '"with she" ve "to he" sınavda en sık konulan çeldiricidir!' },
    { id: 'c6_03', unit: 'u6', tag: '6B • like + V-ing', front: 'Hangi fiillerden sonra "verb + -ing" gelir?', answer: 'love, like, don\'t mind, don\'t like, hate, enjoy, prefer + V-ing', rule: 'I love shopping. / She hates driving. / I don\'t mind getting up early.', trap: '"I don\'t mind get up" veya "He enjoys watch" YANLIŞTIR!' },
    { id: 'c6_04', unit: 'u6', tag: '6B • -ing Çift Harf', front: 'Hangilerinde son ünsüz çift yazılır?\nshop | swim | get | run | stop | cook | sleep', answer: 'Çift harf: shopping, swimming, getting, running, stopping\nNormal: cooking, sleeping (iki sesli harf var!)', rule: 'Tek sesli + tek ünsüz -> çift harf. İki sesli (oo, ee, ea) varsa çift OLMAZ!', trap: '"cookking" / "eatting" YANLIŞTIR!' },
    { id: 'c6_05', unit: 'u6', tag: '6C • Be mi Do mu? (1)', front: 'Ne zaman "Are you...?" sorulur?', answer: '1) Sıfat / İsim / Yer varsa (Are you hungry / a student / here?)\n2) Fiilde -ing varsa (Are you watching TV / waiting?)', rule: 'Cümlede yalın fiil YOKSA veya fiil -ing almışsa "be" (am/is/are) kullan!', trap: '"Do you hungry?" ve "Do you watching TV?" YANLIŞTIR!' },
    { id: 'c6_06', unit: 'u6', tag: '6C • Be mi Do mu? (2)', front: 'Ne zaman "Do you / Does he...?" sorulur?', answer: 'Cümlede YALIN ANA FİİL varsa (speak, live, have, like, work, play, know, want).', rule: 'Do you speak English? / Does she have a car? / Alan doesn\'t like jazz.', trap: '"Are you speak English?" ve "Is he have a car?" YANLIŞTIR!' },
    { id: 'c6_07', unit: 'u6', tag: '6C • Hızlı Test', front: 'Are you mu, Do you mu?\n___ tired? | ___ know him? | ___ listening? | ___ live here?', answer: 'Are you tired? | Do you know him? | Are you listening? | Do you live here?', rule: 'tired (sıfat) -> Are | know (yalın fiil) -> Do | listening (-ing) -> Are | live (yalın fiil) -> Do.', trap: 'Sınavda 6C\'den mutlaka 3-4 soru çıkar; tek bakışta -ing/sıfat mı yoksa yalın fiil mi diye kontrol et!' },
    { id: 'c6_08', unit: 'u6', tag: 'Ünite 6 • There is/are', front: 'Tekil, çoğul ve sayılamayan (grass, water) isimlerle There is/are:', answer: 'Tekil & Sayılamayan: There\'s a park / There\'s some grass.\nÇoğul: There are two rivers / some plants.', rule: 'no = 0 | a/an = 1 | some = biraz/birkaç | a lot of = çok.', trap: '"There is some museums" YANLIŞ -> "There are some museums".' },
    { id: 'c6_09', unit: 'u6', tag: 'Ünite 6 • Yön Tarifi', front: 'Temel yön tarifi kalıpları nelerdir?', answer: 'Go straight. | Turn left / right. | Go one block. | It\'s on the left / right. | It\'s over there.', rule: 'Sağda/solda derken "ON" kullanılır: "on the left / on the right".', trap: '"in the left" değil "on the left"!' },
    { id: 'c6_10', unit: 'u6', tag: 'Ünite 6 • Doğa & Şehir', front: 'Sayılabilen vs Sayılamayan doğa kelimeleri:\nflower, tree, lake vs grass, water, snow', answer: 'Sayılabilen: a lot of flowers, two rivers\nSayılamayan: some grass, a lot of water (çoğul -s almaz!)', rule: 'Sayılamayan isimlerle "There\'s" (tekil fiil) kullanılır.', trap: '"waters" veya "grasses" değil -> "There\'s a lot of water".' }
  ],

  SUMMARIES: [
    {
      unit: 'u1',
      title: '📘 Ünite 1 — Verb be (+, -, ?), Zamirler ve İyelik Sıfatları',
      grammar: [
        '<strong>1A Verb be (+):</strong> I am (I\'m), You/We/They are (\'re), He/She/It is (\'s). Özne zamiri olmadan fiil yazılmaz (It\'s a school, NOT Is a school).',
        '<strong>1B Verb be (- ve ?):</strong> Olumsuzda not gelir (I\'m not, isn\'t, aren\'t). Soruda be başa gelir (Are you Polish? Where are you from?).',
        '<strong>⚠️ Olumlu kısa cevapta kısaltma YOK:</strong> Yes, I am. / Yes, it is. / Yes, they are. (Yes, I\'m / Yes, it\'s YANLIŞ!)',
        '<strong>1C İyelik sıfatları:</strong> my, your, his, her, its, our, their + İSİM. Çoğul -s almaz (our students).',
        '<strong>⚠️ it\'s vs its:</strong> it\'s = it is (It\'s Spanish) | its = onun (Its name is English House).'
      ],
      vocab: 'Ülkeler & Milliyetler (from Denmark vs Dutch), Meslekler (teacher, doctor, chef, server, flight attendant, engineer), Kişisel bilgiler (first/last name, email address, phone number), Tanışma (Nice to meet you, How do you spell...?).'
    },
    {
      unit: 'u2',
      title: '📙 Ünite 2 — a/an, Çoğul İsimler, Sıfatlar, Emir & Let\'s',
      grammar: [
        '<strong>2A a / an:</strong> Sesli okunuşla başlayan tekil isimlerle <em>an</em> (an umbrella, an honest man, an identity card). /juː/ okunuşunda <em>a</em> (a university, a euro). Çoğullarla a/an KULLANILMAZ.',
        '<strong>2A Çoğul İsimler:</strong> +s (books), -ch/-sh/-s/-x -> +es (watches, boxes), ünsüz+y -> -ies (countries, dictionaries). İki kelimede sadece 2. kelime: credit cards.',
        '<strong>⚠️ Düzensiz Çoğullar:</strong> man → men, woman → women, child → children, person → people.',
        '<strong>2B Sıfatlar:</strong> İsimden ÖNCE gelir (a very big house, an expensive watch) ve ASLA -s almaz (blue jeans, cheap tickets).',
        '<strong>2C Emir & Let\'s:</strong> Olumlu: Open the door / Be quiet! | Olumsuz: Don\'t worry! | Öneri: Let\'s go home / Let\'s not stop.',
        '<strong>İşaret Sıfatları:</strong> this/these (yakın) — that/those (uzak).'
      ],
      vocab: 'Aile (parents, aunt, uncle, cousins, wife/wives), Aylar, Sayılar (11–100) ve Sıra sayıları (first, second, third, fifth, twelfth, twenty-first), Sıfatlar (cheap/expensive, big/small, friendly, crowded, boring, shy, smart).'
    },
    {
      unit: 'u3',
      title: '📗 Ünite 3 — Present Simple (+, -, ?) ve Soru Dizilimi (ASI / QuASI)',
      grammar: [
        '<strong>3A Present Simple (+):</strong> I/You/We/They + V1 | He/She/It + V-s/-es/-ies (works, watches, studies). Düzensizler: <em>have → has, go → goes, do → does</em>.',
        '<strong>3A Present Simple (-):</strong> don\'t / doesn\'t + YALIN FİİL! (He doesn\'t work, NOT doesn\'t works!)',
        '<strong>3B Present Simple (?):</strong> <strong>ASI</strong> = Auxiliary (Do/Does) + Subject + Infinitive (Does he work? → Yes, he does. / No, he doesn\'t.).',
        '<strong>3C Soru Dizilimi (QuASI):</strong> Question word + Do/Does + Subject + Infinitive (Where does your brother work? How many children do you have?).',
        '<strong>İkram & Nezaket:</strong> Would you like tea? → Yes, please. / No, thanks. | Thank you → You\'re welcome.'
      ],
      vocab: 'Ev odaları ve eşyalar (kitchen, couch, desk, rug, lamp, refrigerator), Yiyecek-içecek (coffee, tea, milk, sugar, cookie, breakfast/lunch/dinner), Günlük fiiller (eat, drink, cook, live, go for a walk, do homework).'
    },
    {
      unit: 'u4',
      title: '📕 Ünite 4 — Possessive \'s, Zaman/Yer Edatları, Sıklık Zarfları',
      grammar: [
        '<strong>4A Possessive \'s:</strong> Tekil kişi + \'s (my mother\'s birthday) | Düzenli çoğul + \' (my parents\' house) | Düzensiz çoğul + \'s (children\'s room) | Cansızlarda <em>of</em> (the end of the day, the door of the classroom).',
        '<strong>⚠️ Whose vs Who\'s:</strong> Whose = Kimin (Whose book is this?) | Who\'s = Who is (Who\'s that girl?).',
        '<strong>4B Zaman Edatları:</strong> <strong>IN</strong> (the morning/afternoon/evening, summer, January, 2027) | <strong>ON</strong> (Monday, Wednesday afternoon, 22nd September) | <strong>AT</strong> (7:30, night, the weekend, lunchtime, Christmas).',
        '<strong>4B Yer & Yön:</strong> <strong>AT</strong> work, home, school, university | <strong>IN</strong> an office, a flat, a hospital, a factory | Hareket: go <strong>to</strong> the gym — ⚠️ <strong>go home</strong> ("to" YOK!).',
        '<strong>4C Sıklık Zarfları:</strong> always, usually, often, sometimes, hardly ever, never → <strong>Ana fiilden ÖNCE</strong> (I always walk), <strong>"be"den SONRA</strong> (She is never late). Olumsuzda: don\'t often go. <em>never / hardly ever</em> ile olumlu fiil! (is never, NOT isn\'t never).'
      ],
      vocab: 'Teknoloji (cell phone, earphones, laptop, smartwatch, tablet, app), Teknoloji fiilleri (listen to music, post photos, send emails, chat with friends, watch videos, leave voice messages).'
    },
    {
      unit: 'u5',
      title: '📓 Ünite 5 — Can/Can\'t, Present Continuous vs Present Simple',
      grammar: [
        '<strong>5A can / can\'t:</strong> Tüm öznelerde aynıdır (-s almaz) ve "to" olmadan yalın fiil gelir (She can speak French. / Can you help me? / We can\'t park here.).',
        '<strong>5B Present Continuous:</strong> am / is / are + V-ing. Şu an (now, right now, at the moment) ve geçici dönemler (today, this week) için kullanılır.',
        '<strong>-ing Yazımı:</strong> live → living (e düşer), swim → swimming / shop → shopping (son ünsüz çift), study → studying (y düşmez).',
        '<strong>5C Simple vs Continuous:</strong> Alışkanlık (always, usually, every weekend, how often) → Present Simple | Şu an (Look!, Listen!, now, at the moment, today) → Present Continuous.',
        '<strong>⚠️ Altın Fark:</strong> <em>What do you do?</em> (= Mesleğin ne?) vs <em>What are you doing?</em> (= Şu an ne yapıyorsun?).'
      ],
      vocab: 'Haftanın günleri, Günün vakitleri (weekdays, the weekend, at night), Saatler (quarter after, quarter to, noon, midnight), Katılma (Me, too [olumlu] / Me, neither [olumsuz]).'
    },
    {
      unit: 'u6',
      title: '📒 Ünite 6 — Object Pronouns, like + V-ing, Be or Do?, There is/are',
      grammar: [
        '<strong>6A Object Pronouns:</strong> me, you, him, her, it, us, them. Fiilden ve edatlardan (with, to, for, from) SONRA gelir (She loves him. / Wait for us. / I\'m in love with her.).',
        '<strong>6B like + V-ing:</strong> love, like, don\'t mind, don\'t like, hate, enjoy, prefer + <strong>verb + -ing</strong> (I love shopping. / He hates driving. / I don\'t mind getting up early.).',
        '<strong>6C Be or Do?:</strong> Cümlede <strong>sıfat/isim/yer</strong> veya <strong>-ing</strong> varsa → <strong>BE</strong> (Are you tired? / Is Gemma going?). Cümlede <strong>yalın ana fiil</strong> varsa → <strong>DO/DOES</strong> (Do you speak English? / Does Matt like shopping?).',
        '<strong>There is / There are:</strong> Tekil & sayılamayan → There\'s (a café / some grass). Çoğul → There are (some museums / no oceans / a lot of flowers).'
      ],
      vocab: 'Şehir yerleri (bookstore, café, hospital, mall, movie theater, museum, park, supermarket), Doğa (beach, desert, forest, grass, hill, island, lake, mountains, ocean, river), Yön tarifi (Go straight, Turn left/right, on the left/right).'
    }
  ]
};
