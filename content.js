// Content bank. Every sentence is about Karni's world. Banks first, then generators, then the eight days.
const E = (x) => `<b dir="ltr">${x}</b>`;

// ---------- word forms ----------
const IRR = { have: 'has', do: 'does', go: 'goes' };
function sform(v) {
  const p = v.split(' '); const w = p[0];
  let s = IRR[w] || (/(ch|sh|s|x|z)$/.test(w) ? w + 'es' : /[^aeiou]y$/.test(w) ? w.slice(0, -1) + 'ies' : w + 's');
  return [s, ...p.slice(1)].join(' ');
}
const DOUBLE = ['run', 'cut', 'sit', 'swim', 'plan', 'hit', 'win', 'get', 'put', 'set', 'stop', 'chop'];
const ingform = (v) => (DOUBLE.includes(v) ? v + v.slice(-1) + 'ing' : /[^e]e$/.test(v) ? v.slice(0, -1) + 'ing' : v + 'ing');

// ---------- bank: positive sentences [subject, pronoun it equals, 3 | 'n', verb, rest] ----------
const POS = [
  // kitchen and family (0-15)
  ['My sister', 'she', 3, 'bake', 'cookies every Friday'], ['I', null, 'n', 'cook', 'dinner with my mom'],
  ['Grandma', 'she', 3, 'make', 'the best soup'], ['We', null, 'n', 'eat', 'pizza on Thursdays'],
  ['Dad', 'he', 3, 'cut', 'the vegetables'], ['My grandparents', 'they', 'n', 'love', 'my chocolate cake'],
  ['Mom', 'she', 3, 'like', 'sweet tea'], ['You', null, 'n', 'make', 'great pancakes'],
  ['Grandpa', 'he', 3, 'drink', 'coffee every morning'], ['My sister and I', 'we', 'n', 'set', 'the table together'],
  ['The cake', 'it', 3, 'smell', 'so good'], ['They', null, 'n', 'bring', 'salad to the party'],
  ['My mom', 'she', 3, 'buy', 'fresh bread on Fridays'], ['I', null, 'n', 'help', 'Grandma in the kitchen'],
  ['The soup', 'it', 3, 'need', 'more salt'], ['My parents', 'they', 'n', 'cook', 'together on Sundays'],
  // tennis and friends (16-31)
  ['My coach', 'he', 3, 'play', 'tennis every day'], ['I', null, 'n', 'play', 'tennis on Mondays'],
  ['The ball', 'it', 3, 'jump', 'over the net'], ['My friends', 'they', 'n', 'come', 'to my games'],
  ['Noa', 'she', 3, 'run', 'very fast'], ['We', null, 'n', 'win', 'a lot of games'],
  ['Maya and Tamar', 'they', 'n', 'play', 'together'], ['She', null, 3, 'hit', 'the ball hard'],
  ['You', null, 'n', 'serve', 'really well'], ['The game', 'it', 3, 'start', "at four o'clock"],
  ['They', null, 'n', 'train', 'twice a week'], ['My friend Maya', 'she', 3, 'bring', 'water for everyone'],
  ['The girls', 'they', 'n', 'laugh', 'a lot'], ['He', null, 3, 'love', 'tennis'],
  ['I', null, 'n', 'meet', 'my friends after school'], ['Our coach', 'he', 3, 'help', 'us every time'],
  // music, series, making things (32-45)
  ['My sister', 'she', 3, 'sing', 'in the shower'], ['We', null, 'n', 'listen', 'to music in the car'],
  ['Tamar', 'she', 3, 'know', 'every song'], ['I', null, 'n', 'make', 'bracelets for my friends'],
  ['Dad', 'he', 3, 'sleep', 'in front of the TV'], ['My friends', 'they', 'n', 'love', 'this series'],
  ['The show', 'it', 3, 'start', 'at eight'], ['You', null, 'n', 'draw', 'beautiful pictures'],
  ['Mom', 'she', 3, 'dance', 'in the kitchen'], ['Many people', 'they', 'n', 'like', 'this song'],
  ['It', null, 3, 'look', 'amazing'], ['Noa and I', 'we', 'n', 'plan', 'a surprise party'],
  ['Grandma', 'she', 3, 'tell', 'funny stories'], ['They', null, 'n', 'sing', 'together'],
  // giving, planning, sentences from the exam (46-59)
  ['I', null, 'n', 'write', 'a card for Grandpa'], ['My sister', 'she', 3, 'give', 'me a hug every morning'],
  ['We', null, 'n', 'visit', 'Grandma and Grandpa every week'], ['Mom', 'she', 3, 'plan', 'our trips'],
  ['The dog next door', 'it', 3, 'love', 'running'], ['My friends', 'they', 'n', 'help', 'me with homework'],
  ['Grandpa', 'he', 3, 'read', 'the newspaper every morning'], ['You', null, 'n', 'speak', 'English well'],
  ['Tom and his sister', 'they', 'n', 'travel', 'to school by bus'], ['School', 'it', 3, 'end', "at two o'clock"],
  ['My dad', 'he', 3, 'work', 'a lot'], ['Many people', 'they', 'n', 'read', 'books at night'],
  ['I', null, 'n', 'live', 'in Israel'], ['She', null, 3, 'want', 'to help everyone'],
  // longer subjects (60-99)
  ['Mrs Wilson', 'she', 3, 'get', "up at seven o'clock"], ["Betty's parents", 'they', 'n', 'go', 'to the theatre every Sunday'],
  ['My father', 'he', 3, 'keep', 'bees'], ['We', null, 'n', 'spend', 'our holidays in the mountains'],
  ['Tom', 'he', 3, 'like', 'dogs very much'], ['Brian', 'he', 3, 'learn', 'economics'],
  ['You', null, 'n', 'have', 'a lot of friends'], ['My best friend', 'she', 3, 'have', 'a big kitchen'],
  ['The tennis lesson', 'it', 3, 'start', 'at five'], ['My cousins', 'they', 'n', 'live', 'near the sea'],
  ['Grandma and Grandpa', 'they', 'n', 'come', 'for dinner every Friday'], ['My sister', 'she', 3, 'want', 'a new guitar'],
  ['The children', 'they', 'n', 'play', 'in the park'], ['Our teacher', 'she', 3, 'give', 'us homework'],
  ['Maya and I', 'we', 'n', 'walk', 'to school together'], ['This recipe', 'it', 3, 'need', 'three eggs'],
  ['My friends and I', 'we', 'n', 'make', 'pizza on Thursdays'], ['Dad', 'he', 3, 'drive', 'me to tennis'],
  ['The players', 'they', 'n', 'drink', 'a lot of water'], ['Noa', 'she', 3, 'draw', 'funny pictures'],
  ['People', 'they', 'n', 'love', 'good food'], ['The oven', 'it', 3, 'get', 'very hot'],
  ['My grandparents', 'they', 'n', 'tell', 'great stories'], ['Tamar', 'she', 3, 'write', 'songs'],
  ['The boys', 'they', 'n', 'run', 'in the yard'], ['My mom', 'she', 3, 'know', 'everything'],
  ['I', null, 'n', 'love', 'my family'], ['Grandpa', 'he', 3, 'grow', 'tomatoes in the garden'],
  ['Many kids', 'they', 'n', 'watch', 'this series'], ['My little cousin', 'he', 3, 'laugh', 'all the time'],
  ['My sister and her friends', 'they', 'n', 'sing', 'in the car'], ['The music', 'it', 3, 'sound', 'great'],
  ['We', null, 'n', 'plan', 'a party for Grandma'], ['Our neighbor', 'she', 3, 'bring', 'us cookies'],
  ['They', null, 'n', 'eat', 'lunch at school'], ['The racket', 'it', 3, 'feel', 'light'],
  ['You', null, 'n', 'help', 'everyone'], ['My aunt', 'she', 3, 'cook', 'amazing rice'],
  ['The girls in my class', 'they', 'n', 'like', 'tennis'], ['He', null, 3, 'sleep', 'a lot'],
].map((r) => ({ sub: r[0], eq: r[1], t: r[2], v: r[3], vs: sform(r[3]), rest: r[4] }));

