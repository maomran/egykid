// =============================================================
//  English picture books to read aloud to the kids.
//  {N} / {A} = the kids' names. {{Yalla|يلا|Let's go}} = an
//  Egyptian Arabic word: shown highlighted, tap it to hear it.
//  Each page: scene (background), kids (who is in the picture and
//  what they do), items ([emoji, left %, top %, size rem, motion]).
// =============================================================
const BOOKS = [
  {
    id: "puppy", cover: "🐶", color: "#4cc3e6", title: "{N}'s Puppy Day",
    pages: [
      { scene: "garden", kids: { N: "happy" }, items: [["🌷", 70, 62, 2.4]], text: "One sunny morning, {N} skipped into the garden in his paw-print pajamas." },
      { scene: "garden", kids: { N: "think" }, items: [["🌷", 62, 60, 3], ["🐶", 66, 66, 2.2, "peek"]], text: "Woof! Woof! Something was hiding behind the flowers..." },
      { scene: "garden", kids: { N: "wave" }, items: [["🐶", 58, 64, 3.2, "wag"]], text: "It was a little puppy! {N} waved and said, {{Ahlan|أهلًا|hello}}!" },
      { scene: "garden", kids: { N: "laugh" }, items: [["🐶", 58, 64, 3.2, "wag"]], text: "The puppy wagged his tail. Wag, wag, wag! {N} wiggled his arms. Wiggle, wiggle, wiggle!" },
      { scene: "garden", kids: { N: "happy", A: "point" }, items: [["🐶", 50, 66, 3, "wag"]], text: "{A} came running. {{Kalb|كلب|dog}}! he shouted. That's how you say dog in Arabic." },
      { scene: "garden", kids: { N: "jump", A: "jump" }, items: [["🐶", 50, 70, 3, "run"]], text: "They played chase all around the garden. Round and round and round!" },
      { scene: "garden", kids: { N: "yawn", A: "yawn" }, items: [["🐶", 50, 70, 2.6], ["💤", 54, 56, 1.8, "float"]], text: "The puppy was sleepy. So were {N} and {A}. Yaaawn!" },
      { scene: "garden", kids: { N: "wave", A: "wave" }, items: [["🐶", 50, 66, 3, "wag"], ["💛", 50, 50, 2, "float"]], text: "{{Ma3a es-salama|مع السلامة|goodbye}}, puppy! See you tomorrow. The end." },
    ],
  },
  {
    id: "ball", cover: "⚽", color: "#80ed99", title: "The Big Bouncy Ball",
    pages: [
      { scene: "park", kids: { N: "happy", A: "happy" }, items: [["⚽", 50, 70, 2.6, "bounce"]], text: "{N} and {A} went to the park with a big, bouncy ball." },
      { scene: "park", kids: { N: "happy", A: "point" }, items: [["⚽", 50, 72, 2.6]], text: "{{Yalla|يلا|let's go}}! said {A}. That means let's go!" },
      { scene: "park", kids: { N: "kick", A: "happy" }, items: [["⚽", 50, 30, 2.6, "spin"]], text: "{N} kicked the ball. BOING! Up it went, high into the sky!" },
      { scene: "park", kids: { N: "think", A: "think" }, items: [["⚽", 11, 34, 2]], text: "Up, up, up... and the ball landed right in the tree!" },
      { scene: "park", kids: { N: "sad", A: "think" }, items: [["⚽", 11, 34, 2], ["❓", 50, 46, 2.2, "bounce"]], text: "{{Ya salaam|يا سلام|oh my}}! said {N}. How will we get it down?" },
      { scene: "park", kids: { N: "point", A: "point" }, items: [["⚽", 11, 34, 2], ["🐦", 20, 24, 2, "flap"]], text: "Tweet, tweet! A little bird flew to the tree and gave the ball a push with its beak." },
      { scene: "park", kids: { N: "jump", A: "jump" }, items: [["⚽", 40, 70, 2.6, "bounce"], ["🐦", 20, 24, 2, "flap"]], text: "Down came the ball. Bounce, bounce, bounce!" },
      { scene: "park", kids: { N: "wave", A: "wave" }, items: [["🐦", 50, 30, 2.2, "flap"], ["💛", 50, 48, 2, "float"]], text: "{{Shokran|شكرًا|thank you}}, little bird! said the boys. And they played until the sun went down. The end." },
    ],
  },
  {
    id: "cookies", cover: "🍪", color: "#ffd166", title: "Cookies with Teta",
    pages: [
      { scene: "kitchen", kids: { N: "happy", A: "happy" }, items: [["👵", 50, 52, 4]], text: "Teta's kitchen smelled sweet and warm." },
      { scene: "kitchen", kids: { N: "wave", A: "wave" }, items: [["👵", 50, 52, 4, "wag"], ["❤️", 50, 36, 1.8, "float"]], text: "{{Ahlan ya 7abaybi|أهلًا يا حبايبي|welcome, my darlings}}! said Teta. That means welcome, my darlings!" },
      { scene: "kitchen", kids: { N: "happy", A: "happy" }, items: [["👵", 50, 50, 3.4], ["🥣", 50, 70, 2.4]], text: "Today they were making {{ka7k|كحك|Eid cookies}}, yummy cookies for Eid!" },
      { scene: "kitchen", kids: { N: "laugh", A: "happy" }, items: [["🥣", 46, 70, 2.4], ["☁️", 40, 54, 2.6, "float"]], text: "{N} poured the flour. POOF! A big white cloud!" },
      { scene: "kitchen", kids: { N: "happy", A: "point" }, items: [["🍪", 40, 66, 2], ["🍪", 50, 66, 2], ["🍪", 60, 66, 2]], text: "{A} rolled little circles. {{Wa7ed, etnein, talata|واحد، اتنين، تلاتة|one, two, three}}!" },
      { scene: "kitchen", kids: { N: "think", A: "think" }, items: [["⏲️", 50, 52, 3, "wag"]], text: "Into the oven they went. Wait... wait... wait..." },
      { scene: "kitchen", kids: { N: "jump", A: "jump" }, items: [["👵", 50, 50, 3.4], ["🍪", 50, 70, 2.6, "bounce"]], text: "DING! The cookies were ready. {{Bel hana wel shefa|بالهنا والشفا|enjoy}}! said Teta." },
      { scene: "kitchen", kids: { N: "eat", A: "eat" }, items: [["🍪", 50, 66, 2.4], ["💛", 50, 46, 2, "float"]], text: "Crunch, crunch! The best cookies in the whole wide world. The end." },
    ],
  },
  {
    id: "beach", cover: "🏖️", color: "#4cc9f0", title: "Splash at the Beach",
    pages: [
      { scene: "beach", kids: { N: "happy", A: "happy" }, items: [], text: "The sea in Alexandria was big and blue and sparkly." },
      { scene: "beach", kids: { N: "jump", A: "laugh" }, items: [["💦", 30, 74, 2, "float"]], text: "{N} dipped one toe in the water. {{Sa2e3|ساقع|cold}}! It's cold!" },
      { scene: "beach", kids: { N: "happy", A: "point" }, items: [["🏰", 52, 66, 3.2]], text: "{A} built a sandcastle, tall and proud." },
      { scene: "beach", kids: { N: "sad", A: "sad" }, items: [["🌊", 52, 64, 3.6, "wave"]], text: "Then a big wave came... SPLASH! Bye-bye, castle!" },
      { scene: "beach", kids: { N: "laugh", A: "laugh" }, items: [["🌊", 70, 66, 2.4]], text: "{N} giggled. {A} giggled too. {{Tani|تاني|again}}! Let's build it again!" },
      { scene: "beach", kids: { N: "point", A: "think" }, items: [["🦀", 50, 74, 2.4, "run"]], text: "Look! A tiny crab. Click, click went its little claws." },
      { scene: "beach", kids: { N: "eat", A: "eat" }, items: [["🍦", 40, 62, 2], ["🍦", 60, 62, 2]], text: "When the sun turned orange, they ate ice cream. Chocolate for {N}, strawberry for {A}." },
      { scene: "beach", kids: { N: "wave", A: "wave" }, items: [["🌅", 50, 40, 3]], text: "What a wonderful, splashy day. The end." },
    ],
  },
  {
    id: "stars", cover: "🌙", color: "#9b5de5", title: "Counting Stars",
    pages: [
      { scene: "night", kids: { N: "think" }, items: [], text: "It was bedtime. {N} looked out of the window." },
      { scene: "night", kids: { N: "point" }, items: [["🌙", 66, 20, 3, "wag"]], text: "{{Shoof|شوف|look}}! said {N}. That means look! There was the big, round moon." },
      { scene: "night", kids: { N: "happy" }, items: [["⭐", 40, 24, 2.2, "twinkle"]], text: "Then a star came out to play. {{Wa7ed|واحد|one}}! One star." },
      { scene: "night", kids: { N: "happy", A: "happy" }, items: [["⭐", 34, 22, 2, "twinkle"], ["⭐", 50, 14, 2, "twinkle"], ["⭐", 66, 24, 2, "twinkle"]], text: "{{Etnein|اتنين|two}}! Two stars. {{Talata|تلاتة|three}}! Three stars!" },
      { scene: "night", kids: { N: "happy", A: "yawn" }, items: [["⭐", 50, 14, 2, "twinkle"]], text: "{A} yawned a big, big yawn." },
      { scene: "night", kids: { N: "yawn", A: "yawn" }, items: [["🌙", 50, 18, 2.6]], text: "{N} yawned too. Even the moon looked sleepy." },
      { scene: "night", kids: { N: "sleep", A: "sleep" }, items: [["💤", 50, 40, 2, "float"]], text: "{{Tesba7 3ala kheir|تصبح على خير|good night}}, whispered {A}. Good night." },
      { scene: "night", kids: { N: "sleep", A: "sleep" }, items: [["✨", 36, 24, 2, "twinkle"], ["⭐", 64, 20, 2, "twinkle"], ["💤", 50, 42, 2, "float"]], text: "And they dreamed of twinkly stars, all the way till morning. The end." },
    ],
  },
  {
    id: "rainbow", cover: "🌈", color: "#ff8fab", title: "Rainbow Day",
    pages: [
      { scene: "garden", kids: { N: "think", A: "think" }, items: [["🌧️", 30, 14, 3], ["🌧️", 66, 10, 3]], text: "Drip, drop! It was raining in the garden." },
      { scene: "garden", kids: { N: "jump", A: "happy" }, items: [["👢", 50, 72, 2.2]], text: "{N} and {A} put on their rain boots. {{Yalla|يلا|let's go}}!" },
      { scene: "garden", kids: { N: "jump", A: "jump" }, items: [["💦", 36, 76, 2.2, "float"], ["💦", 64, 76, 2.2, "float"]], text: "Splish! Splash! Puddle jumping!" },
      { scene: "garden", kids: { N: "think", A: "happy" }, items: [["☀️", 50, 16, 3, "wag"]], text: "Then the rain stopped... and the sun peeked out." },
      { scene: "garden", kids: { N: "happy", A: "point" }, items: [["🌈", 50, 22, 5]], text: "{{2os 2oza7|قوس قزح|rainbow}}! shouted {A}. A rainbow!" },
      { scene: "garden", kids: { N: "point", A: "happy" }, items: [["🔴", 38, 40, 2], ["🟡", 50, 40, 2], ["🔵", 62, 40, 2]], text: "Red is {{a7mar|أحمر|red}}. Yellow is {{asfar|أصفر|yellow}}. Blue is {{azra2|أزرق|blue}}!" },
      { scene: "garden", kids: { N: "happy", A: "happy" }, items: [["🌈", 50, 22, 5], ["💛", 50, 46, 2, "float"]], text: "They named every color, and then they gave each other a big rainbow hug. The end." },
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
  },
];
