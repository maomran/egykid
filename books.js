// =============================================================
//  English picture books to read aloud to the kids.
//  {N} / {A} = the kids' names. {{Yalla|يلا|Let's go}} = an
//  Egyptian Arabic word: shown highlighted, tap it to hear it.
//  Each page: scene (background), kids (who is in the picture and
//  what they do), items ([emoji, left %, top %, size rem, motion]).
// =============================================================
const BOOKS = [
  {
    id: "puppy", bi: true, cover: "🐶", color: "#4cc3e6", title: "{N}'s Puppy Day",
    pages: [
      { scene: "garden", kids: { N: "happy" }, items: [["🌷", 70, 62, 2.4]], text: "One sunny morning, {N} skipped into the garden in his paw-print pajamas.", ar: "الصبح، {N} دخل الجنينة بيتنطط بالبيجامة.", tr: "Es-sob7, {N} dakhal eg-gneina beyetnatat bel-bijama." },
      { scene: "garden", kids: { N: "think" }, items: [["🌷", 62, 60, 3], ["🐶", 66, 66, 2.2, "peek"]], text: "Woof! Woof! Something was hiding behind the flowers...", ar: "هو هو! فيه حاجة مستخبية ورا الورد...", tr: "Hao hao! Fih 7aga mestakhabeya wara el-ward..." },
      { scene: "garden", kids: { N: "wave" }, items: [["🐶", 58, 64, 3.2, "wag"]], text: "It was a little puppy! {N} waved and said, {{Ahlan|أهلًا|hello}}!", ar: "ده كلب صغير! {N} شاور وقال: أهلًا!", tr: "Da kalb soghayyar! {N} shawer w 2al: ahlan!" },
      { scene: "garden", kids: { N: "laugh" }, items: [["🐶", 58, 64, 3.2, "wag"]], text: "The puppy wagged his tail. Wag, wag, wag! {N} wiggled his arms. Wiggle, wiggle, wiggle!", ar: "الكلب هز ديله. هز، هز، هز! و{N} هز إيديه.", tr: "El-kalb hazz deilo. Hazz, hazz, hazz! W {N} hazz eideih." },
      { scene: "garden", kids: { N: "happy", A: "point" }, items: [["🐶", 50, 66, 3, "wag"]], text: "{A} came running. {{Kalb|كلب|dog}}! he shouted. That's how you say dog in Arabic.", ar: "{A} جه يجري وزعق: كلب!", tr: "{A} geh yegri w ze3e2: kalb!" },
      { scene: "garden", kids: { N: "jump", A: "jump" }, items: [["🐶", 50, 70, 3, "run"]], text: "They played chase all around the garden. Round and round and round!", ar: "لعبوا مسّاكة في الجنينة كلها. لف ولف ولف!", tr: "Le3bo massaka feg-gneina kollaha. Leff w leff w leff!" },
      { scene: "garden", kids: { N: "yawn", A: "yawn" }, items: [["🐶", 50, 70, 2.6], ["💤", 54, 56, 1.8, "float"]], text: "The puppy was sleepy. So were {N} and {A}. Yaaawn!", ar: "الكلب نعس. و{N} و{A} نعسوا كمان.", tr: "El-kalb ne3es. W {N} w {A} ne3so kaman." },
      { scene: "garden", kids: { N: "wave", A: "wave" }, items: [["🐶", 50, 66, 3, "wag"], ["💛", 50, 50, 2, "float"]], text: "{{Ma3a es-salama|مع السلامة|goodbye}}, puppy! See you tomorrow. The end.", ar: "مع السلامة يا جرو! نشوفك بكرة. توتة توتة خلصت الحدوتة.", tr: "Ma3a es-salama ya garw! Nshoofak bokra. Tota tota, khelset el-7addoota." },
    ],
  },
  {
    id: "ball", bi: true, cover: "⚽", color: "#80ed99", title: "The Big Bouncy Ball",
    pages: [
      { scene: "park", kids: { N: "happy", A: "happy" }, items: [["⚽", 50, 70, 2.6, "bounce"]], text: "{N} and {A} went to the park with a big, bouncy ball.", ar: "{N} و{A} راحوا الجنينة بكورة كبيرة بتنط.", tr: "{N} w {A} ra7u eg-gneina be-kora kebeera betnott." },
      { scene: "park", kids: { N: "happy", A: "point" }, items: [["⚽", 50, 72, 2.6]], text: "{{Yalla|يلا|let's go}}! said {A}. That means let's go!", ar: "{A} قال: يلا!", tr: "{A} 2al: yalla!" },
      { scene: "park", kids: { N: "kick", A: "happy" }, items: [["⚽", 50, 30, 2.6, "spin"]], text: "{N} kicked the ball. BOING! Up it went, high into the sky!", ar: "{N} شاط الكورة. طلعت فوق في السما!", tr: "{N} shaat el-kora. Tel3et fo2 fes-sama!" },
      { scene: "park", kids: { N: "think", A: "think" }, items: [["⚽", 11, 34, 2]], text: "Up, up, up... and the ball landed right in the tree!", ar: "فوق، فوق، فوق... والكورة وقعت في الشجرة!", tr: "Fo2, fo2, fo2... wel-kora we2e3et fesh-shagara!" },
      { scene: "park", kids: { N: "sad", A: "think" }, items: [["⚽", 11, 34, 2], ["❓", 50, 46, 2.2, "bounce"]], text: "{{Ya salaam|يا سلام|oh my}}! said {N}. How will we get it down?", ar: "{N} قال: يا سلام! هننزلها إزاي؟", tr: "{N} 2al: ya salaam! Hanenazzelha ezzay?" },
      { scene: "park", kids: { N: "point", A: "point" }, items: [["⚽", 11, 34, 2], ["🐦", 20, 24, 2, "flap"]], text: "Tweet, tweet! A little bird flew to the tree and gave the ball a push with its beak.", ar: "عصفورة صغيرة طارت للشجرة وزقت الكورة بمنقارها.", tr: "3asfoora soghayyara taret lesh-shagara w za22et el-kora be-man2arha." },
      { scene: "park", kids: { N: "jump", A: "jump" }, items: [["⚽", 40, 70, 2.6, "bounce"], ["🐦", 20, 24, 2, "flap"]], text: "Down came the ball. Bounce, bounce, bounce!", ar: "الكورة نزلت. نط، نط، نط!", tr: "El-kora nezlet. Natt, natt, natt!" },
      { scene: "park", kids: { N: "wave", A: "wave" }, items: [["🐦", 50, 30, 2.2, "flap"], ["💛", 50, 48, 2, "float"]], text: "{{Shokran|شكرًا|thank you}}, little bird! said the boys. And they played until the sun went down. The end.", ar: "الولاد قالوا: شكرًا يا عصفورة! ولعبوا لحد ما الشمس غابت.", tr: "El-wlad 2alu: shokran ya 3asfoora! W le3bo le7add ma esh-shams ghabet." },
    ],
  },
  {
    id: "cookies", bi: true, cover: "🍪", color: "#ffd166", title: "Cookies with Teta",
    pages: [
      { scene: "kitchen", kids: { N: "happy", A: "happy" }, items: [["👵", 50, 52, 4]], text: "Teta's kitchen smelled sweet and warm.", ar: "مطبخ تيتة ريحته حلوة ودافية.", tr: "Matbakh teta ree7to 7elwa w dafya." },
      { scene: "kitchen", kids: { N: "wave", A: "wave" }, items: [["👵", 50, 52, 4, "wag"], ["❤️", 50, 36, 1.8, "float"]], text: "{{Ahlan ya 7abaybi|أهلًا يا حبايبي|welcome, my darlings}}! said Teta. That means welcome, my darlings!", ar: "تيتة قالت: أهلًا يا حبايبي!", tr: "Teta 2alet: ahlan ya 7abaybi!" },
      { scene: "kitchen", kids: { N: "happy", A: "happy" }, items: [["👵", 50, 50, 3.4], ["🥣", 50, 70, 2.4]], text: "Today they were making {{ka7k|كحك|Eid cookies}}, yummy cookies for Eid!", ar: "النهارده بيعملوا كحك العيد اللذيذ!", tr: "En-naharda bey3melo ka7k el-3eid el-lazeez!" },
      { scene: "kitchen", kids: { N: "laugh", A: "happy" }, items: [["🥣", 46, 70, 2.4], ["☁️", 40, 54, 2.6, "float"]], text: "{N} poured the flour. POOF! A big white cloud!", ar: "{N} حط الدقيق. بوف! سحابة بيضا كبيرة!", tr: "{N} 7att ed-de2ee2. Poof! Sa7aba beida kebeera!" },
      { scene: "kitchen", kids: { N: "happy", A: "point" }, items: [["🍪", 40, 66, 2], ["🍪", 50, 66, 2], ["🍪", 60, 66, 2]], text: "{A} rolled little circles. {{Wa7ed, etnein, talata|واحد، اتنين، تلاتة|one, two, three}}!", ar: "{A} عمل دواير صغيرة. واحد، اتنين، تلاتة!", tr: "{A} 3amal dawayer soghayyara. Wa7ed, etnein, talata!" },
      { scene: "kitchen", kids: { N: "think", A: "think" }, items: [["⏲️", 50, 52, 3, "wag"]], text: "Into the oven they went. Wait... wait... wait...", ar: "دخلوا الفرن. استنى... استنى... استنى...", tr: "Dakhalu el-forn. Estanna... estanna... estanna..." },
      { scene: "kitchen", kids: { N: "jump", A: "jump" }, items: [["👵", 50, 50, 3.4], ["🍪", 50, 70, 2.6, "bounce"]], text: "DING! The cookies were ready. {{Bel hana wel shefa|بالهنا والشفا|enjoy}}! said Teta.", ar: "الكحك استوى! تيتة قالت: بالهنا والشفا!", tr: "El-ka7k estawa! Teta 2alet: bel-hana wesh-shefa!" },
      { scene: "kitchen", kids: { N: "eat", A: "eat" }, items: [["🍪", 50, 66, 2.4], ["💛", 50, 46, 2, "float"]], text: "Crunch, crunch! The best cookies in the whole wide world. The end.", ar: "أحلى كحك في الدنيا كلها. توتة توتة خلصت الحدوتة.", tr: "A7la ka7k fed-donya kollaha. Tota tota, khelset el-7addoota." },
    ],
  },
  {
    id: "beach", bi: true, cover: "🏖️", color: "#4cc9f0", title: "Splash at the Beach",
    pages: [
      { scene: "beach", kids: { N: "happy", A: "happy" }, items: [], text: "The sea in Alexandria was big and blue and sparkly.", ar: "البحر في إسكندرية كبير وأزرق وبيلمع.", tr: "El-ba7r f eskendereyya kebeer w azra2 w beylma3." },
      { scene: "beach", kids: { N: "jump", A: "laugh" }, items: [["💦", 30, 74, 2, "float"]], text: "{N} dipped one toe in the water. {{Sa2e3|ساقع|cold}}! It's cold!", ar: "{N} حط صباعه في المية. ساقعة!", tr: "{N} 7att saba3o fel-mayya. Sa23a!" },
      { scene: "beach", kids: { N: "happy", A: "point" }, items: [["🏰", 52, 66, 3.2]], text: "{A} built a sandcastle, tall and proud.", ar: "{A} بنى قلعة رملة عالية.", tr: "{A} bana 2al3et ramla 3alya." },
      { scene: "beach", kids: { N: "sad", A: "sad" }, items: [["🌊", 52, 64, 3.6, "wave"]], text: "Then a big wave came... SPLASH! Bye-bye, castle!", ar: "وبعدين جت موجة كبيرة... باي باي يا قلعة!", tr: "W ba3dein gat moga kebeera... bye bye ya 2al3a!" },
      { scene: "beach", kids: { N: "laugh", A: "laugh" }, items: [["🌊", 70, 66, 2.4]], text: "{N} giggled. {A} giggled too. {{Tani|تاني|again}}! Let's build it again!", ar: "{N} ضحك، و{A} ضحك كمان. يلا نبنيها تاني!", tr: "{N} de7ek, w {A} de7ek kaman. Yalla nebneeha tani!" },
      { scene: "beach", kids: { N: "point", A: "think" }, items: [["🦀", 50, 74, 2.4, "run"]], text: "Look! A tiny crab. Click, click went its little claws.", ar: "بص! كابوريا صغيرة بتمشي على الرملة.", tr: "Boss! Kaboria soghayyara betemshi 3ala er-ramla." },
      { scene: "beach", kids: { N: "eat", A: "eat" }, items: [["🍦", 40, 62, 2], ["🍦", 60, 62, 2]], text: "When the sun turned orange, they ate ice cream. Chocolate for {N}, strawberry for {A}.", ar: "لما الشمس بقت برتقاني، كلوا آيس كريم. شوكولاتة لـ{N} وفراولة لـ{A}.", tr: "Lamma esh-shams ba2et borto2ani, kalu ice cream. Chocolata le {N} w farawla le {A}." },
      { scene: "beach", kids: { N: "wave", A: "wave" }, items: [["🌅", 50, 40, 3]], text: "What a wonderful, splashy day. The end.", ar: "كان يوم حلو أوي! توتة توتة خلصت الحدوتة.", tr: "Kan yom 7elw awi! Tota tota, khelset el-7addoota." },
    ],
  },
  {
    id: "stars", bi: true, cover: "🌙", color: "#9b5de5", title: "Counting Stars",
    pages: [
      { scene: "night", kids: { N: "think" }, items: [], text: "It was bedtime. {N} looked out of the window.", ar: "ده وقت النوم. {N} بص من الشباك.", tr: "Da wa2t en-nom. {N} bass men esh-shebbak." },
      { scene: "night", kids: { N: "point" }, items: [["🌙", 66, 20, 3, "wag"]], text: "{{Shoof|شوف|look}}! said {N}. That means look! There was the big, round moon.", ar: "{N} قال: شوف! القمر كبير ومدور.", tr: "{N} 2al: shoof! El-2amar kebeer w medawwar." },
      { scene: "night", kids: { N: "happy" }, items: [["⭐", 40, 24, 2.2, "twinkle"]], text: "Then a star came out to play. {{Wa7ed|واحد|one}}! One star.", ar: "وبعدين نجمة طلعت تلعب. واحد! نجمة واحدة.", tr: "W ba3dein negma tel3et tel3ab. Wa7ed! Negma wa7da." },
      { scene: "night", kids: { N: "happy", A: "happy" }, items: [["⭐", 34, 22, 2, "twinkle"], ["⭐", 50, 14, 2, "twinkle"], ["⭐", 66, 24, 2, "twinkle"]], text: "{{Etnein|اتنين|two}}! Two stars. {{Talata|تلاتة|three}}! Three stars!", ar: "اتنين! نجمتين. تلاتة! تلات نجوم!", tr: "Etnein! Negmeten. Talata! Talat negoom!" },
      { scene: "night", kids: { N: "happy", A: "yawn" }, items: [["⭐", 50, 14, 2, "twinkle"]], text: "{A} yawned a big, big yawn.", ar: "{A} اتاوب تاوبة كبيرة أوي.", tr: "{A} etaawab tawba kebeera awi." },
      { scene: "night", kids: { N: "yawn", A: "yawn" }, items: [["🌙", 50, 18, 2.6]], text: "{N} yawned too. Even the moon looked sleepy.", ar: "و{N} اتاوب كمان. حتى القمر شكله نعسان.", tr: "W {N} etaawab kaman. 7atta el-2amar shaklo na3san." },
      { scene: "night", kids: { N: "sleep", A: "sleep" }, items: [["💤", 50, 40, 2, "float"]], text: "{{Tesba7 3ala kheir|تصبح على خير|good night}}, whispered {A}. Good night.", ar: "{A} وشوش: تصبح على خير.", tr: "{A} washwesh: tesba7 3ala kheir." },
      { scene: "night", kids: { N: "sleep", A: "sleep" }, items: [["✨", 36, 24, 2, "twinkle"], ["⭐", 64, 20, 2, "twinkle"], ["💤", 50, 42, 2, "float"]], text: "And they dreamed of twinkly stars, all the way till morning. The end.", ar: "وحلموا بالنجوم اللي بتلمع لحد الصبح.", tr: "W 7elmo ben-negoom elli betlma3 le7add es-sob7." },
    ],
  },
  {
    id: "rainbow", bi: true, cover: "🌈", color: "#ff8fab", title: "Rainbow Day",
    pages: [
      { scene: "garden", kids: { N: "think", A: "think" }, items: [["🌧️", 30, 14, 3], ["🌧️", 66, 10, 3]], text: "Drip, drop! It was raining in the garden.", ar: "الدنيا بتمطر في الجنينة!", tr: "Ed-donya betmattar feg-gneina!" },
      { scene: "garden", kids: { N: "jump", A: "happy" }, items: [["👢", 50, 72, 2.2]], text: "{N} and {A} put on their rain boots. {{Yalla|يلا|let's go}}!", ar: "{N} و{A} لبسوا بوت المطر. يلا!", tr: "{N} w {A} lebso boot el-matar. Yalla!" },
      { scene: "garden", kids: { N: "jump", A: "jump" }, items: [["💦", 36, 76, 2.2, "float"], ["💦", 64, 76, 2.2, "float"]], text: "Splish! Splash! Puddle jumping!", ar: "بينطوا في المية! طش! طش!", tr: "Beynotto fel-mayya! Tash! Tash!" },
      { scene: "garden", kids: { N: "think", A: "happy" }, items: [["☀️", 50, 16, 3, "wag"]], text: "Then the rain stopped... and the sun peeked out.", ar: "وبعدين المطر وقف... والشمس طلعت.", tr: "W ba3dein el-matar we2ef... wesh-shams tel3et." },
      { scene: "garden", kids: { N: "happy", A: "point" }, items: [["🌈", 50, 22, 5]], text: "{{2os 2oza7|قوس قزح|rainbow}}! shouted {A}. A rainbow!", ar: "{A} زعق: قوس قزح!", tr: "{A} ze3e2: 2os 2oza7!" },
      { scene: "garden", kids: { N: "point", A: "happy" }, items: [["🔴", 38, 40, 2], ["🟡", 50, 40, 2], ["🔵", 62, 40, 2]], text: "Red is {{a7mar|أحمر|red}}. Yellow is {{asfar|أصفر|yellow}}. Blue is {{azra2|أزرق|blue}}!", ar: "الأحمر، والأصفر، والأزرق!", tr: "El-a7mar, wel-asfar, wel-azra2!" },
      { scene: "garden", kids: { N: "happy", A: "happy" }, items: [["🌈", 50, 22, 5], ["💛", 50, 46, 2, "float"]], text: "They named every color, and then they gave each other a big rainbow hug. The end.", ar: "قالوا كل الألوان، وخدوا بعض في حضن كبير.", tr: "2alu kol el-alwan, w khado ba3d fe 7odn kebeer." },
    ],
  },
];

