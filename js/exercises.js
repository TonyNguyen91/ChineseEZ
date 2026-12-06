/* Trình phát bài học & các dạng bài tập */
window.LessonPlayer = (function () {
  const $ = (sel, root = document) => root.querySelector(sel);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const shuffle = arr => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const sample = (arr, n) => shuffle(arr).slice(0, n);

  /* Kho từ của toàn khóa để lấy đáp án gây nhiễu */
  function allWords() {
    const out = [];
    window.COURSE.chapters.forEach(c => c.lessons.forEach(l => l.words.forEach(w => out.push(w))));
    return out;
  }

  function distractors(word, n, key) {
    // Loại cả từ trùng chữ Hán (cùng chữ ở bài Pinyin và bài HSK) để không có 2 đáp án đúng
    const own = new Set([word[key]]);
    const ownH = new Set([word.h]);
    const pool = shuffle(allWords()).filter(w => {
      if (own.has(w[key]) || ownH.has(w.h)) return false;
      own.add(w[key]);
      ownH.add(w.h);
      return true;
    });
    return pool.slice(0, n);
  }

  /* ---------- Xây chuỗi bước của một bài ---------- */
  function buildSteps(lesson) {
    const steps = [{ type: 'intro' }];
    const words = lesson.words;
    const quizTypes = lesson.type === 'pinyin'
      ? ['tone', 'listen_meaning', 'hanzi_meaning', 'tone']
      : ['listen_meaning', 'hanzi_meaning', 'meaning_hanzi', 'listen_hanzi'];

    for (let i = 0; i < words.length; i += 3) {
      const group = words.slice(i, i + 3);
      group.forEach(w => steps.push({ type: 'learn', word: w }));
      group.forEach((w, k) => steps.push({ type: quizTypes[(i + k) % quizTypes.length], word: w, graded: true }));
    }
    // Ghép cặp: mỗi nhóm 4 từ
    const mixed = shuffle(words);
    for (let i = 0; i + 3 < mixed.length; i += 4) {
      steps.push({ type: 'match', words: mixed.slice(i, i + 4), graded: true });
    }
    (lesson.sentences || []).forEach(s => steps.push({ type: 'order', sentence: s, graded: true }));
    // Ôn nhanh cuối bài
    sample(words, Math.min(3, words.length)).forEach((w, k) => {
      steps.push({ type: ['meaning_hanzi', 'listen_meaning', 'hanzi_meaning'][k % 3], word: w, graded: true });
    });
    return steps;
  }

  /* ---------- Trạng thái phiên học ---------- */
  let S = null;

  function start(lesson, handlers) {
    S = {
      lesson,
      steps: buildSteps(lesson),
      idx: 0,
      graded: 0,
      correct: 0,
      wrong: new Set(),
      retried: new Set(),
      handlers
    };
    document.body.classList.add('in-lesson');
    renderShell();
    showStep();
  }

  function quit() {
    if (!S) return;
    if (!confirm('Thoát bài học? Kết quả bài này sẽ không được lưu.')) return;
    end();
    S.handlers.onQuit();
  }

  function end() {
    if (window.speechSynthesis) speechSynthesis.cancel();
    document.body.classList.remove('in-lesson');
  }

  function renderShell() {
    const scr = $('#screen');
    scr.innerHTML = `
      <div class="lesson">
        <header class="lesson-top">
          <button class="icon-btn" id="lsQuit" aria-label="Thoát">✕</button>
          <div class="progress"><div class="progress-fill" id="lsBar"></div></div>
        </header>
        <section class="lesson-body" id="lsBody"></section>
        <footer class="lesson-foot" id="lsFoot"></footer>
      </div>`;
    $('#lsQuit').onclick = quit;
  }

  function updateBar() {
    const pct = Math.round((S.idx / S.steps.length) * 100);
    $('#lsBar').style.width = pct + '%';
  }

  function showStep() {
    updateBar();
    if (S.idx >= S.steps.length) return finish();
    const step = S.steps[S.idx];
    const body = $('#lsBody');
    const foot = $('#lsFoot');
    body.innerHTML = '';
    foot.innerHTML = '';
    foot.className = 'lesson-foot';
    body.classList.remove('locked');
    body.scrollTop = 0;
    RENDER[step.type](step, body, foot);
  }

  function next() {
    S.idx += 1;
    showStep();
  }

  /* Nút "Kiểm tra" chung cho các bài chọn đáp án */
  function checkButton(foot, getAnswer, step, correctText) {
    foot.innerHTML = '<button class="btn primary block" id="lsCheck" disabled>Kiểm tra</button>';
    const btn = $('#lsCheck');
    btn.onclick = () => {
      const ok = getAnswer();
      grade(step, ok, correctText);
    };
    return btn;
  }

  function grade(step, ok, correctText, opts = {}) {
    const foot = $('#lsFoot');
    if (step.graded && !S.retried.has(step)) S.graded += 1;
    if (ok) {
      if (step.graded && !S.retried.has(step)) S.correct += 1;
      SFX.correct();
    } else {
      SFX.wrong();
      wordsOf(step).forEach(w => S.wrong.add(w.h));
      // Hỏi lại một lần ở cuối bài
      if (!S.retried.has(step) && !opts.noRetry) {
        const again = Object.assign({}, step);
        S.retried.add(again);
        S.steps.push(again);
      }
    }
    foot.className = 'lesson-foot ' + (ok ? 'ok' : 'bad');
    foot.innerHTML = `
      <div class="feedback">
        <div class="fb-avatar">${Characters.panda(ok ? 'happy' : 'sad', 56)}</div>
        <div class="fb-text">
          <strong>${ok ? Characters.cheer() : Characters.encourage()}</strong>
          ${!ok && correctText ? `<div class="fb-answer">Đáp án: ${correctText}</div>` : ''}
        </div>
      </div>
      <button class="btn ${ok ? 'success' : 'danger'} block" id="lsNext">Tiếp tục</button>`;
    $('#lsNext').onclick = next;
    $('#lsBody').classList.add('locked');
    if (opts.speak) TTS.speak(opts.speak);
  }

  function wordsOf(step) {
    if (step.word) return [step.word];
    if (step.words) return step.words;
    return [];
  }

  function speakerBtns(text) {
    return `<div class="speakers">
      <button class="speaker" data-say="${esc(text)}" aria-label="Nghe">🔊</button>
      <button class="speaker slow" data-slow="${esc(text)}" aria-label="Nghe chậm">🐢</button>
    </div>`;
  }

  function bindSpeakers(root) {
    root.querySelectorAll('[data-say]').forEach(b => b.onclick = () => TTS.speak(b.dataset.say));
    root.querySelectorAll('[data-slow]').forEach(b => b.onclick = () => TTS.slow(b.dataset.slow));
  }

  /* Bài trắc nghiệm 4 lựa chọn */
  function choiceQuiz({ step, body, foot, prompt, options, isCorrect, label, correctText, speakAfter }) {
    body.classList.remove('locked');
    body.innerHTML = `
      <div class="q-title">${prompt.title}</div>
      <div class="q-prompt">${prompt.html}</div>
      <div class="options">${options.map((o, i) => `<button class="option ${o.cls || ''}" data-i="${i}">${label(o)}</button>`).join('')}</div>`;
    bindSpeakers(body);
    let chosen = null;
    const btn = checkButton(foot, () => isCorrect(options[chosen]), step, correctText);
    body.querySelectorAll('.option').forEach(el => {
      el.onclick = () => {
        if (body.classList.contains('locked')) return;
        body.querySelectorAll('.option').forEach(x => x.classList.remove('selected'));
        el.classList.add('selected');
        chosen = +el.dataset.i;
        btn.disabled = false;
        const o = options[chosen];
        if (o.say) TTS.speak(o.say);
      };
    });
    const origClick = btn.onclick;
    btn.onclick = () => {
      body.querySelectorAll('.option').forEach((el, i) => {
        if (isCorrect(options[i])) el.classList.add('right');
        else if (i === chosen) el.classList.add('wrong');
      });
      origClick();
      if (speakAfter) TTS.speak(speakAfter);
    };
  }

  /* ---------- Các dạng màn hình ---------- */
  const RENDER = {
    intro(step, body, foot) {
      const l = S.lesson;
      body.innerHTML = `
        <div class="intro">
          ${Characters.panda('talk', 120)}
          <div class="bubble">
            <div class="bubble-title">${esc(l.title)}</div>
            <p>${esc(l.intro || '')}</p>
            <p class="muted">${l.words.length} từ mới${l.sentences ? ` · ${l.sentences.length} câu` : ''}</p>
          </div>
        </div>`;
      foot.innerHTML = '<button class="btn primary block" id="lsGo">Bắt đầu</button>';
      $('#lsGo').onclick = next;
    },

    learn(step, body, foot) {
      const w = step.word;
      const isPy = S.lesson.type === 'pinyin';
      const t = Pinyin.tone(w.p.split(' ')[0]);
      body.innerHTML = `
        <div class="q-title">Từ mới</div>
        <div class="card learn-card">
          <div class="hz big">${esc(w.h)}</div>
          <div class="py">${esc(w.p)}</div>
          ${isPy ? `<div class="tone-tag t${t}">${Pinyin.TONE_NAMES[t]}</div>` : ''}
          <div class="vi">${esc(w.v)}</div>
          ${speakerBtns(w.say || w.h)}
        </div>
        ${w.ex ? `
        <div class="card example">
          <div class="ex-label">Ví dụ</div>
          <div class="hz">${esc(w.ex.h)}</div>
          <div class="py small">${esc(w.ex.p)}</div>
          <div class="vi small">${esc(w.ex.v)}</div>
          <button class="speaker sm" data-say="${esc(w.ex.h)}">🔊</button>
        </div>` : ''}`;
      bindSpeakers(body);
      TTS.speak(w.say || w.h);
      foot.innerHTML = '<button class="btn primary block" id="lsNext">Tiếp tục</button>';
      $('#lsNext').onclick = next;
    },

    listen_meaning(step, body, foot) {
      const w = step.word;
      const opts = shuffle([w, ...distractors(w, 3, 'v')]);
      choiceQuiz({
        step, body, foot,
        prompt: { title: 'Nghe và chọn nghĩa đúng', html: `<button class="speaker huge" data-say="${esc(w.h)}">🔊</button><button class="speaker slow" data-slow="${esc(w.h)}">🐢</button>` },
        options: opts,
        label: o => esc(o.v),
        isCorrect: o => o.h === w.h,
        correctText: `${esc(w.h)} (${esc(w.p)}) — ${esc(w.v)}`
      });
      setTimeout(() => TTS.speak(w.h), 250);
    },

    listen_hanzi(step, body, foot) {
      const w = step.word;
      const opts = shuffle([w, ...distractors(w, 3, 'h')]);
      choiceQuiz({
        step, body, foot,
        prompt: { title: 'Nghe và chọn chữ đúng', html: `<button class="speaker huge" data-say="${esc(w.h)}">🔊</button><button class="speaker slow" data-slow="${esc(w.h)}">🐢</button>` },
        options: opts,
        label: o => `<span class="hz">${esc(o.h)}</span>`,
        isCorrect: o => o.h === w.h,
        correctText: `${esc(w.h)} (${esc(w.p)}) — ${esc(w.v)}`
      });
      setTimeout(() => TTS.speak(w.h), 250);
    },

    hanzi_meaning(step, body, foot) {
      const w = step.word;
      const opts = shuffle([w, ...distractors(w, 3, 'v')]);
      choiceQuiz({
        step, body, foot,
        prompt: { title: 'Chữ này nghĩa là gì?', html: `<div class="hz big">${esc(w.h)}</div><button class="speaker sm" data-say="${esc(w.h)}">🔊</button>` },
        options: opts,
        label: o => esc(o.v),
        isCorrect: o => o.h === w.h,
        correctText: `${esc(w.h)} (${esc(w.p)}) — ${esc(w.v)}`,
        speakAfter: w.h
      });
    },

    meaning_hanzi(step, body, foot) {
      const w = step.word;
      const opts = shuffle([w, ...distractors(w, 3, 'h')]).map(o => Object.assign({ say: o.h }, o));
      choiceQuiz({
        step, body, foot,
        prompt: { title: 'Chọn chữ Hán đúng', html: `<div class="vi big">“${esc(w.v)}”</div>` },
        options: opts,
        label: o => `<span class="hz">${esc(o.h)}</span><span class="py small">${esc(o.p)}</span>`,
        isCorrect: o => o.h === w.h,
        correctText: `${esc(w.h)} (${esc(w.p)})`
      });
    },

    tone(step, body, foot) {
      const w = step.word;
      const syl = w.p;
      const tones = [1, 2, 3, 4].map(t => ({ p: Pinyin.withTone(syl, t), t }));
      if (Pinyin.tone(syl) === 5) tones[3] = { p: Pinyin.strip(syl), t: 5 };
      choiceQuiz({
        step, body, foot,
        prompt: { title: 'Nghe và chọn thanh điệu đúng', html: `<button class="speaker huge" data-say="${esc(w.h)}">🔊</button><button class="speaker slow" data-slow="${esc(w.h)}">🐢</button>` },
        options: tones.map(o => Object.assign(o, { cls: 'tone-opt t' + o.t })),
        label: o => `<span class="py big">${esc(o.p)}</span><span class="small">${Pinyin.TONE_NAMES[o.t]}</span>`,
        isCorrect: o => o.p === syl,
        correctText: `${esc(syl)} — ${esc(w.h)} (${esc(w.v)})`
      });
      setTimeout(() => TTS.speak(w.h), 250);
    },

    match(step, body, foot) {
      body.classList.remove('locked');
      const left = shuffle(step.words);
      const right = shuffle(step.words);
      body.innerHTML = `
        <div class="q-title">Ghép chữ Hán với nghĩa</div>
        <div class="match">
          <div class="col">${left.map(w => `<button class="tile hz" data-h="${esc(w.h)}" data-side="L">${esc(w.h)}</button>`).join('')}</div>
          <div class="col">${right.map(w => `<button class="tile" data-h="${esc(w.h)}" data-side="R">${esc(w.v)}</button>`).join('')}</div>
        </div>`;
      let sel = { L: null, R: null };
      let mistakes = 0;
      let done = 0;
      body.querySelectorAll('.tile').forEach(t => {
        t.onclick = () => {
          if (t.classList.contains('done')) return;
          const side = t.dataset.side;
          if (side === 'L') TTS.speak(t.dataset.h);
          if (sel[side]) sel[side].classList.remove('selected');
          sel[side] = t;
          t.classList.add('selected');
          if (sel.L && sel.R) {
            const a = sel.L, b = sel.R;
            sel = { L: null, R: null };
            if (a.dataset.h === b.dataset.h) {
              [a, b].forEach(x => { x.classList.remove('selected'); x.classList.add('done'); });
              SFX.correct();
              done += 1;
              if (done === step.words.length) {
                setTimeout(() => grade(step, mistakes === 0, mistakes ? `Bạn ghép sai ${mistakes} lần` : '', { noRetry: true }), 350);
              }
            } else {
              mistakes += 1;
              SFX.wrong();
              S.wrong.add(a.dataset.h);
              [a, b].forEach(x => { x.classList.add('shake'); x.classList.remove('selected'); });
              setTimeout(() => [a, b].forEach(x => x.classList.remove('shake')), 450);
            }
          }
        };
      });
    },

    order(step, body, foot) {
      body.classList.remove('locked');
      const s = step.sentence;
      const tokens = shuffle(s.h.map((h, i) => ({ h, i })));
      body.innerHTML = `
        <div class="q-title">Sắp xếp thành câu đúng</div>
        <div class="vi big">“${esc(s.v)}”</div>
        <div class="answer-line" id="ordAns"></div>
        <div class="bank" id="ordBank">${tokens.map(t => `<button class="chip hz" data-i="${t.i}" data-h="${esc(t.h)}">${esc(t.h)}</button>`).join('')}</div>`;
      const ans = $('#ordAns');
      const bank = $('#ordBank');
      const btn = checkButton(foot, () => {
        const got = [...ans.children].map(c => c.dataset.h).join('');
        return got === s.h.join('');
      }, step, `${esc(s.h.join(''))}<br><span class="small">${esc(s.p)}</span>`);
      const refresh = () => { btn.disabled = ans.children.length !== s.h.length; };
      bank.querySelectorAll('.chip').forEach(c => {
        c.onclick = () => {
          if (body.classList.contains('locked')) return;
          TTS.speak(c.dataset.h);
          (c.parentElement === bank ? ans : bank).appendChild(c);
          refresh();
        };
      });
      const origClick = btn.onclick;
      btn.onclick = () => { origClick(); TTS.speak(s.h.join('')); };
    }
  };

  /* ---------- Kết thúc bài ---------- */
  function finish() {
    const pct = S.graded ? Math.round((S.correct / S.graded) * 100) : 100;
    const stars = pct >= 90 ? 3 : pct >= 70 ? 2 : 1;
    Store.finishLesson(S.lesson.id, stars, pct, S.lesson.words, S.wrong);
    SFX.done();
    const scr = $('#screen');
    const lesson = S.lesson;
    scr.innerHTML = `
      <div class="result">
        ${Characters.panda('happy', 140)}
        <h2>Hoàn thành bài học!</h2>
        <div class="stars">${[1, 2, 3].map(i => `<span class="${i <= stars ? 'on' : ''}">★</span>`).join('')}</div>
        <div class="stats">
          <div><b>${pct}%</b><span>Chính xác</span></div>
          <div><b>${lesson.words.length}</b><span>Từ mới</span></div>
          <div><b>+${10 + stars * 5}</b><span>XP</span></div>
        </div>
        ${S.wrong.size ? `<p class="muted">Từ cần ôn thêm: <span class="hz">${[...S.wrong].map(esc).join('、')}</span></p>` : ''}
        <button class="btn primary block" id="rsNext">Tiếp tục</button>
        <button class="btn ghost block" id="rsAgain">Học lại</button>
      </div>`;
    end();
    const handlers = S.handlers;
    $('#rsNext').onclick = () => handlers.onDone();
    $('#rsAgain').onclick = () => start(lesson, handlers);
  }

  return { start, distractors, shuffle };
})();