// ---------- bank: negative sentences (0-23 don't, 24-47 doesn't) ----------
const NEG = [
  ['I', null, 'n', 'like', 'onions'], ['We', null, 'n', 'eat', 'soup in the summer'],
  ['My friends', 'they', 'n', 'live', 'far from me'], ['You', null, 'n', 'need', 'sugar for this cake'],
  ['They', null, 'n', 'play', 'tennis on Sundays'], ['My parents', 'they', 'n', 'watch', 'this series'],
  ['I', null, 'n', 'drink', 'coffee'], ['Noa and I', 'we', 'n', 'fight', 'a lot'],
  ['The girls', 'they', 'n', 'know', 'the song'], ['We', null, 'n', 'cook', 'on Mondays'],
  ['My grandparents', 'they', 'n', 'like', 'loud music'], ['You', null, 'n', 'talk', 'a lot'],
  ['They', null, 'n', 'come', 'from Scotland'], ['My friends', 'they', 'n', 'visit', 'me every Friday'],
  ['I', null, 'n', 'go', 'shopping with my sister'], ['We', null, 'n', 'have', 'school on Saturdays'],
  ['Maya and Tamar', 'they', 'n', 'eat', 'fish'], ['The players', 'they', 'n', 'stop', 'in the middle'],
  ['I', null, 'n', 'forget', 'birthdays'], ['My cousins', 'they', 'n', 'like', 'vegetables'],
  ['People', 'they', 'n', 'sleep', 'in the kitchen'], ['We', null, 'n', 'lose', 'a lot of games'],
  ['You', null, 'n', 'live', 'near me'], ['The kids', 'they', 'n', 'want', 'to go home'],
  ['Eva', 'she', 3, 'work', 'in a shop'], ['My mother', 'she', 3, 'teach', 'art'],
  ['My sister', 'she', 3, 'like', 'onions'], ['Dad', 'he', 3, 'cook', 'on Fridays'],
  ['Grandma', 'she', 3, 'eat', 'sugar'], ['The dog', 'it', 3, 'bite', 'people'],
  ['Noa', 'she', 3, 'play', 'the piano'], ['He', null, 3, 'know', 'the answer'],
  ['She', null, 3, 'watch', 'TV in the morning'], ['The cake', 'it', 3, 'need', 'more sugar'],
  ['Grandpa', 'he', 3, 'drive', 'at night'], ['My coach', 'he', 3, 'shout', 'at us'],
  ['It', null, 3, 'rain', 'in the summer'], ['Tamar', 'she', 3, 'eat', 'meat'],
  ['The shop', 'it', 3, 'open', 'on Saturdays'], ['My friend Maya', 'she', 3, 'live', 'far from me'],
  ['Mom', 'she', 3, 'drink', 'coffee at night'], ['Our teacher', 'she', 3, 'give', 'homework on Fridays'],
  ['The ball', 'it', 3, 'stop', 'on the line'], ['My sister', 'she', 3, 'sleep', 'late'],
  ['Brian', 'he', 3, 'study', 'art'], ['She', null, 3, 'want', 'to stop'],
  ['The show', 'it', 3, 'start', 'before eight'], ['My dad', 'he', 3, 'sing', 'well'],
].map((r) => ({ sub: r[0], eq: r[1], t: r[2], v: r[3], vs: sform(r[3]), rest: r[4], aux: r[2] === 3 ? "doesn't" : "don't" }));

// ---------- bank: now or always [subject, be, 3|'n', verb, object, always marker, now marker] ----------
const NOW = [
  ['She', 'is', 3, 'cook', 'dinner', 'every Friday', 'right now'], ['I', 'am', 'n', 'play', 'tennis', 'on Mondays', 'now'],
  ['My sister', 'is', 3, 'sing', 'a song', 'every morning', 'right now'], ['We', 'are', 'n', 'watch', 'a series', 'every evening', 'at the moment'],
  ['Dad', 'is', 3, 'cut', 'vegetables', 'every Friday', 'now'], ['Grandma', 'is', 3, 'make', 'soup', 'every week', 'right now'],
  ['They', 'are', 'n', 'run', 'in the park', 'every day', 'now'], ['Mom', 'is', 3, 'bake', 'a cake', 'on Thursdays', 'at the moment'],
  ['I', 'am', 'n', 'help', 'my sister', 'every day', 'right now'], ['The girls', 'are', 'n', 'dance', 'together', 'at every party', 'now'],
  ['He', 'is', 3, 'read', 'a book', 'every night', 'at the moment'], ['You', 'are', 'n', 'eat', 'an apple', 'every morning', 'right now'],
  ['Noa', 'is', 3, 'draw', 'a picture', 'every afternoon', 'now'], ['We', 'are', 'n', 'plan', 'a party', 'every year', 'right now'],
  ['Grandpa', 'is', 3, 'sleep', 'on the sofa', 'every afternoon', 'now'], ['My friends', 'are', 'n', 'play', 'a game', 'every Sunday', 'at the moment'],
  ['She', 'is', 3, 'write', 'a card', 'every birthday', 'right now'], ['I', 'am', 'n', 'listen', 'to music', 'every day', 'now'],
  ['The dog', 'is', 3, 'run', 'after the ball', 'every morning', 'right now'], ['Maya', 'is', 3, 'swim', 'in the sea', 'every summer', 'now'],
  ['They', 'are', 'n', 'make', 'pizza', 'on Thursdays', 'right now'], ['My mom', 'is', 3, 'talk', 'on the phone', 'every evening', 'at the moment'],
  ['We', 'are', 'n', 'sit', 'in the kitchen', 'every morning', 'now'], ['Our coach', 'is', 3, 'drink', 'water', 'after every game', 'now'],
].map((r) => ({ sub: r[0], be: r[1], t: r[2], v: r[3], vs: sform(r[3]), ing: ingform(r[3]), obj: r[4], always: r[5], now: r[6] }));

// ---------- bank: spelling of the s ending [verb, kind, subject, rest] ----------
const SPELL = [
  ['go', 'es', 'My sister', 'to tennis on Mondays'], ['do', 'es', 'She', 'her homework before dinner'],
  ['watch', 'es', 'Dad', 'football on TV'], ['finish', 'es', 'School', "at three o'clock"],
  ['wash', 'es', 'Grandpa', 'the dishes'], ['teach', 'es', 'My mom', 'me new recipes'],
  ['fix', 'es', 'Dad', 'my bike'], ['miss', 'es', 'Grandma', 'us a lot'],
  ['kiss', 'es', 'Mom', 'me good night'], ['brush', 'es', 'She', 'her hair every morning'],
  ['mix', 'es', 'My sister', 'the eggs and the sugar'], ['catch', 'es', 'The dog', 'the ball'],
  ['push', 'es', 'He', 'the door'], ['pass', 'es', 'Noa', 'the ball to me'],
  ['touch', 'es', 'The ball', 'the net'], ['relax', 'es', 'Mom', 'on the sofa'],
  ['study', 'ies', 'Brian', 'economics'], ['try', 'ies', 'She', 'new food'],
  ['cry', 'ies', 'The baby', 'at night'], ['fly', 'ies', 'The kite', 'high'],
  ['carry', 'ies', 'Dad', 'the bags'], ['hurry', 'ies', 'Maya', 'to school'],
  ['tidy', 'ies', 'My sister', 'her room'], ['copy', 'ies', 'He', 'the recipe'],
  ['play', 'ys', 'Tamar', 'the guitar'], ['enjoy', 'ys', 'Grandma', 'our visits'],
  ['buy', 'ys', 'Mom', 'fruit every week'], ['stay', 'ys', 'He', 'at home on Sundays'],
  ['say', 'ys', 'My sister', 'funny things'], ['pay', 'ys', 'Dad', 'for the pizza'],
  ['have', 'has', 'She', 'a lot of friends'], ['have', 'has', 'My sister', 'a new racket'],
].map((r) => {
  const v = r[0], k = r[1];
  const bad = k === 'ys' ? v.slice(0, -1) + 'ies' : k === 'has' ? 'haves' : v + 's';
  const why = {
    es: `אחרי ch, sh, s, x או o מוסיפים es: ${E(sform(v))}`,
    ies: `עיצור ואחריו y: ה-y הופכת ל-ies. ${E(sform(v))}`,
    ys: `לפני ה-y יש a, o או u, ולכן מוסיפים רק s: ${E(sform(v))}`,
    has: `${E('have')} הופך ל-${E('has')} אחרי he, she, it`,
  }[k];
  return { v, k, sub: r[2], rest: r[3], vs: sform(v), bad, why };
});

// ---------- bank: questions [3|'n', subject, verb, rest, pronoun for the answer] ----------
const QS = [
  [3, 'your sister', 'like', 'pasta', 'she'], ['n', 'you', 'play', 'tennis', 'I'],
  [3, 'Grandma', 'make', 'soup', 'she'], ['n', 'your friends', 'like', 'this series', 'they'],
  [3, 'your dad', 'cook', 'on Fridays', 'he'], ['n', 'they', 'live', 'near you', 'they'],
  [3, 'the game', 'start', 'at four', 'it'], ['n', 'we', 'have', 'milk', 'we'],
  [3, 'Noa', 'sing', 'well', 'she'], ['n', 'your parents', 'like', 'music', 'they'],
  [3, 'she', 'want', 'cake', 'she'], ['n', 'you', 'help', 'at home', 'I'],
  [3, 'your coach', 'play', 'every day', 'he'], ['n', 'the girls', 'know', 'the song', 'they'],
  [3, 'it', 'taste', 'good', 'it'], ['n', 'your grandparents', 'visit', 'every week', 'they'],
  [3, 'Maya', 'bring', 'water', 'she'], ['n', 'we', 'start', 'now', 'we'],
  [3, 'he', 'watch', 'tennis on TV', 'he'], ['n', 'your cousins', 'play', 'football', 'they'],
].map((r) => ({ t: r[0], sub: r[1], v: r[2], rest: r[3], pro: r[4], aux: r[0] === 3 ? 'Does' : 'Do' }));

