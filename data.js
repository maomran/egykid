// =============================================================
//  Content for "Ahlan! Egyptian Arabic with Noah & Amen"
//  ------------------------------------------------------------
//  {N} = Noah, {A} = Amen. They're swapped for the names set on
//  the ⚙️ Settings screen (Arabic in Arabic text, English elsewhere).
//  Transliteration uses "Franco" (Egyptian chat Arabic):
//    3 = ع   7 = ح   2 = ء / ق (Egyptian glottal stop)
//    kh = خ  gh = غ  sh = ش
// =============================================================

const DEFAULT_NAMES = {
  noah: { en: "Noah", ar: "نوح", emoji: "🧒" },
  amen: { en: "Amen", ar: "آمن", emoji: "👦" },
};

// ---------- Alphabet ----------
// joins:false = letter does not connect to the next letter
const ALPHABET = [
  { l: "ا", name: "alef",  ar: "ألف",  word: "أرنب",    tr: "arnab",     en: "rabbit",   e: "🐰", joins: false },
  { l: "ب", name: "ba",    ar: "باء",  word: "بطة",     tr: "batta",     en: "duck",     e: "🦆" },
  { l: "ت", name: "ta",    ar: "تاء",  word: "تفاحة",   tr: "tuffa7a",   en: "apple",    e: "🍎" },
  { l: "ث", name: "tha",   ar: "ثاء",  word: "ثعلب",    tr: "ta3lab",    en: "fox",      e: "🦊", note: "Egyptians usually say ث like t or s." },
  { l: "ج", name: "gim",   ar: "جيم",  word: "جمل",     tr: "gamal",     en: "camel",    e: "🐪", note: "In Egypt ج is a hard g, like 'go'." },
  { l: "ح", name: "7a",    ar: "حاء",  word: "حصان",    tr: "7osan",     en: "horse",    e: "🐴" },
  { l: "خ", name: "kha",   ar: "خاء",  word: "خروف",    tr: "kharoof",   en: "sheep",    e: "🐑" },
  { l: "د", name: "dal",   ar: "دال",  word: "دب",      tr: "dibb",      en: "bear",     e: "🐻", joins: false },
  { l: "ذ", name: "dhal",  ar: "ذال",  word: "ذهب",     tr: "dahab",     en: "gold",     e: "🪙", joins: false, note: "Egyptians usually say ذ like d or z." },
  { l: "ر", name: "ra",    ar: "راء",  word: "رز",      tr: "rozz",      en: "rice",     e: "🍚", joins: false },
  { l: "ز", name: "zein",  ar: "زين",  word: "زرافة",   tr: "zarafa",    en: "giraffe",  e: "🦒", joins: false },
  { l: "س", name: "sin",   ar: "سين",  word: "سمكة",    tr: "samaka",    en: "fish",     e: "🐟" },
  { l: "ش", name: "shin",  ar: "شين",  word: "شمس",     tr: "shams",     en: "sun",      e: "☀️" },
  { l: "ص", name: "sad",   ar: "صاد",  word: "صاروخ",   tr: "saroukh",   en: "rocket",   e: "🚀" },
  { l: "ض", name: "dad",   ar: "ضاد",  word: "ضفدع",    tr: "dofda3",    en: "frog",     e: "🐸" },
  { l: "ط", name: "ta",    ar: "طاء",  word: "طيارة",   tr: "tayyara",   en: "airplane", e: "✈️" },
  { l: "ظ", name: "za",    ar: "ظاء",  word: "ظرف",     tr: "zarf",      en: "envelope", e: "✉️" },
  { l: "ع", name: "3ein",  ar: "عين",  word: "عصفورة",  tr: "3asfoora",  en: "bird",     e: "🐦" },
  { l: "غ", name: "ghein", ar: "غين",  word: "غزالة",   tr: "ghazala",   en: "gazelle",  e: "🦌" },
  { l: "ف", name: "fa",    ar: "فاء",  word: "فيل",     tr: "feel",      en: "elephant", e: "🐘" },
  { l: "ق", name: "2af",   ar: "قاف",  word: "قطة",     tr: "2otta",     en: "cat",      e: "🐱", note: "In Cairo ق is usually a little stop in the throat (2)." },
  { l: "ك", name: "kaf",   ar: "كاف",  word: "كلب",     tr: "kalb",      en: "dog",      e: "🐶" },
  { l: "ل", name: "lam",   ar: "لام",  word: "لمون",    tr: "lamoon",    en: "lemon",    e: "🍋" },
  { l: "م", name: "mim",   ar: "ميم",  word: "موزة",    tr: "mooza",     en: "banana",   e: "🍌" },
  { l: "ن", name: "noon",  ar: "نون",  word: "نجمة",    tr: "negma",     en: "star",     e: "⭐" },
  { l: "ه", name: "ha",    ar: "هاء",  word: "هرم",     tr: "haram",     en: "pyramid",  e: "🔺" },
  { l: "و", name: "waw",   ar: "واو",  word: "وردة",    tr: "warda",     en: "flower",   e: "🌹", joins: false },
  { l: "ي", name: "ya",    ar: "ياء",  word: "يمامة",   tr: "yamama",    en: "dove",     e: "🕊️" },
];

