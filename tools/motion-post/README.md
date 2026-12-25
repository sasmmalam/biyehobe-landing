# Animated posts (useful posts between ads)
Two finished examples to copy: `example-questions.html` (21.1 s, several scenes) and `example-quote.html` (9 s, one quote). Not part of the website.

- Copy an example, change the words and the drawing, check `--stills`, then render with `render.py`.
- The drawing must show the idea (two tangled lines calm down = staying kind), not decorate it. Flat shapes, no people.
- Frame 0 shows the full first sentence. Each scene stays long enough to read (about 4 s for 15 words); the last one 5 s or more.
- Colours: green #0C2720 / #1B4D3E, cream #F7F4EC, pink #FFBEDC / #FF9CC8. No yellow except the gold logo.
- Safe zone: text between y 250 and 1440, x 96 to 930.
- Text: Cormorant bold for the quote or question, DM Sans for the rest, curly apostrophes.
- Music: our anchor song "Where You Are Meant To Be" (Shah, 2026-12-25). Useful posts use its opening: humming for 12 s, then "I tried to find your earth and sky, didn't know you were so close by" (ends at about 23 s). Never cut a sung line in the middle: for a post longer than 11 s, end at 23.5 s of the song (MUSIC_START = 23.5 - length). Don't use the line "no place left for me to hide" (about 43-48 s) in anything about privacy.
- For variety, about every third useful post uses the instrumental "Before the Coffee Cools" (MUSIC=before-the-coffee-cools.mp3).
