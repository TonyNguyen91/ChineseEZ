/* ChineseEZ — điều hướng & màn hình chính */
const APP_VERSION = '1.9.0';
window.APP_VERSION = APP_VERSION;

(function () {
  const $ = (sel, root = document) => root.querySelector(sel);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  let currentTab = 'learn';
  const learnView = { lessonId: null, scroll: null };

  /* ---------- Lộ trình ---------- */
  function flatLessons() { return CourseUtil.flatLessons(); }

  function isUnlocked(lessonId) {
    if (Store.dev()) return true; // chế độ nhà phát triển: mở hết
    const list = flatLessons();
    const i = list.findIndex(l => l.id === lessonId);
    if (i <= 0) return true;
    return Store.isDone(list[i - 1].id);
  }

  function greeting() {
    const h = new Date().getHours();
    if (h < 11) return 'Chào buổi sáng! 早上好！';
    if (h < 18) return 'Chào buổi chiều! 下午好！';
    return 'Chào buổi tối! 晚上好！';
  }

  function medal(xp) {
    if (xp >= 1500) return { ico: '🥇', name: 'Vàng' };
    if (xp >= 500) return { ico: '🥈', name: 'Bạc' };
    return { ico: '🥉', name: 'Đồng' };
  }

  const DAILY_GOAL = 15;
  // Vị trí ngang của các bài theo kiểu đường uốn lượn
  const XS = [50, 74, 50, 26];
  const STEP_Y = 176;
  const TOP_Y = 100;

  function trailSVG(n, height) {
    const pts = Array.from({ length: n }, (_, i) => ({ x: XS[i % 4], y: TOP_Y + i * STEP_Y }));
    let d = '';
    pts.forEach((p, i) => {
      if (i === 0) { d += `M${p.x} ${p.y}`; return; }
      const q = pts[i - 1];
      d += ` C${q.x} ${q.y + 95} ${p.x} ${p.y - 95} ${p.x} ${p.y}`;
    });
    return `<svg class="trail-line" viewBox="0 0 100 ${height}" preserveAspectRatio="none" width="100%" height="${height}">
      <path d="${d}" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="14" stroke-linecap="round" vector-effect="non-scaling-stroke"/>
    </svg>`;
  }

  function renderLearn() {
    if (learnView.lessonId) return renderDetail(learnView.lessonId);
    const list = flatLessons();
    const nextLesson = list.find(l => !Store.isDone(l.id)) || list[list.length - 1];
    const due = Store.dueWords().length;
    const xp = Store.data.xp;
    const m = medal(xp);
    const mins = Store.todayMinutes();
    const streak = Store.streak();
    const level = nextLesson.chapter === 'py' ? 'PY' : nextLesson.chapter.startsWith('h3') ? 'L3' : nextLesson.chapter.startsWith('h2') ? 'L2' : 'L1';
    const scr = $('#screen');
    scr.innerHTML = `
      <div class="learn">
        <header class="map-top">
          <div class="lv-badge" title="Cấp độ">${level}</div>
          <div class="medal" title="Huy chương ${m.name}">${m.ico}<span>${xp} XP</span></div>
          <div class="streak ${streak ? 'on' : ''}" title="Chuỗi ngày học">🔥<b>${streak}</b><span>ngày</span></div>
        </header>
        <div class="map-greet">
          ${Characters.panda('happy', 52)}
          <div>${greeting()}<br><span>${due ? `Hôm nay có <b>${due}</b> từ cần ôn. ` : ''}Học tiếp <b>${esc(nextLesson.title)}</b> nhé.</span></div>
        </div>
        ${Store.needsBackup() ? '<div class="banner warn">Đã hơn 7 ngày chưa sao lưu tiến độ — vào tab <b>Tôi</b> → Xuất tiến độ.</div>' : ''}
        ${TTS.hasChinese ? '' : `<div class="banner warn">Máy chưa có giọng đọc tiếng Trung. Vào Cài đặt → Chuyển văn bản thành giọng nói → Google → tải "Tiếng Trung (Trung Quốc)".</div>`}
        ${COURSE.chapters.map(ch => {
          const h = TOP_Y + (ch.lessons.length - 1) * STEP_Y + 120;
          return `
          <section class="chapter">
            <div class="chapter-head">
              <div class="chapter-title">${esc(ch.title)}</div>
              <div class="chapter-desc">${esc(ch.desc)}</div>
            </div>
            <div class="trail" style="height:${h}px">
              ${trailSVG(ch.lessons.length, h)}
              ${ch.lessons.map((l, i) => {
                const ex = CourseUtil.extra(l.id);
                const rec = Store.lesson(l.id);
                const done = Store.isDone(l.id);
                const open = isUnlocked(l.id);
                const isNext = l.id === nextLesson.id && !done;
                const started = rec && !done;
                const cls = done ? 'done' : open ? 'open' : 'locked';
                return `
                <button class="node ${cls} ${isNext ? 'next' : ''}" data-id="${l.id}" ${open ? '' : 'disabled'}
                  style="left:${XS[i % 4]}%;top:${TOP_Y + i * STEP_Y - 52}px">
                  ${isNext ? `<span class="node-tag">${started ? 'Tiếp tục' : 'Bắt đầu'}</span>` : ''}
                  <span class="node-ring" style="--c:${ex.color || '#26C281'}">
                    <span class="node-ico">${open ? (ex.icon || '学') : '🔒'}</span>
                    ${done ? `<span class="node-check">${'★'.repeat(rec.stars)}</span>` : ''}
                  </span>
                  <span class="node-title">${esc(l.title)}</span>
                </button>`;
              }).join('')}
            </div>
          </section>`;
        }).join('')}
        <footer class="app-foot">ChineseEZ v${APP_VERSION}</footer>
        ${Store.dev() ? '<div class="dev-chip" id="devChip">🛠 Chế độ nhà phát triển — đã mở khóa tất cả bài</div>' : ''}
        <div class="dock">
          <button class="goal" id="dockGoal">
            ${Characters.panda(mins >= DAILY_GOAL ? 'happy' : 'normal', 40)}
            <span class="goal-txt"><b class="${mins >= DAILY_GOAL ? 'ok' : ''}">${Math.min(mins, 999)}</b>/${DAILY_GOAL} Phút
              <span class="goal-bar"><i style="width:${Math.min(100, mins / DAILY_GOAL * 100)}%"></i></span>
            </span>
          </button>
          <button class="dock-review" id="dockReview">🔁 Ôn tập ${due ? `<i class="badge-in">${due > 99 ? '99+' : due}</i>` : ''}</button>
        </div>
      </div>`;

    const dc = $('#devChip');
    if (dc) dc.onclick = () => show('me');
    $('#dockReview').onclick = () => show('review');
    $('#dockGoal').onclick = () => toast(mins >= DAILY_GOAL ? 'Đã đạt mục tiêu hôm nay! 🎉' : `Hôm nay đã học ${mins} phút. Mục tiêu ${DAILY_GOAL} phút/ngày.`);
    scr.querySelectorAll('.node').forEach(n => {
      n.onclick = () => {
        if (!isUnlocked(n.dataset.id)) return;
        learnView.scroll = $('#screen').scrollTop;
        learnView.lessonId = n.dataset.id;
        renderDetail(n.dataset.id, true);
        $('#screen').scrollTop = 0;
      };
    });
    const nextNode = scr.querySelector('.node.next');
    if (nextNode && learnView.scroll == null) {
      const top = nextNode.getBoundingClientRect().top;
      if (top > window.innerHeight * 0.6) scr.scrollTop = top - window.innerHeight * 0.35;
    } else if (learnView.scroll != null) {
      scr.scrollTop = learnView.scroll;
    }
  }

  /* ---------- Trang chi tiết bài ---------- */
  const PART_STYLE = {
    vocab: { ico: 'a', bg: '#FFB300' },
    grammar: { ico: '文', bg: '#8E7CF6' },
    dialogue: { ico: '💬', bg: '#34C77B' },
    test: { ico: '✎', bg: '#4FC3F7' },
    speak: { ico: '🎤', bg: '#2B3A67' }
  };

  function renderDetail(id, autoVideo) {
    const lesson = flatLessons().find(l => l.id === id);
    if (!lesson) { learnView.lessonId = null; return renderLearn(); }
    const ex = CourseUtil.extra(id);
    const parts = CourseUtil.parts(lesson);
    const req = parts.filter(p => p.required);
    const doneParts = req.filter(p => Store.part(id, p.id)).length;
    const rec = Store.lesson(id);
    $('#screen').innerHTML = `
      <div class="detail">
        <header class="detail-top">
          <button class="icon-btn light" id="dtBack" aria-label="Quay lại">←</button>
        </header>
        <section class="detail-hero">
          <div class="hero-tile" style="background:${ex.color || '#26C281'}">${ex.icon || '学'}</div>
          <div class="hero-info">
            <h1>${esc(lesson.title)}</h1>
            <div class="chips">
              <span class="chip-s">⏱ ${req.length * 4}–${req.length * 6} phút</span>
              <span class="chip-s">⚡ ${req.length * 10 + 10}</span>
            </div>
            <div class="hero-prog"><i style="width:${Math.round(doneParts / req.length * 100)}%"></i></div>
            <div class="hero-sub">${rec && rec.done ? `Đã hoàn thành ${'★'.repeat(rec.stars)}` : `${doneParts}/${req.length} phần`}</div>
          </div>
        </section>
        <section class="parts">
          ${Video.has(id) ? `
            <button class="part-row" id="dtVideo">
              <span class="part-ico" style="background:#E8453C">▶</span>
              <span class="part-txt"><b>Video bài giảng</b><span>Thầy Bảo Bảo giảng bài · ${Store.videoSeen(id) ? 'xem lại' : 'xem trước khi học'}</span></span>
              <span class="part-state">${Store.videoSeen(id) ? '<i class="ok">✓</i>' : '<i class="tag-new">MỚI</i>'}</span>
            </button>` : ''}
          ${lesson.type === 'pinyin' ? `
            <button class="part-row" id="dtPron">
              <span class="part-ico" style="background:#8E7CF6">🗣</span>
              <span class="part-txt"><b>Bảng phát âm chuẩn</b><span>Nghe mẫu ${esc((lesson.sounds || []).join(' · ') || 'thanh điệu')} và mẹo phát âm</span></span>
              <span class="part-state"><i class="go">›</i></span>
            </button>` : ''}
          ${parts.map(p => {
            const st = PART_STYLE[p.kind];
            const r = Store.part(id, p.id);
            return `
            <button class="part-row" data-part="${p.id}">
              <span class="part-ico" style="background:${st.bg}">${st.ico}</span>
              <span class="part-txt">
                <b>${esc(p.title)}</b>
                <span class="${p.kind === 'vocab' && lesson.type !== 'pinyin' ? 'hz' : ''}">${esc(p.sub)}</span>
              </span>
              <span class="part-state">
                ${r ? `<em>${r.pct}%</em><i class="ok">✓</i>` : '<i class="go">›</i>'}
              </span>
            </button>`;
          }).join('')}
        </section>
      </div>`;
    $('#dtBack').onclick = () => { learnView.lessonId = null; renderLearn(); };
    const back = () => renderDetail(id);
    const vd = $('#dtVideo');
    if (vd) vd.onclick = () => Video.play(id, { onClose: back });
    const pr = $('#dtPron');
    if (pr) pr.onclick = () => Pron.open({ tab: (lesson.sounds && lesson.sounds.length) ? (window.PRON.initials.some(x => x.k === lesson.sounds[0]) ? 'initials' : 'finals') : 'tones', keys: lesson.sounds || [] });
    $('#screen').querySelectorAll('.part-row[data-part]').forEach(row => {
      row.onclick = () => {
        const part = parts.find(p => p.id === row.dataset.part);
        if (part.kind === 'speak') {
          Speak.startLesson(lesson, part, {
            onQuit: back,
            onDone: (res, avg) => { back(); toast(`Luyện nói xong: ${avg} điểm · +${res.xp} XP`); }
          });
          return;
        }
        LessonPlayer.start(lesson, part, { onDone: back, onQuit: back });
      };
    });
    // Lần đầu mở bài: tự phát video bài giảng (có nút Bỏ qua)
    if (autoVideo && Video.has(id) && !Store.videoSeen(id) && !Store.lesson(id)) {
      Video.play(id, { onClose: back });
    }
  }

  /* ---------- Tab Ôn tập ---------- */
  function renderReview() {
    const due = Store.dueWords();
    const all = Object.values(Store.data.words);
    const now = Date.now();
    const DAY = 864e5;
    const soon = all.filter(w => w.due > now && w.due <= now + DAY).length;
    const mastered = all.filter(w => w.interval >= 21).length;
    const learning = all.length - mastered;
    $('#screen').innerHTML = `
      <header class="page-top"><h1>Ôn tập</h1></header>
      <section class="review-home">
        <div class="hello">
          ${Characters.panda(due.length ? 'talk' : 'happy', 84)}
          <div class="bubble">
            ${all.length === 0
              ? '<div class="bubble-title">Chưa có từ nào để ôn</div><p>Học bài đầu tiên ở tab <b>Học</b> nhé!</p>'
              : due.length
                ? `<div class="bubble-title">Có <span class="accent">${due.length}</span> từ cần ôn hôm nay</div><p>Ôn ngay để không quên nhé. Mỗi lượt tối đa 20 từ.</p>`
                : `<div class="bubble-title">Tuyệt! Đã ôn hết hôm nay 🎉</div><p>${soon ? `Ngày mai có ${soon} từ đến hạn.` : 'Học thêm bài mới để có từ ôn.'}</p>`}
          </div>
        </div>
        <div class="stats card">
          <div><b>${all.length}</b><span>Từ đã học</span></div>
          <div><b>${learning}</b><span>Đang nhớ</span></div>
          <div><b>${mastered}</b><span>Thuộc lòng</span></div>
        </div>
        ${due.length ? `<button class="btn primary block" id="rvStart">Bắt đầu ôn (${Math.min(due.length, 20)} từ)</button>` : ''}
        ${all.length ? `<button class="btn ghost block" id="rvWeak">Ôn từ hay sai</button>` : ''}
        <p class="muted small center">“Thuộc lòng” = khoảng cách ôn từ 21 ngày trở lên.</p>
      </section>
      <footer class="app-foot">ChineseEZ v${APP_VERSION}</footer>`;
    const back = () => show('review');
    const s = $('#rvStart');
    if (s) s.onclick = () => Review.start(due, back);
    const wk = $('#rvWeak');
    if (wk) wk.onclick = () => Review.start(LessonPlayer.shuffle(Store.weakWords(10)), back);
  }

  /* Thông báo ngắn ở đáy màn hình */
  function toast(msg, kind = 'ok') {
    const t = document.createElement('div');
    t.className = 'toast ' + kind;
    t.textContent = msg;
    $('#app').appendChild(t);
    setTimeout(() => t.classList.add('show'), 10);
    setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 300); }, 2600);
  }

  /* ---------- Tab Tôi ---------- */
  function renderMe() {
    const d = Store.data;
    const lessonsDone = Object.keys(d.lessons).filter(id => d.lessons[id].done).length;
    const words = Object.keys(d.words).length;
    $('#screen').innerHTML = `
      <header class="page-top"><h1>Tôi</h1></header>
      <section class="me">
        <div class="stats card">
          <div><b>${d.xp}</b><span>XP</span></div>
          <div><b>${lessonsDone}</b><span>Bài đã học</span></div>
          <div><b>${words}</b><span>Từ đã học</span></div>
        </div>
        <div class="card list">
          <div class="row"><span>Giọng đọc tiếng Trung</span><b>${TTS.hasChinese ? 'Có ✓' : 'Chưa có'}</b></div>
          <div class="row"><span>Giọng đọc tiếng Việt</span><b>${TTS.hasVietnamese ? 'Có ✓' : 'Chưa có'}</b></div>
          <div class="row"><span>Luyện nói (micro)</span><b>${Speech.support().ok ? 'Hỗ trợ ✓' : 'Chưa hỗ trợ'}</b></div>
          <div class="row"><span>Chạy offline</span><b>${'serviceWorker' in navigator && navigator.serviceWorker.controller ? 'Sẵn sàng ✓' : 'Chưa bật'}</b></div>
          <div class="row" id="verRow"><span>Phiên bản</span><b>v${APP_VERSION}${Store.dev() ? ' · DEV' : ''}</b></div>
        </div>
        ${Store.dev() ? `<div class="banner dev" style="margin:0">🛠 <b>Chế độ nhà phát triển đang bật.</b> Tất cả bài học được mở khóa, tab Luyện nói dùng toàn bộ bài. Tiến độ vẫn được ghi như bình thường.
          <button class="btn ghost block" id="devOff" style="margin-top:10px">Tắt chế độ nhà phát triển</button></div>` : ''}
        ${Store.needsBackup() ? '<div class="banner warn" style="margin:0">Đã hơn 7 ngày bạn chưa sao lưu tiến độ. Bấm “Xuất tiến độ” để lưu file phòng khi đổi máy.</div>' : ''}
        <div class="card list">
          <div class="row"><span>Sao lưu gần nhất</span><b>${d.lastBackup ? new Date(d.lastBackup).toLocaleDateString('vi-VN') : 'Chưa có'}</b></div>
        </div>
        <button class="btn ghost block" id="meExport">⬇️ Xuất tiến độ (file .json)</button>
        <button class="btn ghost block" id="meImport">⬆️ Nhập tiến độ từ file</button>
        <input type="file" id="meFile" accept=".json,application/json" hidden>
        <button class="btn ghost block" id="mePron">🗣 Bảng phát âm chuẩn</button>
        <button class="btn ghost block" id="meTest">🔊 Chọn &amp; nghe thử giọng đọc</button>
        <button class="btn danger-ghost block" id="meReset">Xóa toàn bộ tiến độ</button>
      </section>
      <footer class="app-foot">ChineseEZ v${APP_VERSION}</footer>`;
    let verTaps = 0, verTimer = null;
    $('#verRow').onclick = () => {
      if (Store.dev()) return;
      verTaps++;
      clearTimeout(verTimer);
      verTimer = setTimeout(() => { verTaps = 0; }, 2000);
      if (verTaps >= 7) {
        Store.setDev(true);
        toast('🛠 Đã bật chế độ nhà phát triển');
        renderMe();
      } else if (verTaps >= 4) {
        toast(`Bấm thêm ${7 - verTaps} lần để bật chế độ nhà phát triển`);
      }
    };
    const devOff = $('#devOff');
    if (devOff) devOff.onclick = () => { Store.setDev(false); toast('Đã tắt chế độ nhà phát triển'); renderMe(); };
    $('#mePron').onclick = () => Pron.open({ tab: 'tones' });
    $('#meTest').onclick = () => Pron.open({ tab: 'voice', onClose: renderMe });
    $('#meExport').onclick = () => {
      const blob = new Blob([Store.exportJSON()], { type: 'application/json' });
      const a = document.createElement('a');
      const day = new Date().toISOString().slice(0, 10);
      a.href = URL.createObjectURL(blob);
      a.download = `chineseez-tien-do-${day}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      toast('Đã xuất file tiến độ');
      renderMe();
    };
    $('#meImport').onclick = () => $('#meFile').click();
    $('#meFile').onchange = e => {
      const file = e.target.files[0];
      if (!file) return;
      if (file.size > 5 * 1024 * 1024) { toast('File quá lớn (tối đa 5 MB)', 'bad'); return; }
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const d = Store.parseBackup(reader.result);
          const n = Object.keys(d.words).length;
          if (confirm(`Nhập tiến độ từ file (${n} từ, ${Object.keys(d.lessons).length} bài)? Tiến độ hiện tại sẽ bị thay thế.`)) {
            Store.importData(d);
            toast('Đã nhập tiến độ');
            renderMe();
          }
        } catch (err) {
          toast(err.message, 'bad');
        }
      };
      reader.onerror = () => toast('Không đọc được file', 'bad');
      reader.readAsText(file);
    };
    $('#meReset').onclick = () => {
      if (confirm('Xóa toàn bộ tiến độ học? Thao tác này không hoàn tác được.')) {
        Store.reset();
        renderMe();
      }
    };
  }

  const TABS = {
    learn: renderLearn,
    review: renderReview,
    speak: () => Speak.renderTab(() => show('speak')),
    words: () => Words.render(),
    me: renderMe
  };

  function updateBadge() {
    const n = Store.dueWords().length;
    const b = $('#reviewBadge');
    b.hidden = !n;
    b.textContent = n > 99 ? '99+' : n;
  }

  function show(tab) {
    if (currentTab === 'learn' && !learnView.lessonId) learnView.scroll = $('#screen').scrollTop;
    if (tab === 'learn' && currentTab === 'learn') learnView.lessonId = null;
    currentTab = tab;
    updateBadge();
    document.querySelectorAll('#tabbar button').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
    if (tab !== 'learn') $('#screen').scrollTop = 0;
    TABS[tab]();
  }

  document.querySelectorAll('#tabbar button').forEach(b => {
    b.onclick = () => show(b.dataset.tab);
  });
  window.addEventListener('store-change', updateBadge);

  // Máy thiếu giọng đọc → báo một lần, chỉ chỗ cài
  TTS.onMissing = lang => toast(lang === 'vi'
    ? 'Máy chưa có giọng tiếng Việt nên lời giảng chỉ hiện chữ. Cài thêm ở Tôi → Chọn giọng đọc.'
    : 'Máy chưa có giọng tiếng Trung chuẩn. Xem hướng dẫn ở Tôi → Chọn giọng đọc.', 'bad');

  // Giọng đọc tải chậm trên một số máy → vẽ lại banner khi có
  if (window.speechSynthesis) {
    speechSynthesis.addEventListener && speechSynthesis.addEventListener('voiceschanged', () => {
      if (currentTab === 'learn' && !document.body.classList.contains('in-lesson')) renderLearn();
    });
  }

  /* ---------- PWA: đăng ký Service Worker, báo khi có bản mới ---------- */
  function updateBanner(reg) {
    if (document.getElementById('updBar')) return;
    const bar = document.createElement('div');
    bar.id = 'updBar';
    bar.className = 'upd-bar';
    bar.innerHTML = 'Có bản mới — <button id="updGo">tải lại</button>';
    $('#app').appendChild(bar);
    $('#updGo').onclick = () => {
      if (reg.waiting) reg.waiting.postMessage('skipWaiting');
      else location.reload();
    };
  }
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js').then(reg => {
        if (reg.waiting && navigator.serviceWorker.controller) updateBanner(reg);
        reg.addEventListener('updatefound', () => {
          const nw = reg.installing;
          if (!nw) return;
          nw.addEventListener('statechange', () => {
            if (nw.state === 'installed' && navigator.serviceWorker.controller) updateBanner(reg);
          });
        });
      }).catch(() => { /* không bật được offline, app vẫn chạy bình thường */ });
      let reloaded = false;
      const hadController = !!navigator.serviceWorker.controller;
      navigator.serviceWorker.addEventListener('controllerchange', () => { if (hadController && !reloaded) { reloaded = true; location.reload(); } });
    });
  }

  // Link có ?dev=1 bật chế độ nhà phát triển, ?dev=0 tắt
  try {
    const q = new URLSearchParams(location.search).get('dev');
    if (q === '1') Store.setDev(true);
    else if (q === '0') Store.setDev(false);
  } catch (e) { /* bỏ qua */ }
  show('learn');
})();
