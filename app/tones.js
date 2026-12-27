// Slovak's part of the engine's tone tools (from the Thai course), which stay switched off: check() never
// finds a tone. What is used here:
//   CHANGES – Sounds › Word building: how Slovak builds its words, one card for each pattern.
//   SOUNDS  – the pairs for Listen › Tricky sounds: words one sound apart; KINDS, their labels.
//   { key, title, note, words: [[Slovak, pronunciation, meaning], ...] }   (pronunciation from app/lang.js)
// Every word should be checked by a native speaker (docs/REVIEW.md).
(function () {
  const R = th => (typeof window !== 'undefined' && window.LANG ? window.LANG.romanize(th) : require('./lang.js').romanize(th));
  const W = (th, en) => [th, R(th), en];
  const CHANGES = [
    { key: 'gender', title: 'Three kinds of things', note: 'Every thing is a he, a she or an it, and you can nearly always hear which: a she ends in a, an it in o or e, a he in a consonant. The describing word follows.',
      words: [W('nový dom', 'a new house'), W('nová kniha', 'a new book'), W('nové auto', 'a new car'), W('veľký stôl', 'a big table'), W('veľká rodina', 'a big family'), W('veľké mesto', 'a big town')] },
    { key: 'object', title: 'The thing you want', note: 'A word in a changes to u when it is what you want, see or have. He words for things and it words stay as they are.',
      words: [W('káva', 'coffee'), W('kávu', '(I want) coffee'), W('voda', 'water'), W('vodu', '(I want) water'), W('čaj', 'tea'), W('čaj, prosím', 'tea, please')] },
    { key: 'in', title: 'In', note: 'The word after v changes its ending.',
      words: [W('Bratislava', 'Bratislava'), W('v Bratislave', 'in Bratislava'), W('izba', 'a room'), W('v izbe', 'in the room'), W('hotel', 'a hotel'), W('v hoteli', 'in the hotel')] },
    { key: 'to', title: 'To', note: 'Do takes you into a place, na onto one: events, squares, stations and castles take na.',
      words: [W('do Košíc', 'to Košice'), W('do kina', 'to the cinema'), W('do hotela', 'to the hotel'), W('na stanicu', 'to the station'), W('na hrad', 'to the castle')] },
    { key: 'with', title: 'With, and by', note: 'S is with. For a tool or a vehicle the ending is enough.',
      words: [W('s mliekom', 'with milk'), W('s kamarátom', 'with a friend'), W('s Annou', 'with Anna'), W('autobusom', 'by bus'), W('vlakom', 'by train'), W('kartou', 'by card')] },
    { key: 'verb', title: 'Who is doing it', note: 'The ending says who, so I and you are left out.',
      words: [W('robím', 'I do'), W('robíš', 'you do (to a friend)'), W('robí', 'he does, she does'), W('robíme', 'we do'), W('robíte', 'you do (politely)'), W('robia', 'they do')] },
    { key: 'not', title: 'No and not', note: 'Put ne on the front, and it is one word. Only som, I am, is different: nie som.',
      words: [W('viem', 'I know'), W('neviem', 'I don’t know'), W('mám', 'I have'), W('nemám', 'I don’t have'), W('som doma', 'I’m at home'), W('nie som doma', 'I’m not at home')] },
    { key: 'past', title: 'Yesterday, for him and for her', note: 'A man’s verb ends in l, a woman’s in la.',
      words: [W('bol som', 'I was (a man)'), W('bola som', 'I was (a woman)'), W('pracoval', 'he worked'), W('pracovala', 'she worked'), W('išiel', 'he went'), W('išla', 'she went')] },
    { key: 'future', title: 'Tomorrow', note: 'Budem, I will, goes with most verbs. Verbs that mean one finished act already point ahead by themselves.',
      words: [W('budem pracovať', 'I will work'), W('budeš pracovať', 'you will work (to a friend)'), W('bude pršať', 'it will rain'), W('prídem', 'I’ll come'), W('zavolám', 'I’ll call')] },
    { key: 'woman', title: 'A woman who', note: 'Add ka. In surnames add ová.',
      words: [W('učiteľ', 'a teacher'), W('učiteľka', 'a teacher (a woman)'), W('študent', 'a student'), W('študentka', 'a student (a woman)'), W('Novák', 'Mr Novák'), W('Nováková', 'Mrs Nováková')] },
    { key: 'small', title: 'Little and dear', note: 'Slovaks make things small out of love, above all food, drink and people.',
      words: [W('káva', 'coffee'), W('kávička', 'a nice little coffee'), W('pivo', 'beer'), W('pivko', 'a nice little beer'), W('mama', 'mum'), W('mamička', 'dear mum')] },
    { key: 'more', title: 'More and most', note: 'Ší or ejší on the end is more, and naj on the front is the most.',
      words: [W('lacný', 'cheap'), W('lacnejší', 'cheaper'), W('najlacnejší', 'cheapest'), W('dobrý', 'good'), W('lepší', 'better'), W('najlepší', 'best')] },
    { key: 'polite', title: 'To a friend, or politely', note: 'With friends the verb ends in š, with everyone else in te.',
      words: [W('máš', 'you have (to a friend)'), W('máte', 'you have (politely)'), W('ideš', 'you’re going (to a friend)'), W('idete', 'you’re going (politely)'), W('prepáč', 'sorry (to a friend)'), W('prepáčte', 'sorry (politely)')] },
  ];
  // Words one sound apart, for Listen › Tricky sounds.
  const SOUNDS = [
    { key: 'len-1', kind: 'len', title: 'sud or súd', words: [W('sud', 'a barrel'), W('súd', 'a court')] },
    { key: 'len-2', kind: 'len', title: 'pas or pás', words: [W('pas', 'a passport'), W('pás', 'a belt')] },
    { key: 'len-4', kind: 'len', title: 'vila or víla', words: [W('vila', 'a villa'), W('víla', 'a fairy')] },
    { key: 'len-5', kind: 'len', title: 'krik or krík', words: [W('krik', 'shouting'), W('krík', 'a bush')] },
    { key: 'len-6', kind: 'len', title: 'latka or látka', words: [W('latka', 'a slat'), W('látka', 'cloth')] },
    { key: 'hook-1', kind: 'hook', title: 'kos or kôš', words: [W('kos', 'a blackbird'), W('kôš', 'a basket')] },
    { key: 'hook-2', kind: 'hook', title: 'sál or šál', words: [W('sál', 'a hall'), W('šál', 'a scarf')] },
    { key: 'hook-3', kind: 'hook', title: 'cap or čap', words: [W('cap', 'a billy goat'), W('čap', 'a pivot')] },
    { key: 'hook-4', kind: 'hook', title: 'koza or koža', words: [W('koza', 'a goat'), W('koža', 'skin')] },
    { key: 'h-1', kind: 'h', title: 'hlad or chlad', words: [W('hlad', 'hunger'), W('chlad', 'cold')] },
    { key: 'h-2', kind: 'h', title: 'hodiť or chodiť', words: [W('hodiť', 'to throw'), W('chodiť', 'to walk')] },
    { key: 'soft-1', kind: 'soft', title: 'lak or ľak', words: [W('lak', 'varnish'), W('ľak', 'a fright')] },
    { key: 'soft-3', kind: 'soft', title: 'rad or raď', words: [W('rad', 'a row'), W('raď', 'advise me!')] },
  ];
  const KINDS = { len: 'short or long', hook: 'with or without a hook', h: 'h or ch', soft: 'hard or soft' };

  const api = {
    check: () => null,
    tagFor: () => '',
    CONTRASTS: [], CHANGES, SOUNDS, KINDS,
    CHART: { heads: [], cols: [], rows: {} },
    LIST: [], LABEL: {}, SHORT: {}, CONTOUR: {}, TONE_NAMES: {}, TONE_HOW: {}, TONE_SHORT: {}, BY_SYLLABLE: true,
    SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {},
  };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