// ---------- item generators (one generic shape per game) ----------
const rightS = (r) => (r.t === 3 ? r.vs : r.v);
const fullPos = (r) => `${r.sub} ${rightS(r)} ${r.rest}.`;
const fullNeg = (r) => `${r.sub} ${r.aux} ${r.v} ${r.rest}.`;
const ruleS = (r) => (r.t === 3 ? 's3' : 'sn');
function whyS(r) {
  if (r.t === 3) return r.eq ? `${E(r.sub)} זה כמו ${E(r.eq)}, ולכן הפועל מקבל s: ${E(r.vs)}` : `אחרי ${E(r.sub)} הפועל מקבל s: ${E(r.vs)}`;
  return r.eq ? `${E(r.sub)} זה כמו ${E(r.eq)}, ולכן הפועל נשאר בלי s: ${E(r.v)}` : `אחרי ${E(r.sub)} הפועל נשאר בלי s: ${E(r.v)}`;
}
function whyNeg(r) {
  if (r.t === 3) return `${r.eq ? `${E(r.sub)} זה כמו ${E(r.eq)}. ` : ''}אחרי he, she, it שמים ${E("doesn't")}, והפועל חוזר לצורה הפשוטה: ${E("doesn't " + r.v)}`;
  return `${r.eq ? `${E(r.sub)} זה כמו ${E(r.eq)}. ` : ''}אחרי I, you, we, they שמים ${E("don't")} לפני הפועל: ${E("don't " + r.v)}`;
}
const G = {
  // choice
  pos: (r) => ({ pre: r.sub, post: r.rest + '.', opts: [r.v, r.vs], ans: rightS(r), why: whyS(r), full: fullPos(r), rule: ruleS(r) }),
  negNot: (r) => ({ pre: r.sub, post: `${r.v} ${r.rest}.`, opts: [r.aux, 'not'], ans: r.aux, why: `${E('not')} לבד לא מספיק. ${whyNeg(r)}`, full: fullNeg(r), rule: 'neg' }),
  negAux: (r) => ({ pre: r.sub, post: `${r.v} ${r.rest}.`, opts: ["don't", "doesn't"], ans: r.aux, why: whyNeg(r), full: fullNeg(r), rule: 'neg' }),
  negBase: (r) => ({ pre: `${r.sub} ${r.aux}`, post: r.rest + '.', opts: [r.v, r.vs], ans: r.v, why: `ה-s כבר נמצאת בתוך ${E("doesn't")}, ולכן הפועל נשאר פשוט: ${E("doesn't " + r.v)}`, full: fullNeg(r), rule: 'neg' }),
  now: (n, isNow) => {
    const simple = n.t === 3 ? n.vs : n.v, prog = `${n.be} ${n.ing}`, m = isNow ? n.now : n.always;
    return { pre: n.sub, post: `${n.obj} ${m}.`, opts: [simple, prog], ans: isNow ? prog : simple,
      why: isNow ? `${E(m)} אומר שזה קורה ברגע זה, ולכן ${E(n.be)} ועוד ing: ${E(prog)}` : `${E(m)} אומר שזה קורה תמיד, ולכן בלי ing: ${E(simple)}`,
      full: `${n.sub} ${isNow ? prog : simple} ${n.obj} ${m}.`, rule: 'ing' };
  },
  spell: (s) => ({ pre: s.sub, post: s.rest + '.', opts: [s.vs, s.bad], ans: s.vs, why: s.why, full: `${s.sub} ${s.vs} ${s.rest}.`, rule: 'spell' }),
  q: (q) => ({ pre: '', post: `${q.sub} ${q.v} ${q.rest}?`, opts: ['Do', 'Does'], ans: q.aux,
    why: q.t === 3 ? `${E(q.sub)} זה he, she או it, ולכן השאלה מתחילה ב-${E('Does')}` : `${E(q.sub)} זה לא he, she או it, ולכן השאלה מתחילה ב-${E('Do')}`,
    full: `${q.aux} ${q.sub} ${q.v} ${q.rest}?`, rule: 'q' }),
  // find the mistake
  findPos: (r, ing) => {
    const sw = r.sub.split(' '), bad = ing ? ingform(r.v) : (r.t === 3 ? r.v : r.vs);
    return { words: [...sw, bad, ...r.rest.split(' ')], target: sw.length, opts: [r.v, r.vs], ans: rightS(r),
      why: ing ? `בלי ing, כי מדברים על משהו שקורה תמיד. ${whyS(r)}` : whyS(r), full: fullPos(r), rule: ing ? 'ing' : ruleS(r) };
  },
  findNeg: (r, kind) => {
    const sw = r.sub.split(' '), rest = r.rest.split(' ');
    if (kind === 'double') return { words: [...sw, r.aux, r.vs, ...rest], target: sw.length + 1, opts: [r.v, ingform(r.v)], ans: r.v,
      why: `ה-s כבר נמצאת בתוך ${E("doesn't")}, ולכן הפועל נשאר פשוט: ${E("doesn't " + r.v)}`, full: fullNeg(r), rule: 'neg' };
    const bad = kind === 'not' ? 'not' : (r.t === 3 ? "don't" : "doesn't");
    return { words: [...sw, bad, r.v, ...rest], target: sw.length, opts: ["don't", "doesn't"], ans: r.aux, why: whyNeg(r), full: fullNeg(r), rule: 'neg' };
  },
  findNow: (n) => {
    const sw = n.sub.split(' '), simple = n.t === 3 ? n.vs : n.v;
    return { words: [...sw, n.ing, ...n.obj.split(' '), ...n.always.split(' ')], target: sw.length, opts: [n.v, n.vs], ans: simple,
      why: `${E(n.always)} אומר שזה קורה תמיד, ולכן בלי ing: ${E(simple)}`, full: `${n.sub} ${simple} ${n.obj} ${n.always}.`, rule: 'ing' };
  },
  findSpell: (s) => {
    const sw = s.sub.split(' ');
    const other = { es: s.v + 'ies', ies: s.v + 'es', ys: s.v + 'es', has: 'have' }[s.k];
    return { words: [...sw, s.bad, ...s.rest.split(' ')], target: sw.length, opts: [s.vs, other],
      ans: s.vs, why: s.why, full: `${s.sub} ${s.vs} ${s.rest}.`, rule: 'spell' };
  },
  // type the form, exam style
  typePos: (r) => ({ pre: r.sub, hint: r.v, post: r.rest + '.', ans: [rightS(r)], why: whyS(r), full: fullPos(r), rule: ruleS(r) }),
  typeNeg: (r) => ({ pre: r.sub, hint: 'not ' + r.v, post: r.rest + '.', ans: [`${r.aux} ${r.v}`, `${r.aux === "don't" ? 'do not' : 'does not'} ${r.v}`], why: whyNeg(r), full: fullNeg(r), rule: 'neg' }),
  typeSpell: (s) => ({ pre: s.sub, hint: s.v, post: s.rest + '.', ans: [s.vs], why: s.why, full: `${s.sub} ${s.vs} ${s.rest}.`, rule: 'spell' }),
  word: (w, he) => ({ say: w, he, ans: [w], why: `כך כותבים: ${E(w)}`, full: w, rule: 'words' }),
  // build a sentence from tiles
  build: (words, extra, he, rule = 'write') => ({ words: words.split(' '), extra, he, why: 'זה הסדר הנכון:', full: words, rule }),
  buildNeg: (r, extra) => ({ words: fullNeg(r).split(' '), extra: [extra], why: whyNeg(r), full: fullNeg(r), rule: 'neg' }),
  // listen
  hear: (rows, i, fullFn, who) => {
    const r = rows[i], others = [];
    for (let k = 1; others.length < 2 && k < rows.length; k++) {
      const o = rows[(i + k * 5) % rows.length];
      if (o.sub !== r.sub && o.rest !== r.rest && !others.some((x) => x.sub === o.sub || x.rest === o.rest)) others.push(o);
    }
    return who
      ? { say: fullFn(r), q: 'על מי מדברים במשפט ששמעת?', opts: [r.sub, others[0].sub, others[1].sub], ans: r.sub, rule: 'listen' }
      : { say: fullFn(r), q: 'מה המילים האחרונות במשפט ששמעת?', opts: [r.rest, others[0].rest, others[1].rest], ans: r.rest, rule: 'listen' };
  },
  hearNow: (n, isNow) => ({ say: G.now(n, isNow).full, q: 'לפי מה ששמעת, מתי זה קורה?', opts: ['עכשיו, ברגע זה', 'תמיד, כל פעם'], ans: isNow ? 'עכשיו, ברגע זה' : 'תמיד, כל פעם', he: true, rule: 'listen' }),
  hearQ: (q) => {
    const a = (p) => `Yes, ${p} ${['he', 'she', 'it'].includes(p) ? 'does' : 'do'}.`;
    const pool = ['I', 'she', 'they', 'he', 'it', 'we'].filter((p) => p !== q.pro);
    return { say: `${q.aux} ${q.sub} ${q.v} ${q.rest}?`, q: 'שמעת שאלה. איזו תשובה מתאימה לה?', opts: [a(q.pro), a(pool[q.v.length % 5]), `Yes, ${q.pro} ${q.t === 3 ? 'do' : 'does'}.`], ans: a(q.pro), rule: 'listen' };
  },
};
const pick = (arr, idx) => idx.map((i) => arr[i]);
const span = (a, b) => Array.from({ length: b - a }, (_, i) => a + i);