// ---------- Story books ----------
// personal:true = a Noah & Amen story
const STORIES = [
  // ---- Noah & Amen ----
  {
    id: "birthday", personal: true, cover: "🎂", color: "#ff8fab",
    title: { ar: "عيد ميلاد {N}", en: "{N}'s Birthday" },
    pages: [
      { e: "🎂", ar: "النهارده عيد ميلاد {N}!", tr: "En-naharda 3eed milad {N}!", en: "Today is {N}'s birthday!" },
      { e: "🎈🎈🎈", ar: "ماما جابت بلالين كتير: أحمر وأزرق وأصفر.", tr: "Mama gabet balaleen keteer: a7mar w azra2 w asfar.", en: "Mama brought lots of balloons: red, blue and yellow." },
      { e: "🚪", ar: "تك تك! مين على الباب؟ ده {A}!", tr: "Tok tok! Meen 3ala el-bab? Da {A}!", en: "Knock knock! Who's at the door? It's {A}!" },
      { e: "🎁", ar: "{A} جاب لـ{N} هدية. {N} فتحها... عربية حمرا!", tr: "{A} gab le-{N} hedeyya. {N} fata7ha... 3arabeyya 7amra!", en: "{A} brought {N} a present. {N} opened it... a red car!" },
      { e: "🎶", ar: "كلنا غنينا: سنة حلوة يا جميل!", tr: "Kollena ghanneina: sana 7elwa ya gameel!", en: "We all sang: Happy birthday to you!" },
      { e: "🤗", ar: "{N} قال: شكرًا يا {A}، إنت أحسن صاحب!", tr: "{N} 2al: shokran ya {A}, enta a7san sa7eb!", en: "{N} said: Thank you {A}, you're the best friend!" },
    ],
  },
  {
    id: "teta", personal: true, cover: "👵", color: "#ffd166",
    title: { ar: "عند تيتة", en: "At Teta's House" },
    pages: [
      { e: "🏠", ar: "يوم الجمعة، {N} و{A} راحوا بيت تيتة.", tr: "Yom eg-gom3a, {N} w {A} ra7u beit teta.", en: "On Friday, {N} and {A} went to Teta's house." },
      { e: "👵❤️", ar: "تيتة قالت: أهلًا يا حبايبي! وحشتوني!", tr: "Teta 2alet: ahlan ya 7abaybi! Wa7ashtooni!", en: "Teta said: Welcome my darlings! I missed you!" },
      { e: "🍲", ar: "تيتة عملت ملوخية ورز. ريحتها حلوة أوي!", tr: "Teta 3amalet molokheyya w rozz. Ree7et-ha 7elwa awi!", en: "Teta made molokhia and rice. It smells sooo good!" },
      { e: "🍽️", ar: "{A} أكل طبق كبير. و{N} أكل طبقين!", tr: "{A} akal taba2 kebeer. W {N} akal taba2ein!", en: "{A} ate a big plate. And {N} ate two plates!" },
      { e: "📖", ar: "بعد الأكل، تيتة حكت لهم حدوتة.", tr: "Ba3d el-akl, teta 7akat-lohom 7addoota.", en: "After eating, Teta told them a story." },
      { e: "😴", ar: "{N} و{A} ناموا على الكنبة. تصبحوا على خير!", tr: "{N} w {A} namu 3ala el-kanaba. Tesba7u 3ala kheir!", en: "{N} and {A} fell asleep on the sofa. Good night!" },
    ],
  },
  {
    id: "pyramids", personal: true, cover: "🐪", color: "#f4a261",
    title: { ar: "رحلة الأهرامات", en: "Trip to the Pyramids" },
    pages: [
      { e: "☀️", ar: "الجو حر والشمس طالعة.", tr: "El-gaw 7arr wesh-shams tal3a.", en: "It's hot and the sun is out." },
      { e: "🚗", ar: "بابا ودّى {N} و{A} الأهرامات.", tr: "Baba wadda {N} w {A} el-ahramat.", en: "Baba took {N} and {A} to the pyramids." },
      { e: "🔺🔺🔺", ar: "{A} قال: الله! الهرم كبير أوي أوي!", tr: "{A} 2al: Allah! El-haram kebeer awi awi!", en: "{A} said: Wow! The pyramid is really, really big!" },
      { e: "🐪", ar: "ركبوا جمل اسمه سكر.", tr: "Rekbu gamal esmo Sokkar.", en: "They rode a camel called Sugar." },
      { e: "😂", ar: "الجمل مشي يمين وشمال، و{N} ضحك جامد.", tr: "El-gamal meshi yemeen w shemal, w {N} de7ek gamed.", en: "The camel walked right and left, and {N} laughed a lot." },
      { e: "📸", ar: "خدوا صورة مع أبو الهول. ابتسم!", tr: "Khadu soora ma3a Abu el-Hol. Ebtesem!", en: "They took a photo with the Sphinx. Smile!" },
    ],
  },
  {
    id: "beach", personal: true, cover: "🏖️", color: "#4cc9f0",
    title: { ar: "البحر في إسكندرية", en: "The Beach in Alexandria" },
    pages: [
      { e: "🚆", ar: "في الصيف، العيلة راحت إسكندرية.", tr: "Fes-seif, el-3eila ra7et Eskendereyya.", en: "In the summer, the family went to Alexandria." },
      { e: "🏰", ar: "{N} و{A} بنوا قلعة من الرملة.", tr: "{N} w {A} banu al3a men er-ramla.", en: "{N} and {A} built a castle out of sand." },
      { e: "🌊", ar: "جت موجة كبيرة... وطشششش! القلعة وقعت!", tr: "Gat mooga kebeera... w tashhhh! El-al3a we2e3et!", en: "A big wave came... SPLASH! The castle fell down!" },
      { e: "🍦", ar: "ماما جابت آيس كريم. {A} خد فراولة و{N} خد شوكولاتة.", tr: "Mama gabet ice cream. {A} khad farawla w {N} khad shokolata.", en: "Mama got ice cream. {A} had strawberry and {N} had chocolate." },
      { e: "🌅", ar: "الشمس غربت، والبحر بقى لونه برتقاني.", tr: "Esh-shams ghorbet, wel-ba7r ba2a loono borto2ani.", en: "The sun set, and the sea turned orange." },
    ],
  },
  {
    id: "rain", personal: true, cover: "🌈", color: "#9b5de5",
    title: { ar: "يوم المطرة", en: "The Rainy Day" },
    pages: [
      { e: "🌧️", ar: "النهارده الدنيا بتمطر.", tr: "En-naharda ed-donya betmattar.", en: "Today it's raining." },
      { e: "🏠", ar: "{N} و{A} مش هينزلوا الجنينة.", tr: "{N} w {A} mesh hayenzelu eg-geneina.", en: "{N} and {A} can't go out to the garden." },
      { e: "⛺", ar: "عملوا خيمة من البطاطين والمخدات.", tr: "3amalu kheima men el-batateen wel-makhaddat.", en: "They made a tent from blankets and pillows." },
      { e: "🔦", ar: "ولّعوا الكشاف وحكوا حواديت.", tr: "Walla3u el-kashaf w 7aku 7awadeet.", en: "They turned on the torch and told stories." },
      { e: "🌈", ar: "بعد شوية، المطرة وقفت وطلع قوس قزح!", tr: "Ba3d shwayya, el-matara we2fet w tele3 2os 2oza7!", en: "After a while, the rain stopped and a rainbow came out!" },
    ],
  },

  // ---- Classic story books ----
  {
    id: "cat", cover: "🐱", color: "#80ed99",
    title: { ar: "القطة مشمش", en: "Meshmesh the Cat" },
    pages: [
      { e: "🐱", ar: "دي قطة صغيرة اسمها مشمش.", tr: "Di 2otta soghayyara esmaha Meshmesh.", en: "This is a little cat called Meshmesh (Apricot)." },
      { e: "🧶", ar: "مشمش بتحب تلعب بكورة الصوف.", tr: "Meshmesh bet7ebb tel3ab be-koret es-soof.", en: "Meshmesh loves to play with the ball of wool." },
      { e: "🥛", ar: "مشمش بتقول: مياو! أنا عطشانة!", tr: "Meshmesh bet2ool: meyaw! Ana 3atshana!", en: "Meshmesh says: Meow! I'm thirsty!" },
      { e: "🐭", ar: "شافت فار! جريت وراه... بس الفار هرب.", tr: "Shafet far! Geryet warah... bass el-far hereb.", en: "She saw a mouse! She ran after it... but the mouse got away." },
      { e: "😴☀️", ar: "مشمش تعبت ونامت في الشمس.", tr: "Meshmesh te3bet w namet fesh-shams.", en: "Meshmesh got tired and slept in the sun." },
    ],
  },
  {
    id: "elephant", cover: "🐘", color: "#a0c4ff",
    title: { ar: "الفيل الجعان", en: "The Hungry Elephant" },
    pages: [
      { e: "🐘", ar: "الفيل فوفو جعان أوي.", tr: "El-feel Fofo ga3an awi.", en: "Fofo the elephant is very hungry." },
      { e: "🍌", ar: "أكل موزة... لسه جعان!", tr: "Akal mooza... lessa ga3an!", en: "He ate a banana... still hungry!" },
      { e: "🍉", ar: "أكل بطيخة... لسه جعان!", tr: "Akal batteekha... lessa ga3an!", en: "He ate a watermelon... still hungry!" },
      { e: "🥕🥕🥕", ar: "أكل جزر كتير... لسه جعان!", tr: "Akal gazar keteer... lessa ga3an!", en: "He ate lots of carrots... still hungry!" },
      { e: "🍞🍎🍇", ar: "أكل عيش وتفاح وعنب... بطنه بقت كبيرة!", tr: "Akal 3eish w toffa7 w 3enab... batno ba2et kebeera!", en: "He ate bread, apples and grapes... his tummy got big!" },
      { e: "😊", ar: "دلوقتي فوفو شبعان ومبسوط. الحمد لله!", tr: "Delwa2ti Fofo shab3an w mabsoot. El-7amdu lellah!", en: "Now Fofo is full and happy. Thank God!" },
    ],
  },
  {
    id: "sunmoon", cover: "🌙", color: "#ffbe0b",
    title: { ar: "الشمس والقمر", en: "The Sun and the Moon" },
    pages: [
      { e: "☀️", ar: "الصبح، الشمس بتصحى وتقول: صباح الخير!", tr: "Es-sob7, esh-shams betes7a w te2ool: saba7 el-kheir!", en: "In the morning, the sun wakes up and says: Good morning!" },
      { e: "🐓", ar: "الديك بيقول: كوكوكوكو!", tr: "Ed-deek bey2ool: kokokoko!", en: "The rooster says: Cock-a-doodle-doo!" },
      { e: "🌇", ar: "بالليل، الشمس تعبانة وعايزة تنام.", tr: "Bel-leil, esh-shams ta3bana w 3ayza tenam.", en: "At night, the sun is tired and wants to sleep." },
      { e: "🌙", ar: "القمر بيطلع ويقول: مسا الخير!", tr: "El-2amar beyetla3 w ye2ool: masa el-kheir!", en: "The moon comes up and says: Good evening!" },
      { e: "⭐⭐⭐", ar: "والنجوم بتلمع: واحد، اتنين، تلاتة...", tr: "Wen-negoom betelma3: wa7ed, etnein, talata...", en: "And the stars twinkle: one, two, three..." },
      { e: "😴", ar: "تصبحي على خير يا شمس. تصبح على خير يا قمر.", tr: "Tesba7i 3ala kheir ya shams. Tesba7 3ala kheir ya 2amar.", en: "Good night, sun. Good night, moon." },
    ],
  },
];

