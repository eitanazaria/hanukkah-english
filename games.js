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
      <p class="ask">לאיזה סיר?</p>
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
      <p class="ask">איזו מילה לא נכונה?</p>
      <p class="sent words" dir="ltr">${it.words.map((w, i) => `<button class="word" data-i="${i}">${w}${i === last ? '.' : ''}</button>`).join(' ')}</p>
      <div class="hint"></div><div class="fixzone"></div>`;
    const hint = root.querySelector('.hint');
    root.querySelectorAll('.word').forEach((b) => b.onclick = () => {
      if (root.dataset.found) return;
      if (+b.dataset.i !== it.target) { b.classList.add('fine'); b.disabled = true; hint.textContent = 'המילה הזאת בסדר. לחפש עוד.'; return; }
      root.dataset.found = 1; b.classList.add('caught'); hint.textContent = 'נמצאה. מה צריך להיות במקומה?';
      root.querySelector('.ask').textContent = 'ומה התיקון?';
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
      ${it.he ? `<p class="he">${it.he}</p>` : '<p class="ask">לסדר את המילים למשפט</p>'}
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
      ${it.say ? `<button class="speaker" aria-label="להשמיע"></button>${it.he ? `<p class="ask">${it.he}</p>` : ''}`
        : `<p class="sent small" dir="ltr">${it.pre} <span class="gap">&nbsp;</span> <i class="paren">(${it.hint})</i> ${it.post}</p>`}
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
      <button class="speaker big" aria-label="להשמיע"></button>
      <p class="ask">${it.q}</p>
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
