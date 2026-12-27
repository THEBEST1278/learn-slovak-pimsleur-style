// Songs for the Song tab. Only words that are free to use: old songs whose writers died long ago, traditional
// children's songs, and a Bible verse from an old translation. (A modern song needs its writer's permission;
// one without it can still be "words only", with sections: [], teaching its vocabulary.)
//   sections: lines of th (Slovak), en (meaning), gloss: [English, Slovak] pairs in English order, so
//             the meaning lights up word by word. rom (pronunciation guide) comes from app/lang.js.
//   words: key vocabulary, taught at the start of the song lesson (also added to Words as a unit)
//   source, sourceLabel: where to hear it sung
// node tools/check_course.js checks these too. Every line should be checked by a native speaker.
const yt = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
window.SONGS = [
  {
    id: "jakub",
    title: "Majster Jakub",
    titleEn: "Master Jacob",
    artist: "Traditional · a children’s round",
    source: yt("Majster Jakub detská pesnička"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "You already know the tune: Frère Jacques, Are you sleeping, Brother John? The easiest place to start.",
    sections: [
      { name: "Song", lines: [
        { th: "majster Jakub, majster Jakub", en: "Master Jacob, Master Jacob", gloss: [["Master", "majster"], ["Jacob", "Jakub"]] },
        { th: "ešte spíš? ešte spíš?", en: "are you still sleeping? are you still sleeping?", gloss: [["still", "ešte"], ["you", "spíš"]] },
        { th: "či nepočuješ zvony?", en: "don’t you hear the bells?", gloss: [["don’t you hear", "nepočuješ"], ["the bells", "zvony"]] },
        { th: "bim, bam, bom", en: "bim, bam, bom", gloss: [["bim", "bim"], ["bam", "bam"], ["bom", "bom"]] },
      ] },
    ],
    words: [
      { id: "song-sleeping", en: "are you still sleeping?", th: "Ešte spíš?" },
      { id: "song-bells", en: "the bells", th: "Zvony." },
      { id: "song-dont-hear", en: "don’t you hear?", th: "Nepočuješ?" },
    ],
  },
  {
    id: "anicka",
    title: "Anička, dušička",
    titleEn: "Annie, dear heart",
    artist: "Traditional · a folk song",
    source: yt("Anička dušička ľudová pieseň"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "Two lovers and one question: where have you been, that your boots are wet with dew? Slovaks sing it at weddings and around the fire.",
    sections: [
      { name: "First verse", lines: [
        { th: "Anička, dušička", en: "Annie, dear little soul", gloss: [["Annie", "Anička"], ["soul", "dušička"]] },
        { th: "kde si bola?", en: "where have you been?", gloss: [["where", "kde"], ["have you been", "si bola"]] },
        { th: "keď si si čižmičky", en: "when you your little boots", gloss: [["when", "keď"], ["boots", "čižmičky"]] },
        { th: "zarosila?", en: "have wet with dew?", gloss: [["have wet with dew", "zarosila"]] },
      ] },
      { name: "The answer", lines: [
        { th: "bola som v hájičku", en: "I was in the little grove", gloss: [["I was", "bola som"], ["in", "v"], ["grove", "hájičku"]] },
        { th: "žala som trávičku", en: "I was cutting the grass", gloss: [["I was cutting", "žala som"], ["the grass", "trávičku"]] },
        { th: "duša moja", en: "my dear soul", gloss: [["my", "moja"], ["soul", "duša"]] },
      ] },
    ],
    words: [
      { id: "song-soul", en: "my dear (my soul)", th: "Duša moja." },
      { id: "song-where-been", en: "where have you been? (to a woman)", th: "Kde si bola?" },
      { id: "song-boots", en: "little boots", th: "Čižmičky." },
      { id: "song-grass", en: "grass", th: "Tráva." },
    ],
  },
  {
    id: "tatry",
    title: "Nad Tatrou sa blýska",
    titleEn: "Lightning over the Tatras",
    artist: "Janko Matúška · 1844",
    source: yt("Nad Tatrou sa blýska slovenská hymna"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "The national anthem. A student wrote it to a folk tune while his whole class was walking out of school, in protest at losing their favourite teacher. A storm breaks over the mountains, and the Slovaks wake up.",
    sections: [
      { name: "First verse", lines: [
        { th: "nad Tatrou sa blýska", en: "there is lightning over the Tatras", gloss: [["over", "nad"], ["the Tatras", "Tatrou"], ["lightning", "blýska"]] },
        { th: "hromy divo bijú", en: "the thunder beats wildly", gloss: [["the thunder", "hromy"], ["wildly", "divo"], ["beats", "bijú"]] },
        { th: "zastavme ich, bratia", en: "let us stop them, brothers", gloss: [["let us stop", "zastavme"], ["them", "ich"], ["brothers", "bratia"]] },
        { th: "veď sa ony stratia", en: "for they will vanish", gloss: [["for", "veď"], ["they", "ony"], ["will vanish", "stratia"]] },
        { th: "Slováci ožijú", en: "the Slovaks will come to life", gloss: [["the Slovaks", "Slováci"], ["will come to life", "ožijú"]] },
      ] },
    ],
    words: [
      { id: "song-lightning", en: "there’s lightning", th: "Blýska sa." },
      { id: "song-thunder", en: "thunder", th: "Hrom." },
      { id: "song-brothers", en: "brothers", th: "Bratia." },
    ],
  },
  {
    id: "ticha",
    title: "Tichá noc",
    titleEn: "Silent Night",
    artist: "Franz Gruber · 1818",
    source: yt("Tichá noc slovenská koleda"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "Silent Night. On Christmas Eve, Slovak churches turn off the lights and sing it by candlelight.",
    sections: [
      { name: "First lines", lines: [
        { th: "tichá noc, svätá noc", en: "silent night, holy night", gloss: [["silent", "tichá"], ["night", "noc"], ["holy", "svätá"]] },
        { th: "všetko spí, všetko sní", en: "everything sleeps, everything dreams", gloss: [["everything", "všetko"], ["sleeps", "spí"], ["dreams", "sní"]] },
      ] },
    ],
    words: [
      { id: "song-silent", en: "a silent night", th: "Tichá noc." },
      { id: "song-holy", en: "holy", th: "Svätý." },
      { id: "song-everything", en: "everything is asleep", th: "Všetko spí." },
    ],
  },
  {
    id: "zalm",
    title: "Pán je môj pastier",
    titleEn: "Psalm 23",
    artist: "Psalm 23",
    source: yt("Pán je môj pastier žalm 23"),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: "The Lord is my shepherd, in simple Slovak. Read slowly, and let each phrase rest.",
    sections: [
      { name: "Verses 1 and 2", lines: [
        { th: "Pán je môj pastier", en: "the Lord is my shepherd", gloss: [["the Lord", "Pán"], ["is", "je"], ["my", "môj"], ["shepherd", "pastier"]] },
        { th: "nič mi nechýba", en: "I lack nothing", gloss: [["I", "mi"], ["lack", "nechýba"], ["nothing", "nič"]] },
        { th: "na zelených pastvinách ma necháva ležať", en: "in green pastures he lets me lie down", gloss: [["in", "na"], ["green", "zelených"], ["pastures", "pastvinách"], ["lets", "necháva"], ["me", "ma"], ["lie down", "ležať"]] },
        { th: "vedie ma k tichým vodám", en: "he leads me to quiet waters", gloss: [["leads", "vedie"], ["me", "ma"], ["to", "k"], ["quiet", "tichým"], ["waters", "vodám"]] },
      ] },
    ],
    words: [
      { id: "song-lord", en: "the Lord", th: "Pán." },
      { id: "song-shepherd", en: "a shepherd", th: "Pastier." },
      { id: "song-nothing", en: "I lack nothing", th: "Nič mi nechýba." },
      { id: "song-quiet", en: "quiet", th: "Tichý." },
    ],
  },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const song of window.SONGS) {
  for (const sec of song.sections || []) for (const line of sec.lines) if (!line.rom) line.rom = window.LANG.romanize(line.th);
  for (const w of [...song.words, ...(song.more || [])]) if (!w.rom) w.rom = window.LANG.romanize(w.th);
}

// Each song's words become a Words unit (key words first), so they get spaced repetition like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Song · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
