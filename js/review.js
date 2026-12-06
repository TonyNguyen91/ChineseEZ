/* Ôn tập thông minh: câu hỏi nhanh + flashcard tự đánh giá (SM-2 rút gọn) */
window.Review = (function () {
  const $ = (sel, root = document) => root.querySelector(sel);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const MAX_PER_SESSION = 20;
  let R = null;

  function start(words, onExit) {
    R = { startedAt: Date.now(), queue: words.slice(0, MAX_PER_SESSION), idx: 0, total: Math.min(words.length, MAX_PER_SESSION), stats: { 0: 0, 1: 0, 2: 0 }, onExit };
    document.body.classList.add('in-lesson');
    $('#screen').innerHTML = `
      <div class="lesson">
        <header class="lesson-top">
          <button class="icon-btn" id="rvQuit" aria-label="Thoát">✕</button>
          <div class="progress"><div class="progress-fill" id="rvBar"></div></div>
          <span class="counter" id="rvCount"></span>
        </header>
        <section class="lesson-body" id="rvBody"></section>
        <footer class="lesson-foot" id="rvFoot"></footer>
      </div>`;
    $('#rvQuit').onclick = () => {
      // Các từ đã chấm vẫn được lưu
      exit();
    };
    show();
  }

  function track() {
    if (R && R.startedAt) { Store.addStudy(Math.round((Date.now() - R.startedAt) / 1000)); R.startedAt = 0; }
  }

  function exit() {
    if (window.speechSynthesis) speechSynthesis.cancel();
    track();
    document.body.classList.remove('in-lesson');
    R.onExit();
  }

  function show() {
    $('#rvBar').style.width = Math.round(R.idx / R.total * 100) + '%';
    $('#rvCount').textContent = `${Math.min(R.idx + 1, R.total)}/${R.total}`;
    if (R.idx >= R.total) return finish();
    const w = R.queue[R.idx];
    const body = $('#rvBody');
    const foot = $('#rvFoot');
    foot.className = 'lesson-foot';
    body.classList.remove('locked');

    // Bước 1: câu hỏi nhanh (luân phiên: nhìn chữ / nghe)
    const listen = R.idx % 2 === 1;
    const opts = LessonPlayer.shuffle([w, ...LessonPlayer.distractors(w, 3, 'v')]);
    body.innerHTML = `
      <div class="q-title">${listen ? 'Nghe và chọn nghĩa' : 'Chữ này nghĩa là gì?'}</div>
      <div class="q-prompt">
        ${listen
          ? `<button class="speaker huge" id="rvSay">🔊</button>`
          : `<div class="hz big">${esc(w.h)}</div>`}
      </div>
      <div class="options">${opts.map((o, i) => `<button class="option" data-i="${i}">${esc(o.v)}</button>`).join('')}</div>`;
    if (listen) {
      $('#rvSay').onclick = () => TTS.speak(w.h);
      setTimeout(() => TTS.speak(w.h), 250);
    }
    foot.innerHTML = '<button class="btn ghost block" id="rvDunno">Tôi không nhớ</button>';
    $('#rvDunno').onclick = () => reveal(w, false);
    body.querySelectorAll('.option').forEach(el => {
      el.onclick = () => {
        if (body.classList.contains('locked')) return;
        body.classList.add('locked');
        const o = opts[+el.dataset.i];
        const ok = o.h === w.h;
        body.querySelectorAll('.option').forEach((x, i) => {
          if (opts[i].h === w.h) x.classList.add('right');
          else if (x === el) x.classList.add('wrong');
        });
        ok ? SFX.correct() : SFX.wrong();
        setTimeout(() => reveal(w, ok), ok ? 450 : 900);
      };
    });
  }

  /* Bước 2: mặt sau flashcard + tự đánh giá */
  function reveal(w, ok) {
    const body = $('#rvBody');
    const foot = $('#rvFoot');
    body.classList.remove('locked');
    body.innerHTML = `
      <div class="q-title">${ok ? 'Đúng rồi! Bạn nhớ từ này thế nào?' : 'Ghi nhớ lại từ này nhé'}</div>
      <div class="card learn-card">
        <div class="hz big">${esc(w.h)}</div>
        <div class="py">${esc(w.p)}</div>
        <div class="vi">${esc(w.v)}</div>
        <div class="speakers">
          <button class="speaker" id="rvS1">🔊</button>
          <button class="speaker slow" id="rvS2">🐢</button>
        </div>
      </div>
      <p class="muted small center">Lần ôn tiếp theo được tính theo lựa chọn của bạn.</p>`;
    $('#rvS1').onclick = () => TTS.speak(w.h);
    $('#rvS2').onclick = () => TTS.slow(w.h);
    TTS.speak(w.h);
    const nextDays = q => q === 0 ? '10 phút' : Store.previewInterval(w.h, q) + ' ngày';
    foot.className = 'lesson-foot';
    foot.innerHTML = ok
      ? `<div class="rate">
          <button class="rate-btn hard" data-q="1"><b>Khó</b><span>${nextDays(1)}</span></button>
          <button class="rate-btn easy" data-q="2"><b>Nhớ</b><span>${nextDays(2)}</span></button>
        </div>`
      : `<div class="rate">
          <button class="rate-btn again" data-q="0"><b>Đã ghi nhớ</b><span>hỏi lại sau ${nextDays(0)}</span></button>
        </div>`;
    foot.querySelectorAll('.rate-btn').forEach(b => {
      b.onclick = () => {
        const q = +b.dataset.q;
        Store.reviewWord(w.h, q);
        R.stats[q] += 1;
        R.idx += 1;
        show();
      };
    });
  }

  function finish() {
    track();
    document.body.classList.remove('in-lesson');
    SFX.done();
    const done = R.total;
    $('#screen').innerHTML = `
      <div class="result">
        ${Characters.panda('happy', 130)}
        <h2>Ôn tập xong!</h2>
        <div class="stats">
          <div><b>${R.stats[2]}</b><span>Nhớ</span></div>
          <div><b>${R.stats[1]}</b><span>Khó</span></div>
          <div><b>${R.stats[0]}</b><span>Quên</span></div>
        </div>
        <p class="muted">+${done} XP · Còn ${Store.dueWords().length} từ đến hạn ôn</p>
        <button class="btn primary block" id="rvDone">Xong</button>
      </div>`;
    $('#rvDone').onclick = () => R.onExit();
  }

  return { start };
})();
