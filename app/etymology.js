// Where words come from, shown when a word is tapped in the follow-along text (dotted underline).
//   en:    what the whole word means (the meaning to learn)
//   parts: the pieces it is built from: [Slovak, guide, meaning of the piece on its own]
//          (guide: null, from app/lang.js at the end of this file)
//   note:  optional; the story behind it, or other words built the same way
// The keys are the words as they appear in the course, in small letters.
// Every entry should be checked by a native speaker (docs/REVIEW.md).
window.ETYMOLOGY = {
  "ďakujem": { en: "thank you", parts: [["ďak", null, "thanks"], ["ujem", null, "I do"]], note: "The same word as German danke and English thank." },
  "dovidenia": { en: "goodbye", parts: [["do", null, "until"], ["videnie", null, "the seeing"]], note: "Until we see each other." },
  "prepáčte": { en: "excuse me", parts: [["páčiť", null, "to look at, to please"], ["te", null, "(polite) you"]] },
  "prosím": { en: "please", parts: [["prosiť", null, "to ask, to beg"]], note: "I beg." },
  "samozrejme": { en: "of course", parts: [["samo", null, "by itself"], ["zrejme", null, "clearly"]], note: "Clear by itself." },
  "dvanásť": { en: "twelve", parts: [["dva", null, "two"], ["na", null, "on"], ["desať", null, "ten"]], note: "Two on ten." },
  "dvadsať": { en: "twenty", parts: [["dva", null, "two"], ["desať", null, "ten"]], note: "Two tens." },
  "päťdesiat": { en: "fifty", parts: [["päť", null, "five"], ["desiat", null, "tens"]] },
  "peniaze": { en: "money", parts: [["peniaz", null, "a coin"]], note: "A cousin of English penny." },
  "bankomat": { en: "a cash machine", parts: [["banka", null, "a bank"], ["automat", null, "a machine"]] },
  "polievka": { en: "soup", parts: [["polievať", null, "to pour over"]], note: "Something poured." },
  "zelenina": { en: "vegetables", parts: [["zelený", null, "green"]] },
  "paradajok": { en: "tomatoes", parts: [["paradajka", null, "an apple of paradise"]], note: "From German Paradeiser: the fruit of paradise." },
  "bryndzové": { en: "with bryndza cheese", parts: [["brânză", null, "cheese (Romanian)"]], note: "Shepherds brought the cheese and its name along the Carpathian mountains from Romania." },
  "zastávka": { en: "a stop", parts: [["za", null, "(finished)"], ["stáť", null, "to stand"]] },
  "stanica": { en: "a station", parts: [["stáť", null, "to stand"], ["ica", null, "a place for"]] },
  "električka": { en: "a tram", parts: [["elektrika", null, "electricity"], ["ka", null, "little"]] },
  "nástupište": { en: "a platform", parts: [["nástup", null, "getting on"], ["ište", null, "a place for"]], note: "In the same way ihrisko is a playground and letisko an airport." },
  "východ": { en: "a way out; the east", parts: [["vy", null, "out"], ["chod", null, "a going"]] },
  "vchod": { en: "a way in", parts: [["v", null, "in"], ["chod", null, "a going"]] },
  "raňajky": { en: "breakfast", parts: [["ráno", null, "morning"]] },
  "prvýkrát": { en: "the first time", parts: [["prvý", null, "first"], ["krát", null, "times"]] },
  "manželka": { en: "a wife", parts: [["manžel", null, "a husband"], ["ka", null, "(a woman)"]] },
  "pondelok": { en: "Monday", parts: [["po", null, "after"], ["nedeľa", null, "Sunday"]] },
  "nedeľa": { en: "Sunday", parts: [["ne", null, "not"], ["delať", null, "to work (an old word)"]], note: "The day of no work." },
  "štvrtok": { en: "Thursday", parts: [["štvrtý", null, "fourth"]] },
  "piatok": { en: "Friday", parts: [["piaty", null, "fifth"]] },
  "streda": { en: "Wednesday", parts: [["stred", null, "the middle"]] },
  "popoludní": { en: "in the afternoon", parts: [["po", null, "after"], ["poludnie", null, "noon"]] },
  "dáždnik": { en: "an umbrella", parts: [["dážď", null, "rain"], ["nik", null, "(the thing for it)"]] },
  "víkend": { en: "the weekend", parts: [["weekend", null, "weekend (English)"]] },
  "lekáreň": { en: "a pharmacy", parts: [["liek", null, "a medicine"], ["áreň", null, "a place for"]] },
  "nemocnica": { en: "a hospital", parts: [["nemoc", null, "an illness"], ["nica", null, "a place for"]], note: "Illness is ne-moc: no strength." },
  "počítač": { en: "a computer", parts: [["počítať", null, "to count"], ["ač", null, "(the one that does it)"]], note: "The counter." },
  "námestí": { en: "a square", parts: [["na", null, "on"], ["mesto", null, "a town"]] },
  "vianoce": { en: "Christmas", parts: [["Weihnacht", null, "holy night (German)"]] },
  "meninám": { en: "a name day", parts: [["meno", null, "a name"]] },
  "šťastný": { en: "happy, lucky", parts: [["šťastie", null, "luck, happiness"]] },
  "najlepší": { en: "best", parts: [["naj", null, "most"], ["lepší", null, "better"]] },
};

