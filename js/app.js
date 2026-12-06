/* ChineseEZ — điều hướng & màn hình chính */
const APP_VERSION = '0.5.0';

(function () {
  const $ = (sel, root = document) => root.querySelector(sel);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  let currentTab = 'learn';

  /* Danh sách bài theo thứ tự để tính mở khóa */
  function flatLessons() {
    const out = [];
    COURSE.chapters.forEach(c => c.lessons.forEach(l => out.push(l)));
    return out;
  }

  function isUnlocked(lessonId) {
    const list = flatLessons();
    const i = list.findIndex(l => l.id === lessonId);
    if (i <= 0) return true;
    return !!Store.lesson(list[i - 1].id);
  }

  function greeting() {
    const h = new Date().getHours();
    if (h < 11) return { vi: 'Chào buổi sáng!', zh: '早上好！' };
    if (h < 18) return { vi: 'Chào buổi chiều!', zh: '下午好！' };
    return { vi: 'Chào buổi tối!', zh: '晚上好！' };
  }

  /* ---------- Tab Học: bản đồ lộ trình ---------- */
  function renderLearn() {
    const list = flatLessons();
    const doneCount = list.filter(l => Store.lesson(l.id)).length;
    const nextLesson = list.find(l => !Store.lesson(l.id)) || list[list.length - 1];
    const g = greeting();
    const due = Store.dueWords().length;
    const scr = $('#screen');
    scr.innerHTML = `
      <header class="home-top">
        <div class="brand">Chinese<span>EZ</span></div>
        <div class="xp">⭐ ${Store.data.xp} XP</div>
      </header>
      <section class="hello">
        ${Characters.panda('happy', 84)}
        <div class="bubble">
          <div class="bubble-title">${g.vi} <span class="hz">${g.zh}</span></div>
          <p>Hôm nay học tiếp <b>${esc(nextLesson.title)}</b> nhé.</p>
          <div class="mini-progress"><div style="width:${Math.round(doneCount / list.length * 100)}%"></div></div>
          <p class="muted small">Đã xong ${doneCount}/${list.length} bài</p>
          ${due ? `<button class="due-chip" id="homeDue">🔁 Hôm nay cần ôn: <b>${due}</b> từ</button>` : ''}
        </div>
      </section>
      ${Store.needsBackup() ? '<div class="banner warn">Đã hơn 7 ngày chưa sao lưu tiến độ — vào tab <b>Tôi</b> → Xuất tiến độ.</div>' : ''}
      ${TTS.hasChinese ? '' : `<div class="banner warn">Máy chưa có giọng đọc tiếng Trung. Vào Cài đặt → Chuyển văn bản thành giọng nói → Google → tải "Tiếng Trung (Trung Quốc)".</div>`}
      <section class="map">
        ${COURSE.chapters.map(ch => `
          <div class="chapter">
            <div class="chapter-head">
              <div class="chapter-title">${esc(ch.title)}</div>
              <div class="chapter-desc">${esc(ch.desc)}</div>
            </div>
            <div class="path">
              ${ch.lessons.map((l, i) => {
                const rec = Store.lesson(l.id);
                const open = isUnlocked(l.id);
                const isNext = l.id === nextLesson.id && !rec;
                const cls = rec ? 'done' : open ? 'open' : 'locked';
                return `
                <button class="node ${cls} ${isNext ? 'next' : ''} ${i % 2 ? 'right' : 'left'}" data-id="${l.id}" ${open ? '' : 'disabled'}>
                  <span class="node-ico">${rec ? '✓' : open ? (l.type === 'pinyin' ? 'ā' : '学') : '🔒'}</span>
                  <span class="node-label">
                    <span class="node-title">${esc(l.title)}</span>
                    <span class="node-stars">${rec ? [1, 2, 3].map(s => s <= rec.stars ? '★' : '☆').join('') : isNext ? 'Bắt đầu' : ''}</span>
                  </span>
                </button>`;
              }).join('')}
            </div>
          </div>`).join('')}
      </section>
      <footer class="app-foot">ChineseEZ v${APP_VERSION}</footer>`;

    const dueBtn = $('#homeDue');
    if (dueBtn) dueBtn.onclick = () => show('review');
    scr.querySelectorAll('.node').forEach(n => {
      n.onclick = () => {
        const lesson = list.find(l => l.id === n.dataset.id);
        if (!lesson || !isUnlocked(lesson.id)) return;
        LessonPlayer.start(lesson, {
          onDone: () => show('learn'),
          onQuit: () => show('learn')
        });
      };
    });
    const nextNode = scr.querySelector('.node.next');
    // Chỉ tự cuộn khi bài tiếp theo nằm ngoài màn hình đầu
    if (nextNode && nextNode.getBoundingClientRect().bottom > window.innerHeight - 80) {
      setTimeout(() => nextNode.scrollIntoView({ block: 'center', behavior: 'smooth' }), 50);
    }
  }

  /* ---------- Các tab sẽ làm ở phiên bản sau ---------- */
  function renderSoon(title, desc) {
    $('#screen').innerHTML = `
      <header class="page-top"><h1>${title}</h1></header>
      <section class="soon">
        ${Characters.panda('wow', 110)}
        <p><b>Sắp có!</b></p>
        <p class="muted">${desc}</p>
      </section>
      <footer class="app-foot">ChineseEZ v${APP_VERSION}</footer>`;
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
    const lessonsDone = Object.keys(d.lessons).length;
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
          <div class="row"><span>Phiên bản</span><b>v${APP_VERSION}</b></div>
        </div>
        ${Store.needsBackup() ? '<div class="banner warn" style="margin:0">Đã hơn 7 ngày bạn chưa sao lưu tiến độ. Bấm “Xuất tiến độ” để lưu file phòng khi đổi máy.</div>' : ''}
        <div class="card list">
          <div class="row"><span>Sao lưu gần nhất</span><b>${d.lastBackup ? new Date(d.lastBackup).toLocaleDateString('vi-VN') : 'Chưa có'}</b></div>
        </div>
        <button class="btn ghost block" id="meExport">⬇️ Xuất tiến độ (file .json)</button>
        <button class="btn ghost block" id="meImport">⬆️ Nhập tiến độ từ file</button>
        <input type="file" id="meFile" accept=".json,application/json" hidden>
        <button class="btn ghost block" id="meTest">🔊 Nghe thử giọng đọc</button>
        <button class="btn danger-ghost block" id="meReset">Xóa toàn bộ tiến độ</button>
      </section>
      <footer class="app-foot">ChineseEZ v${APP_VERSION}</footer>`;
    $('#meTest').onclick = () => TTS.speak('你好，我是宝宝老师。');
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
    speak: () => renderSoon('Luyện nói', 'Đọc vào mic, chấm điểm từng chữ và thanh điệu, nhập vai hội thoại với Lý Na.'),
    words: () => renderSoon('Sổ từ vựng', 'Danh sách từ đã học, tìm kiếm và đánh dấu từ khó.'),
    me: renderMe
  };

  function updateBadge() {
    const n = Store.dueWords().length;
    const b = $('#reviewBadge');
    b.hidden = !n;
    b.textContent = n > 99 ? '99+' : n;
  }

  function show(tab) {
    currentTab = tab;
    updateBadge();
    document.querySelectorAll('#tabbar button').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
    $('#screen').scrollTop = 0;
    TABS[tab]();
  }

  document.querySelectorAll('#tabbar button').forEach(b => {
    b.onclick = () => show(b.dataset.tab);
  });
  window.addEventListener('store-change', updateBadge);

  // Giọng đọc tải chậm trên một số máy → vẽ lại banner khi có
  if (window.speechSynthesis) {
    speechSynthesis.addEventListener && speechSynthesis.addEventListener('voiceschanged', () => {
      if (currentTab === 'learn' && !document.body.classList.contains('in-lesson')) renderLearn();
    });
  }

  show('learn');
})();
