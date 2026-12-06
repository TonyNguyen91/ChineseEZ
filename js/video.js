/* Video bài giảng hoạt hình dựng ngay trong trình duyệt: SVG + CSS + giọng đọc máy + phụ đề
 * Kịch bản lấy từ js/data/videos.js (window.VIDEOS)
 */
window.Video = (function () {
  const $ = (sel, root = document) => root.querySelector(sel);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  let V = null;

  function has(id) { return !!(window.VIDEOS && window.VIDEOS[id]); }

  function play(lessonId, opts = {}) {
    const script = window.VIDEOS && window.VIDEOS[lessonId];
    if (!script) return opts.onClose && opts.onClose();
    const lesson = CourseUtil.flatLessons().find(l => l.id === lessonId);
    V = { id: lessonId, lesson, script, scene: 0, beat: 0, speed: 1, subs: true, paused: false, token: 0, opts, startedAt: Date.now(), interrupted: false };
    document.body.classList.add('in-lesson');
    shell();
    run();
  }

  function shell() {
    const total = V.script.scenes.length;
    $('#screen').innerHTML = `
      <div class="video">
        <header class="video-top">
          <button class="icon-btn light" id="vdClose" aria-label="Đóng">✕</button>
          <div class="video-title">${esc(V.lesson ? V.lesson.title : '')}<small id="vdScene"></small></div>
          <button class="pill" id="vdSkip">Bỏ qua ›</button>
        </header>
        <div id="vdStage"></div>
        <div class="video-sub" id="vdSub"></div>
        <div class="video-dots" id="vdDots">${V.script.scenes.map((s, i) => `<i data-i="${i}"></i>`).join('')}</div>
        <div class="video-ctl">
          <button class="vc" id="vdPrev" aria-label="Cảnh trước">⏮</button>
          <button class="vc main" id="vdPlay" aria-label="Phát/tạm dừng">⏸</button>
          <button class="vc" id="vdNext" aria-label="Cảnh sau">⏭</button>
          <button class="vc txt" id="vdSpeed">1×</button>
          <button class="vc txt on" id="vdCC">CC</button>
        </div>
      </div>`;
    $('#vdClose').onclick = $('#vdSkip').onclick = () => close(false);
    $('#vdPlay').onclick = togglePause;
    $('#vdPrev').onclick = () => jump(-1);
    $('#vdNext').onclick = () => jump(+1);
    $('#vdSpeed').onclick = () => {
      V.speed = V.speed === 1 ? 0.75 : 1;
      $('#vdSpeed').textContent = V.speed === 1 ? '1×' : '0.75×';
    };
    $('#vdCC').onclick = () => {
      V.subs = !V.subs;
      $('#vdCC').classList.toggle('on', V.subs);
      $('#vdSub').classList.toggle('hidden', !V.subs);
    };
    $('#vdDots').querySelectorAll('i').forEach(d => d.onclick = () => goto(+d.dataset.i));
  }

  function close(finished) {
    if (!V) return;
    V.token += 1;
    if (window.speechSynthesis) speechSynthesis.cancel();
    Store.addStudy(Math.round((Date.now() - V.startedAt) / 1000));
    Store.markVideo(V.id);
    document.body.classList.remove('in-lesson');
    const o = V.opts;
    V = null;
    if (o.onClose) o.onClose(finished);
  }

  function togglePause() {
    V.paused = !V.paused;
    $('#vdPlay').textContent = V.paused ? '▶' : '⏸';
    if (V.paused) { V.interrupted = true; if (window.speechSynthesis) speechSynthesis.cancel(); }
  }

  function goto(i) {
    V.scene = Math.max(0, Math.min(V.script.scenes.length - 1, i));
    V.beat = 0;
    V.paused = false;
    $('#vdPlay').textContent = '⏸';
    if (window.speechSynthesis) speechSynthesis.cancel();
    run();
  }
  const jump = d => {
    if (V.scene + d >= V.script.scenes.length) { V.token += 1; if (window.speechSynthesis) speechSynthesis.cancel(); return ending(); }
    goto(V.scene + d);
  };

  function dots() {
    $('#vdDots').querySelectorAll('i').forEach((d, i) => { d.className = i < V.scene ? 'done' : i === V.scene ? 'cur' : ''; });
  }

  /* Dựng cảnh: nền + nhân vật */
  function drawScene(sc) {
    $('#vdStage').innerHTML = Characters.scene(sc.bg, sc.chars);
    $('#vdScene').textContent = ` · ${sc.title}`;
    dots();
  }

  function setSub(b) {
    const el = $('#vdSub');
    if (!el) return;
    const who = Characters.nameOf(b.who);
    if (b.sub) {
      el.innerHTML = `<div class="sub-who">${esc(who)}</div><div class="sub-h hz">${esc(b.sub.h)}</div><div class="sub-p">${esc(b.sub.p)}</div><div class="sub-v">${esc(b.sub.v)}</div>${b.lang === 'vi' ? `<div class="sub-line">${esc(b.say)}</div>` : ''}`;
    } else {
      el.innerHTML = `<div class="sub-who">${esc(who)}</div><div class="sub-line">${esc(b.say)}</div>`;
    }
  }

  function setActors(sc, speaker, mood) {
    $('#vdStage').querySelectorAll('.actor').forEach(a => {
      const id = a.dataset.who;
      const talking = id === speaker;
      Characters.setMood(a, id, talking ? (mood === 'talk' || !mood ? 'talk' : mood) : 'normal', talking && (mood === 'talk' || !mood || mood === 'happy' || mood === 'think'));
    });
  }

  async function speakBeat(b) {
    const rate = (b.lang === 'zh' ? 0.85 : 1) * V.speed;
    const minMs = (b.say.length * (b.lang === 'zh' ? 260 : 75)) / V.speed;
    await Promise.all([TTS.speak(b.say, { lang: b.lang === 'zh' ? 'zh-CN' : 'vi-VN', rate }), sleep(Math.min(minMs, 9000))]);
  }

  /* Vòng chạy chính: duyệt từng cảnh, từng lời thoại */
  async function run() {
    const tok = ++V.token;
    const alive = () => V && V.token === tok;
    while (alive() && V.scene < V.script.scenes.length) {
      const sc = V.script.scenes[V.scene];
      drawScene(sc);
      if (sc.intro && V.beat === 0) {
        const b = { who: 'panda', lang: 'vi', say: sc.intro, mood: 'talk' };
        setSub(b);
        await speakBeat(b);
        if (!alive()) return;
      }
      for (; V.beat < sc.beats.length; V.beat++) {
        const b = sc.beats[V.beat];
        let again = true;
        while (again && alive()) {
          again = false;
          setSub(b);
          setActors(sc, b.who, b.mood);
          V.interrupted = false;
          await speakBeat(b);
          if (!alive()) return;
          while (V.paused && alive()) await sleep(120);
          if (V.interrupted) again = true; // bị tạm dừng giữa chừng → đọc lại câu này
        }
        if (!alive()) return;
        setActors(sc, null, 'normal');
        await sleep(250 / V.speed);
      }
      V.scene += 1;
      V.beat = 0;
    }
    if (alive()) ending();
  }

  function ending() {
    V.token += 1;
    $('#vdStage').innerHTML = `<div class="video-end">${Characters.panda('praise', 120)}<h3>Xem xong rồi!</h3><p class="muted">Bắt đầu học thôi nào.</p></div>`;
    $('#vdSub').innerHTML = '';
    $('.video-ctl').innerHTML = '<button class="btn primary block" id="vdDone">Vào học</button><button class="btn ghost block" id="vdAgain">Xem lại</button>';
    $('#vdDone').onclick = () => close(true);
    $('#vdAgain').onclick = () => { const o = V.opts; const id = V.id; Store.markVideo(id); V = null; play(id, o); };
  }

  return { play, has };
})();