// Word families: one piece, many words. Shown on the Words page.
window.ROOTS = [
  { root: "vod", en: "water", words: [["voda", null, "water"], ["vodka", null, "vodka: little water"], ["vodník", null, "the water goblin of the fairy tales"], ["vodopád", null, "a waterfall"]] },
  { root: "chod", en: "going", words: [["vchod", null, "an entrance"], ["východ", null, "an exit"], ["chodiť", null, "to walk, to go often"], ["obchod", null, "a shop"], ["chodník", null, "a pavement"]] },
  { root: "moc", en: "power, strength", words: [["moc", null, "power"], ["pomoc", null, "help"], ["nemoc", null, "an illness"], ["nemocnica", null, "a hospital"], ["môžem", null, "I can"]] },
  { root: "päť", en: "five", words: [["päť", null, "five"], ["piatok", null, "Friday, the fifth day"], ["pätnásť", null, "fifteen"], ["päťdesiat", null, "fifty"]] },
  { root: "pis", en: "writing", words: [["písať", null, "to write"], ["podpis", null, "a signature"], ["časopis", null, "a magazine: a writing of the time"], ["predpis", null, "a regulation"]] },
  { root: "-áreň", en: "a place for", words: [["lekáreň", null, "a pharmacy"], ["kaviareň", null, "a café"], ["cukráreň", null, "a cake shop"], ["pekáreň", null, "a bakery"]] },
  { root: "-ka", en: "a woman who", words: [["učiteľka", null, "a teacher (a woman)"], ["študentka", null, "a student (a woman)"], ["kamarátka", null, "a friend (a woman)"], ["Slovenka", null, "a Slovak woman"]] },
  { root: "slov", en: "a word", words: [["slovo", null, "a word"], ["slovník", null, "a dictionary"], ["Slovensko", null, "Slovakia: the land of people who share the word"], ["slovenčina", null, "the Slovak language"]] },
  { root: "English cousins", en: "the same old words", words: [["sestra", null, "a sister"], ["brat", null, "a brother"], ["dcéra", null, "a daughter"], ["syn", null, "a son"], ["tri", null, "three"], ["nos", null, "a nose"], ["mlieko", null, "milk"], ["sneh", null, "snow"]] },
  { root: "Czech and Slovak", en: "nearly the same", words: [["dobrý", null, "good (Czech dobrý)"], ["ďakujem", null, "thank you (Czech děkuji)"], ["jeden", null, "one (Czech jeden)"], ["pes", null, "a dog (Czech pes)"], ["raňajky", null, "breakfast (Czech snídaně)"]] },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const e of Object.values(window.ETYMOLOGY)) for (const p of e.parts) if (!p[1]) p[1] = window.LANG.romanize(p[0]);
for (const r of window.ROOTS) for (const w of r.words) if (!w[1]) w[1] = window.LANG.romanize(w[0]);
