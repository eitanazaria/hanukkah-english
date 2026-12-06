// Engine: state, screens, station runner.
const KEY = 'karni-english-v1';
const app = document.getElementById('app');
const state = Object.assign({ st: {}, rules: {}, lit: [], miss: {}, time: {}, exam: null }, JSON.parse(localStorage.getItem(KEY) || '{}'));
const save = () => localStorage.setItem(KEY, JSON.stringify(state));

// ---------- sound and voice ----------
let actx;
function tone(freqs, dur = 0.12, type = 'sine', vol = 0.12) {
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    freqs.forEach((f, i) => {
      const o = actx.createOscillator(), g = actx.createGain();
      o.type = type; o.frequency.value = f;
      const t = actx.currentTime + i * dur * 0.8;
      g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      o.connect(g).connect(actx.destination); o.start(t); o.stop(t + dur);
    });
  } catch (e) {}
}
const sfx = { ok: () => tone([660, 880]), no: () => tone([220], 0.22, 'triangle'), win: () => tone([523, 659, 784, 1047], 0.16) };
let voice;
function pickVoice() {
  const vs = (window.speechSynthesis ? speechSynthesis.getVoices() : []).filter((v) => /^en[-_]US/i.test(v.lang));
  voice = vs.find((v) => /Samantha|Ava|Allison|Google US/i.test(v.name)) || vs[0];
}
if (window.speechSynthesis) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
// iPhone notes: speech only starts after a tap (unlockVoice runs on every "start" tap), a cancel() right before
// speak() swallows the sentence, and the utterance must stay referenced or it is dropped mid-sentence.
function speak(text) {
  const s = window.speechSynthesis; if (!s) return;
  try {
    const u = new SpeechSynthesisUtterance(text); u.lang = 'en-US'; u.rate = 0.85; u.volume = 1; if (voice) u.voice = voice;
    window.__utt = u;
    const go = () => { try { s.resume(); s.speak(u); } catch (e) {} };
    if (s.speaking || s.pending) { s.cancel(); setTimeout(go, 150); } else go();
  } catch (e) {}
}
function unlockVoice() {
  const s = window.speechSynthesis; if (!s) return;
  try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; u.lang = 'en-US'; window.__utt = u; s.cancel(); s.resume(); s.speak(u); } catch (e) {}
}

// ---------- hanukkiah ----------
const CANDLE_X = [296, 262, 228, 194, 126, 92, 58, 24]; // day 1 is the rightmost
const CANDLE_C = ['#ff8a7a', '#ffd166', '#7fd8be', '#8ecbff', '#c3a6ff', '#ff9ecb', '#ffb86b', '#9be7a0'];
function hanukkiah(today, justLit) {
  const flame = (x, y, cls = '') => `<g class="flame ${cls}" style="transform-origin:${x}px ${y + 9}px"><ellipse cx="${x}" cy="${y}" rx="5.5" ry="10" fill="#ffc94d"/><ellipse cx="${x}" cy="${y + 3}" rx="2.6" ry="5" fill="#fff3c4"/></g>`;
  let arcs = '', candles = '';
  for (let i = 0; i < 4; i++) {
    const xl = 126 - i * 34, xr = 194 + i * 34;
    arcs += `<path d="M${xl} 84 A${(xr - xl) / 2} ${26 + i * 22} 0 0 0 ${xr} 84" />`;
  }
  CANDLE_X.forEach((x, i) => {
    const d = i + 1, lit = state.lit.includes(d);
    candles += `<g class="${lit ? 'lit' : d === today ? 'today' : 'dim'}">
      <rect x="${x - 7}" y="80" width="14" height="6" rx="2" fill="#e9c46a"/>
      <rect x="${x - 5}" y="46" width="10" height="34" rx="3" fill="${CANDLE_C[i]}"/>
      ${lit ? flame(x, 34, d === justLit ? 'new' : '') : d === today ? `<circle class="ring" cx="${x}" cy="36" r="8"/>` : ''}
    </g>`;
  });
  return `<svg class="hanukkiah" viewBox="0 0 320 200" aria-hidden="true">
    <g fill="none" stroke="#e9c46a" stroke-width="5" stroke-linecap="round">${arcs}<path d="M160 66 V184"/></g>
    <rect x="112" y="182" width="96" height="10" rx="5" fill="#e9c46a"/>
    <rect x="153" y="60" width="14" height="6" rx="2" fill="#e9c46a"/>
    <rect x="155" y="22" width="10" height="38" rx="3" fill="#ffffff"/>${flame(160, 10)}
    ${candles}</svg>`;
}

