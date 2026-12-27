// Slovak sounds and spelling, for the Sounds tab. Slovak is written as it is said: a hook changes a letter's
// sound (c, č), an accent makes a vowel long (a, á), and the first syllable is always the strong one.
//
// Each item is one sound.
//   th      – how it is written (shown big)
//   name    – a key word with it, said by the Slovak voice
//   rom     – the key word in the pronunciation guide (from app/lang.js)
//   kind    – 'vowel', 'cons', 'end' or 'spell'
//   sound   – the sound in the guide, short: shown big on the card
//   say     – what the English narrator says about it
//   example – a phrase with it {th, en}
//   spell   – the letters that spell it, to light them up in the example
// Every example should be checked by a native speaker (docs/REVIEW.md).

(() => {
  const S = (key, kind, th, name, sound, say, example, spell) => ({ id: 'L:' + key, th, name, kind, sound, say, example, spell: spell || [window.LANG.lower(th)] });
  const ex = (th, en) => ({ th, en });

  window.LETTERS = {
    groups: [
      {
        key: "vowels", title: "Sounds 1 · Vowels, short and long",
        items: [
          S("a", "vowel", "a", "mama", "a", "A is open and short, between the a of cat and the u of cut", ex("Mama varí.", "Mum is cooking.")),
          S("aa", "vowel", "á", "káva", "ah", "The accent makes it long: ah, as in father. An accent never means strength; the strong syllable is the first", ex("Mám čas.", "I have time.")),
          S("y", "vowel", "y, ý", "byt", "i, ee", "Y is just another way to write i: byt, a flat, is bit. With an accent it is long: ee", ex("Dobrý deň!", "Hello!"), ["y", "ý"]),
          S("ii", "vowel", "í", "víno", "ee", "A long ee", ex("Prosím.", "Please.")),
          S("uu", "vowel", "ú", "účet", "oo", "A long oo", ex("Dobrú noc!", "Good night!")),
          S("ae", "vowel", "ä", "mäso", "e", "An old letter. Today most people say it just like e", ex("Päť.", "Five.")),
        ],
      },
      {
        key: "glides", title: "Sounds 2 · Vowels in pairs",
        items: [
          S("ia", "vowel", "ia", "piatok", "ya", "Two vowels in one breath: ia is ya", ex("Vianoce.", "Christmas.")),
          S("ie", "vowel", "ie", "chlieb", "ye", "Ie is ye, as in yes", ex("Neviem.", "I don't know.")),
          S("o-hat", "vowel", "ô", "stôl", "wo", "An o with a little roof is wo. It is in many small words you need every day: môj, my; môžem, I can", ex("Môžem ďalej?", "May I come in?")),
          S("ou", "spell", "-ov, -av", "domov", "ow", "At the end of a syllable, v melts into the vowel before it, almost a w", ex("Chcem ísť domov.", "I want to go home."), ["ov"]),
        ],
      },
      {
        key: "hooks", title: "Sounds 3 · The hooks",
        items: [
          S("c-hook", "cons", "č", "čaj", "ch", "A hook makes a softer brother of the letter: č is ch, as in chair", ex("Čaj, prosím.", "Tea, please.")),
          S("s-hook", "cons", "š", "šesť", "sh", "Š is sh, as in ship", ex("Ešte raz.", "Once more.")),
          S("z-hook", "cons", "ž", "žena", "zh", "Ž is the s of measure", ex("Každý deň.", "Every day.")),
          S("soft", "cons", "ď, ť, ň", "deň", "dy, ty, ny", "D, t and n with a hook, or with an apostrophe, melt into a y: said with the tongue flat, like the ny of canyon", ex("Ďakujem!", "Thank you!"), ["ď", "ť", "ň"]),
          S("l-hook", "cons", "ľ", "ľudia", "ly", "The softest l there is, l and y together. In the west of the country many people simply say l", ex("Koľko?", "How many?")),
          S("di", "spell", "de, te, ne, di, ti, ni", "deti", "dye, tye, nye", "Before e and i, the letters d, t and n are nearly always soft, without a hook: deti, children, is dye-tyi", ex("Nie je za čo!", "You're welcome!"), ["ni", "de", "ti"]),
        ],
      },
      {
        key: "cons", title: "Sounds 4 · Consonants that surprise",
        items: [
          S("c", "cons", "c", "noc", "ts", "C is ts, as in cats, in every place", ex("Tisíc.", "A thousand.")),
          S("j", "cons", "j", "jeden", "y", "J is y, as in yes", ex("Ahoj!", "Hi!")),
          S("ch", "cons", "ch", "chuť", "kh", "One letter in the Slovak alphabet, after h: the ch of Scottish loch", ex("Dobrú chuť!", "Enjoy your meal!")),
          S("h", "cons", "h", "hrad", "h", "H is always said, deep and with voice", ex("Hrad je tam.", "The castle is there.")),
          S("dz", "cons", "dz", "bryndza", "dz", "D and z are one letter too, as in the end of beds", ex("Bryndzové halušky.", "Dumplings with sheep cheese.")),
          S("r-l", "spell", "r, l, ŕ, ĺ", "vlk", "r, l", "In Slovak, r and l can stand in for a vowel. Vlk, a wolf; prst, a finger: just hum. They can even be long: vŕba, a willow", ex("Štvrtok.", "Thursday."), ["r"]),
        ],
      },
      {
        key: "change", title: "Sounds 5 · What the spelling doesn't say",
        items: [
          S("final", "spell", "-b, -d, -z", "dub", "p, t, s", "At the end of a word, the letters b, d, z and ž lose their voice: hrad is hrat, and chlieb, bread, is khlyep", ex("Hrad.", "A castle."), ["d"]),
          S("v", "spell", "v-", "včera", "f", "V in front of p, t, k, s, č is f, also when it is a word of its own: včera, yesterday, is FCHE-ra", ex("V kuchyni.", "In the kitchen."), ["V", "v"]),
          S("first", "spell", "1-2-3", "zelenina", "1-2-3", "The first syllable is the strong one, always. A little word in front takes the strength over: do Košíc, na hrad, bez cukru", ex("Dovidenia!", "Goodbye!"), ["Do"]),
        ],
      },
    ],
  };

  // The pronunciation guide comes from app/lang.js.
  for (const g of window.LETTERS.groups) for (const it of g.items) {
    it.rom = window.LANG.romanize(it.name);
    it.example.rom = window.LANG.romanize(it.example.th);
  }
})();