// ---------- Conversations (Noah & Amen) — animated scenes ----------
// s: "N" or "A" = who is talking
// act:  what the speaker does — wave, happy, jump, point, kick, eat, drink, think, sad, give, yawn, sleep, laugh
// prop: what appears in the scene — ball, kick, sandwich, banana, water, broken, toy, car, cars, hearts, stars, zzz, question
// both: true = both kids do the action
// scene: background — garden, park, kitchen, room, street, night
const CONVOS = [
  {
    id: "hello", e: "👋", title: "Saying Hello", tAr: "السلام", scene: "garden",
    lines: [
      { s: "A", ar: "أهلًا يا {N}!", tr: "Ahlan ya {N}!", en: "Hi {N}!", act: "wave" },
      { s: "N", ar: "أهلًا يا {A}! إزيك؟", tr: "Ahlan ya {A}! Ezzayak?", en: "Hi {A}! How are you?", act: "wave" },
      { s: "A", ar: "أنا كويس، الحمد لله. وإنت؟", tr: "Ana kwayyes, el-7amdu lellah. W enta?", en: "I'm good, thank God. And you?", act: "happy" },
      { s: "N", ar: "أنا كمان كويس!", tr: "Ana kaman kwayyes!", en: "I'm good too!", act: "jump" },
      { s: "A", ar: "يلا نلعب!", tr: "Yalla nel3ab!", en: "Let's play!", act: "point", prop: "ball" },
      { s: "N", ar: "يلا بينا!", tr: "Yalla beena!", en: "Let's go!", act: "happy", both: true, prop: "stars" },
    ],
  },
  {
    id: "football", e: "⚽", title: "Football in the Park", tAr: "الكورة", scene: "park",
    lines: [
      { s: "N", ar: "عايز تلعب كورة؟", tr: "3ayez tel3ab kora?", en: "Do you want to play football?", act: "point", prop: "ball" },
      { s: "A", ar: "آه طبعًا!", tr: "Aah tab3an!", en: "Yes, of course!", act: "jump", prop: "ball" },
      { s: "N", ar: "أنا هشوط... جوووون!", tr: "Ana hashoot... goooon!", en: "I'm going to kick... GOAL!", act: "kick", prop: "kick" },
      { s: "A", ar: "برافو عليك!", tr: "Bravo 3aleik!", en: "Well done!", act: "happy", prop: "stars" },
      { s: "N", ar: "دورك يا {A}!", tr: "Doorak ya {A}!", en: "Your turn, {A}!", act: "point", prop: "ball" },
      { s: "A", ar: "جوووون! واحد واحد!", tr: "Goooon! Wa7ed wa7ed!", en: "GOAL! One-one!", act: "kick", prop: "kick" },
    ],
  },
  {
    id: "snack", e: "🥪", title: "Snack Time", tAr: "وقت الأكل", scene: "kitchen",
    lines: [
      { s: "A", ar: "أنا جعان.", tr: "Ana ga3an.", en: "I'm hungry.", act: "sad" },
      { s: "N", ar: "عايز تاكل إيه؟", tr: "3ayez takol eih?", en: "What do you want to eat?", act: "think", prop: "question" },
      { s: "A", ar: "عايز ساندويتش جبنة.", tr: "3ayez sandwitsh gebna.", en: "I want a cheese sandwich.", act: "eat", prop: "sandwich" },
      { s: "N", ar: "وأنا عايز موزة.", tr: "W ana 3ayez mooza.", en: "And I want a banana.", act: "eat", prop: "banana" },
      { s: "A", ar: "ممكن مية لو سمحت؟", tr: "Momken mayya law sama7t?", en: "Can I have some water, please?", act: "point" },
      { s: "N", ar: "اتفضل!", tr: "Etfaddal!", en: "Here you go!", act: "give", prop: "water" },
      { s: "A", ar: "شكرًا!", tr: "Shokran!", en: "Thank you!", act: "drink" },
      { s: "N", ar: "العفو.", tr: "El-3afw.", en: "You're welcome.", act: "happy", prop: "hearts" },
    ],
  },
  {
    id: "feelings", e: "💛", title: "Feelings", tAr: "المشاعر", scene: "room",
    lines: [
      { s: "N", ar: "مالك يا {A}؟ زعلان ليه؟", tr: "Malak ya {A}? Za3lan leih?", en: "What's wrong, {A}? Why are you sad?", act: "think", prop: "question" },
      { s: "A", ar: "اللعبة بتاعتي اتكسرت.", tr: "El-le3ba beta3ti etkasaret.", en: "My toy broke.", act: "sad", prop: "broken" },
      { s: "N", ar: "ماتزعلش! تعالى نلعب باللعبة بتاعتي.", tr: "Matez3alsh! Ta3ala nel3ab bel-le3ba beta3ti.", en: "Don't be sad! Come, let's play with my toy.", act: "give", prop: "toy" },
      { s: "A", ar: "بجد؟ شكرًا يا {N}! أنا مبسوط دلوقتي.", tr: "Begad? Shokran ya {N}! Ana mabsoot delwa2ti.", en: "Really? Thanks {N}! I'm happy now.", act: "jump", prop: "stars" },
      { s: "N", ar: "إحنا صحاب!", tr: "E7na so7ab!", en: "We're friends!", act: "happy", both: true, prop: "hearts" },
    ],
  },
  {
    id: "colors", e: "🚗", title: "Cars & Colors", tAr: "الألوان", scene: "street",
    lines: [
      { s: "A", ar: "بص! عربية!", tr: "Boss! 3arabeyya!", en: "Look! A car!", act: "point", prop: "car" },
      { s: "N", ar: "لونها إيه؟", tr: "Loonha eih?", en: "What color is it?", act: "think", prop: "question" },
      { s: "A", ar: "لونها أحمر.", tr: "Loonha a7mar.", en: "It's red.", act: "point", prop: "car" },
      { s: "N", ar: "وفيه كام عربية؟", tr: "W fee kam 3arabeyya?", en: "And how many cars are there?", act: "think", prop: "question" },
      { s: "A", ar: "واحد، اتنين، تلاتة... تلات عربيات!", tr: "Wa7ed, etnein, talata... talat 3arabeyyat!", en: "One, two, three... three cars!", act: "point", prop: "cars" },
      { s: "N", ar: "شاطر يا {A}!", tr: "Shater ya {A}!", en: "Clever, {A}!", act: "happy", prop: "stars" },
    ],
  },
  {
    id: "bedtime", e: "🌙", title: "Bedtime", tAr: "وقت النوم", scene: "night",
    lines: [
      { s: "N", ar: "أنا عايز أنام.", tr: "Ana 3ayez anam.", en: "I want to sleep.", act: "yawn" },
      { s: "A", ar: "وأنا كمان.", tr: "W ana kaman.", en: "Me too.", act: "yawn" },
      { s: "N", ar: "النهارده كان يوم حلو!", tr: "En-naharda kan yom 7elw!", en: "Today was a nice day!", act: "happy", prop: "stars" },
      { s: "A", ar: "أيوه! بكرة نلعب تاني.", tr: "Aywa! Bokra nel3ab tani.", en: "Yes! Tomorrow we'll play again.", act: "laugh" },
      { s: "N", ar: "تصبح على خير يا {A}.", tr: "Tesba7 3ala kheir ya {A}.", en: "Good night, {A}.", act: "wave" },
      { s: "A", ar: "وإنت من أهله يا {N}.", tr: "W enta men ahlo ya {N}.", en: "Good night to you too, {N}.", act: "sleep", both: true, prop: "zzz" },
    ],
  },
];

