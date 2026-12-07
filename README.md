# أهلًا! Ahlan! — Egyptian Arabic with Noah & Amen

A colourful, kid-friendly web app for learning **Egyptian Arabic (Masri)**, starring Noah 🧒 and his cousin Amen 👦.

No install or build step. Open `index.html` in a browser, or host the folder anywhere (e.g. GitHub Pages).

## 🗺️ The journey
The home page is a map that runs from **The Garden → The Nile → The Desert → The Pyramids**. It has 19 stops, starting with the basics (letters, magic words, numbers, colors), moving on to family, animals and food, then the conversations, the story books, and a final Big Quiz. Noah and Amen stand at your next stop, and finished stops turn gold ✓.

Every lesson is an animated scene: Noah and Amen show a big picture card (a letter, a color, things to count…), say the word, and the other one repeats it. You can **play as Noah or Amen** in any lesson or conversation.

## What's inside

| Section | What kids do |
|---|---|
| 🔤 **Alphabet** (الحروف) | All 28 letters, with their start/middle/end forms, an Egyptian word and picture for each, read aloud |
| 💛 **Noah & Amen stories** (حكاياتنا) | Personal stories: Noah's birthday, a visit to Teta's, a trip to the pyramids, the beach in Alexandria, a rainy day |
| 📚 **Story books** (الحواديت) | Classic short stories: Meshmesh the cat, the hungry elephant, the sun and the moon |
| 💬 **Conversations** (الكلام) | Animated cartoon scenes: Noah and Amen talk, move their mouths, wave, kick the ball, eat and fall asleep. A video-style player (play/pause, skip, replay), plus **role-play**: be Noah or Amen and say your own lines |
| 🧩 **Words** (الكلمات) | Flip cards: numbers, colours, family, animals, food, magic words |
| 🎮 **Games** | First Letter, Picture Match, and Listen & Tap. Right answers earn ⭐ |
| 📖 **Bedtime books** | English picture books to read aloud, starring the cartoon Noah & Amen: Puppy Day, The Big Bouncy Ball, Cookies with Teta, Splash at the Beach, Counting Stars, Rainbow Day. Highlighted Egyptian Arabic words are tap-to-hear, and 🔊 reads the page in English. **Story Maker** builds a new book from your picks (who, place, toy, animal friend, ending), and **Write your own** lets you make English books with pictures |
| ✍️ **Make a Story (old)** | Parents write new personal stories (saved on the device). Type `{N}` / `{A}` for the kids' names |
| ⚙️ **Settings** | Change the names (English and Arabic) and emoji, and read a guide to the transliteration |

Every page shows Arabic, an optional **"sounds" line** in Franco-Arabic (3 = ع, 7 = ح, 2 = ء/ق), and an optional English line.

## 🎙️ Family Voices (real Egyptian audio, best on iPhone/iPad)
Apple devices have no Egyptian text-to-speech voice. Open **Family Voices** from the home screen and record Mama, Baba or Teta saying each line (165 lines across the alphabet, stories, conversations and words). Once a line is recorded, the app plays that recording everywhere instead of the computer voice.
- Recordings are saved on the device. **Share / Export** creates `recordings.json` (send it to the iPad with AirDrop); **Import** loads it on the other device.
- Put `recordings.json` next to `index.html` on the website, and every device plays the family voices automatically.
- Recording needs the app opened from its website in Safari (the microphone is blocked inside embedded viewers).

## 📱 Install on iPhone / iPad
Open the site in Safari → Share → **Add to Home Screen**. It opens full-screen like an app and works offline after the first visit.

## 🧒 Kid voices
- With the computer voice, Noah and Amen speak at a higher pitch so they sound like kids (Noah a bit higher than Amen). You can turn this off in ⚙️ Settings.
- Settings → "Make grown-up recordings sound younger" raises the pitch of family recordings in lessons and conversations.
- For the most real result, let **Noah and Amen record their own lines** in 🎙️ Family Voices.

## Read-aloud
The app uses the browser's built-in speech (Web Speech API). It picks an Egyptian voice (`ar-EG`) when the device has one, and any Arabic voice otherwise.
- **iPhone/iPad:** Settings → Accessibility → Spoken Content → Voices → Arabic
- **Android:** Settings → Text-to-speech → install Arabic
- **Windows/Mac:** add an Arabic language/voice in system settings

## Customising
- All content lives in **`data.js`**: alphabet words, stories, conversations and word cards. Edit or add entries there.
- `{N}` and `{A}` in any text become the names set in Settings. The defaults are Noah / نوح and Amen / آمن.
- Progress (stars), names and custom stories are saved in the browser's `localStorage`.

## Files
```
index.html            app shell
style.css             styles
data.js               all learning content
books.js              English bedtime books + Story Maker parts
app.js                router, views, speech, games
manifest.webmanifest  "Add to Home Screen" support
sw.js                 offline cache
icon-*.png            home-screen icons
```

## Egyptian voices with Gemini
`tools/gemini-voices.cjs` sends every line in the app to Gemini text-to-speech, asking for the Cairo dialect.
Noah, Amen and a storyteller each get their own voice. The script saves the clips as `voices/*.m4a` and lists them in `recordings.json`.
The app plays those clips instead of the device voice. Family recordings still come first.

```
GEMINI_API_KEY=your-key node tools/gemini-voices.cjs --limit=5   # try a few
GEMINI_API_KEY=your-key node tools/gemini-voices.cjs             # all missing lines
node tools/gemini-voices.cjs --only=cv-football --redo           # remake one conversation
```
Change voices with NOAH_VOICE / AMEN_VOICE / NARRATOR_VOICE, and the kids' pitch with KID_PITCH (default 1.28).
Run it again after adding stories or lines: it only makes what's missing.

## Family Voices online
In Family Voices, "☁️ Save recordings online" takes a GitHub fine-grained token (only this repo, Contents: read and write).
It is stored only on that device. Each new recording is uploaded to `voices/family/` and listed in `family-voices.json`.
Every device plays those, and they win over the Gemini clips.

### Spending limit
The voice maker keeps a running total of its Gemini cost in `voices/usage.json`, across all runs.
It uses the token counts Google returns, at US$0.50 per million text tokens and US$10 per million audio tokens, converted at 1.45 CAD per USD.
It stops before the total could pass **C$5** (MAX_SPEND_CAD). To allow more later, raise MAX_SPEND_CAD in the workflow, or reset usage.json.