// ---------- helpers ----------
const dayDone = (d) => state.lit.includes(d.n) || d.stations.every((s) => state.st[s.id]?.done);
const currentDay = () => DAYS.find((d) => !dayDone(d)) || DAYS[DAYS.length - 1];
const dayOpen = (d) => d.n === 1 || dayDone(DAYS[d.n - 2]);
const stars = (n) => `<span class="stars">${'★'.repeat(n)}<i>${'★'.repeat(3 - n)}</i></span>`;
const PRAISE = ['יפה', 'בדיוק', 'מעולה', 'כן', 'נכון', 'אלופה', 'ככה'];
function screen(cls, html) { app.className = cls; app.innerHTML = html; window.scrollTo(0, 0); }
let viewDay = null;

// The warm-up: what she missed on earlier days, topped up with a random mix of earlier items.
function warmup(d) {
  const ok = (it) => it && !['read', 'hear', 'mix', 'say'].includes(it.g) && !it.say && +it.id.slice(1, 2) < d.n;
  const missed = Object.keys(state.miss).map((id) => ITEMS[id]).filter(ok).slice(-10);
  const pool = shuffle(Object.values(ITEMS).filter((it) => ok(it) && !missed.includes(it) && ['choice', 'find', 'sort'].includes(it.g)));
  return [...missed, ...pool].slice(0, 10);
}

// ---------- home ----------
function home() {
  const cur = currentDay();
  const d = DAYS[(viewDay || cur.n) - 1];
  const done = dayDone(d), allDone = DAYS.every(dayDone);
  const nextIdx = d.stations.findIndex((s) => !state.st[s.id]?.done);
  const left = d.stations.length - nextIdx;
  screen('home', `
    <header class="top">
      <p class="hello">היי קרני</p>
      <h1>${allDone && d === cur ? 'כל הנרות דולקים' : `יום ${d.n} · ${d.title}`}</h1>
    </header>
    ${hanukkiah(allDone ? 0 : cur.n)}
    <nav class="days">${DAYS.map((x) => `<button class="${x.n === d.n ? 'sel' : ''} ${dayDone(x) ? 'lit' : ''}" data-n="${x.n}" ${dayOpen(x) ? '' : 'disabled'}>${x.n}</button>`).join('')}</nav>
    <p class="lead">${done ? 'היום הזה הושלם. אפשר לשחק שוב בכל תחנה ולשפר כוכבים.' : nextIdx === 0 ? `${d.stations.length} תחנות קצרות, ובסוף הנר נדלק.` : left === 1 ? 'נשארה תחנה אחת עד שהנר נדלק.' : `נשארו ${left} תחנות עד שהנר נדלק.`}</p>
    <ol class="path">
      ${d.stations.map((s, i) => {
        const r = state.st[s.id];
        const locked = !r?.done && i !== nextIdx;
        return `<li><button class="station ${r?.done ? 'done' : locked ? 'locked' : 'next'}" data-i="${i}" ${locked ? 'disabled' : ''}>
          <span class="ico">${s.icon}</span>
          <span class="txt"><b>${s.name}</b><small>${s.sub}</small></span>
          <span class="end">${r?.done ? stars(r.stars) : locked ? '<span class="lock"></span>' : '<span class="go">לשחק</span>'}</span>
        </button></li>`;
      }).join('')}
    </ol>
    <button class="forparents">להורים</button>`);
  app.querySelectorAll('.station').forEach((b) => b.onclick = () => intro(d, d.stations[+b.dataset.i]));
  app.querySelectorAll('.days button').forEach((b) => b.onclick = () => { viewDay = +b.dataset.n; home(); });
  app.querySelector('.forparents').onclick = parents;
}

// ---------- station intro ----------
function intro(d, st) {
  screen('intro', `
    <button class="back" aria-label="חזרה"></button>
    <div class="bigico">${st.icon}</div>
    <h1>${st.name}</h1>
    <p class="how">${st.how}</p>
    <section class="rule howto">${helpHTML(st.game === 'mix' ? 'mix' : helpKey(st.items[0]))}</section>
    <section class="rule">
      <h2>${st.rule.title}</h2>
      ${st.rule.lines.map((l) => `<p>${l}</p>`).join('')}
      ${st.rule.examples.length ? `<div class="ex" dir="ltr">${st.rule.examples.map((x) => `<p>${x}</p>`).join('')}</div>` : ''}
    </section>
    <button class="cta">מתחילים</button>`);
  app.querySelector('.back').onclick = home;
  app.querySelector('.cta').onclick = () => { tone([440], 0.05, 'sine', 0.01); unlockVoice(); play(d, st); };
}