// ---------- sorting (pot) sets ----------
const POTS_S = [{ k: 'a', t: '+ s', s: 'he · she · it' }, { k: 'b', t: 'בלי s', s: 'I · you · we · they' }];
const POTS_NEG = [{ k: 'a', t: "doesn't", s: 'he · she · it' }, { k: 'b', t: "don't", s: 'I · you · we · they' }];
const POTS_NOW = [{ k: 'a', t: 'תמיד', s: 'cooks' }, { k: 'b', t: 'עכשיו', s: 'is cooking' }];
const POTS_ES = [{ k: 'a', t: '+ es', s: 'ch · sh · s · x · o' }, { k: 'b', t: '+ s', s: 'כל השאר' }];
const sortSubj = (rows) => rows.map(([sub, eq, t]) => ({
  label: sub, ans: t === 3 ? 'a' : 'b', rule: t === 3 ? 's3' : 'sn',
  why: t === 3 ? (eq ? `${E(sub)} זה כמו ${E(eq)}, ולכן הוא בקבוצה של he, she, it` : `${E(sub)} הוא אחד משלושת המיוחדים: he, she, it`)
    : (eq ? `${E(sub)} זה כמו ${E(eq)}, ולכן הוא בקבוצה של I, you, we, they` : `${E(sub)} שייך לקבוצה של I, you, we, they`),
}));
const SUBJ1 = [['I', null, 'n'], ['You', null, 'n'], ['We', null, 'n'], ['They', null, 'n'], ['He', null, 3], ['She', null, 3], ['It', null, 3],
  ['My sister', 'she', 3], ['Grandma', 'she', 3], ['Dad', 'he', 3], ['My friends', 'they', 'n'], ['The cake', 'it', 3], ['Mom and Dad', 'they', 'n'],
  ['Noa', 'she', 3], ['The dog', 'it', 3], ['My grandparents', 'they', 'n']];
const SUBJ2 = [['Tom and his sister', 'they', 'n'], ["Betty's parents", 'they', 'n'], ['Mrs Wilson', 'she', 3], ['School', 'it', 3], ['Many people', 'they', 'n'],
  ['My friend Maya', 'she', 3], ['Noa and I', 'we', 'n'], ['The girls', 'they', 'n'], ['Our coach', 'he', 3], ['The ball', 'it', 3], ['My sister and I', 'we', 'n'],
  ['The show', 'it', 3], ['Brian', 'he', 3], ['My mother', 'she', 3], ['The kites', 'they', 'n'], ['Eva', 'she', 3], ['My friends and I', 'we', 'n'], ['Our dog', 'it', 3]];
const SUBJ3 = [['Eva', 'she', 3], ['They', null, 'n'], ['My mother', 'she', 3], ['My friends', 'they', 'n'], ['I', null, 'n'], ['You', null, 'n'], ['Grandpa', 'he', 3],
  ['The shop', 'it', 3], ['We', null, 'n'], ['My parents', 'they', 'n'], ['The dog', 'it', 3], ['Noa and I', 'we', 'n'], ['My coach', 'he', 3], ['She', null, 3],
  ['The kids', 'they', 'n'], ['It', null, 3]];
const MARKERS = [['every day', 'a'], ['now', 'b'], ['on Mondays', 'a'], ['right now', 'b'], ['always', 'a'], ['at the moment', 'b'], ['usually', 'a'],
  ['Look!', 'b'], ['every Friday', 'a'], ['never', 'a'], ['Listen!', 'b'], ['sometimes', 'a'], ['twice a week', 'a'], ['this minute', 'b']]
  .map(([label, ans]) => ({ label, ans, rule: 'ing', why: ans === 'a' ? `${E(label)} מספר על משהו שחוזר, ולכן הפועל בלי ing` : `${E(label)} מספר על הרגע הזה, ולכן is ועוד ing` }));
const ESVERBS = [['watch', 'a'], ['play', 'b'], ['go', 'a'], ['like', 'b'], ['finish', 'a'], ['cook', 'b'], ['wash', 'a'], ['do', 'a'], ['make', 'b'], ['teach', 'a'],
  ['run', 'b'], ['fix', 'a'], ['read', 'b'], ['miss', 'a'], ['love', 'b'], ['brush', 'a']]
  .map(([label, ans]) => ({ label, ans, rule: 'spell', why: ans === 'a' ? `${E(label)} נגמר ב-ch, sh, s, x או o, ולכן es: ${E(sform(label))}` : `${E(label)} מקבל רק s: ${E(sform(label))}` }));