// ---------- Story Maker parts ----------
const MAKER = {
  places: {
    garden: { e: "🌷", en: "the garden", scene: "garden" },
    park: { e: "🌳", en: "the park", scene: "park" },
    beach: { e: "🏖️", en: "the beach in Alexandria", scene: "beach" },
    pyramids: { e: "🔺", en: "the pyramids", scene: "desert" },
    teta: { e: "👵", en: "Teta's house", scene: "kitchen" },
  },
  buddies: {
    puppy: { e: "🐶", en: "puppy", tr: "kalb", ar: "كلب", help: "The puppy ran super fast, zoom, zoom, and brought it back in its mouth." },
    kitten: { e: "🐱", en: "kitten", tr: "2otta", ar: "قطة", help: "The kitten jumped up high, boing, and caught it with its soft paws." },
    camel: { e: "🐪", en: "camel", tr: "gamal", ar: "جمل", help: "The camel stretched its long, long, LONG neck and got it back." },
    duck: { e: "🦆", en: "duck", tr: "batta", ar: "بطة", help: "The duck went flap, flap, flap and pushed it back with its beak." },
    butterfly: { e: "🦋", en: "butterfly", tr: "farasha", ar: "فراشة", help: "The butterfly fluttered ahead and showed them exactly where it was." },
  },
  things: {
    ball: { e: "⚽", en: "ball", oops: "Oh no! The ball rolled far, far away.", motion: "run" },
    kite: { e: "🪁", en: "kite", oops: "Whoosh! The wind pulled the kite up, up, up!", motion: "float" },
    balloon: { e: "🎈", en: "red balloon", oops: "Oops! The balloon slipped away and floated off!", motion: "float" },
    boat: { e: "⛵", en: "little boat", oops: "Uh-oh! The little boat drifted away.", motion: "run" },
    hat: { e: "🧢", en: "blue hat", oops: "Whoosh! The wind blew the hat right off!", motion: "spin" },
  },
  endings: {
    icecream: { e: "🍦", en: "ice cream", text: "Then everyone shared a cold, yummy ice cream. Mmm!", act: "eat", last: "{{Bravo|برافو|well done}}! The end." },
    hug: { e: "🤗", en: "a big hug", text: "Everyone had a big, warm, squishy hug.", act: "happy", last: "{{Ba7ebbak|بحبك|I love you}}! The end." },
    nap: { e: "😴", en: "a cozy nap", text: "Everyone curled up for a cozy little nap. Shhh...", act: "sleep", last: "{{Tesba7 3ala kheir|تصبح على خير|good night}}! The end." },
    dance: { e: "💃", en: "a happy dance", text: "Everyone did a silly, wiggly, happy dance!", act: "jump", last: "{{Yalla|يلا|let's go}}, again tomorrow! The end." },
  },
};