// ---------- station runner ----------
function play(d, st) {
  const items = st.game === 'mix' ? warmup(d) : st.items;
  const queue = st.game === 'read' || st.exam ? items.slice() : shuffle(items);
  const total = queue.length;
  const missed = new Set();
  const ctx = { streak: 0, side: false };
  const started = Date.now();
  let mastered = 0;
  const clock = () => { state.time[d.n] = (state.time[d.n] || 0) + Math.min(Date.now() - started, 20 * 60000); save(); };
  screen('play', `
    <header class="bar"><button class="back" aria-label="יציאה"></button><div class="prog"><i></i></div><span class="count"></span><button class="helpbtn">עזרה</button></header>
    <main class="stage"></main>
    <div class="praise"></div>
    <aside class="helpbox" hidden><div class="inner"><div class="body"></div><button class="cta">הבנתי, ממשיכים</button></div></aside>
    <aside class="sheet" hidden>
      <h2>עוד לא</h2><p class="why"></p>
      <p class="fix" dir="ltr"></p>
      <button class="cta">הבנתי</button>
    </aside>`);
  const stage = app.querySelector('.stage'), sheet = app.querySelector('.sheet'), praise = app.querySelector('.praise');
  app.querySelector('.back').onclick = () => { try { speechSynthesis.cancel(); } catch (e) {} clock(); home(); };
  const helpbox = app.querySelector('.helpbox');
  app.querySelector('.helpbtn').onclick = () => { helpbox.querySelector('.body').innerHTML = helpHTML(helpKey(window.__it)); helpbox.hidden = false; };
  helpbox.querySelector('.cta').onclick = () => { helpbox.hidden = true; };

  function next() {
    app.querySelector('.prog i').style.width = (mastered / total) * 100 + '%';
    app.querySelector('.count').textContent = `${mastered}/${total}`;
    if (!queue.length) return finish();
    const it = queue.shift();
    window.__it = it; // for automated play-through checks
    delete stage.dataset.locked; delete stage.dataset.found;
    stage.className = 'stage'; void stage.offsetWidth; stage.classList.add('in');
    GAMES[it.g](stage, it, (ok) => {
      const r = (state.rules[it.rule] = state.rules[it.rule] || { r: 0, w: 0 });
      if (ok) {
        r.r++; mastered++; sfx.ok();
        if (st.game === 'mix') delete state.miss[it.id];
        save();
        praise.textContent = PRAISE[Math.floor(Math.random() * PRAISE.length)];
        praise.classList.remove('show'); void praise.offsetWidth; praise.classList.add('show');
        setTimeout(next, it.g === 'read' || it.g === 'hear' ? 1100 : 850);
      } else {
        r.w++; missed.add(it.id); state.miss[it.id] = 1; sfx.no(); save();
        if (st.exam) mastered++; else queue.splice(Math.min(3, queue.length), 0, it);
        sheet.querySelector('.why').innerHTML = it.why || 'התשובה הנכונה:';
        const fix = sheet.querySelector('.fix'), sentence = it.full || it.say || (it.he ? '' : it.ans);
        fix.hidden = !sentence;
        fix.innerHTML = sentence ? `<button class="say" aria-label="להשמיע"></button><span>${sentence}</span>` : '';
        if (sentence) fix.querySelector('.say').onclick = () => speak(sentence);
        setTimeout(() => { sheet.hidden = false; }, 450);
        sheet.querySelector('.cta').onclick = () => { sheet.hidden = true; next(); };
      }
    }, ctx);
  }

  function finish() {
    clock();
    const first = total - missed.size;
    const ratio = total ? first / total : 1;
    const n = ratio >= 0.9 ? 3 : ratio >= 0.7 ? 2 : 1;
    const prev = state.st[st.id];
    state.st[st.id] = { done: true, stars: Math.max(n, prev?.stars || 0), first: prev?.done ? Math.max(first, prev.first) : first, total, at: prev?.at || Date.now() };
    if (st.exam) state.exam = { right: first, total, at: Date.now() };
    save(); sfx.win();
    if (dayDone(d) && !state.lit.includes(d.n)) return dayComplete(d);
    screen('result', `
      <div class="bigico">${st.icon}</div>
      <h1>${n === 3 ? 'תחנה מושלמת' : n === 2 ? 'תחנה טובה מאוד' : 'התחנה הושלמה'}</h1>
      <div class="bigstars">${stars(n)}</div>
      <p class="how">${st.exam ? examLine() : `<b>${first}</b> מתוך <b>${total}</b> בניסיון הראשון${missed.size === 1 ? ', ואחת תוקנה בדרך' : missed.size ? `, ו-${missed.size} תוקנו בדרך` : ''}.`}</p>
      <button class="cta">${dayDone(d) ? 'חזרה לחנוכייה' : 'לתחנה הבאה'}</button>
      ${n < 3 && !st.exam ? '<button class="ghost">לשחק שוב ולשפר</button>' : ''}`);
    app.querySelector('.cta').onclick = home;
    const g = app.querySelector('.ghost'); if (g) g.onclick = () => play(d, st);
  }
  next();
}
const examLine = () => `במבחן בכיתה: <b>${EXAM_BEFORE}</b> מתוך 40. היום: <b>${state.exam.right * 2}</b> מתוך 40.`;

