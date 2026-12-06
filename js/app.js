/* ChineseEZ — điều hướng & màn hình chính */
const APP_VERSION = '0.2.0';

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
        </div>
      </section>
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
        <p class="muted center small">Các bài HSK1 tiếp theo sẽ được bổ sung dần.</p>
      </section>
      <footer class="app-foot">ChineseEZ v${APP_VERSION}</footer>`;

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
        <button class="btn ghost block" id="meTest">🔊 Nghe thử giọng đọc</button>
        <button class="btn danger-ghost block" id="meReset">Xóa toàn bộ tiến độ</button>
        <p class="muted small center">Xuất / nhập tiến độ sẽ có ở bản tiếp theo.</p>
      </section>
      <footer class="app-foot">ChineseEZ v${APP_VERSION}</footer>`;
    $('#meTest').onclick = () => TTS.speak('你好，我是宝宝老师。');
    $('#meReset').onclick = () => {
      if (confirm('Xóa toàn bộ tiến độ học? Thao tác này không hoàn tác được.')) {
        Store.reset();
        renderMe();
      }
    };
  }

  const TABS = {
    learn: renderLearn,
    review: () => renderSoon('Ôn tập', 'Ôn tập thông minh: app tự nhắc những từ bạn sắp quên hoặc hay sai.'),
    speak: () => renderSoon('Luyện nói', 'Đọc vào mic, chấm điểm từng chữ và thanh điệu, nhập vai hội thoại với Lý Na.'),
    words: () => renderSoon('Sổ từ vựng', 'Danh sách từ đã học, tìm kiếm và đánh dấu từ khó.'),
    me: renderMe
  };

  function show(tab) {
    currentTab = tab;
    document.querySelectorAll('#tabbar button').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
    $('#screen').scrollTop = 0;
    TABS[tab]();
  }

  document.querySelectorAll('#tabbar button').forEach(b => {
    b.onclick = () => show(b.dataset.tab);
  });

  // Giọng đọc tải chậm trên một số máy → vẽ lại banner khi có
  if (window.speechSynthesis) {
    speechSynthesis.addEventListener && speechSynthesis.addEventListener('voiceschanged', () => {
      if (currentTab === 'learn' && !document.body.classList.contains('in-lesson')) renderLearn();
    });
  }

  show('learn');
})();
