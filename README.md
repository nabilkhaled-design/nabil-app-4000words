# 4000 Words — Unit 1

A phone-first course app built on *4000 Essential English Words 1*. Arabic interface by default (with French and English), right to left, one thing per screen. It installs like an app and works offline after the first load.

Live: https://nabilkhaled-design.github.io/nabil-app-4000words/

## What a unit holds

Each unit is one JSON file at the root, and the app only loads the units listed in `units.json`:

- `unit01.json` — the twenty words (word, part of speech, one-line meaning, example, cloze sentence, picture), plus the short story for the story exercise.

A word looks like this:

```json
{
  "id": "agree",
  "word": "agree",
  "pos": "verb",
  "meaning": "to have the same idea as someone else",
  "example": "I agree with you: this film is very good.",
  "cloze": "I ____ with you: this film is very good.",
  "image": "agree.jpg"
}
```

## Adding unit 2 later

1. Add `unit02.json` with the same shape (and its pictures at the root).
2. Add one line to `units.json`: `{ "n": 2, "file": "unit02.json" }`.
3. Bump the cache name in `sw.js` (`w4k-v1` → `w4k-v2`) so phones pick up the new files.

Units not listed in `units.json` show as "coming soon", so the whole 30-unit shape stays visible.

## Exercises and quiz

Built from the unit data, so no extra authoring is needed:

- match the word to its meaning, fill the blank, choose the word for the picture, hear the word and choose it, and complete the short story with a word bank;
- a quiz of 10 questions, marked out of 10, with the score and the words missed;
- words answered wrong are collected in "words I still need" (كلمات ما زلت أحتاجها) and reviewed again on their own.

Word state (new / learning / known), the review list, unit progress and the daily streak are saved in the browser on the phone (`localStorage`). Nothing is sent anywhere.

Pronunciation uses the phone's own speech synthesis (`en-US`), so it works offline and needs no key.

## Files

`index.html`, `app.css`, `app.js`, `sw.js` (offline cache), `manifest.webmanifest`, `icon-192.png`, `icon-512.png`, `units.json`, `unit01.json`, and one picture per word.