// ---------- day complete ----------
function dayComplete(d) {
  state.lit.push(d.n); save(); viewDay = null;
  const first = d.stations.reduce((a, s) => a + state.st[s.id].first, 0);
  const total = d.stations.reduce((a, s) => a + state.st[s.id].total, 0);
  const lastDay = d.n === DAYS.length;
  screen('home done', `
    <header class="top"><p class="hello">כל הכבוד קרני</p><h1>${lastDay ? 'שמונה נרות דולקים' : `נר ${d.n} נדלק`}</h1></header>
    ${hanukkiah(0, d.n)}
    <section class="card">
      <h2>מה למדתי היום</h2>
      <p>${d.learned}</p>
      <p class="num"><b>${first}</b> מתוך <b>${total}</b> תשובות נכונות בניסיון הראשון</p>
      ${state.exam && lastDay ? `<p class="exam">${examLine()}</p>` : ''}
    </section>
    <button class="cta gold">לשלוח לאבא</button>
    <button class="ghost light">חזרה לחנוכייה</button>`);
  setTimeout(() => sfx.win(), 500);
  app.querySelector('.ghost').onclick = home;
  app.querySelector('.cta').onclick = async (e) => {
    const strip = (s) => s.replace(/<[^>]+>/g, '');
    const text = `סיימתי את יום ${d.n} באנגלית. ${first} מתוך ${total} נכונות בניסיון הראשון. מה למדתי: ${strip(d.learned)}${state.exam && lastDay ? ' ' + strip(examLine()) : ''}`;
    try { if (navigator.share) await navigator.share({ text }); else { await navigator.clipboard.writeText(text); e.target.textContent = 'הועתק, אפשר להדביק בהודעה'; } } catch (err) {}
  };
}

// ---------- parents ----------
function parents() {
  const rules = Object.entries(state.rules).map(([k, v]) => ({ k, n: v.r + v.w, p: Math.round((v.r / (v.r + v.w)) * 100) })).filter((x) => x.n >= 5 && RULE_NAMES[x.k]).sort((a, b) => a.p - b.p);
  const weak = rules[0];
  screen('parents', `
    <button class="back" aria-label="חזרה"></button>
    <h1>להורים</h1>
    <p class="how">מה קרני תרגלה, ואיפה כדאי לחזק.</p>
    ${state.exam ? `<section class="rule"><h2>המבחן המסכם</h2><p>${examLine()}</p></section>` : ''}
    <section class="rule">
      <h2>ימים</h2>
      <table>${DAYS.map((d) => {
        const ss = d.stations.filter((s) => state.st[s.id]?.done);
        if (!ss.length) return `<tr class="off"><td>יום ${d.n}</td><td>עוד לא התחיל</td><td></td></tr>`;
        const f = ss.reduce((a, s) => a + state.st[s.id].first, 0), t = ss.reduce((a, s) => a + state.st[s.id].total, 0);
        return `<tr><td>יום ${d.n}</td><td>${ss.length} מתוך ${d.stations.length} תחנות · ${Math.round((f / t) * 100)}% בניסיון ראשון</td><td>${Math.round((state.time[d.n] || 0) / 60000)} דק׳</td></tr>`;
      }).join('')}</table>
    </section>
    <section class="rule">
      <h2>לפי כלל, מהחלש לחזק</h2>
      ${rules.length ? rules.map((x) => `<div class="meter"><span>${RULE_NAMES[x.k]}</span><b>${x.p}%</b><i><u style="width:${x.p}%" class="${x.p < 70 ? 'low' : x.p < 85 ? 'mid' : ''}"></u></i></div>`).join('') : '<p>עוד אין מספיק תשובות.</p>'}
      ${weak && weak.p < 85 ? `<p class="tip">הכי כדאי לחזק עכשיו: <b>${RULE_NAMES[weak.k]}</b></p>` : ''}
    </section>
    <button class="ghost reset">איפוס כל ההתקדמות</button>`);
  app.querySelector('.back').onclick = home;
  app.querySelector('.reset').onclick = () => { if (confirm('למחוק את כל ההתקדמות של קרני ולהתחיל מחדש?')) { localStorage.removeItem(KEY); location.reload(); } };
}

home();
