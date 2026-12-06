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

  /* ---------- Xây chuỗi bước cho từng phần của bài ---------- */
  function quizFor(lesson, w, k) {
    const types = lesson.type === 'pinyin'
      ? ['tone', 'listen_meaning', 'hanzi_meaning', 'tone']
      : ['listen_meaning', 'hanzi_meaning', 'meaning_hanzi', 'listen_hanzi'];
    return { type: types[k % types.length], word: w, graded: true };
  }

  function buildPartSteps(lesson, part) {
    const ex = CourseUtil.extra(lesson.id);
    const steps = [{ type: 'intro' }];
    const words = part.words;

    if (part.kind === 'vocab') {
      for (let i = 0; i < words.length; i += 3) {
        const group = words.slice(i, i + 3);
        group.forEach(w => steps.push({ type: 'learn', word: w }));
        group.forEach((w, k) => steps.push(quizFor(lesson, w, i + k)));
      }
      const mixed = shuffle(words);
      for (let i = 0; i + 3 < mixed.length; i += 4) steps.push({ type: 'match', words: mixed.slice(i, i + 4), graded: true });
      // Câu sắp xếp ở Từ vựng 2 (khi đã đủ từ)
      if (part.id === 'v2') (lesson.sentences || []).forEach(s => steps.push({ type: 'order', sentence: s, graded: true }));
    }

    if (part.kind === 'grammar') {
      steps.push({ type: 'grammar', grammar: ex.grammar });
      shuffle(ex.grammar.examples).forEach(s => steps.push({ type: 'order', sentence: s, graded: true }));
      ex.grammar.examples.slice(0, 2).forEach(s => steps.push({ type: 'sentence_meaning', sentence: s, pool: ex.grammar.examples.concat(lesson.sentences || []), graded: true }));
    }

    if (part.kind === 'dialogue') {
      steps.push({ type: 'dialogue', lines: ex.dialogue });
      sample(ex.dialogue.filter(l => l.h.length > 3), 3).forEach(l => steps.push({ type: 'line_meaning', line: l, lines: ex.dialogue, graded: true }));
    }

    if (part.kind === 'test') {
      sample(words, Math.min(8, words.length)).forEach((w, k) => steps.push(quizFor(lesson, w, k + 1)));
      if (words.length >= 4) steps.push({ type: 'match', words: sample(words, 4), graded: true });
      sample(lesson.sentences || [], 2).forEach(s => steps.push({ type: 'order', sentence: s, graded: true }));
      if (ex.dialogue) sample(ex.dialogue.filter(l => l.h.length > 3), 1).forEach(l => steps.push({ type: 'line_meaning', line: l, lines: ex.dialogue, graded: true }));
    }
    return steps;
  }

  /* ---------- Trạng thái phiên học ---------- */
  let S = null;

  function start(lesson, part, handlers) {
    S = {
      lesson,
      part,
      startedAt: Date.now(),
      steps: buildPartSteps(lesson, part),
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
    if (!confirm('Thoát? Kết quả phần này sẽ không được lưu.')) return;
    end();
    S.handlers.onQuit();
  }

  function end() {
    if (window.speechSynthesis) speechSynthesis.cancel();
    if (S && S.startedAt) { Store.addStudy(Math.round((Date.now() - S.startedAt) / 1000)); S.startedAt = 0; }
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
        <div class="fb-avatar">${Characters.panda(ok ? (S.correct > 0 && S.correct % 4 === 0 ? 'praise' : 'happy') : 'encourage', 56)}</div>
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
      const pt = S.part;
      const info = {
        vocab: `${pt.words.length} từ mới`,
        grammar: 'Thầy Bảo Bảo giảng 1 điểm ngữ pháp',
        dialogue: 'Nghe hội thoại và trả lời câu hỏi',
        test: 'Tổng hợp kiến thức cả bài'
      }[pt.kind] || '';
      body.innerHTML = `
        <div class="intro">
          ${Characters.panda('talk', 120)}
          <div class="bubble">
            <div class="bubble-sup">${esc(l.title)}</div>
            <div class="bubble-title">${esc(pt.title)}</div>
            <p>${esc(pt.kind === 'vocab' && pt.id === 'v1' ? (l.intro || '') : pt.sub)}</p>
            <p class="muted">${info}</p>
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
          ${[...w.h].some(c => c >= '\u4e00' && c <= '\u9fff') ? '<button class="pill write-btn" id="lsWrite">✍️ Tập viết</button>' : ''}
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
      const wb = $('#lsWrite');
      if (wb) wb.onclick = () => Writer.open(w, {});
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

    grammar(step, body, foot) {
      const g = step.grammar;
      body.innerHTML = `
        <div class="q-title">Ngữ pháp</div>
        <div class="teacher">
          ${Characters.panda('talk', 64)}
          <div class="bubble"><p>${esc(g.explain)}</p></div>
        </div>
        <div class="card formula">
          <div class="ex-label">Công thức</div>
          ${g.formula.split('\n').map(f => `<div class="formula-line hz">${esc(f)}</div>`).join('')}
        </div>
        <div class="ex-label" style="margin:16px 4px 8px">Ví dụ</div>
        ${g.examples.map(e => `
          <div class="card example">
            <div class="hz">${esc(e.h.join(''))}</div>
            <div class="py small">${esc(e.p)}</div>
            <div class="vi small">${esc(e.v)}</div>
            <button class="speaker sm" data-say="${esc(e.h.join(''))}">🔊</button>
          </div>`).join('')}`;
      bindSpeakers(body);
      foot.innerHTML = '<button class="btn primary block" id="lsNext">Luyện tập</button>';
      $('#lsNext').onclick = next;
    },

    dialogue(step, body, foot) {
      let showPy = true, showVi = true, playing = false;
      body.innerHTML = `
        <div class="q-title">Bài khóa</div>
        <div class="dl-tools">
          <button class="pill on" id="dlPy">Pinyin</button>
          <button class="pill on" id="dlVi">Dịch</button>
          <button class="pill play" id="dlPlay">▶ Nghe cả bài</button>
        </div>
        <div class="dialogue">
          ${step.lines.map((l, i) => {
            const sp = SPEAKERS[l.s] || SPEAKERS.li;
            return `
            <div class="line ${sp.side}" data-i="${i}">
              <div class="line-ava">${Characters.avatar(l.s, 40)}<span>${esc(sp.name)}</span></div>
              <button class="line-bubble" data-i="${i}">
                <div class="py small">${esc(l.p)}</div>
                <div class="hz">${esc(l.h)}</div>
                <div class="vi small">${esc(l.v)}</div>
              </button>
            </div>`;
          }).join('')}
        </div>`;
      const dl = body.querySelector('.dialogue');
      const say = async i => {
        dl.querySelectorAll('.line').forEach(x => x.classList.toggle('active', +x.dataset.i === i));
        await TTS.speak(step.lines[i].h);
      };
      body.querySelectorAll('.line-bubble').forEach(b => b.onclick = () => { playing = false; say(+b.dataset.i); });
      $('#dlPy').onclick = e => { showPy = !showPy; e.target.classList.toggle('on', showPy); dl.classList.toggle('no-py', !showPy); };
      $('#dlVi').onclick = e => { showVi = !showVi; e.target.classList.toggle('on', showVi); dl.classList.toggle('no-vi', !showVi); };
      $('#dlPlay').onclick = async () => {
        if (playing) { playing = false; return; }
        playing = true;
        for (let i = 0; i < step.lines.length && playing && document.body.contains(dl); i++) {
          await say(i);
          await new Promise(r => setTimeout(r, 350));
        }
        playing = false;
      };
      foot.innerHTML = '<button class="btn primary block" id="lsNext">Trả lời câu hỏi</button>';
      $('#lsNext').onclick = () => { playing = false; next(); };
    },

    line_meaning(step, body, foot) {
      const l = step.line;
      const sp = SPEAKERS[l.s] || SPEAKERS.li;
      const others = shuffle(step.lines.filter(x => x.v !== l.v)).slice(0, 3);
      const opts = shuffle([l, ...others]);
      choiceQuiz({
        step, body, foot,
        prompt: { title: `${sp.name} nói gì?`, html: `<div class="line-ava big">${Characters.avatar(l.s, 72)}</div><button class="speaker huge" data-say="${esc(l.h)}">🔊</button>` },
        options: opts.map(o => Object.assign({ cls: 'wide' }, o)),
        label: o => esc(o.v),
        isCorrect: o => o.v === l.v,
        correctText: `${esc(l.h)}<br><span class="small">${esc(l.v)}</span>`
      });
      setTimeout(() => TTS.speak(l.h), 250);
    },

    sentence_meaning(step, body, foot) {
      const s = step.sentence;
      const others = shuffle(step.pool.filter(x => x.v !== s.v)).slice(0, 3);
      const opts = shuffle([s, ...others]);
      choiceQuiz({
        step, body, foot,
        prompt: { title: 'Câu này nghĩa là gì?', html: `<div class="hz mid">${esc(s.h.join(''))}</div><button class="speaker sm" data-say="${esc(s.h.join(''))}">🔊</button>` },
        options: opts.map(o => Object.assign({ cls: 'wide' }, o)),
        label: o => esc(o.v),
        isCorrect: o => o.v === s.v,
        correctText: esc(s.v),
        speakAfter: s.h.join('')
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

  /* ---------- Kết thúc một phần ---------- */
  function finish() {
    const pct = S.graded ? Math.round((S.correct / S.graded) * 100) : 100;
    const lesson = S.lesson;
    const part = S.part;
    const res = Store.finishPart(lesson, part.id, pct, part.words, S.wrong);
    end();
    SFX.done();
    const rec = Store.lesson(lesson.id);
    const scr = $('#screen');
    scr.innerHTML = `
      <div class="result">
        ${pct >= 90 ? '<div class="confetti" aria-hidden="true">' + Array.from({ length: 18 }, (_, i) => `<i style="left:${(i * 37) % 100}%;animation-delay:${(i % 6) * .15}s;background:${['#FF9F1C', '#2ECC71', '#4FA8FF', '#FF5A5F', '#FFC83D'][i % 5]}"></i>`).join('') + '</div>' : ''}
        ${Characters.panda(pct >= 90 ? 'praise' : 'happy', 130)}
        <h2>${res.completedNow ? 'Hoàn thành bài học!' : 'Hoàn thành!'}</h2>
        <p class="muted">${esc(lesson.title)} · ${esc(part.title)}</p>
        ${res.completedNow ? `<div class="stars">${[1, 2, 3].map(i => `<span class="${i <= rec.stars ? 'on' : ''}">★</span>`).join('')}</div>` : ''}
        <div class="stats">
          <div><b>${pct}%</b><span>Chính xác</span></div>
          <div><b>${part.words.length || '—'}</b><span>Từ</span></div>
          <div><b>+${res.xp}</b><span>XP</span></div>
        </div>
        ${res.completedNow ? '<p class="unlock">🔓 Đã mở khóa bài tiếp theo</p>' : ''}
        ${S.wrong.size ? `<p class="muted">Từ cần ôn thêm: <span class="hz">${[...S.wrong].map(esc).join('、')}</span></p>` : ''}
        <button class="btn primary block" id="rsNext">Tiếp tục</button>
        <button class="btn ghost block" id="rsAgain">Làm lại</button>
      </div>`;
    const handlers = S.handlers;
    $('#rsNext').onclick = () => handlers.onDone();
    $('#rsAgain').onclick = () => start(lesson, part, handlers);
  }

  return { start, distractors, shuffle };
})();