// =============================================================
//  Bilingual books: each page is an English sentence followed by the
//  same sentence in Egyptian Arabic (ar) with its "sounds" line (tr).
//  🔊 reads the English, then the Arabic.
// =============================================================
const BI_BOOKS = [
  {
    id: "bi-breakfast", bi: true, cover: "🍳", color: "#ffb703", title: "Breakfast Time",
    pages: [
      { scene: "kitchen", kids: { N: "wave" }, items: [["☀️", 80, 18, 2.4, "spin"]], text: "Good morning, {N}!", ar: "صباح الخير يا {N}!", tr: "Saba7 el-kheir ya {N}!" },
      { scene: "kitchen", kids: { N: "think" }, items: [["💭", 62, 40, 2, "float"]], text: "{N} is hungry.", ar: "{N} جعان.", tr: "{N} ga3an." },
      { scene: "kitchen", kids: { N: "point" }, items: [["🍳", 60, 60, 2.6], ["🍞", 72, 62, 2.2]], text: "Mama made eggs and bread.", ar: "ماما عملت بيض وعيش.", tr: "Mama 3amalet beid w 3eish." },
      { scene: "kitchen", kids: { N: "eat" }, items: [["🍳", 62, 62, 2.4]], text: "{N} eats the eggs. Yummy!", ar: "{N} بياكل البيض. حلو أوي!", tr: "{N} bey-akol el-beid. 7elw awi!" },
      { scene: "kitchen", kids: { N: "drink" }, items: [["🥛", 62, 60, 2.4]], text: "{N} drinks his milk.", ar: "{N} بيشرب اللبن.", tr: "{N} beyeshrab el-laban." },
      { scene: "kitchen", kids: { N: "happy" }, items: [["💛", 60, 40, 2.4, "float"]], text: "Thank you, Mama! I love you!", ar: "شكرًا يا ماما! بحبك!", tr: "Shokran ya mama! Ba7ebbek!" },
    ],
  },
  {
    id: "bi-zoo", bi: true, cover: "🦁", color: "#80ed99", title: "A Day at the Zoo",
    pages: [
      { scene: "garden", kids: { N: "happy", A: "happy" }, items: [["🎈", 50, 30, 2.2, "float"]], text: "{N} and {A} go to the zoo.", ar: "{N} و{A} رايحين جنينة الحيوانات.", tr: "{N} w {A} ray7een gneinet el-7ayawanat." },
      { scene: "garden", kids: { N: "think", A: "point" }, items: [["🦁", 52, 62, 3.4, "bounce"]], text: "Look! A big lion!", ar: "بص! أسد كبير!", tr: "Boss! Asad kebeer!" },
      { scene: "garden", kids: { N: "laugh", A: "laugh" }, items: [["🐒", 52, 50, 3, "bounce"]], text: "The monkey makes us laugh!", ar: "القرد بيضحكنا!", tr: "El-2erd beyda77akna!" },
      { scene: "garden", kids: { N: "point", A: "happy" }, items: [["🐘", 52, 62, 3.6], ["💧", 60, 48, 1.6, "float"]], text: "The elephant drinks water.", ar: "الفيل بيشرب مية.", tr: "El-feel beyeshrab mayya." },
      { scene: "garden", kids: { N: "happy", A: "give" }, items: [["🦒", 54, 52, 3.8], ["🍃", 46, 46, 1.6, "float"]], text: "{A} gives the giraffe a leaf.", ar: "{A} بيدي الزرافة ورقة.", tr: "{A} beyeddi ez-zarafa wara2a." },
      { scene: "garden", kids: { N: "wave", A: "wave" }, items: [["🦁", 40, 66, 2], ["🐘", 52, 66, 2.2], ["🦒", 64, 60, 2.4]], text: "Bye bye, animals! See you soon.", ar: "باي باي يا حيوانات! نشوفكم قريب.", tr: "Bye bye ya 7ayawanat! Nshoofkom 2orayyeb." },
    ],
  },
  {
    id: "bi-rain", bi: true, cover: "🌧️", color: "#8ecae6", title: "A Rainy Day Inside",
    pages: [
      { scene: "room", kids: { N: "think", A: "think" }, items: [["🌧️", 50, 22, 2.6, "float"]], text: "It is raining outside.", ar: "الدنيا بتمطر برة.", tr: "Ed-donya betmattar barra." },
      { scene: "room", kids: { N: "happy", A: "give" }, items: [["🧱", 50, 66, 2.4], ["🧱", 50, 58, 2.4]], text: "{N} and {A} build a tower.", ar: "{N} و{A} بيبنوا برج.", tr: "{N} w {A} beyebnu borg." },
      { scene: "room", kids: { N: "happy", A: "point" }, items: [["🧱", 50, 66, 2.4], ["🧱", 50, 58, 2.4], ["🧱", 50, 50, 2.4], ["🧱", 50, 42, 2.4]], text: "The tower is very tall!", ar: "البرج طويل أوي!", tr: "El-borg taweel awi!" },
      { scene: "room", kids: { N: "sad", A: "sad" }, items: [["🧱", 42, 68, 2.2, "spin"], ["🧱", 56, 70, 2.2, "spin"]], text: "Oh no! The tower fell down!", ar: "يا خبر! البرج وقع!", tr: "Ya khabar! El-borg we2e3!" },
      { scene: "room", kids: { N: "jump", A: "jump" }, items: [["🧱", 50, 66, 2.4, "bounce"]], text: "Let's build it again!", ar: "يلا نبنيه تاني!", tr: "Yalla nebneeh tani!" },
      { scene: "room", kids: { N: "wave", A: "happy" }, items: [["🌈", 50, 24, 3, "float"]], text: "The rain stopped. Let's go out!", ar: "المطر وقف. يلا نخرج!", tr: "El-matar we2ef. Yalla nokhrog!" },
    ],
  },
  {
    id: "bi-bedtime", bi: true, cover: "🌙", color: "#9b5de5", title: "Good Night, {N}",
    pages: [
      { scene: "night", kids: { N: "yawn" }, items: [["🌙", 74, 20, 2.6, "float"]], text: "It is night time.", ar: "دلوقتي بالليل.", tr: "Delwa2ti bel-leil." },
      { scene: "night", kids: { N: "happy" }, items: [["🪥", 62, 50, 2.2, "wave"]], text: "{N} brushes his teeth.", ar: "{N} بيغسل سنانه.", tr: "{N} beyeghsel senano." },
      { scene: "night", kids: { N: "happy" }, items: [["👕", 62, 52, 2.4, "float"]], text: "{N} puts on his pajamas.", ar: "{N} بيلبس البيجامة.", tr: "{N} beyelbes el-bijama." },
      { scene: "night", kids: { N: "think" }, items: [["📖", 62, 56, 2.6]], text: "Mama reads a story.", ar: "ماما بتقرا حدوتة.", tr: "Mama bete2ra 7addoota." },
      { scene: "night", kids: { N: "point" }, items: [["⭐", 40, 20, 1.8, "twinkle"], ["⭐", 55, 14, 1.6, "twinkle"], ["⭐", 70, 24, 1.8, "twinkle"]], text: "{N} counts the stars: one, two, three.", ar: "{N} بيعد النجوم: واحد، اتنين، تلاتة.", tr: "{N} bey3edd en-negoom: wa7ed, etnein, talata." },
      { scene: "night", kids: { N: "sleep" }, items: [["💤", 56, 46, 2, "float"], ["🌙", 74, 20, 2.4]], text: "Good night, {N}! Sweet dreams.", ar: "تصبح على خير يا {N}! أحلام سعيدة.", tr: "Tesba7 3ala kheir ya {N}! A7lam sa3eeda." },
    ],
  },  {
    id: "bi-mimi", bi: true, cover: "🐱", color: "#c77dff", title: "Pishy at Mimi's House",
    pages: [
      { scene: "mimi", outfit: { N: "pajamas" }, kids: { N: "wave" }, items: [["👵", 70, 46, 4, "wag"]], text: "{N} is going to Mimi's house!", ar: "{N} رايح بيت ميمي!", tr: "{N} raye7 beit Mimi!" },
      { scene: "mimi", outfit: { N: "pajamas" }, kids: { N: "happy" }, items: [["👵", 70, 46, 4], ["❤️", 70, 26, 1.8, "float"]], text: "Mimi says: Hello, my love!", ar: "ميمي قالت: أهلًا يا حبيبي!", tr: "Mimi 2alet: ahlan ya 7abibi!" },
      { scene: "mimi", outfit: { N: "pajamas" }, kids: { N: "point" }, cat: "walk", items: [], text: "Look! It's Pishy the cat!", ar: "بص! ده بيشي القط!", tr: "Boss! Da Pishy el-2ott!" },
      { scene: "mimi", outfit: { N: "pajamas" }, kids: { N: "laugh" }, cat: "sit", items: [["💬", 74, 22, 2, "float"]], text: "Pishy says: Meow! Meow!", ar: "بيشي قال: مياو! مياو!", tr: "Pishy 2al: meyaw! meyaw!" },
      { scene: "mimi", outfit: { N: "pajamas" }, kids: { N: "happy" }, cat: "purr", items: [], text: "{N} lies down next to Pishy.", ar: "{N} نام على الأرض جنب بيشي.", tr: "{N} nam 3al-ard gamb Pishy." },
      { scene: "mimi", outfit: { N: "pajamas" }, kids: { N: "happy" }, cat: "purr", items: [["💛", 58, 30, 2, "float"]], text: "Pishy rubs his head on {N}. Purr, purr!", ar: "بيشي حك راسه في {N}. خرر، خرر!", tr: "Pishy 7akk raaso fe {N}. Khrr, khrr!" },
      { scene: "mimi", outfit: { N: "pajamas" }, kids: { N: "laugh" }, cat: "play", items: [["🧶", 56, 82, 2.2, "bounce"]], text: "They play with a ball of yarn.", ar: "لعبوا بكورة صوف.", tr: "Le3bo be-koret soof." },
      { scene: "mimi", outfit: { N: "pajamas" }, kids: { N: "jump" }, cat: "play", items: [["🧶", 60, 40, 2, "spin"]], text: "Pishy jumps! {N} laughs!", ar: "بيشي نط! و{N} ضحك!", tr: "Pishy natt! W {N} de7ek!" },
      { scene: "mimi", outfit: { N: "pajamas" }, kids: { N: "yawn" }, cat: "sleep", items: [["💤", 82, 52, 2, "float"]], text: "Pishy is sleepy. Shh!", ar: "بيشي نعسان. هس!", tr: "Pishy na3san. Hoss!" },
      { scene: "mimi", outfit: { N: "pajamas" }, kids: { N: "wave" }, cat: "sit", items: [["👵", 56, 40, 3, "wag"], ["💛", 56, 22, 1.8, "float"]], text: "Bye bye, Pishy! Bye bye, Mimi! The end.", ar: "باي باي يا بيشي! باي باي يا ميمي! توتة توتة خلصت الحدوتة.", tr: "Bye bye ya Pishy! Bye bye ya Mimi! Tota tota, khelset el-7addoota." },
    ],
  },
  {
    id: "bi-movie", bi: true, cover: "🍿", color: "#cfa3b0", title: "Movie Night at Mimi's",
    pages: [
      { scene: "mimi", outfit: { N: "pajamas" }, kids: { N: "wave", F: "wave" }, items: [["💛", 50, 30, 2, "float"]], text: "Farishta came to Mimi's house!", ar: "فريشتا جت بيت ميمي!", tr: "Farishta gat beit Mimi!" },
      { scene: "mimi", outfit: { N: "pajamas" }, kids: { N: "point", F: "happy" }, items: [["📺", 50, 52, 3.4]], text: "{N} and Farishta want to watch a movie.", ar: "{N} وفريشتا عايزين يتفرجوا على فيلم.", tr: "{N} w Farishta 3ayzeen yetfarrago 3ala film." },
      { scene: "mimi", outfit: { N: "pajamas" }, kids: { N: "jump", F: "happy" }, items: [["📺", 50, 52, 3.4], ["🦸", 50, 30, 2.4, "float"]], text: "A Marvel movie! Superheroes!", ar: "فيلم مارفل! فيه سوبر هيروز!", tr: "Film Marvel! Fih super heroes!" },
      { scene: "mimi", outfit: { N: "pajamas" }, kids: { N: "eat", F: "eat" }, items: [["👵", 50, 40, 3.2, "wag"], ["🍿", 50, 66, 2.6]], text: "Mimi made popcorn. Yummy!", ar: "ميمي عملت فشار. حلو أوي!", tr: "Mimi 3amalet feshar. 7elw awi!" },
      { scene: "mimi", outfit: { N: "pajamas" }, kids: { N: "laugh", F: "laugh" }, items: [["📺", 50, 54, 3.2], ["🦸", 36, 24, 2.4, "spin"], ["💨", 60, 26, 1.8, "float"]], text: "The hero flies! Whoosh!", ar: "البطل بيطير! ووووش!", tr: "El-batal beyteer! Woooosh!" },
      { scene: "mimi", outfit: { N: "pajamas" }, kids: { N: "sad", F: "happy" }, items: [["📺", 50, 54, 3.2], ["🤝", 50, 32, 2.2, "float"]], text: "{N} is a little scared. Farishta holds his hand.", ar: "{N} خاف شوية. فريشتا مسكت إيده.", tr: "{N} khaf shewaya. Farishta meskat eido." },
      { scene: "mimi", outfit: { N: "pajamas" }, kids: { N: "jump", F: "jump" }, items: [["🏆", 50, 34, 2.6, "bounce"], ["✨", 50, 18, 2, "float"]], text: "The hero wins! Hooray!", ar: "البطل كسب! هييييه!", tr: "El-batal keseb! Heeeeh!" },
      { scene: "mimi", outfit: { N: "pajamas" }, kids: { N: "point", F: "happy" }, cat: "sit", items: [["📺", 50, 30, 2.6]], text: "Look! Pishy is watching too!", ar: "بص! بيشي بيتفرج معاهم كمان!", tr: "Boss! Pishy beyetfarrag ma3ahom kaman!" },
      { scene: "mimi", outfit: { N: "pajamas" }, kids: { N: "yawn", F: "wave" }, cat: "sleep", items: [["💤", 34, 40, 2, "float"], ["🌙", 50, 16, 2.2]], text: "{N} is sleepy. Good night, Farishta! The end.", ar: "{N} نعسان. تصبحي على خير يا فريشتا! توتة توتة خلصت الحدوتة.", tr: "{N} na3san. Tesba7i 3ala kheir ya Farishta! Tota tota, khelset el-7addoota." },
    ],
  },
  {
    id: "bi-bluey", bi: true, cover: "🐶", color: "#4895ef", title: "{N} Meets Bluey",
    pages: [
      { scene: "room", kids: { N: "happy" }, items: [["📺", 64, 40, 3.4], ["🐶", 64, 38, 1.6, "bounce"]], text: "{N} loves watching Bluey on TV.", ar: "{N} بيحب يتفرج على بلوي في التلفزيون.", tr: "{N} beye7eb yetfarrag 3ala Bluey fet-telefezyon." },
      { scene: "room", kids: { N: "laugh" }, items: [["📺", 64, 40, 3.4], ["🐶", 64, 38, 1.6, "run"]], text: "Bluey is a puppy who loves to play!", ar: "بلوي كلبة صغيرة بتحب تلعب!", tr: "Bluey kalba soghayyara bet7eb tel3ab!" },
      { scene: "park", kids: { N: "wave", L: "happy" }, items: [["☀️", 50, 20, 2.4, "spin"]], text: "Today {N} went to the park with baby Layan.", ar: "النهارده {N} راح الجنينة مع ليان البيبي.", tr: "En-naharda {N} ra7 eg-gneina ma3a Layan el-baby." },
      { scene: "park", kids: { N: "happy", L: "laugh" }, items: [["✨", 72, 44, 2, "float"]], text: "{N} pushed Layan on the swing. Wheee!", ar: "{N} زق ليان على المرجيحة. ويييي!", tr: "{N} za2 Layan 3al-margee7a. Weeee!" },
      { scene: "park", kids: { N: "point", L: "happy" }, items: [["🐶", 44, 70, 3, "wag"], ["🐕", 58, 70, 3, "wag"]], text: "Then {N} saw two puppies... It's Bluey and Bingo!", ar: "وبعدين {N} شاف كلبتين... دي بلوي وبينجو!", tr: "W ba3dein {N} shaf kalbetein... di Bluey w Bingo!" },
      { scene: "park", kids: { N: "jump", L: "happy" }, items: [["🐶", 46, 70, 3, "bounce"], ["💙", 46, 48, 2, "float"]], text: "{N} jumped up and down. Yaaay! I love you, Bluey!", ar: "{N} نط وزعق: هييييه! بحبك يا بلوي!", tr: "{N} natt w ze3e2: heeeeh! Ba7ebbek ya Bluey!" },
      { scene: "park", kids: { N: "happy", L: "happy" }, items: [["🐶", 44, 70, 3, "wag"], ["🐕", 58, 70, 3, "wag"], ["💬", 44, 50, 2, "float"]], text: "Bluey said: Let's play a game!", ar: "بلوي قالت: يلا نلعب لعبة!", tr: "Bluey 2alet: yalla nel3ab le3ba!" },
      { scene: "park", kids: { N: "think", L: "happy" }, items: [["🌳", 50, 58, 4.2], ["🐶", 56, 70, 2.4, "peek"]], text: "They played hide and seek. One, two, three... where are you?", ar: "لعبوا استغماية. واحد، اتنين، تلاتة... إنتوا فين؟", tr: "Le3bo estoghommaya. Wa7ed, etnein, talata... ento fein?" },
      { scene: "park", kids: { N: "laugh", L: "laugh" }, items: [["🐕", 58, 70, 3, "bounce"], ["😂", 66, 46, 2, "float"]], text: "Bingo found Layan! Layan laughed: hee hee hee!", ar: "بينجو لقت ليان! ليان ضحكت: هي هي هي!", tr: "Bingo la2et Layan! Layan de7ket: hee hee hee!" },
      { scene: "park", kids: { N: "wave", L: "happy" }, items: [["🐶", 44, 70, 3, "wag"], ["🐕", 58, 70, 3, "wag"], ["💛", 50, 46, 2, "float"]], text: "Bye bye, Bluey! Bye bye, Bingo! See you soon! The end.", ar: "باي باي يا بلوي! باي باي يا بينجو! نشوفكم قريب! توتة توتة خلصت الحدوتة.", tr: "Bye bye ya Bluey! Bye bye ya Bingo! Nshoofko 2orayyeb! Tota tota, khelset el-7addoota." },
    ],
  },
];