// ---------- reading texts: questions are [question, [right answer, wrong...], the line that proves it] ----------
const TEXTS = [
  { title: 'Friday in the Kitchen', text: "Mia loves Fridays. Every Friday she cooks with her grandma. Grandma makes chicken soup and Mia bakes a chocolate cake. Mia's sister, Dana, sets the table. Their dad cuts the vegetables for the salad. At six o'clock the family eats together. Everybody says the cake is the best part of the meal.",
    qs: [['Who bakes the cake?', ['Mia', 'Grandma', 'Dana', 'Dad'], 'Mia bakes a chocolate cake.'],
      ['What does Grandma make?', ['Chicken soup', 'A salad', 'A chocolate cake', 'Pizza'], 'Grandma makes chicken soup.'],
      ['Does Dana set the table?', ['Yes, she does.', 'No, she does not.'], "Mia's sister, Dana, sets the table."],
      ['When does the family eat?', ["At six o'clock", "At seven o'clock", 'In the morning'], "At six o'clock the family eats together."],
      ['Does Dad bake the cake?', ['No, he does not.', 'Yes, he does.'], 'Mia bakes a chocolate cake.'],
      ['What does Dad do?', ['He cuts the vegetables.', 'He makes the soup.', 'He sets the table.'], 'Their dad cuts the vegetables for the salad.']] },
  { title: 'The Tennis Girl', text: "Lia plays tennis three times a week. Her coach, Ben, says she hits the ball very hard. Before every game Lia drinks water and listens to her favorite song. Her parents come to all her games. Her little brother doesn't like tennis. He plays football. After the game, the family goes to eat ice cream. Lia always chooses chocolate.",
    qs: [['How many times a week does Lia play tennis?', ['Three times', 'Two times', 'Every day'], 'Lia plays tennis three times a week.'],
      ['Who is Ben?', ["Lia's coach", "Lia's brother", "Lia's dad"], 'Her coach, Ben, says she hits the ball very hard.'],
      ['What does Lia do before every game?', ['She drinks water and listens to a song.', 'She eats ice cream.', 'She plays football.'], 'Before every game Lia drinks water and listens to her favorite song.'],
      ['Does her little brother like tennis?', ['No, he does not.', 'Yes, he does.'], "Her little brother doesn't like tennis."],
      ['Where does the family go after the game?', ['To eat ice cream', 'To school', 'To a football game'], 'After the game, the family goes to eat ice cream.'],
      ['What ice cream does Lia choose?', ['Chocolate', 'Vanilla', 'Strawberry'], 'Lia always chooses chocolate.']] },
  { title: 'A Surprise for Grandpa', text: "Grandpa Joe is seventy today, but he doesn't know about the party. Emma and her sister plan everything. Emma makes a big card and her sister bakes cookies. Their mom buys balloons. Grandpa doesn't like loud music, so they choose quiet songs. The friends don't come at five. They come at four and hide in the kitchen. When Grandpa opens the door, everybody shouts \"Surprise!\"",
    qs: [['How old is Grandpa today?', ['Seventy', 'Seventeen', 'Sixty'], 'Grandpa Joe is seventy today.'],
      ['Does Grandpa know about the party?', ['No, he does not.', 'Yes, he does.'], "He doesn't know about the party."],
      ['Who makes the card?', ['Emma', "Emma's sister", 'Mom'], 'Emma makes a big card.'],
      ['What does Mom buy?', ['Balloons', 'Cookies', 'A card'], 'Their mom buys balloons.'],
      ['Why do they choose quiet songs?', ["Because Grandpa doesn't like loud music.", 'Because the friends are sleeping.', 'Because Emma loves quiet songs.'], "Grandpa doesn't like loud music, so they choose quiet songs."],
      ['When do the friends come?', ['At four', 'At five', 'At seven'], 'They come at four and hide in the kitchen.']] },
  { title: 'My Sister and I', text: "Noa and Shira are sisters, but they are very different. Noa gets up early. Shira doesn't get up early. She loves to sleep. Noa eats eggs for breakfast. Shira doesn't eat eggs. She eats bread with cheese. Noa plays tennis and Shira plays the guitar. Shira doesn't like sports. But every evening they watch their favorite series together, and they both laugh a lot.",
    qs: [['Does Shira get up early?', ['No, she does not.', 'Yes, she does.'], "Shira doesn't get up early."],
      ['What does Noa eat for breakfast?', ['Eggs', 'Bread with cheese', 'Cake'], 'Noa eats eggs for breakfast.'],
      ['What does Shira play?', ['The guitar', 'Tennis', 'Football'], 'Shira plays the guitar.'],
      ['Does Shira like sports?', ['No, she does not.', 'Yes, she does.'], "Shira doesn't like sports."],
      ['What do the sisters do every evening?', ['They watch a series together.', 'They play tennis.', 'They eat eggs.'], 'Every evening they watch their favorite series together.'],
      ['Who plays tennis?', ['Noa', 'Shira', 'Their mom'], 'Noa plays tennis.']] },
  { title: 'Right Now', text: "Every Thursday, Maya's family makes pizza. Mom makes the dough and Dad cuts the tomatoes. But today is different. Mom is working late and Dad is sleeping on the sofa. So right now Maya is making the pizza. Her sister is helping her. She is putting cheese on top. Maya usually eats two slices, but today she is very hungry. The pizza smells great!",
    qs: [['When does the family make pizza?', ['Every Thursday', 'Every Friday', 'Every day'], "Every Thursday, Maya's family makes pizza."],
      ['Who usually makes the dough?', ['Mom', 'Dad', 'Maya'], 'Mom makes the dough.'],
      ['What is Dad doing now?', ['He is sleeping on the sofa.', 'He is cutting tomatoes.', 'He is working late.'], 'Dad is sleeping on the sofa.'],
      ['Who is making the pizza right now?', ['Maya', 'Mom', 'Dad'], 'Right now Maya is making the pizza.'],
      ['What is her sister putting on top?', ['Cheese', 'Tomatoes', 'Onions'], 'She is putting cheese on top.'],
      ['How many slices does Maya usually eat?', ['Two', 'Three', 'One'], 'Maya usually eats two slices.']] },
  { title: 'A Busy Girl', text: "Tali is a busy girl. She studies English on Sundays and she goes to tennis on Mondays. On Tuesdays she watches her little brother. On Wednesdays she tidies her room and washes the dishes. Her mom teaches music, and on Thursdays Tali carries her mom's guitar to class. School finishes at two o'clock every day. On Fridays Tali does nothing. She just relaxes!",
    qs: [['When does Tali study English?', ['On Sundays', 'On Mondays', 'On Fridays'], 'She studies English on Sundays.'],
      ['What does Tali do on Mondays?', ['She goes to tennis.', 'She washes the dishes.', 'She watches her brother.'], 'She goes to tennis on Mondays.'],
      ['What does her mom teach?', ['Music', 'English', 'Tennis'], 'Her mom teaches music.'],
      ['When does school finish?', ["At two o'clock", "At three o'clock", "At one o'clock"], "School finishes at two o'clock every day."],
      ['Does Tali tidy her room on Wednesdays?', ['Yes, she does.', 'No, she does not.'], 'On Wednesdays she tidies her room.'],
      ['What does Tali do on Fridays?', ['She relaxes.', 'She studies English.', 'She carries a guitar.'], 'On Fridays Tali does nothing. She just relaxes!']] },
  { title: 'The Class Party', text: "The girls in class 6 plan a party. Roni brings the music. Dana and Yael make sandwiches. Does everybody bring food? No. Tom brings games. The party starts at five and finishes at eight. The teacher doesn't dance, but she takes a lot of photos. The girls don't want to go home. Before they go, they all clean the classroom together.",
    qs: [['What does Roni bring?', ['The music', 'Sandwiches', 'Games'], 'Roni brings the music.'],
      ['Who makes sandwiches?', ['Dana and Yael', 'Roni and Tom', 'The teacher'], 'Dana and Yael make sandwiches.'],
      ['Does Tom bring food?', ['No, he does not.', 'Yes, he does.'], 'Tom brings games.'],
      ['When does the party start?', ['At five', 'At eight', 'At six'], 'The party starts at five and finishes at eight.'],
      ['Does the teacher dance?', ['No, she does not.', 'Yes, she does.'], "The teacher doesn't dance."],
      ['What do they do before they go home?', ['They clean the classroom.', 'They make sandwiches.', 'They take photos.'], 'Before they go, they all clean the classroom together.']] },
  { title: 'A Letter to a Friend', text: "Hi Anna,\nMy name is Gali and I live in Israel. I have one sister. We love the same things: we cook, we sing and we play tennis. My mom works in a hospital and my dad teaches math. Every Saturday my grandparents visit us. Grandma brings a cake and Grandpa tells funny stories. I don't have a dog, but I really want one. What do you do after school? Write to me soon!\nGali",
    qs: [['Where does Gali live?', ['In Israel', 'In Poland', 'In Japan'], 'I live in Israel.'],
      ['Does Gali have a dog?', ['No, she does not.', 'Yes, she does.'], "I don't have a dog, but I really want one."],
      ['What does her dad teach?', ['Math', 'Music', 'English'], 'My dad teaches math.'],
      ['When do her grandparents visit?', ['Every Saturday', 'Every Friday', 'Every day'], 'Every Saturday my grandparents visit us.'],
      ['What does Grandma bring?', ['A cake', 'A dog', 'Funny stories'], 'Grandma brings a cake.'],
      ['Do Gali and her sister play tennis?', ['Yes, they do.', 'No, they do not.'], 'We cook, we sing and we play tennis.']] },
];
const readItems = (i) => TEXTS[i].qs.map(([q, opts, quote]) => ({ title: TEXTS[i].title, text: TEXTS[i].text, q, opts, ans: opts[0], why: `כך כתוב בטקסט:`, full: quote, rule: 'read' }));

// ---------- translate and build ----------
const BUILD2 = [['My sister loves chocolate', 'love', 'אחותי אוהבת שוקולד'], ['We play tennis every day', 'plays', 'אנחנו משחקות טניס כל יום'],
  ['Grandma makes soup', 'make', 'סבתא מכינה מרק'], ['I help my mom', 'helps', 'אני עוזרת לאמא שלי'],
  ['Dad drinks coffee every morning', 'drink', 'אבא שותה קפה כל בוקר'], ['My friends love music', 'loves', 'החברות שלי אוהבות מוזיקה'],
  ['Grandpa reads a newspaper', 'read', 'סבא קורא עיתון'], ['We eat pizza together', 'eats', 'אנחנו אוכלות פיצה ביחד'],
  ['The game starts at four', 'start', 'המשחק מתחיל בארבע'], ['Mom and Dad cook together', 'cooks', 'אמא ואבא מבשלים ביחד']];
const BUILD7 = [["I don't like onions", 'not', 'אני לא אוהבת בצל'], ["My sister doesn't drink coffee", "don't", 'אחותי לא שותה קפה'],
  ['Do you play tennis?', 'Does', 'האם את משחקת טניס?'], ['Does Grandma cook every day?', 'Do', 'האם סבתא מבשלת כל יום?'],
  ["We don't live far", "doesn't", 'אנחנו לא גרות רחוק'], ["Dad doesn't dance", 'dances', 'אבא לא רוקד'],
  ['My friends come on Friday', 'comes', 'החברות שלי באות ביום שישי'], ['She studies English', 'studys', 'היא לומדת אנגלית'],
  ["The dog doesn't sleep at night", 'sleeps', 'הכלב לא ישן בלילה'], ['Do they like pizza?', 'Does', 'האם הם אוהבים פיצה?']];
const BUILD8 = [['I love my family', 'loves', 'אני אוהבת את המשפחה שלי'], ['I play tennis', 'plays', 'אני משחקת טניס'],
  ['My sister and I cook together', 'cooks', 'אחותי ואני מבשלות ביחד'], ["I don't give up", "doesn't", 'אני לא מוותרת'],
  ['My grandparents love me', 'loves', 'סבא וסבתא שלי אוהבים אותי'], ['I help my friends', 'helps', 'אני עוזרת לחברות שלי'],
  ['My mom knows everything', 'know', 'אמא שלי יודעת הכול'], ['I practice every day', 'practices', 'אני מתאמנת כל יום']];
const builds = (rows) => rows.map(([w, x, he]) => G.build(w, [x], he));

const WORDS = [['family', 'משפחה'], ['travel', 'לטייל'], ['love', 'לאהוב'], ['friend', 'חברה'], ['because', 'בגלל ש'], ['kitchen', 'מטבח'],
  ['people', 'אנשים'], ['together', 'ביחד'], ['music', 'מוזיקה'], ['always', 'תמיד'], ['every', 'כל'], ['sister', 'אחות']];

