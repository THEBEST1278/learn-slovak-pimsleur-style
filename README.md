# Learn Slovak by Ear

*Učte sa po slovensky počúvaním*

A free, audio-first course in **spoken Slovak**, learned **by listening and speaking, with no reading required
at the start**. **Every phrase comes with a pronunciation guide in English letters**, the strong syllable in
capitals: *Ďakujem* is *DYA-ku-yem*.

It is built from [Learn Thai by Ear](https://github.com/newhopelaw/learn-thai) by NewhopeLaw: the same method and
the same engine, made for Slovak.

## How to use it

1. **Every day: Words.** Press Start. About 15 minutes.
2. **After each unit: Talk.** Its lesson puts the words in a conversation. Hands free, 20 to 30 minutes.
3. **From the second week: Sounds.** What the letters say, and how words change, a few minutes a day.
4. **A few minutes, when you can: Listen › Tricky sounds.**

The **Today** card on the Words tab always says what's next. See [docs/FIRST-MONTH.md](docs/FIRST-MONTH.md).

## Pronunciation

- **The pronunciation guide** is made from the spelling by `app/lang.js`, so there is nothing to keep in step by
  hand. Slovak is written as it is said, and the first syllable is always the strong one. The rules also know what
  the spelling doesn't show: *d*, *t* and *n* that are soft before *e* and *i* (*deti*), letters that lose their voice
  at the end of a word (*hrad*), and the little words that lean on the next one (*v kuchyni*). The words that go
  another way (*jeden*, *hotel*) are listed in `SAID`.
- **Sounds** ([app/letters.js](app/letters.js)): 26 cards: short and long vowels, the pairs *ia*, *ie* and *ô*, the hooks,
  and what the spelling doesn't say. **Read** shows phrases you know by ear in Slovak spelling.
- **Sounds › Word building** ([app/tones.js](app/tones.js)): 13 cards that show how the ends of words change
  (*Bratislava*, *do Bratislavy*, *v Bratislave*).
- **Listen › Tricky sounds:** 13 pairs one sound apart: short or long (*sud* / *súd*), with a hook or without (*sál* /
  *šál*), *h* or *ch* (*hlad* / *chlad*), hard or soft (*lak* / *ľak*).

## The method

- **Words** is audio flashcards with spaced repetition. Every phrase has two cards: *What does this
  mean?* (Slovak → English) and *How do you say…?* (English → Slovak).
- **Polite and friendly.** With people you don't know, *vy* (*Ako sa máte?*); with friends and children, *ty* (*Ako sa
  máš?*). Each meaning says which one a phrase is.
- **A man and a woman** say some things differently (*bol som*, *bola som*). You learn the forms of the voice you
  pick, and hear both.
- **Talk** is a Pimsleur-style lesson for each unit, built around a conversation
  ([app/dialogues.js](app/dialogues.js)).
- **Word stories and families** (Words › Families): *chod*, a going, in *vchod*, an entrance, and *východ*, an exit; *moc*,
  power, in *pomoc*, help, and *nemocnica*, a hospital.
- **Songs:** *Majster Jakub* (Frère Jacques), the folk song *Anička, dušička*, the national anthem *Nad Tatrou sa
  blýska*, *Tichá noc* (Silent Night), and Psalm 23.

### The voices

Microsoft's Slovak neural voices, Lukáš (called Martin here) and Viktória (Zuzana), made with
[edge-tts](https://github.com/rany2/edge-tts) (`tools/generate_audio.py`). Recordings by native speakers
replace them phrase by phrase: record on [record.html](record.html), steps in
[docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md).

## Status

- **A1, Units 1 to 30** and **A2, Units 31 to 36**: 520 phrases, 36 conversations, 144 new sentences for
  listening, 5 songs, 26 sound cards, 13 word-building cards, 13 sound pairs and 49 word stories and families.
  No native speaker has read it yet.
- Every phrase should be checked by a native speaker: [docs/REVIEW.md](docs/REVIEW.md) lists the ones
  we are least sure of.

## Project layout

```
index.html              the app (the home page)
app/lang.js             everything about Slovak the engine needs: voices, sound rules, pronunciation guide
app/course.js           course content: units and phrases  ← add material here
app/dialogues.js        a conversation for each unit's Talk lesson
app/lexicon.js          the meaning of each word, for the word card
app/letters.js          the Sounds tab
app/tones.js            word building, and the pairs for Tricky sounds
app/drills.js           sentences for Listen: New sentences, Build, Fill in the blank, Write what you hear
app/texts.js            short texts to read, with questions (Letters › Read)
app/etymology.js        word stories and word families
app/songs.js            the songs
app/app.js              player, scheduling, speech, sessions (from the Thai course)
audio/male, audio/female    computer voice recordings (tools/generate_audio.py)
audio/native            native speaker recordings (tools/add_native.py)
tools/sk.py             the word rules the tools share with app/lang.js
worker/                 sync between devices (a Cloudflare Worker)
```

### Adding phrases

```js
I('i-want-tea', "I'd like a tea", '{Chcel|Chcela} by som čaj.', 'A man says [chcel], a woman [chcela].'),
I('my-name', 'my name is {Martin|Zuzana}', 'Volám sa {Martin|Zuzana}.'),   // the man's voice | the woman's voice
```

Then:

```sh
pip install edge-tts
node tools/check_course.js          # catch mistakes: duplicates, word meanings
python tools/generate_audio.py      # computer voices for every new phrase
node tools/recording_list.js        # update the recording lists
sh tools/bump.sh                    # new version, so installed apps update themselves
```

## Anki deck

The whole course (not the songs) is also an Anki deck, with subdecks for the units, the sounds, the
conversations, the new sentences and the word families, and the same recordings (a native speaker's
where there is one). `.github/workflows/anki.yml` rebuilds it whenever the course or its audio changes
and attaches it to the [anki release](../../releases/tag/anki); the Words and Help tabs link to it. To
build it yourself: `pip install genanki && python tools/make_anki.py`.

## Publishing

Plain static files: nothing to build. **Settings › Pages**, branch `main`, folder `/ (root)`. Sync
between devices runs on a small Cloudflare Worker (`worker/`, `syncUrl` in `app/lang.js`); to redeploy:
`cd worker && npm install && npx wrangler deploy`.

## License

CC BY-SA 4.0, as the Thai course it is built from. See [LICENSE](LICENSE).
