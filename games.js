// Game types. Each game gets (root, item, done, ctx) and calls done(ok) exactly once.
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const norm = (s) => s.toLowerCase().replace(/[‘’`׳]/g, "'").replace(/[.!?,]/g, '').replace(/\s+/g, ' ').trim();
const lock = (root) => { if (root.dataset.locked) return true; root.dataset.locked = 1; return false; };
const optsHTML = (opts, cls = '') => `<div class="opts ${cls}" dir="ltr">${opts.map((o) => `<button class="opt" data-o="${o.replace(/"/g, '&quot;')}">${o}</button>`).join('')}</div>`;

const GAMES = {
  // Tennis rally: pick the right form.
  choice(root, it, done, ctx) {
    const long = it.opts.some((o) => o.length > 9);
    root.innerHTML = `
      <div class="court ${ctx.side ? 'far' : ''}"><div class="net"></div><div class="ball"></div><div class="streak">רצף <b>${ctx.streak}</b></div></div>
      <p class="ask">איזו מילה מתאימה לקו הריק?</p>
      <p class="sent" dir="ltr">${it.pre} <span class="gap">&nbsp;</span> ${it.post}</p>
      ${optsHTML(shuffle(it.opts), 'two' + (long ? ' long' : ''))}`;
    root.querySelectorAll('.opt').forEach((b) => b.onclick = () => {
      if (lock(root)) return;
      const ok = b.dataset.o === it.ans, gap = root.querySelector('.gap'), court = root.querySelector('.court');
      gap.textContent = it.ans; gap.classList.add('filled'); b.classList.add(ok ? 'ok' : 'no');
      if (ok) { ctx.side = !ctx.side; ctx.streak++; court.classList.toggle('far'); root.querySelector('.streak b').textContent = ctx.streak; }
      else { ctx.streak = 0; court.classList.add('miss'); }
      done(ok);
    });
  },

  // Kitchen pot: sort into one of two pots.
  sort(root, it, done) {
    root.innerHTML = `
      <p class="ask">${it.ask || 'לאיזה סיר המילה הזאת נכנסת?'}</p>
      <div class="ingredient" dir="ltr">${it.label}</div>
      <div class="pots">${it.pots.map((p) => `<button class="potbtn" data-k="${p.k}"><span class="lid"></span><span class="potbody"><b dir="auto">${p.t}</b><small dir="auto">${p.s}</small></span></button>`).join('')}</div>`;
    root.querySelectorAll('.potbtn').forEach((b) => b.onclick = () => {
      if (lock(root)) return;
      const ok = it.ans === b.dataset.k;
      b.classList.add(ok ? 'ok' : 'no');
      if (ok) root.querySelector('.ingredient').classList.add(b.dataset.k === 'a' ? 'dropR' : 'dropL');
      done(ok);
    });
  },

  // Detective: find the wrong word, then fix it.
  find(root, it, done) {
    const last = it.words.length - 1;
    root.innerHTML = `
      <p class="ask">במשפט יש מילה אחת לא נכונה. ללחוץ עליה.</p>
      <p class="sent words" dir="ltr">${it.words.map((w, i) => `<button class="word" data-i="${i}">${w}${i === last ? '.' : ''}</button>`).join(' ')}</p>
      <div class="hint"></div><div class="fixzone"></div>`;
    const hint = root.querySelector('.hint');
    root.querySelectorAll('.word').forEach((b) => b.onclick = () => {
      if (root.dataset.found) return;
      if (+b.dataset.i !== it.target) { b.classList.add('fine'); b.disabled = true; hint.textContent = 'המילה הזאת בסדר. לחפש עוד.'; return; }
      root.dataset.found = 1; b.classList.add('caught'); hint.textContent = 'נמצאה. מה צריך להיות במקומה?';
      root.querySelector('.ask').textContent = 'עכשיו לבחור את המילה הנכונה שצריכה להיות שם.';
      root.querySelector('.fixzone').innerHTML = optsHTML(shuffle(it.opts), 'two');
      root.querySelectorAll('.opt').forEach((o) => o.onclick = () => {
        if (lock(root)) return;
        const ok = o.dataset.o === it.ans;
        o.classList.add(ok ? 'ok' : 'no');
        b.textContent = it.ans + (it.target === last ? '.' : ''); b.classList.remove('caught'); b.classList.add('fixed');
        done(ok);
      });
    });
  },

  // Sentence builder: tap tiles into order, one tile is extra.
  build(root, it, done) {
    const tiles = shuffle([...it.words, ...(it.extra || [])].map((w, i) => ({ w, i })));
    const placed = [];
    root.innerHTML = `
      <p class="ask">${it.he ? 'לבנות את המשפט הזה באנגלית. מילה אחת מיותרת.' : 'לסדר את המילים למשפט נכון. מילה אחת מיותרת.'}</p>
      ${it.he ? `<p class="he">${it.he}</p>` : ''}
      <div class="line" dir="ltr"></div>
      <div class="bank" dir="ltr">${tiles.map((t) => `<button class="tile" data-i="${t.i}">${t.w}</button>`).join('')}</div>
      <button class="cta check" disabled>לבדוק</button>`;
    const line = root.querySelector('.line'), check = root.querySelector('.check');
    const draw = () => {
      line.innerHTML = placed.map((t) => `<button class="tile on" data-i="${t.i}">${t.w}</button>`).join('');
      root.querySelectorAll('.bank .tile').forEach((b) => b.classList.toggle('used', placed.some((t) => t.i === +b.dataset.i)));
      check.disabled = placed.length < it.words.length;
      line.querySelectorAll('.tile').forEach((b) => b.onclick = () => { if (root.dataset.locked) return; placed.splice(placed.findIndex((t) => t.i === +b.dataset.i), 1); draw(); });
    };
    root.querySelectorAll('.bank .tile').forEach((b) => b.onclick = () => {
      if (root.dataset.locked || b.classList.contains('used')) return;
      placed.push(tiles.find((t) => t.i === +b.dataset.i)); draw();
    });
    check.onclick = () => {
      if (lock(root)) return;
      const ok = placed.map((t) => t.w).join(' ') === it.words.join(' ');
      line.classList.add(ok ? 'ok' : 'no'); done(ok);
    };
    draw();
  },

  // Type the answer: a verb form, a dictated word.
  type(root, it, done) {
    root.classList.add('typing');
    root.innerHTML = `
      ${it.say ? `<p class="ask">ללחוץ על הרמקול, להקשיב, ולכתוב את המילה באנגלית.</p><button class="speaker" aria-label="להשמיע"></button>${it.he ? `<p class="he small">בעברית: ${it.he}</p>` : ''}`
        : `<p class="ask">${it.hint.startsWith('not') ? 'לכתוב את הפועל שבסוגריים בשלילה: don\'t או doesn\'t, ואחריו הפועל.' : 'לכתוב את הפועל שבסוגריים בצורה שמתאימה למשפט.'}</p><p class="sent small" dir="ltr">${it.pre} <span class="gap">&nbsp;</span> <i class="paren">(${it.hint})</i> ${it.post}</p>`}
      <form class="typeform" dir="ltr">
        <input class="field" type="text" inputmode="text" autocapitalize="none" autocorrect="off" autocomplete="off" spellcheck="false" enterkeyhint="done" placeholder="…">
        <button class="cta check" type="submit" dir="rtl">לבדוק</button>
      </form>`;
    const input = root.querySelector('.field');
    const sp = root.querySelector('.speaker');
    if (sp) { sp.onclick = () => { speak(it.say); input.focus(); }; setTimeout(() => speak(it.say), 250); }
    setTimeout(() => input.focus(), 60);
    root.querySelector('form').onsubmit = (e) => {
      e.preventDefault();
      if (!norm(input.value) || lock(root)) return;
      const ok = it.ans.map(norm).includes(norm(input.value));
      input.classList.add(ok ? 'ok' : 'no'); input.blur();
      const gap = root.querySelector('.gap'); if (gap) { gap.textContent = it.ans[0]; gap.classList.add('filled'); }
      done(ok);
    };
  },

  // Listen and choose.
  hear(root, it, done) {
    root.innerHTML = `
      <p class="ask">ללחוץ על הרמקול ולהקשיב למשפט. אפשר לשמוע שוב ושוב.</p>
      <button class="speaker big" aria-label="להשמיע"></button>
      <p class="he small">${it.q}</p>
      ${optsHTML(shuffle(it.opts), 'list' + (it.he ? ' heb' : ''))}`;
    root.querySelector('.speaker').onclick = () => speak(it.say);
    setTimeout(() => speak(it.say), 250);
    root.querySelectorAll('.opt').forEach((b) => b.onclick = () => {
      if (lock(root)) return;
      const ok = b.dataset.o === it.ans; b.classList.add(ok ? 'ok' : 'no');
      if (!ok) root.querySelectorAll('.opt').forEach((o) => o.dataset.o === it.ans && o.classList.add('ok'));
      done(ok);
    });
  },

  // Read a short text and answer.
  read(root, it, done) {
    root.innerHTML = `
      <p class="ask">לקרוא את הסיפור ולענות על השאלה שמתחתיו.</p>
      <article class="text" dir="ltr"><h3>${it.title}</h3>${it.text.split('\n').map((p) => `<p>${p}</p>`).join('')}</article>
      <p class="q" dir="ltr">${it.q}</p>
      ${optsHTML(shuffle(it.opts), 'list')}`;
    root.querySelectorAll('.opt').forEach((b) => b.onclick = () => {
      if (lock(root)) return;
      const ok = b.dataset.o === it.ans; b.classList.add(ok ? 'ok' : 'no');
      if (!ok) root.querySelectorAll('.opt').forEach((o) => o.dataset.o === it.ans && o.classList.add('ok'));
      done(ok);
    });
  },
};

// Step-by-step Hebrew instructions per game: shown on the station intro and behind the help button.
const HELP = {
  choice: { title: 'איך משחקים בראלי', steps: ['קוראים את המשפט באנגלית. במקום אחת המילים יש קו ריק.', 'למטה יש שתי מילים. לוחצים על המילה שמתאימה לקו הריק.', 'תשובה נכונה מעבירה את הכדור לצד השני, והרצף גדל.', 'אם טעית, יופיע הסבר קצר בעברית, והשאלה תחזור עוד מעט כדי לנסות שוב.'] },
  sort: { title: 'איך משחקים בסיר', steps: ['באמצע המסך מופיעה מילה או שם באנגלית.', 'למטה יש שני סירים. על כל סיר כתוב מה נכנס אליו.', 'לוחצים על הסיר שהמילה שייכת אליו.', 'אם טעית, יופיע הסבר קצר בעברית, והמילה תחזור עוד מעט.'] },
  find: { title: 'איך משחקים בבלשית', steps: ['מופיע משפט באנגלית. מילה אחת בו כתובה לא נכון.', 'קוראים את המשפט ולוחצים על המילה הלא נכונה.', 'אחרי שמצאת אותה, מופיעות למטה שתי מילים. בוחרים את המילה הנכונה שצריכה להיות במקומה.', 'רמז: כמעט תמיד הטעות נמצאת בפועל, המילה שאומרת מה עושים.'] },
  build: { title: 'איך בונים משפט', steps: ['למעלה כתוב משפט בעברית. צריך לבנות אותו באנגלית.', 'למטה יש מילים באנגלית, מבולגנות. לוחצים עליהן לפי הסדר, והן עולות לשורה.', 'מילה אחת מיותרת. היא דומה למילה אחרת, אבל לא נכונה למשפט הזה.', 'התחרטת? לוחצים על מילה בשורה למעלה, והיא חוזרת למטה.', 'כשהמשפט מוכן, לוחצים על "לבדוק".'] },
  type: { title: 'איך כותבים את הפועל', steps: ['מופיע משפט באנגלית עם קו ריק. אחריו, בסוגריים, כתוב פועל. למשל (like).', 'צריך לכתוב במקלדת את הפועל בצורה שמתאימה למשפט: like או likes.', 'אם בסוגריים כתוב not, כותבים don\'t או doesn\'t ואחריו את הפועל. למשל: doesn\'t like.', 'כותבים רק את מה שחסר בקו, לא את כל המשפט.', 'בסוף לוחצים על "לבדוק".'] },
  dictation: { title: 'איך עושים הכתבה', steps: ['לוחצים על הרמקול האדום ושומעים מילה באנגלית.', 'מתחת לרמקול כתוב מה המילה אומרת בעברית.', 'כותבים את המילה באנגלית, אות אחרי אות.', 'אפשר ללחוץ על הרמקול שוב ושוב.', 'בסוף לוחצים על "לבדוק".'] },
  hear: { title: 'איך משחקים באוזניות', steps: ['לוחצים על הרמקול האדום הגדול ושומעים משפט באנגלית.', 'המשפט לא כתוב על המסך. צריך להבין אותו רק מהשמיעה.', 'אפשר ללחוץ על הרמקול שוב ושוב, כמה שצריך.', 'מתחת לרמקול יש שאלה בעברית על מה ששמעת. בוחרים את התשובה הנכונה.', 'אין קול? לבדוק שהטלפון לא על שקט ושהווליום פתוח.'] },
  read: { title: 'איך עונים על סיפור', steps: ['למעלה יש סיפור קצר באנגלית. קוראים אותו לאט. אפשר לגלול בתוכו.', 'מתחת לסיפור יש שאלה באנגלית.', 'חוזרים לסיפור ומחפשים את המשפט שעונה על השאלה.', 'בוחרים את התשובה הנכונה מהרשימה.', 'יש שש שאלות על אותו סיפור.'] },
  mix: { title: 'איך עובד החימום', steps: ['עשר שאלות קצרות מהימים הקודמים.', 'קודם מופיעות השאלות שהיו קשות לך, כדי לנסות אותן שוב.', 'השאלות הן מכמה סוגים. בכל מסך כתוב למעלה מה עושים.', 'לא בטוחה? הכפתור "עזרה" למעלה מסביר כל משחק.'] },
};
const helpKey = (it) => (it.g === 'type' && it.say ? 'dictation' : it.g);
const helpHTML = (k) => `<h2>${HELP[k].title}</h2><ol class="steps">${HELP[k].steps.map((x) => `<li>${x}</li>`).join('')}</ol>`;