// ---------- the final exam: same format as TEST 1, new sentences ----------
const ex = (pre, hint, post, ans, why) => ({ pre, hint, post, ans, why, full: `${pre} ${ans[0]} ${post}`, rule: hint.startsWith('not') ? 'neg' : 'exam' });
const EXAM = [
  ex('I', 'live', 'in Israel.', ['live'], `אחרי ${E('I')} הפועל נשאר בלי s`),
  ex('Maya', 'like', 'cats very much.', ['likes'], `${E('Maya')} זה כמו ${E('she')}, ולכן s`),
  ex('You', 'sing', 'very well.', ['sing'], `אחרי ${E('You')} הפועל נשאר בלי s`),
  ex('Dana', 'not work', 'in a bank.', ["doesn't work", 'does not work'], `${E('Dana')} זה כמו ${E('she')}, ולכן ${E("doesn't")} והפועל פשוט`),
  ex('We', 'spend', 'our holidays at the beach.', ['spend'], `אחרי ${E('We')} הפועל נשאר בלי s`),
  ex('My mother', 'grow', 'flowers.', ['grows'], `${E('My mother')} זה כמו ${E('she')}, ולכן s`),
  ex('They', 'not come', 'from France.', ["don't come", 'do not come'], `אחרי ${E('They')} שמים ${E("don't")}`),
  ex('Daniel', 'study', 'music.', ['studies'], `${E('Daniel')} זה כמו ${E('he')}, וה-y הופכת ל-ies`),
  ex('You', 'have', 'a big family.', ['have'], `אחרי ${E('You')} נשאר ${E('have')}`),
  ex('Noa and her brother', 'walk', 'to school.', ['walk'], `${E('Noa and her brother')} זה כמו ${E('they')}, ולכן בלי s`),
  ex('Mr Cohen', 'get up', "at six o'clock.", ['gets up'], `${E('Mr Cohen')} זה כמו ${E('he')}, ולכן s על הפועל: ${E('gets up')}`),
  ex('My cousins', 'not visit', 'us every week.', ["don't visit", 'do not visit'], `${E('My cousins')} זה כמו ${E('they')}, ולכן ${E("don't")}`),
  ex("Tom's parents", 'go', 'to the cinema every Monday.', ['go'], `${E("Tom's parents")} זה כמו ${E('they')}, ולכן בלי s`),
  ex('Our cat', 'love', 'sleeping.', ['loves'], `${E('Our cat')} זה כמו ${E('it')}, ולכן s`),
  ex('Many children', 'read', 'books in the evening.', ['read'], `${E('Many children')} זה כמו ${E('they')}, ולכן בלי s`),
  ex('I', 'not go', 'to school on Saturdays.', ["don't go", 'do not go'], `אחרי ${E('I')} שמים ${E("don't")}`),
  ex('The lesson', 'finish', "at one o'clock.", ['finishes'], `${E('The lesson')} זה כמו ${E('it')}, ואחרי sh מוסיפים es`),
  ex('You', 'not live', 'far from me.', ["don't live", 'do not live'], `אחרי ${E('You')} שמים ${E("don't")}`),
  ex('He', 'do', 'his homework after lunch.', ['does'], `אחרי ${E('He')}: ${E('do')} הופך ל-${E('does')}`),
  ex('My father', 'not teach', 'English.', ["doesn't teach", 'does not teach'], `${E('My father')} זה כמו ${E('he')}, ולכן ${E("doesn't")} והפועל פשוט`),
];

// ---------- rules shown before a station ----------
const R = {
  s: { title: 'הכלל', lines: ['כשמדברים על משהו שקורה תמיד או כל יום:', `${E('he · she · it')} הפועל מקבל <b>s</b>`, `${E('I · you · we · they')} הפועל נשאר בלי <b>s</b>`], examples: ['She <u>cooks</u> every day.', 'We <u>cook</u> every day.'] },
  names: { title: 'טריק קטן', lines: ['להחליף את השם במילה אחת:', `${E('Tom and his sister')} זה ${E('they')}`, `${E('Mrs Wilson')} זה ${E('she')}`, 'ואז הכלל אותו כלל.'], examples: ['Mrs Wilson <u>gets</u> up at seven.', 'Tom and his sister <u>travel</u> by bus.'] },
  dont: { title: 'איך אומרים לא', lines: [`באנגלית ${E('not')} לא עומד לבד.`, `אחרי ${E('I · you · we · they')} שמים ${E("don't")} לפני הפועל.`], examples: ["I <u>don't</u> like onions.", "They <u>don't</u> come from Scotland."] },
  doesnt: { title: 'ומה עם he, she, it?', lines: [`אחרי ${E('he · she · it')} שמים ${E("doesn't")}.`, `ה-s עברה ל-${E("doesn't")}, ולכן הפועל נשאר פשוט, בלי s.`], examples: ["She <u>doesn't like</u> onions.", "Eva <u>doesn't work</u> in a shop."] },
  now: { title: 'עכשיו או תמיד', lines: [`${E('every day · always · on Fridays')} זה תמיד: פועל פשוט.`, `${E('now · right now · at the moment')} זה ברגע זה: ${E('am / is / are')} ועוד ${E('ing')}.`, `אף פעם לא ing לבד, בלי ${E('is')}.`], examples: ['She <u>cooks</u> every Friday.', 'She <u>is cooking</u> right now.'] },
  es: { title: 'איך כותבים את ה-s', lines: [`רוב הפעלים: רק ${E('s')}.`, `אחרי ${E('ch · sh · s · x · o')}: ${E('es')}.`, `עיצור ואחריו y: ${E('ies')}.`, `${E('have')} הופך ל-${E('has')}.`], examples: ['watch → <u>watches</u> · go → <u>goes</u>', 'study → <u>studies</u> · play → <u>plays</u>'] },
  q: { title: 'איך שואלים', lines: [`שאלה מתחילה ב-${E('Do')} או ב-${E('Does')}.`, `${E('Does')} עם he, she, it. ${E('Do')} עם כל השאר.`, 'והפועל נשאר פשוט, בלי s.'], examples: ['<u>Does</u> she play tennis?', '<u>Do</u> they play tennis?'] },
  mix: { title: 'חימום', lines: ['שאלות שחוזרות מהימים הקודמים.', 'מה שהיה קשה אתמול מופיע כאן שוב, עד שהוא נהיה קל.'], examples: [] },
  say: { title: 'טיפים', lines: ['לדבר לאט וברור, קרוב לטלפון.', 'לא נורא אם המבטא לא מושלם. מה שחשוב זה שכל המילים ייאמרו.'], examples: ['She <u>plays</u> tennis.', 'I <u>don\'t</u> like onions.'] },
  read: { title: 'איך קוראים', lines: ['קודם לקרוא את כל הטקסט פעם אחת.', 'אחר כך, בכל שאלה, לחזור לטקסט ולמצוא את המשפט שעונה עליה.'], examples: [] },
  hear: { title: 'איך מקשיבים', lines: ['ללחוץ על הרמקול ולהקשיב.', 'אפשר להשמיע שוב כמה פעמים שרוצים.'], examples: [] },
  all: { title: 'הכול ביחד', lines: [`${E('he · she · it')}: s על הפועל, ובשלילה ${E("doesn't")}.`, `${E('I · you · we · they')}: בלי s, ובשלילה ${E("don't")}.`, 'אחרי don\'t ו-doesn\'t הפועל תמיד פשוט.'], examples: ['She <u>likes</u> tea. She <u>doesn\'t like</u> coffee.', 'We <u>like</u> tea. We <u>don\'t like</u> coffee.'] },
  exam: { title: 'המבחן', lines: ['עשרים משפטים, בדיוק כמו במבחן בכיתה.', 'בסוגריים כתוב הפועל. לכתוב אותו בצורה הנכונה.', `אם כתוב ${E('not')}, צריך ${E("don't")} או ${E("doesn't")}.`], examples: ['Tom ____ (like) dogs. → <u>likes</u>', 'Eva ____ (not work) here. → <u>doesn\'t work</u>'] },
};


