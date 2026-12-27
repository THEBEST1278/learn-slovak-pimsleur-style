// The language this app teaches: Slovak. Everything the engine (app.js) needs to know about it is here.
//
// The pronunciation guide is made here from the spelling: Slovak is written as it is said, and the first
// syllable is always the strong one (in capitals): ďakujem DYA-ku-yem, dobrý deň DO-bree dyenʸ.
//   a a, á ah, ä and e e, é eh, i and y i, í and ý ee, o o, ô wo, u u, ú oo, ou oh, ia ya, ie ye;
//   c is ts, č ch, š sh, ž zh, ch kh, j y, ď dy, ť ty, ň ny, ľ ly; d, t and n are soft before e and i too;
//   b, d, z and ž at the end are p, t, s and sh.
(function () {
  const lower = s => String(s).toLowerCase();
  const upper = s => String(s).toUpperCase();
  // Words said other than their letters suggest: a hard d, t or n before e, and words from other languages.
  const SAID = {
    jeden: 'YE-den', 'jedenásť': 'YE-de-nahstʸ', teraz: 'TE-ras', ten: 'ten', tento: 'TEN-to', tamten: 'TAM-ten', 'krásne': 'KRAHS-neh', 'telefónne': 'TE-le-foh-neh',
    hotel: 'HO-tel', hoteli: 'HO-te-li', hotela: 'HO-te-la', 'telefón': 'TE-le-fohn', 'študent': 'SHTU-dent', 'študentka': 'SHTU-dent-ka', martin: 'MAR-tin',
    sanitku: 'SA-nit-ku', biblia: 'BI-bli-ya', bibliu: 'BI-bli-yu', 'polícia': 'PO-lee-tsi-ya', 'políciu': 'PO-lee-tsi-yu', 'rezerváciu': 'RE-zer-vah-tsi-yu',
    'reštaurácie': 'RESH-tow-rah-tsi-yeh', wifi: 'VI-fi', weekend: 'VEE-kent', sim: 'sim', automat: 'OW-to-mat', slovak: 'chekh', weihnacht: 'VIGH-nakht', 'brânză': 'BRIN-za',
    'šťastný': 'SHTYAS-nee', 'šťastná': 'SHTYAS-nah', 'šťastie': 'SHTYAS-tyeh', elektrika: 'E-lek-tri-ka', koniec: 'KO-nyets', bratislava: 'BRA-ti-sla-va', bratislavy: 'BRA-ti-sla-vi', bratislave: 'BRA-ti-sla-veh', 'dcéra': 'TSEH-ra', 'tridsaťosem': 'TRIT-satʸ-o-sem',
    majster: 'MIGHS-ter', sveter: 'SVEH-ter', peter: 'PEH-ter',
  };

  const VOW = { a: 'a', 'á': 'ah', 'ä': 'e', e: 'e', 'é': 'eh', i: 'i', 'í': 'ee', y: 'i', 'ý': 'ee', o: 'o', 'ó': 'oh', 'ô': 'wo', u: 'u', 'ú': 'oo', ia: 'ya', ie: 'ye', iu: 'yu', ou: 'oh', au: 'ow', 'ö': 'eu', 'ě': 'ye' };
  const CONS = { c: 'ts', 'č': 'ch', 'š': 'sh', 'ž': 'zh', 'dž': 'j', 'ď': 'dy', 'ť': 'ty', 'ň': 'ny', 'ľ': 'ly', 'ĺ': 'l', 'ŕ': 'r', ch: 'kh', j: 'y', w: 'v', q: 'k' };
  const SOFT = { 'ď': 'dʸ', 'ť': 'tʸ', 'ň': 'nʸ', 'ľ': 'lʸ' };
  // Voiced consonants and their voiceless twins. At the end of a word, and before a voiceless one, the voice goes.
  const DEV = { b: 'p', d: 't', 'ď': 'ť', g: 'k', h: 'ch', z: 's', 'ž': 'š', dz: 'c', 'dž': 'č' };
  const VOI = { p: 'b', t: 'd', 'ť': 'ď', k: 'g', s: 'z', 'š': 'ž', c: 'dz', 'č': 'dž' };
  const VOICELESS = new Set(['p', 't', 'ť', 'k', 'ch', 'f', 's', 'š', 'c', 'č']);
  const isV = c => c in VOW;

  // The sounds of a word: ch, dz, ou and the pairs ia, ie, iu are one; d, t and n are soft before e and i.
  function tokens(w) {
    let t = [];
    for (let i = 0; i < w.length;) {
      const two = w.slice(i, i + 2);
      if (['ch', 'dz', 'dž', 'ou', 'au', 'ia', 'ie', 'iu'].includes(two)) { t.push(two); i += 2; continue; }
      if (w[i] === 'x') { t.push('k', 's'); i++; continue; }
      t.push(w[i]); i++;
    }
    const out = [];
    t.forEach((c, i) => {
      const n = t[i + 1];
      if ('dtn'.includes(c) && ['e', 'i', 'í', 'ia', 'ie', 'iu'].includes(n)) out.push({ d: 'ď', t: 'ť', n: 'ň' }[c]);
      else if (isV(c) && i && (t[i - 1] === 'i' || t[i - 1] === 'í')) out.push('j', c);
      else out.push(c);
    });
    // Voice, from the end backwards. V is f at the start of a word before a voiceless sound.
    const L = out.length;
    if (DEV[out[L - 1]]) out[L - 1] = DEV[out[L - 1]];
    for (let i = L - 2; i >= 0; i--) {
      const a = out[i], b = out[i + 1];
      if (isV(a) || isV(b)) continue;
      if (VOICELESS.has(b) && DEV[a]) out[i] = DEV[a];
      else if (VOICELESS.has(b) && a === 'v' && i === 0) out[i] = 'f';
      else if (VOI[a] && DEV[b] && b !== 'h') out[i] = VOI[a];
    }
    return out;
  }
  // A syllable is made by a vowel, or by an r or l between consonants: sln-ko.
  const nucleus = (t, i) => isV(t[i]) || t[i] === 'ŕ' || t[i] === 'ĺ' || ((t[i] === 'r' || t[i] === 'l') && i > 0 && !isV(t[i - 1]) && (i === t.length - 1 || !isV(t[i + 1])));
  function split(w) {
    const t = tokens(w), at = t.map((x, i) => (nucleus(t, i) ? i : -1)).filter(i => i >= 0);
    if (at.length < 2) return [t];
    const cut = at.slice(1).map((v, k) => {
      let c = v - 1 > at[k] ? v - 1 : v;
      if (c === v - 1 && c - 1 > at[k] && /^[rlľj]$/.test(t[c]) && /^([bpdtkgvf]|ch|h)$/.test(t[c - 1])) c--;   // do-brý
      return c;
    });
    return [0, ...cut].map((c, i) => t.slice(c, cut[i]));
  }
  function spell(t) {
    let r = '';
    t.forEach((x, i) => {
      const last = i === t.length - 1, n = t[i + 1], p = t[i - 1];
      if (isV(x)) {
        if ((x === 'a' || x === 'á') && n === 'j') r += 'igh';
        else if (x === 'e' && n === 'j') r += 'ay';
        else if ((x === 'a' || x === 'o') && n === 'v') r += x === 'a' ? 'ow' : 'oh';   // v after a vowel is nearly a w: PROW-da
        else if (x === 'e' && last) r += 'eh';
        else if (x === 'ie' && last) r += SOFT[p] || p === 'j' ? 'eh' : 'yeh';
        else if (SOFT[p] && ['ia', 'ie', 'iu'].includes(x)) r += VOW[x].slice(1);       // the y is there already
        else r += VOW[x];
      } else if (x === 'j' && (p === 'e' || p === 'a' || p === 'á')) r += '';
      else if (x === 'v' && (p === 'a' || p === 'o')) r += '';
      else if (SOFT[x] && !isV(n)) r += SOFT[x];
      else r += CONS[x] || x;
    });
    return r;
  }
  function word(wd) {
    if (!/\p{L}/u.test(wd)) return wd;
    return wd.split('-').filter(Boolean).map(p => {
      const w = lower(p);
      if (SAID[w]) return SAID[w];
      if (/^[A-Z]{2,}$/.test(p)) return p;
      const s = split(w).map(spell);
      return s.map((x, i) => (s.length > 1 && i === 0 ? upper(x) : x)).join('-');
    }).join('-');
  }
  // Little words that take the voice of the next word: v kuchyni f KU-khi-nyi, v izbe v IZ-beh.
  const PREP = { v: ['v', 'f'], z: ['z', 's'], bez: ['bez', 'bes'], od: ['od', 'ot'], cez: ['tsez', 'tses'], pred: ['pred', 'pret'] };
  // Names keep their capital when they start a sentence (any other capital there is lowered, so a word
  // has one recording and one meaning however it is written). tools/sk.py reads this list too.
  const NAMES = ['martin', 'zuzana', 'peter', 'jana', 'janou', 'anna', 'annou', 'novák', 'nováková', 'bratislava', 'bratislavy', 'bratislave', 'petržalke', 'košice', 'košíc', 'košiciach', 'londýn', 'londýne', 'ameriky', 'amerika', 'slovensko', 'slovensku', 'slovenka', 'slováci', 'američan', 'američanka', 'dunaj', 'dunaja', 'tatry', 'tatier', 'tatrou', 'boh', 'bohu', 'boha', 'biblia', 'bibliu', 'ježiš', 'kristus', 'pán', 'vianoce', 'jakub', 'anička', 'ježiško'];
  const LET = 'A-Za-zÁÄČĎÉÍĹĽŇÓÔŔŠŤÚÝŽáäčďéíĺľňóôŕšťúýžöÖ';
  const WORD = new RegExp(`[${LET}]+(?:['’][${LET}]+)?(?:-[${LET}]+)*`, 'g');

  const api = {
    code: 'sk',
    bcp47: 'sk-SK',
    name: 'Slovak',
    dir: 'ltr',
    // The two people in every conversation (Microsoft's voices Lukáš and Viktória, until native
    // recordings replace them).
    speakers: { male: 'Martin', female: 'Zuzana' },
    testPhrase: 'Dobrý deň! Ako sa máte?',
    notLetters: new RegExp(`[^${LET}'’-]`, 'g'),
    wordRe: new RegExp(`[${LET}]`),
    // The guide has one unit per word.
    romUnit: /[^\s—–]+/g,
    plainReading: false,
    stripPoints: s => s,
    lower,
    upper,
    // Speech recognition: compare without capitals or punctuation.
    speechNorm: s => lower(s).replace(/[\s.,!?…'’"“”«»:;()—–-]/g, ''),
    syncUrl: 'https://learn-slovak-sync.businessempire767.workers.dev',

    // Letters › Sounds: which characters of `text` spell the sound of the card `it` (it.spell: the ways
    // to write it, e.g. ['ch']).
    part(it, text) {
      const on = [...text].map(() => false);
      const low = lower(text);
      for (const s of it.spell || [lower(it.th)]) {
        let i = low.indexOf(s);
        while (i >= 0) { for (let k = i; k < i + s.length; k++) on[k] = true; i = low.indexOf(s, i + 1); }
      }
      return on;
    },

    // The Sounds tab: what the letters say, and how words are built.
    letters: {
      tab: 'Sounds',
      kinds: { vowel: 'sound', cons: 'sound', end: 'sound', spell: 'spelling' },
      intro: k => 'This is said like this:',
      ask: k => 'How do you say this?',
      which: k => 'Which letters spell this sound? Picture them.',
      soundAsk: it => 'How is this said?',
      soundIntro: n => `${n} sounds, a few new ones each round`,
      spoken: true,
      today: 'Five minutes on Slovak sounds and spelling.',
    },

    // The pronunciation guide: English letters, one unit per word, the stressed syllable in capitals.
    romanize(text) {
      return String(text || '').replace(WORD, (w, at, all) => PREP[lower(w)] ? PREP[lower(w)][/^\s+(ch|[ptťkfsšcč])/i.test(all.slice(at + w.length)) ? 1 : 0] : word(w)).replace(/[“”]/g, '"');
    },
    // The key of a word's own recording and meaning: the word itself, with the capital lowered when it
    // is only there because the sentence starts (not for names).
    wordKey(text, from, to) {
      const w = text.slice(from, to).replace(api.notLetters, '').replace(/^[-'’]+|[-'’]+$/g, '');
      const at = from + Math.max(0, text.slice(from, to).search(api.wordRe));
      const before = text.slice(0, at).replace(/[\s"“”'()—–-]+$/, '');
      const starts = !before || /[.!?…:]$/.test(before);
      const bare = lower(w).replace(/['’].*$/, '');
      return starts && /^[A-ZÁÄČĎÉÍĹĽŇÓÔŔŠŤÚÝŽ]/.test(w) && !NAMES.includes(bare) && !/^[A-ZÁÄČĎÉÍĹĽŇÓÔŔŠŤÚÝŽ]{2,}$/.test(w) ? lower(w.charAt(0)) + w.slice(1) : w;
    },
    // Syllables of a word: [{ ch, text, stressed }] (text in the guide).
    syllables(w) { return word(w).split('-').map((s, i, a) => ({ ch: a.length === 1 ? w : '', text: lower(s), stressed: a.length < 2 || s !== lower(s) })); },
    word,

    // Slovak changes for who is speaking and who is spoken to: {bol|bola} som, I was (a man, a woman);
    // {>bol|bola} si, you were (to a man, to a woman).
    //   {m|f}      the speaker's form: male | female
    //   {>m|f}     the listener's form: to a man | to a woman
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