// ---------- Word cards ----------
const WORDS = [
  { id: "numbers", e: "🔢", title: "Numbers", items: [
    { e: "1️⃣", ar: "واحد", tr: "wa7ed", en: "one" },
    { e: "2️⃣", ar: "اتنين", tr: "etnein", en: "two" },
    { e: "3️⃣", ar: "تلاتة", tr: "talata", en: "three" },
    { e: "4️⃣", ar: "أربعة", tr: "arba3a", en: "four" },
    { e: "5️⃣", ar: "خمسة", tr: "khamsa", en: "five" },
    { e: "6️⃣", ar: "ستة", tr: "setta", en: "six" },
    { e: "7️⃣", ar: "سبعة", tr: "sab3a", en: "seven" },
    { e: "8️⃣", ar: "تمانية", tr: "tamanya", en: "eight" },
    { e: "9️⃣", ar: "تسعة", tr: "tes3a", en: "nine" },
    { e: "🔟", ar: "عشرة", tr: "3ashara", en: "ten" },
  ]},
  { id: "colors", e: "🎨", title: "Colors", items: [
    { e: "🔴", ar: "أحمر", tr: "a7mar", en: "red" },
    { e: "🔵", ar: "أزرق", tr: "azra2", en: "blue" },
    { e: "🟡", ar: "أصفر", tr: "asfar", en: "yellow" },
    { e: "🟢", ar: "أخضر", tr: "akhdar", en: "green" },
    { e: "🟠", ar: "برتقاني", tr: "borto2ani", en: "orange" },
    { e: "🟣", ar: "بنفسجي", tr: "banafsegi", en: "purple" },
    { e: "⚫", ar: "أسود", tr: "eswed", en: "black" },
    { e: "⚪", ar: "أبيض", tr: "abyad", en: "white" },
  ]},
  { id: "family", e: "👨‍👩‍👦", title: "Family", items: [
    { e: "👩", g: "f", ar: "ماما", tr: "mama", en: "mum" },
    { e: "👨", ar: "بابا", tr: "baba", en: "dad" },
    { e: "👵", g: "f", ar: "تيتة", tr: "teta", en: "grandma" },
    { e: "👴", ar: "جدو", tr: "geddo", en: "grandpa" },
    { e: "👦", ar: "أخ", tr: "akh", en: "brother" },
    { e: "👧", g: "f", ar: "أخت", tr: "okht", en: "sister" },
    { e: "👨", ar: "عمو", tr: "3ammo", en: "uncle (dad's side)" },
    { e: "👩", g: "f", ar: "طنط", tr: "tant", en: "auntie" },
  ]},
  { id: "animals", e: "🐾", title: "Animals", items: [
    { e: "🐱", g: "f", ar: "قطة", tr: "2otta", en: "cat" },
    { e: "🐶", ar: "كلب", tr: "kalb", en: "dog" },
    { e: "🐦", g: "f", ar: "عصفورة", tr: "3asfoora", en: "bird" },
    { e: "🐟", g: "f", ar: "سمكة", tr: "samaka", en: "fish" },
    { e: "🐪", ar: "جمل", tr: "gamal", en: "camel" },
    { e: "🐘", ar: "فيل", tr: "feel", en: "elephant" },
    { e: "🦁", ar: "أسد", tr: "asad", en: "lion" },
    { e: "🐒", ar: "قرد", tr: "2erd", en: "monkey" },
  ]},
  { id: "food", e: "🍎", title: "Food", items: [
    { e: "🍞", ar: "عيش", tr: "3eish", en: "bread" },
    { e: "🧀", g: "f", ar: "جبنة", tr: "gebna", en: "cheese" },
    { e: "🥛", ar: "لبن", tr: "laban", en: "milk" },
    { e: "💧", g: "f", ar: "مية", tr: "mayya", en: "water" },
    { e: "🍎", g: "f", ar: "تفاحة", tr: "tuffa7a", en: "apple" },
    { e: "🍌", g: "f", ar: "موزة", tr: "mooza", en: "banana" },
    { e: "🍉", ar: "بطيخ", tr: "batteekh", en: "watermelon" },
    { e: "🍫", g: "f", ar: "شوكولاتة", tr: "shokolata", en: "chocolate" },
  ]},
  { id: "phrases", e: "💬", title: "Magic Words", items: [
    { e: "👋", ar: "أهلًا", tr: "ahlan", en: "hello" },
    { e: "🌞", ar: "صباح الخير", tr: "saba7 el-kheir", en: "good morning" },
    { e: "🙏", ar: "لو سمحت", tr: "law sama7t", en: "please" },
    { e: "💐", ar: "شكرًا", tr: "shokran", en: "thank you" },
    { e: "✅", ar: "أيوه", tr: "aywa", en: "yes" },
    { e: "❌", ar: "لأ", tr: "la2", en: "no" },
    { e: "❤️", ar: "بحبك", tr: "ba7ebbak", en: "I love you" },
    { e: "👋", ar: "مع السلامة", tr: "ma3a es-salama", en: "goodbye" },
  ]},
];