// ---------- say it out loud: one set per day, short and easy for the phone to recognize ----------
const SAY = [
  [['My sister bakes cookies', 'אחותי אופה עוגיות'], ['I cook dinner with my mom', 'אני מבשלת ארוחת ערב עם אמא שלי'], ['Grandma makes the best soup', 'סבתא מכינה את המרק הכי טוב'],
   ['We eat pizza on Thursdays', 'אנחנו אוכלות פיצה בימי חמישי'], ['Dad drinks coffee every morning', 'אבא שותה קפה כל בוקר'], ['She plays tennis every day', 'היא משחקת טניס כל יום'],
   ['The cake smells so good', 'העוגה מריחה כל כך טוב'], ['I love my family', 'אני אוהבת את המשפחה שלי']],
  [['My grandparents tell great stories', 'סבא וסבתא שלי מספרים סיפורים נהדרים'], ['My best friend lives near me', 'החברה הכי טובה שלי גרה לידי'], ['The girls in my class like music', 'הבנות בכיתה שלי אוהבות מוזיקה'],
   ['My sister wants a new guitar', 'אחותי רוצה גיטרה חדשה'], ['Mom and Dad cook together', 'אמא ואבא מבשלים ביחד'], ['Our coach helps us every time', 'המאמן שלנו עוזר לנו כל פעם'],
   ['The tennis lesson starts at five', 'שיעור הטניס מתחיל בחמש'], ['My friends come to my games', 'החברות שלי באות למשחקים שלי']],
  [["I don't like onions", 'אני לא אוהבת בצל'], ["We don't eat soup in the summer", 'אנחנו לא אוכלות מרק בקיץ'], ["They don't play on Sundays", 'הם לא משחקים בימי ראשון'],
   ["I don't drink coffee", 'אני לא שותה קפה'], ["My friends don't live far", 'החברות שלי לא גרות רחוק'], ["You don't talk a lot", 'את לא מדברת הרבה'],
   ["We don't have school on Saturday", 'אין לנו בית ספר בשבת'], ["I don't give up", 'אני לא מוותרת']],
  [["My sister doesn't like onions", 'אחותי לא אוהבת בצל'], ["Dad doesn't cook on Fridays", 'אבא לא מבשל בימי שישי'], ["Grandma doesn't eat sugar", 'סבתא לא אוכלת סוכר'],
   ["The dog doesn't bite", 'הכלב לא נושך'], ["She doesn't watch TV in the morning", 'היא לא רואה טלוויזיה בבוקר'], ["He doesn't know the answer", 'הוא לא יודע את התשובה'],
   ["My coach doesn't shout", 'המאמן שלי לא צועק'], ["The shop doesn't open on Saturday", 'החנות לא נפתחת בשבת']],
  [['She cooks dinner every Friday', 'היא מבשלת ארוחת ערב כל יום שישי'], ['She is cooking dinner right now', 'היא מבשלת ארוחת ערב עכשיו'], ['I play tennis on Mondays', 'אני משחקת טניס בימי שני'],
   ['I am playing tennis now', 'אני משחקת טניס עכשיו'], ['My sister sings every morning', 'אחותי שרה כל בוקר'], ['My sister is singing right now', 'אחותי שרה עכשיו'],
   ['We watch a series every evening', 'אנחנו רואות סדרה כל ערב'], ['We are watching a series now', 'אנחנו רואות סדרה עכשיו']],
  [['She goes to tennis on Mondays', 'היא הולכת לטניס בימי שני'], ['Dad watches football on TV', 'אבא רואה כדורגל בטלוויזיה'], ['She does her homework before dinner', 'היא מכינה שיעורי בית לפני ארוחת הערב'],
   ['My sister studies English', 'אחותי לומדת אנגלית'], ['Grandpa washes the dishes', 'סבא שוטף את הכלים'], ['Mom teaches me new recipes', 'אמא מלמדת אותי מתכונים חדשים'],
   ['She has a lot of friends', 'יש לה הרבה חברות'], ['Grandma enjoys our visits', 'סבתא נהנית מהביקורים שלנו']],
  [['Do you play tennis', 'את משחקת טניס?'], ['Does your sister like pasta', 'אחותך אוהבת פסטה?'], ['Does Grandma make soup', 'סבתא מכינה מרק?'],
   ['Do your friends like this series', 'החברות שלך אוהבות את הסדרה הזאת?'], ['Yes, she does', 'כן, היא כן'], ['No, they do not', 'לא, הם לא'],
   ['Does your dad cook on Fridays', 'אבא שלך מבשל בימי שישי?'], ['Do you help at home', 'את עוזרת בבית?']],
  [['I love my family', 'אני אוהבת את המשפחה שלי'], ['I play tennis and I love it', 'אני משחקת טניס ואני אוהבת את זה'], ['My sister and I cook together', 'אחותי ואני מבשלות ביחד'],
   ['My grandparents love me', 'סבא וסבתא שלי אוהבים אותי'], ['I help my friends', 'אני עוזרת לחברות שלי'], ["I don't give up", 'אני לא מוותרת'],
   ['My mom knows everything', 'אמא שלי יודעת הכול'], ['I practice every day', 'אני מתאמנת כל יום']],
];
const sayItems = (n) => SAY[n - 1].map(([en, he]) => ({ say: en + (/^(Do|Does) /.test(en) ? '?' : '.'), he, rule: 'speak',
  why: 'לא כל המילים נקלטו. כדאי להקשיב למשפט, ואז להגיד אותו לאט וברור:', full: en + (/^(Do|Does) /.test(en) ? '?' : '.') }));

// ---------- the eight days ----------
const S = (game, icon, name, sub, how, rule, items, extra = {}) => ({ game, icon, name, sub, how, rule, items, ...extra });
const mix = () => S('mix', '🔥', 'חימום', 'מה שחוזר מאתמול', 'עשר שאלות קצרות מהימים הקודמים.', R.mix, []);
const rally = (name, sub, rule, items, icon = '🎾') => S('choice', icon, name, sub, 'כל תשובה נכונה מחזירה את הכדור. כמה חבטות ברצף?', rule, items);
const det = (rule, items, sub = 'למצוא את הטעות במשפט') => S('find', '🔍', 'הבלשית', sub, 'בכל משפט מסתתרת טעות אחת. ללחוץ על המילה הלא נכונה ולתקן.', rule, items);
const pot = (name, sub, how, rule, items, pots) => S('sort', '🍲', name, sub, how, rule, items, { pots });
const hear = (items, sub = 'להקשיב ולבחור') => S('hear', '🎧', 'אוזניות', sub, 'ללחוץ על הרמקול, להקשיב, ולבחור תשובה.', R.hear, items);
const sayIt = (n) => S('say', '🎤', 'להגיד בקול', 'מדברים אנגלית', 'קוראים משפט באנגלית בקול, והאפליקציה מקשיבה.', R.say, sayItems(n), { id: `d${n}say` });
const read = (i) => S('read', '📖', 'סיפור קצר', TEXTS[i].title, 'לקרוא את הטקסט ולענות על שש שאלות.', R.read, readItems(i));
const type = (name, sub, rule, items, icon = '✏️') => S('type', icon, name, sub, 'לכתוב את הפועל בצורה הנכונה.', rule, items);
const build = (name, sub, rule, items) => S('build', '🧩', name, sub, 'לסדר את המילים למשפט. מילה אחת מיותרת.', rule, items);
const alt = (rows, fn) => rows.map((r, i) => fn(r, i % 2 === 1));
const NEGN = NEG.slice(0, 24), NEG3 = NEG.slice(24);
const negMix = (a, b) => NEGN.slice(a, b).flatMap((r, i) => [r, NEG3[a + i]]);

