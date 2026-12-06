/* Sổ từ vựng: danh sách từ đã học, tìm kiếm (chữ Hán / pinyin không dấu / nghĩa Việt), đánh dấu ⭐ */
window.Words = (function () {
  const $ = (sel, root = document) => root.querySelector(sel);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const viLoose = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'd').toLowerCase();
  const view = { q: '', filter: 'all' };

  function find(h) {
    for (const c of COURSE.chapters) for (const l of c.lessons) {
      const w = l.words.find(x => x.h === h);
      if (w) return { w, lesson: l };
    }
    return null;
  }

  function matches(w, q) {
    if (!q) return true;
    const raw = q.trim();
    if (!raw) return true;
    if (w.h.includes(raw)) return true;
    const lp = Pinyin.loose(raw);
    if (lp && Pinyin.loose(w.p).includes(lp)) return true;
    return viLoose(w.v).includes(viLoose(raw));
  }

  function list() {
    const all = Object.values(Store.data.words);
    return all.filter(w => matches(w, view.q)).filter(w => {
      if (view.filter === 'star') return w.star;
      if (view.filter === 'weak') return w.wrong > 0;
      return true;
    }).sort((a, b) => (a.added || 0) - (b.added || 0));
  }

  function render() {
    const total = Object.keys(Store.data.words).length;
    $('#screen').innerHTML = `
      <header class="page-top"><h1>Sổ từ vựng</h1><span class="muted small">${total} từ</span></header>
      <section class="words-home">
        <div class="search"><input id="wdQ" type="search" placeholder="Tìm chữ Hán, pinyin (không dấu) hoặc nghĩa…" value="${esc(view.q)}" autocomplete="off"></div>
        <div class="filters">
          ${[['all', 'Tất cả'], ['star', '⭐ Đã đánh dấu'], ['weak', 'Hay sai']].map(([k, t]) => `<button class="pill ${view.filter === k ? 'on' : ''}" data-f="${k}">${t}</button>`).join('')}
        </div>
        <div id="wdList"></div>
      </section>
      <footer class="app-foot">ChineseEZ v${window.APP_VERSION || ''}</footer>`;
    $('#wdQ').oninput = e => { view.q = e.target.value; drawList(); };
    document.querySelectorAll('.filters .pill').forEach(b => b.onclick = () => { view.filter = b.dataset.f; render(); });
    drawList();
  }

  function drawList() {
    const items = list();
    const box = $('#wdList');
    if (!Object.keys(Store.data.words).length) {
      box.innerHTML = `<div class="soon">${Characters.panda('talk', 96)}<p><b>Chưa có từ nào</b></p><p class="muted">Học bài đầu tiên ở tab <b>Học</b> để từ xuất hiện ở đây.</p></div>`;
      return;
    }
    if (!items.length) {
      box.innerHTML = `<p class="muted center" style="padding:30px 0">Không tìm thấy từ nào.</p>`;
      return;
    }
    box.innerHTML = items.map(w => {
      const sp = Store.speakOf(w.h);
      return `<div class="word-row" data-h="${esc(w.h)}">
        <button class="wr-main">
          <span class="hz">${esc(w.h)}</span>
          <span class="wr-txt"><b class="py">${esc(w.p)}</b><span class="vi small">${esc(w.v)}</span></span>
          ${sp ? `<em class="wr-score ${sp.last >= 60 ? 'good' : 'low'}">🎤${sp.last}</em>` : ''}
        </button>
        <button class="star ${w.star ? 'on' : ''}" aria-label="Đánh dấu">${w.star ? '★' : '☆'}</button>
      </div>`;
    }).join('');
    box.querySelectorAll('.word-row').forEach(row => {
      const h = row.dataset.h;
      row.querySelector('.wr-main').onclick = () => detail(h);
      row.querySelector('.star').onclick = e => {
        const on = Store.toggleStar(h);
        e.target.classList.toggle('on', on);
        e.target.textContent = on ? '★' : '☆';
        if (view.filter === 'star' && !on) drawList();
      };
    });
  }

  /* Cửa sổ chi tiết từ */
  function detail(h) {
    const rec = Store.data.words[h];
    if (!rec) return;
    const f = find(h);
    const ex = f && f.w.ex;
    const sp = Store.speakOf(h);
    const modal = document.createElement('div');
    modal.className = 'modal sheet';
    modal.innerHTML = `
      <div class="modal-card">
        <header class="modal-top"><span class="muted small">${f ? esc(f.lesson.title) : ''}</span><button class="icon-btn light" id="wdClose" aria-label="Đóng">✕</button></header>
        <div class="card learn-card">
          <div class="hz big">${esc(rec.h)}</div>
          <div class="py">${esc(rec.p)}</div>
          <div class="vi">${esc(rec.v)}</div>
          <div class="speakers">
            <button class="speaker" id="wdSay">🔊</button>
            <button class="speaker slow" id="wdSlow">🐢</button>
          </div>
        </div>
        ${ex ? `<div class="card example"><div class="ex-label">Ví dụ</div><div class="hz">${esc(ex.h)}</div><div class="py small">${esc(ex.p)}</div><div class="vi small">${esc(ex.v)}</div><button class="speaker sm" id="wdExSay">🔊</button></div>` : ''}
        <div class="stats card" style="margin-top:12px">
          <div><b>${rec.wrong || 0}</b><span>Lần sai</span></div>
          <div><b>${rec.interval >= 21 ? 'Thuộc' : (rec.reps || 0)}</b><span>${rec.interval >= 21 ? 'lòng' : 'Lần ôn đúng'}</span></div>
          <div><b>${sp ? sp.last : '—'}</b><span>Điểm nói</span></div>
        </div>
        <div class="wd-btns">
          <button class="btn ghost" id="wdStar">${rec.star ? '★ Bỏ đánh dấu' : '☆ Đánh dấu'}</button>
          <button class="btn ghost" id="wdWrite">✍️ Luyện viết</button>
          <button class="btn ghost" id="wdSpeak">🎤 Luyện nói</button>
        </div>
      </div>`;
    $('#app').appendChild(modal);
    const close = () => modal.remove();
    $('#wdClose').onclick = close;
    modal.onclick = e => { if (e.target === modal) close(); };
    $('#wdSay').onclick = () => TTS.speak(rec.h);
    $('#wdSlow').onclick = () => TTS.slow(rec.h);
    const es = $('#wdExSay'); if (es) es.onclick = () => TTS.speak(ex.h);
    $('#wdStar').onclick = () => { Store.toggleStar(h); close(); render(); };
    $('#wdWrite').onclick = () => Writer.open({ h: rec.h, p: rec.p, v: rec.v }, {});
    $('#wdSpeak').onclick = () => {
      close();
      Speak.start([{ type: 'word', h: rec.h, p: rec.p, v: rec.v, say: rec.h }], { title: 'Luyện nói: ' + rec.h, onQuit: render, onFinish: render });
    };
  }

  return { render };
})();