// ---------- Lessons & journey ----------
const TOPICS = {
  numbers: { ar: "الأرقام", tr: "el-arqam", en: "numbers", scene: "room" },
  colors:  { ar: "الألوان", tr: "el-alwan", en: "colors", scene: "garden" },
  family:  { ar: "العيلة", tr: "el-3eila", en: "the family", scene: "room" },
  animals: { ar: "الحيوانات", tr: "el-7ayawanat", en: "animals", scene: "park" },
  food:    { ar: "الأكل", tr: "el-akl", en: "food", scene: "kitchen" },
  phrases: { ar: "الكلمات السحرية", tr: "el-kelmat es-se7reyya", en: "magic words", scene: "garden" },
};
// Things to count in the numbers lesson (1 → 10)
const COUNT_E = ["🍎", "⚽", "🐟", "⭐", "🎈", "🍌", "🚗", "🐥", "🍪", "🌸"];
// What the kids do while saying each magic word
const PHRASE_ACTS = ["wave", "happy", "point", "happy", "jump", "think", "happy", "wave"];

// The journey map: zones from basics to big stories.
// Each step: id (lesson/conversation id, or a special page), emoji, English, Arabic.
const JOURNEY = [
  { zone: "garden", en: "The Garden", ar: "الجنينة", steps: [
    { id: "abc1", e: "🔤", en: "Letters 1", ar: "الحروف ١" },
    { id: "phrases", e: "👋", en: "Magic Words", ar: "كلمات سحرية" },
    { id: "numbers", e: "🔢", en: "Numbers", ar: "الأرقام" },
    { id: "abc2", e: "🔤", en: "Letters 2", ar: "الحروف ٢" },
    { id: "colors", e: "🎨", en: "Colors", ar: "الألوان" },
  ]},
  { zone: "nile", en: "The Nile", ar: "النيل", steps: [
    { id: "family", e: "👨‍👩‍👦", en: "Family", ar: "العيلة" },
    { id: "abc3", e: "🔤", en: "Letters 3", ar: "الحروف ٣" },
    { id: "animals", e: "🐪", en: "Animals", ar: "الحيوانات" },
    { id: "food", e: "🍎", en: "Food", ar: "الأكل" },
    { id: "abc4", e: "🔤", en: "Letters 4", ar: "الحروف ٤" },
  ]},
  { zone: "desert", en: "The Desert", ar: "الصحرا", steps: [
    { id: "hello", e: "💬", en: "Say Hello", ar: "السلام" },
    { id: "snack", e: "🥪", en: "Snack Time", ar: "وقت الأكل" },
    { id: "colors-talk", conv: "colors", e: "🚗", en: "Cars & Colors", ar: "الألوان" },
    { id: "football", e: "⚽", en: "Football", ar: "الكورة" },
    { id: "feelings", e: "💛", en: "Feelings", ar: "المشاعر" },
    { id: "bedtime", e: "🌙", en: "Bedtime", ar: "وقت النوم" },
  ]},
  { zone: "pyramids", en: "The Pyramids", ar: "الأهرامات", steps: [
    { id: "books", e: "📚", en: "Story Books", ar: "الحواديت", href: "#/books" },
    { id: "mystories", e: "💛", en: "{N} & {A}'s Stories", ar: "حكاياتنا", href: "#/mystories" },
    { id: "champion", e: "🏆", en: "Big Quiz", ar: "المسابقة", href: "#/games" },
  ]},
];