const DAYS = [
  { n: 1, title: 'מי מקבל s?', learned: `אחרי <bdi dir="ltr">he, she, it</bdi> הפועל מקבל <bdi dir="ltr">s</bdi>. אחרי <bdi dir="ltr">I, you, we, they</bdi> הוא נשאר בלי.`, stations: [
    pot('הסיר', 'מי מקבל s ומי לא', 'מופיעה מילה. לאיזה סיר היא נכנסת?', R.s, sortSubj(SUBJ1).map((x) => ({ ...x, ask: 'הפועל שבא אחרי המילה הזאת מקבל s או לא?' })), POTS_S),
    rally('ראלי במטבח', 'לבחור את הפועל הנכון', R.s, POS.slice(0, 16).map(G.pos)),
    det(R.s, POS.slice(32, 46).map((r, i) => G.findPos(r, [3, 8, 12].includes(i)))),
    hear(span(0, 12).map((i) => G.hear(POS.slice(0, 32), i * 2 + (i % 2), fullPos, i % 2))),
    rally('ראלי על המגרש', 'טניס וחברות', R.s, POS.slice(16, 32).map(G.pos)),
    pot('הסיר, רמה 2', 'שמות ארוכים יותר', 'קודם להחליף בראש ל-he, she, it או they. אחר כך לבחור סיר.', R.names, sortSubj(SUBJ2).map((x) => ({ ...x, ask: 'הפועל שבא אחרי המילים האלה מקבל s או לא?' })), POTS_S),
    read(0),
    rally('המשחק על הנר', 'הכול ביחד', R.s, POS.slice(46, 60).map(G.pos), '🕯️'),
  ] },
  { n: 2, title: 'שמות ארוכים, אותו כלל', learned: `מחליפים את השם ב-<bdi dir="ltr">he, she, it</bdi> או <bdi dir="ltr">they</bdi>, ואז יודעים אם צריך <bdi dir="ltr">s</bdi>.`, stations: [
    mix(),
    rally('ראלי השמות', 'Mrs Wilson, Tom and his sister', R.names, POS.slice(60, 76).map(G.pos)),
    det(R.names, POS.slice(76, 90).map((r, i) => G.findPos(r, [2, 7, 11].includes(i)))),
    build('המתרגמת', 'מעברית לאנגלית', R.s, builds(BUILD2)),
    hear(span(0, 12).map((i) => G.hear(POS.slice(60, 100), i * 3 + 1, fullPos, i % 2))),
    type('כמו במבחן', 'לכתוב את הפועל', R.s, pick(POS, [60, 61, 62, 63, 64, 65, 66, 69, 70, 54, 55, 57, 50, 52]).map(G.typePos)),
    read(1),
    rally('המשחק על הנר', 'הכול ביחד', R.names, POS.slice(84, 100).map(G.pos), '🕯️'),
  ] },
  { n: 3, title: "איך אומרים לא: don't", learned: `<bdi dir="ltr">not</bdi> לא עומד לבד. אחרי <bdi dir="ltr">I, you, we, they</bdi> שמים <bdi dir="ltr">don't</bdi> לפני הפועל.`, stations: [
    mix(),
    rally("ראלי ה-don't", "don't או not?", R.dont, NEGN.slice(0, 14).map(G.negNot)),
    build('בונה המשפטים', 'משפטי שלילה', R.dont, NEGN.slice(12, 24).map((r) => G.buildNeg(r, 'not'))),
    det(R.dont, NEGN.slice(0, 12).map((r) => G.findNeg(r, 'not'))),
    hear(span(0, 12).map((i) => G.hear(NEGN, i * 2, fullNeg, i % 2))),
    type('כמו במבחן', 'not בסוגריים', R.dont, NEGN.slice(10, 22).map(G.typeNeg)),
    read(2),
    rally('המשחק על הנר', 'חזרה על ה-s', R.s, pick(POS, span(0, 15).map((i) => i * 4)).map(G.pos), '🕯️'),
  ] },
  { n: 4, title: "doesn't, והפועל נשאר פשוט", learned: `אחרי <bdi dir="ltr">he, she, it</bdi> שמים <bdi dir="ltr">doesn't</bdi>, והפועל אחריו בלי <bdi dir="ltr">s</bdi>.`, stations: [
    mix(),
    pot('הסיר', "don't או doesn't", "מופיעה מילה. לאיזה סיר היא נכנסת?", R.doesnt, sortSubj(SUBJ3).map((x) => ({ ...x, rule: 'neg', ask: "בשלילה, מה בא אחרי המילה הזאת: don't או doesn't?" })), POTS_NEG),
    rally("ראלי ה-doesn't", "don't או doesn't?", R.doesnt, negMix(0, 8).map(G.negAux)),
    rally('בלי s כפולה', "מה בא אחרי doesn't?", R.doesnt, NEG3.slice(8, 20).map(G.negBase)),
    det(R.doesnt, [...NEG3.slice(0, 6).map((r) => G.findNeg(r, 'double')), ...negMix(8, 11).map((r) => G.findNeg(r, 'aux'))]),
    build('בונה המשפטים', 'משפטי שלילה', R.doesnt, [...NEG3.slice(12, 18).map((r) => G.buildNeg(r, r.vs)), ...NEG3.slice(18, 24).map((r) => G.buildNeg(r, "don't"))]),
    type('כמו במבחן', 'not בסוגריים', R.doesnt, negMix(14, 21).map(G.typeNeg)),
    read(3),
  ] },
  { n: 5, title: 'עכשיו או תמיד', learned: `<bdi dir="ltr">every day</bdi> זה פועל פשוט. <bdi dir="ltr">right now</bdi> זה <bdi dir="ltr">is</bdi> ועוד <bdi dir="ltr">ing</bdi>. אף פעם לא ing לבד.`, stations: [
    mix(),
    pot('הסיר', 'מילות הזמן', 'כל מילה מספרת: תמיד או עכשיו?', R.now, MARKERS.map((x) => ({ ...x, ask: 'המילה הזאת מספרת על משהו שקורה תמיד, או ממש עכשיו?' })), POTS_NOW),
    rally('ראלי הזמן', 'cooks או is cooking?', R.now, alt(NOW.slice(0, 12), G.now)),
    det(R.now, NOW.slice(12, 24).map(G.findNow), 'ing שלא במקום'),
    hear(NOW.slice(0, 10).map((n, i) => G.hearNow(n, i % 3 !== 0)), 'עכשיו או תמיד?'),
    rally('ראלי הזמן 2', 'עוד סיבוב', R.now, alt(NOW.slice(12, 24), (n, odd) => G.now(n, !odd))),
    read(4),
    rally('המשחק על הנר', 'חזרה על השלילה', R.all, negMix(16, 23).map(G.negAux), '🕯️'),
  ] },
  { n: 6, title: 'איך כותבים את ה-s', learned: `<bdi dir="ltr">watches, goes, does</bdi> עם <bdi dir="ltr">es</bdi>. <bdi dir="ltr">studies</bdi> עם <bdi dir="ltr">ies</bdi>. <bdi dir="ltr">plays</bdi> רק עם <bdi dir="ltr">s</bdi>.`, stations: [
    mix(),
    pot('הסיר', 's או es?', 'איזו סיומת הפועל מקבל אחרי she?', R.es, ESVERBS.map((x) => ({ ...x, ask: 'אחרי she, הפועל הזה מקבל s או es?' })), POTS_ES),
    rally('ראלי האיות', 'studys או studies?', R.es, pick(SPELL, [0, 1, 2, 3, 16, 17, 18, 24, 25, 26, 30, 5, 8, 20, 21, 27]).map(G.spell)),
    type('לכתוב נכון', 'הפועל אחרי she', R.es, pick(SPELL, [0, 1, 3, 4, 16, 19, 22, 24, 28, 31, 9, 11, 13, 23]).map(G.typeSpell)),
    S('type', '🎧', 'הכתבה', 'לשמוע ולכתוב', 'ללחוץ על הרמקול ולכתוב את המילה.', R.hear, WORDS.map(([w, he]) => G.word(w, he))),
    det(R.es, pick(SPELL, [2, 6, 7, 10, 12, 14, 16, 18, 20, 26, 29, 30]).map(G.findSpell), 'טעויות כתיב'),
    read(5),
    type('המשחק על הנר', 'כמו במבחן', R.es, pick(SPELL, [5, 8, 15, 17, 21, 25, 27, 1, 3, 16, 0, 30]).map(G.typeSpell), '🕯️'),
  ] },
  { n: 7, title: 'שאלות, והכול ביחד', learned: `שאלה מתחילה ב-<bdi dir="ltr">Does</bdi> עם <bdi dir="ltr">he, she, it</bdi>, וב-<bdi dir="ltr">Do</bdi> עם כל השאר.`, stations: [
    mix(),
    rally('ראלי השאלות', 'Do או Does?', R.q, QS.slice(0, 16).map(G.q)),
    build('המתרגמת', 'מעברית לאנגלית', R.all, builds(BUILD7)),
    det(R.all, [...pick(POS, [61, 67, 72, 81, 90]).map((r) => G.findPos(r, false)), ...pick(NEG, [3, 27, 14, 33, 40]).map((r, i) => G.findNeg(r, i % 2 ? 'aux' : 'not')), ...pick(SPELL, [3, 16, 1, 22]).map(G.findSpell)], 'כל סוגי הטעויות'),
    hear(QS.slice(4, 14).map(G.hearQ), 'שאלה ותשובה'),
    type('כמו במבחן', 'חיובי ושלילי', R.all, [...pick(POS, [64, 68, 73, 77, 82, 87, 91, 98]).map(G.typePos), ...pick(NEG, [1, 25, 5, 29, 9, 35, 16, 44]).map(G.typeNeg)]),
    read(6),
    rally('המשחק על הנר', 'הכול ביחד', R.all, [...pick(POS, [62, 69, 75, 80]).map(G.pos), ...pick(NEG, [2, 26, 7, 31]).map(G.negAux), ...pick(NOW, [1, 5, 9, 13]).map((n, i) => G.now(n, i % 2 === 0)), ...pick(SPELL, [4, 19, 28, 31]).map(G.spell)], '🕯️'),
  ] },
  { n: 8, title: 'המבחן, סיבוב שני', learned: 'כל ארבעת הכללים של Present Simple, מהתחלה ועד הסוף.', stations: [
    mix(),
    rally('ראלי אחרון', 'הכול ביחד', R.all, [...pick(POS, [63, 71, 78, 85]).map(G.pos), ...pick(NEG, [4, 28, 11, 37]).map(G.negAux), ...pick(NEG, [30, 34, 41, 45]).map(G.negBase), ...pick(SPELL, [2, 18, 24, 30]).map(G.spell)]),
    det(R.all, [...pick(POS, [65, 74, 83, 92]).map((r) => G.findPos(r, false)), ...pick(NEG, [8, 32, 13, 38]).map((r, i) => G.findNeg(r, i % 2 ? 'double' : 'not')), ...pick(SPELL, [0, 17, 9, 31]).map(G.findSpell)], 'כל סוגי הטעויות'),
    type('חימום למבחן', 'not בסוגריים', R.all, pick(NEG, [0, 24, 6, 26, 12, 36, 15, 39, 19, 42, 22, 47]).map(G.typeNeg)),
    hear([...span(0, 5).map((i) => G.hear(NEG3, i * 4, fullNeg, i % 2)), ...QS.slice(14, 19).map(G.hearQ)]),
    read(7),
    build('המשפטים שלי', 'קרני באנגלית', R.all, builds(BUILD8)),
    S('type', '🏆', 'המבחן', 'עשרים משפטים, כמו בכיתה', 'בלי לחץ. כל מה שיש כאן כבר תורגל השבוע.', R.exam, EXAM, { exam: true }),
  ] },
];

DAYS.forEach((d) => d.stations.splice(d.stations.length - 1, 0, sayIt(d.n)));

// ids, and what every item needs to be replayed on its own in the warm-up
const ITEMS = {};
DAYS.forEach((d) => { let k = 0; d.stations.forEach((st) => {
  st.id = st.id || `d${d.n}s${++k}`; st.day = d.n;
  st.items = st.items.map((it, i) => { const x = { ...it, id: `${st.id}-${i}`, g: st.game, pots: st.pots }; ITEMS[x.id] = x; return x; });
}); });
const RULE_NAMES = { s3: 's אחרי he, she, it', sn: 'בלי s אחרי I, you, we, they', neg: "שלילה: don't ו-doesn't", ing: 'עכשיו או תמיד (ing)', spell: 'איות הסיומת', q: 'שאלות: Do ו-Does', read: 'הבנת הנקרא', listen: 'האזנה', write: 'בניית משפט', words: 'איות מילים', exam: 'המבחן המסכם', speak: 'דיבור (להגיד בקול)' };
const EXAM_BEFORE = 8; // points out of 40 in the class test

if (typeof module !== 'undefined') module.exports = { DAYS, ITEMS, RULE_NAMES };
