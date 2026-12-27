# Checking the Slovak: a guide for native speakers

The course was written by Claude, not by a native speaker, so every phrase needs a native speaker's eye before
learners rely on it. The phrases are in [app/course.js](../app/course.js), and the conversations for the
Talk lessons are in [app/dialogues.js](../app/dialogues.js).

## What to look for

For each phrase, please check:

1. **Would people actually say it this way?** The course teaches everyday spoken Slovak: *vy* with strangers, *ty* with friends. If people would say it differently, change it.
2. **The pronunciation guide** under each phrase (*Ďakujem* → *DYA-ku-yem*). It is made by rules in [app/lang.js](../app/lang.js): if a word comes out wrong, add it to the `SAID` table there.
3. **The English meaning** and the short notes the narrator reads.
4. **The computer voice.** Listen to the phrase in the app: if the voice says a word wrong, note it. A
   recording of yours (see [RECORDING-GUIDE.md](RECORDING-GUIDE.md)) replaces it.

Edit the file on GitHub (the pencil icon) or open an issue with the phrase id (like `hello`) and the
correction. After changing a phrase, run `node tools/check_course.js` and `python tools/generate_audio.py`.

Also worth a look:

- **The Sounds tab** in [app/letters.js](../app/letters.js) and [app/tones.js](../app/tones.js): the key words, how
  each sound is described for an English speaker, and the pairs for Tricky sounds.
- **New sentences** in [app/drills.js](../app/drills.js).
- **Word stories and families** in [app/etymology.js](../app/etymology.js). Please flag any that are wrong.
- **Songs** in [app/songs.js](../app/songs.js).
- **Word meanings** in [app/lexicon.js](../app/lexicon.js).

## Please check these first

These are the phrases the author is least sure of:

| Phrase id | Question |
|---|---|
| `no-problem` | *Nie je za čo*: what you would answer to thanks? |
| `i-want-tea` | *{Chcel|Chcela} by som čaj*, or *Dám si čaj*? |
| `keep-change` | *To je v poriadku*: what you would say to a waiter? |
| `because` | *Lebo* everywhere, not *pretože*: right for everyday speech? |
| `half-past`, `quarter-past`, `quarter-to` | *Pol štvrtej*, *štvrť na tri*, *trištvrte na štyri*: as you would say them? |
| `hiking` | *Ideme na túru* |
| `love-you` | *Ľúbim ťa* and *milujem ťa*: is the difference fairly put? |
| `at-home` | *Cíť sa ako doma* |
| `god-willing`, `god-bless`, `thank-god` | The faith unit: *Ak Boh dá*, *Nech vás Boh žehná*, *Vďaka Bohu*. Is it what believers say today? |
| `christmas`, `easter` | The customs in the notes: still done where you live? |
| `story-over` | *Zazvonil zvonec a rozprávke je koniec*: the usual end of a fairy tale? |
| *ľ* in the guide | *ly*: right for a learner, or plain *l*? |
| `anicka`, `tatry`, `ticha` (songs) | The words as they are usually sung? |
| `zalm` | Psalm 23 is in our own simple words, not from one printed Bible. |