// Listen & Tap levels: 10 words each; more pictures to choose from as the levels go up. Level 15 mixes them all.
const LISTEN_LEVELS = [
 {
  "en": "Animals",
  "ar": "الحيوانات",
  "icon": "🐶",
  "choices": 2,
  "words": [
   {
    "e": "🐱",
    "ar": "قطة",
    "en": "cat"
   },
   {
    "e": "🐶",
    "ar": "كلب",
    "en": "dog"
   },
   {
    "e": "🐦",
    "ar": "عصفورة",
    "en": "bird"
   },
   {
    "e": "🐟",
    "ar": "سمكة",
    "en": "fish"
   },
   {
    "e": "🐪",
    "ar": "جمل",
    "en": "camel"
   },
   {
    "e": "🐘",
    "ar": "فيل",
    "en": "elephant"
   },
   {
    "e": "🦁",
    "ar": "أسد",
    "en": "lion"
   },
   {
    "e": "🐒",
    "ar": "قرد",
    "en": "monkey"
   },
   {
    "e": "🐰",
    "ar": "أرنب",
    "en": "rabbit"
   },
   {
    "e": "🦆",
    "ar": "بطة",
    "en": "duck"
   }
  ]
 },
 {
  "en": "Yummy food",
  "ar": "الأكل",
  "icon": "🍞",
  "choices": 2,
  "words": [
   {
    "e": "🍞",
    "ar": "عيش",
    "en": "bread"
   },
   {
    "e": "🧀",
    "ar": "جبنة",
    "en": "cheese"
   },
   {
    "e": "🥛",
    "ar": "لبن",
    "en": "milk"
   },
   {
    "e": "💧",
    "ar": "مية",
    "en": "water"
   },
   {
    "e": "🍎",
    "ar": "تفاحة",
    "en": "apple"
   },
   {
    "e": "🍌",
    "ar": "موزة",
    "en": "banana"
   },
   {
    "e": "🍉",
    "ar": "بطيخ",
    "en": "watermelon"
   },
   {
    "e": "🍫",
    "ar": "شوكولاتة",
    "en": "chocolate"
   },
   {
    "e": "🍚",
    "ar": "رز",
    "en": "rice"
   },
   {
    "e": "🍋",
    "ar": "لمون",
    "en": "lemon"
   }
  ]
 },
 {
  "en": "Colors",
  "ar": "الألوان",
  "icon": "🎨",
  "choices": 3,
  "words": [
   {
    "e": "🔴",
    "ar": "أحمر",
    "en": "red"
   },
   {
    "e": "🔵",
    "ar": "أزرق",
    "en": "blue"
   },
   {
    "e": "🟡",
    "ar": "أصفر",
    "en": "yellow"
   },
   {
    "e": "🟢",
    "ar": "أخضر",
    "en": "green"
   },
   {
    "e": "🟠",
    "ar": "برتقاني",
    "en": "orange"
   },
   {
    "e": "🟣",
    "ar": "بنفسجي",
    "en": "purple"
   },
   {
    "e": "⚫",
    "ar": "أسود",
    "en": "black"
   },
   {
    "e": "⚪",
    "ar": "أبيض",
    "en": "white"
   },
   {
    "e": "🩷",
    "ar": "بمبي",
    "en": "pink"
   },
   {
    "e": "🟤",
    "ar": "بني",
    "en": "brown"
   }
  ]
 },
 {
  "en": "People",
  "ar": "الناس",
  "icon": "👨‍👩‍👦",
  "choices": 3,
  "words": [
   {
    "e": "👩",
    "ar": "ماما",
    "en": "mom"
   },
   {
    "e": "👨",
    "ar": "بابا",
    "en": "dad"
   },
   {
    "e": "👵",
    "ar": "تيتة",
    "en": "grandma"
   },
   {
    "e": "👴",
    "ar": "جدو",
    "en": "grandpa"
   },
   {
    "e": "👶",
    "ar": "بيبي",
    "en": "baby"
   },
   {
    "e": "👦",
    "ar": "أخ",
    "en": "brother"
   },
   {
    "e": "👧",
    "ar": "أخت",
    "en": "sister"
   },
   {
    "e": "🧑‍⚕️",
    "ar": "دكتور",
    "en": "doctor"
   },
   {
    "e": "👮",
    "ar": "عسكري",
    "en": "police officer"
   },
   {
    "e": "🧑‍🍳",
    "ar": "شيف",
    "en": "chef"
   }
  ]
 },
 {
  "en": "Numbers",
  "ar": "الأرقام",
  "icon": "🔢",
  "choices": 3,
  "words": [
   {
    "e": "1️⃣",
    "ar": "واحد",
    "en": "one"
   },
   {
    "e": "2️⃣",
    "ar": "اتنين",
    "en": "two"
   },
   {
    "e": "3️⃣",
    "ar": "تلاتة",
    "en": "three"
   },
   {
    "e": "4️⃣",
    "ar": "أربعة",
    "en": "four"
   },
   {
    "e": "5️⃣",
    "ar": "خمسة",
    "en": "five"
   },
   {
    "e": "6️⃣",
    "ar": "ستة",
    "en": "six"
   },
   {
    "e": "7️⃣",
    "ar": "سبعة",
    "en": "seven"
   },
   {
    "e": "8️⃣",
    "ar": "تمانية",
    "en": "eight"
   },
   {
    "e": "9️⃣",
    "ar": "تسعة",
    "en": "nine"
   },
   {
    "e": "🔟",
    "ar": "عشرة",
    "en": "ten"
   }
  ]
 },
 {
  "en": "Fruit & veg",
  "ar": "الفاكهة والخضار",
  "icon": "🍓",
  "choices": 4,
  "words": [
   {
    "e": "🍓",
    "ar": "فراولة",
    "en": "strawberry"
   },
   {
    "e": "🍇",
    "ar": "عنب",
    "en": "grapes"
   },
   {
    "e": "🍊",
    "ar": "برتقانة",
    "en": "orange"
   },
   {
    "e": "🥒",
    "ar": "خيارة",
    "en": "cucumber"
   },
   {
    "e": "🍅",
    "ar": "طماطماية",
    "en": "tomato"
   },
   {
    "e": "🥕",
    "ar": "جزرة",
    "en": "carrot"
   },
   {
    "e": "🍎",
    "ar": "تفاحة",
    "en": "apple"
   },
   {
    "e": "🍌",
    "ar": "موزة",
    "en": "banana"
   },
   {
    "e": "🍉",
    "ar": "بطيخ",
    "en": "watermelon"
   },
   {
    "e": "🍋",
    "ar": "لمون",
    "en": "lemon"
   }
  ]
 },
 {
  "en": "My body",
  "ar": "جسمي",
  "icon": "👂",
  "choices": 4,
  "words": [
   {
    "e": "👁️",
    "ar": "عين",
    "en": "eye"
   },
   {
    "e": "👂",
    "ar": "ودن",
    "en": "ear"
   },
   {
    "e": "👃",
    "ar": "مناخير",
    "en": "nose"
   },
   {
    "e": "👄",
    "ar": "بق",
    "en": "mouth"
   },
   {
    "e": "✋",
    "ar": "إيد",
    "en": "hand"
   },
   {
    "e": "🦵",
    "ar": "رجل",
    "en": "leg"
   },
   {
    "e": "🦷",
    "ar": "سنان",
    "en": "teeth"
   },
   {
    "e": "☝️",
    "ar": "صباع",
    "en": "finger"
   },
   {
    "e": "💇",
    "ar": "شعر",
    "en": "hair"
   },
   {
    "e": "💪",
    "ar": "دراع",
    "en": "arm"
   }
  ]
 },
 {
  "en": "Clothes",
  "ar": "الهدوم",
  "icon": "👕",
  "choices": 4,
  "words": [
   {
    "e": "👕",
    "ar": "تيشيرت",
    "en": "T-shirt"
   },
   {
    "e": "👖",
    "ar": "بنطلون",
    "en": "trousers"
   },
   {
    "e": "👗",
    "ar": "فستان",
    "en": "dress"
   },
   {
    "e": "👞",
    "ar": "جزمة",
    "en": "shoes"
   },
   {
    "e": "👟",
    "ar": "كوتشي",
    "en": "sneakers"
   },
   {
    "e": "🧦",
    "ar": "شراب",
    "en": "socks"
   },
   {
    "e": "🧢",
    "ar": "كاب",
    "en": "cap"
   },
   {
    "e": "🧥",
    "ar": "جاكيت",
    "en": "jacket"
   },
   {
    "e": "👓",
    "ar": "نضارة",
    "en": "glasses"
   },
   {
    "e": "🎒",
    "ar": "شنطة",
    "en": "bag"
   }
  ]
 },
 {
  "en": "At home",
  "ar": "في البيت",
  "icon": "🏠",
  "choices": 4,
  "words": [
   {
    "e": "🏠",
    "ar": "بيت",
    "en": "house"
   },
   {
    "e": "🚪",
    "ar": "باب",
    "en": "door"
   },
   {
    "e": "🛏️",
    "ar": "سرير",
    "en": "bed"
   },
   {
    "e": "🪑",
    "ar": "كرسي",
    "en": "chair"
   },
   {
    "e": "🛋️",
    "ar": "كنبة",
    "en": "sofa"
   },
   {
    "e": "🪟",
    "ar": "شباك",
    "en": "window"
   },
   {
    "e": "🕰️",
    "ar": "ساعة",
    "en": "clock"
   },
   {
    "e": "📺",
    "ar": "تلفزيون",
    "en": "TV"
   },
   {
    "e": "🔑",
    "ar": "مفتاح",
    "en": "key"
   },
   {
    "e": "💡",
    "ar": "لمبة",
    "en": "light bulb"
   }
  ]
 },
 {
  "en": "Things that go",
  "ar": "المواصلات",
  "icon": "🚗",
  "choices": 4,
  "words": [
   {
    "e": "🚗",
    "ar": "عربية",
    "en": "car"
   },
   {
    "e": "🚌",
    "ar": "أتوبيس",
    "en": "bus"
   },
   {
    "e": "🚆",
    "ar": "قطر",
    "en": "train"
   },
   {
    "e": "✈️",
    "ar": "طيارة",
    "en": "plane"
   },
   {
    "e": "⛵",
    "ar": "مركب",
    "en": "boat"
   },
   {
    "e": "🚲",
    "ar": "عجلة",
    "en": "bike"
   },
   {
    "e": "🏍️",
    "ar": "موتوسيكل",
    "en": "motorbike"
   },
   {
    "e": "🚀",
    "ar": "صاروخ",
    "en": "rocket"
   },
   {
    "e": "🚕",
    "ar": "تاكسي",
    "en": "taxi"
   },
   {
    "e": "🚑",
    "ar": "إسعاف",
    "en": "ambulance"
   }
  ]
 },
 {
  "en": "Sky & nature",
  "ar": "الطبيعة",
  "icon": "🌈",
  "choices": 5,
  "words": [
   {
    "e": "☀️",
    "ar": "شمس",
    "en": "sun"
   },
   {
    "e": "🌙",
    "ar": "قمر",
    "en": "moon"
   },
   {
    "e": "⭐",
    "ar": "نجمة",
    "en": "star"
   },
   {
    "e": "☁️",
    "ar": "سحابة",
    "en": "cloud"
   },
   {
    "e": "🌧️",
    "ar": "مطر",
    "en": "rain"
   },
   {
    "e": "🌳",
    "ar": "شجرة",
    "en": "tree"
   },
   {
    "e": "🌹",
    "ar": "وردة",
    "en": "flower"
   },
   {
    "e": "🌊",
    "ar": "بحر",
    "en": "sea"
   },
   {
    "e": "⛰️",
    "ar": "جبل",
    "en": "mountain"
   },
   {
    "e": "🌈",
    "ar": "قوس قزح",
    "en": "rainbow"
   }
  ]
 },
 {
  "en": "Toys & fun",
  "ar": "اللعب",
  "icon": "🧸",
  "choices": 5,
  "words": [
   {
    "e": "⚽",
    "ar": "كورة",
    "en": "ball"
   },
   {
    "e": "🧸",
    "ar": "دبدوب",
    "en": "teddy bear"
   },
   {
    "e": "🎈",
    "ar": "بلونة",
    "en": "balloon"
   },
   {
    "e": "🪁",
    "ar": "طيارة ورق",
    "en": "kite"
   },
   {
    "e": "🖍️",
    "ar": "ألوان",
    "en": "crayons"
   },
   {
    "e": "📖",
    "ar": "كتاب",
    "en": "book"
   },
   {
    "e": "🥁",
    "ar": "طبلة",
    "en": "drum"
   },
   {
    "e": "🎸",
    "ar": "جيتار",
    "en": "guitar"
   },
   {
    "e": "🎁",
    "ar": "هدية",
    "en": "present"
   },
   {
    "e": "🧱",
    "ar": "مكعبات",
    "en": "blocks"
   }
  ]
 },
 {
  "en": "Farm & wild",
  "ar": "حيوانات تانية",
  "icon": "🦒",
  "choices": 5,
  "words": [
   {
    "e": "🐴",
    "ar": "حصان",
    "en": "horse"
   },
   {
    "e": "🐑",
    "ar": "خروف",
    "en": "sheep"
   },
   {
    "e": "🦒",
    "ar": "زرافة",
    "en": "giraffe"
   },
   {
    "e": "🐸",
    "ar": "ضفدع",
    "en": "frog"
   },
   {
    "e": "🐻",
    "ar": "دب",
    "en": "bear"
   },
   {
    "e": "🦊",
    "ar": "ثعلب",
    "en": "fox"
   },
   {
    "e": "🐄",
    "ar": "بقرة",
    "en": "cow"
   },
   {
    "e": "🐔",
    "ar": "فرخة",
    "en": "chicken"
   },
   {
    "e": "🦋",
    "ar": "فراشة",
    "en": "butterfly"
   },
   {
    "e": "🦌",
    "ar": "غزالة",
    "en": "deer"
   }
  ]
 },
 {
  "en": "Kitchen & treats",
  "ar": "المطبخ",
  "icon": "🍦",
  "choices": 6,
  "words": [
   {
    "e": "🥚",
    "ar": "بيض",
    "en": "eggs"
   },
   {
    "e": "🧃",
    "ar": "عصير",
    "en": "juice"
   },
   {
    "e": "🍦",
    "ar": "آيس كريم",
    "en": "ice cream"
   },
   {
    "e": "🎂",
    "ar": "كيكة",
    "en": "cake"
   },
   {
    "e": "🍿",
    "ar": "فشار",
    "en": "popcorn"
   },
   {
    "e": "🍕",
    "ar": "بيتزا",
    "en": "pizza"
   },
   {
    "e": "🍲",
    "ar": "شوربة",
    "en": "soup"
   },
   {
    "e": "🥄",
    "ar": "معلقة",
    "en": "spoon"
   },
   {
    "e": "🍽️",
    "ar": "طبق",
    "en": "plate"
   },
   {
    "e": "🧀",
    "ar": "جبنة",
    "en": "cheese"
   }
  ]
 },
 {
  "en": "Champion!",
  "ar": "البطل",
  "icon": "🏆",
  "choices": 6,
  "words": []
 }
];
