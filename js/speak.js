/* Giao diện Luyện nói: đọc to / nói theo / nhập vai hội thoại + tab Luyện nói */
window.Speak = (function () {
  const $ = (sel, root = document) => root.querySelector(sel);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const PASS = Speech.PASS;
  let S = null;

  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const scoreClass = n => (n >= 80 ? 'good' : n >= 60 ? 'mid' : 'low');

  /* ---------- Tạo danh sách mục luyện ---------- */
  const wordItem = w => ({ type: 'word', h: w.h, p: w.p, v: w.v, say: w.say || w.h });
  const sentItem = s => ({ type: 'sentence', h: s.h.join(''), p: s.p, v: s.v });

  function dialogueItems(lesson) {
    const ex = CourseUtil.extra(lesson.id);
    if (!ex.dialogue) return [];
    return ex.dialogue.map(l => Object.assign({ type: l.s === 'minh' ? 'turn' : 'listen', who: l.s }, { h: l.h, p: l.p, v: l.v }));
  }

  function lessonItems(lesson) {
    const items = lesson.words.slice(0, 6).map(wordItem);
    (lesson.sentences || []).slice(0, 2).forEach(s => items.push(sentItem(s)));
    return items.concat(dialogueItems(lesson));
  }

  /* ---------- Phiên luyện ---------- */
  function start(items, opts) {
    const sup = Speech.support();
    document.body.classList.add('in-lesson');
    S = {
      items, idx: 0, opts, results: [], recs: {}, startedAt: Date.now(), last: null, busy: false, ctl: null,
      roleplay: items.some(i => i.type === 'listen' || i.type === 'turn')
    };
    shell();
    if (!sup.ok) return blocked(sup.why);
    step();
  }

  function shell() {
    $('#screen').innerHTML = `
      <div class="lesson speak">
        <header class="lesson-top">
          <button class="icon-btn" id="spQuit" aria-label="Thoát">✕</button>
          <div class="progress"><div class="progress-fill" id="spBar"></div></div>
          <span class="counter" id="spCount"></span>
        </header>
        <section class="lesson-body" id="spBody"></section>
        <footer class="lesson-foot" id="spFoot"></footer>
      </div>`;
    $('#spQuit').onclick = () => {
      if (S.results.length && !confirm('Thoát? Các câu đã chấm vẫn được lưu điểm, nhưng phần này chưa tính hoàn thành.')) return;
      leave(false);
    };
  }

  function stopAll() {
    if (window.speechSynthesis) speechSynthesis.cancel();
    if (S && S.ctl) { try { S.ctl.stop(); } catch (e) { /* ok */ } S.ctl = null; }
    if (S) S.token = (S.token || 0) + 1;
  }

  function leave(done, avg, count) {
    stopAll();
    if (S.startedAt) { Store.addStudy(Math.round((Date.now() - S.startedAt) / 1000)); S.startedAt = 0; }
    document.body.classList.remove('in-lesson');
    const o = S.opts;
    if (done && o.onFinish) o.onFinish(avg, count);
    else if (o.onQuit) o.onQuit();
  }

  function blocked(msg) {
    $('#spBody').innerHTML = `
      <div class="intro">
        ${Characters.panda('sad', 110)}
        <div class="bubble"><div class="bubble-title">Chưa luyện nói được</div><p>${esc(msg)}</p></div>
      </div>`;
    $('#spFoot').innerHTML = '<button class="btn primary block" id="spBack">Quay lại</button>';
    $('#spBack').onclick = () => leave(false);
  }

  function step() {
    stopAll();
    const total = S.items.length;
    $('#spBar').style.width = Math.round(S.idx / total * 100) + '%';
    $('#spCount').textContent = `${Math.min(S.idx + 1, total)}/${total}`;
    if (S.idx >= total) return finish();
    S.last = null;
    const it = S.items[S.idx];
    if (it.type === 'listen') return renderListen(it);
    renderSpeak(it);
  }
  const next = () => { S.idx += 1; step(); };

  /* Ngữ cảnh hội thoại (các câu trước đó) */
  function contextHTML(upto) {
    if (!S.roleplay) return '';
    const lines = S.items.slice(0, upto).filter(i => i.type === 'listen' || i.type === 'turn').slice(-3);
    if (!lines.length) return '';
    return `<div class="sp-context">${lines.map(l => {
      const sp = SPEAKERS[l.who] || SPEAKERS.li;
      return `<div class="sp-ctx ${sp.side}"><span class="sp-ctx-ava">${Characters.avatar(l.who, 28)}</span><span class="hz">${esc(l.h)}</span></div>`;
    }).join('')}</div>`;
  }

  /* ---------- Lượt của nhân vật khác: app đọc ---------- */
  async function renderListen(it) {
    const sp = SPEAKERS[it.who] || SPEAKERS.li;
    const tok = S.token;
    $('#spBody').innerHTML = `
      ${contextHTML(S.idx)}
      <div class="q-title">${esc(sp.name)} nói</div>
      <div class="sp-actor talking" id="spActor">${Characters.avatar(it.who, 120, 'talk')}</div>
      <div class="card sp-line">
        <div class="py small">${esc(it.p)}</div>
        <div class="hz mid">${esc(it.h)}</div>
        <div class="vi small">${esc(it.v)}</div>
      </div>
      <p class="muted center small">Nghe xong sẽ đến lượt bạn đáp lại.</p>`;
    $('#spFoot').innerHTML = '<button class="btn primary block" id="spNext">Tiếp tục</button>';
    $('#spNext').onclick = next;
    await TTS.speak(it.h);
    if (S.token !== tok) return;
    const a = $('#spActor');
    if (a) { a.classList.remove('talking'); a.innerHTML = Characters.avatar(it.who, 120, 'normal'); }
    await sleep(500);
    if (S.token === tok) next();
  }

  /* ---------- Lượt người học ---------- */
  function hanziSpans(it) {
    return [...it.h].map(c => (c >= '一' && c <= '鿿' ? `<span class="zc" data-c="${esc(c)}">${esc(c)}</span>` : `<span class="zp">${esc(c)}</span>`)).join('');
  }

  function renderSpeak(it) {
    const isTurn = it.type === 'turn';
    const kindLabel = it.type === 'word' ? 'Đọc to từ này' : it.type === 'sentence' ? 'Nói theo câu mẫu' : 'Đến lượt bạn! Đáp lại bằng:';
    $('#spBody').innerHTML = `
      ${contextHTML(S.idx)}
      <div class="q-title">${kindLabel}</div>
      <div class="card sp-card">
        ${isTurn ? `<div class="sp-role">${Characters.avatar('minh', 44)}<b>Minh (bạn)</b></div>` : ''}
        <div class="py">${esc(it.p)}</div>
        <div class="hz big" id="spHz">${hanziSpans(it)}</div>
        <div class="vi">${esc(it.v)}</div>
        <div class="speakers">
          <button class="speaker" id="spSay" aria-label="Nghe mẫu">🔊</button>
          <button class="speaker slow" id="spSlow" aria-label="Nghe chậm">🐢</button>
        </div>
      </div>
      <div id="spResult"></div>`;
    $('#spSay').onclick = () => TTS.speak(it.say || it.h);
    $('#spSlow').onclick = () => TTS.slow(it.say || it.h);
    micFooter(it);
    if (it.type !== 'turn') setTimeout(() => { if (S.items[S.idx] === it) TTS.speak(it.say || it.h); }, 250);
  }

  function micFooter(it, note) {
    const foot = $('#spFoot');
    foot.className = 'lesson-foot';
    foot.innerHTML = `
      <div class="mic-wrap">
        ${note ? `<div class="mic-note">${note}</div>` : '<div class="mic-note">Bấm mic, đọc rõ rồi chờ kết quả</div>'}
        <button class="mic-btn" id="spMic" aria-label="Bắt đầu nói">🎤</button>
        <button class="link-btn" id="spSkip">Bỏ qua lần này</button>
      </div>`;
    $('#spMic').onclick = () => toggleMic(it);
    $('#spSkip').onclick = () => { S.results.push({ skipped: true, it }); next(); };
  }

  function toggleMic(it) {
    if (S.busy) return;
    if (S.ctl) { S.ctl.stop(); return; } // bấm lần nữa để dừng
    if (window.speechSynthesis) speechSynthesis.cancel();
    if (!navigator.onLine && !window.__SPEECH_MOCK) {
      micFooter(it, 'Cần internet để chấm phát âm. Bạn có thể bỏ qua lần này.');
      return;
    }
    const btn = $('#spMic');
    btn.classList.add('rec');
    btn.textContent = '■';
    $('#spResult').innerHTML = '';
    $('.mic-note').textContent = 'Đang nghe… đọc xong bấm ■ để dừng';
    const ctl = Speech.listen();
    S.ctl = ctl;
    const tok = S.token;
    const guard = setTimeout(() => { if (S && S.ctl === ctl) ctl.stop(); }, 12000);
    ctl.done.then(rec => {
      clearTimeout(guard);
      if (!S || S.token !== tok) return;
      S.ctl = null;
      S.busy = false;
      if (rec.error) return micError(it, rec.error);
      showResult(it, rec);
    });
  }

  function micError(it, code) {
    if (code === 'denied') micFooter(it, 'Chưa được cấp quyền micro. Bấm biểu tượng ổ khóa cạnh địa chỉ trang → Quyền → bật Micro, rồi thử lại.');
    else if (code === 'offline') micFooter(it, 'Cần internet để chấm phát âm. Bạn có thể bỏ qua lần này.');
    else micFooter(it, 'Không nghe rõ, thử lại nhé.');
  }

  function showResult(it, rec) {
    const r = Speech.score(it.h, it.p, rec);
    S.last = { it, rec, r };
    if (r.empty) {
      $('#spResult').innerHTML = `<div class="card sp-res"><p class="center"><b>Không nghe rõ</b><br><span class="muted small">Đọc to hơn một chút và gần micro hơn nhé.</span></p></div>`;
      return micFooter(it, 'Bấm mic để thử lại');
    }
    const pass = r.total >= PASS;
    const prev = S.results.findIndex(x => x.it === it && !x.skipped);
    const entry = { it, score: r.total, skipped: false };
    if (prev >= 0) S.results[prev] = entry; else S.results.push(entry);
    Store.addSpeak(it, r.total);
    if (rec.url) S.recs[S.idx] = rec.url;

    $('#spResult').innerHTML = `
      <div class="card sp-res">
        <div class="sp-score ${scoreClass(r.total)}"><b>${r.total}</b><span>điểm</span></div>
        <div class="sp-sub muted small">Phát âm ${r.charPct}%${r.tonePct != null ? ` · Thanh điệu ${r.tonePct}%` : r.pitchOK ? '' : ' · (chưa đo được thanh điệu)'}</div>
        <div class="sp-chars">${r.chars.map((c, i) => `<button class="zc2 ${c.status}" data-i="${i}"><span class="py2">${esc(c.py || '')}</span><span class="hz">${esc(c.c)}</span></button>`).join('')}</div>
        <div class="sp-hint muted small" id="spHint">Bấm vào từng chữ để xem pinyin và nghe lại.</div>
        ${r.chart ? `<div class="sp-chart-title muted small">Thanh điệu: <i class="dot dash"></i> mẫu · <i class="dot solid"></i> giọng bạn</div>${Speech.chartSVG(r.chart)}` : ''}
        ${r.tips.length ? `<ul class="sp-tips">${r.tips.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
        ${r.heard ? `<div class="muted small">Máy nghe được: <span class="hz">${esc(r.heard)}</span></div>` : ''}
        <div class="sp-actions">
          ${rec.url ? '<button class="pill" id="spMine">▶ Giọng bạn</button><button class="pill" id="spCmp">⇄ So sánh</button>' : ''}
          <button class="pill" id="spRetry">↻ Đọc lại</button>
        </div>
      </div>`;
    $('#spResult').querySelectorAll('.zc2').forEach(b => b.onclick = () => {
      const c = r.chars[+b.dataset.i];
      $('#spHint').innerHTML = `<b class="hz">${esc(c.c)}</b> · ${esc(c.py)} ${c.got && c.got !== c.c ? `· máy nghe thành “${esc(c.got)}”` : ''}${c.tip ? `<br>${esc(c.tip)}` : ''}`;
      TTS.speak(c.c);
    });
    const play = url => new Promise(res => { const a = new Audio(url); a.onended = res; a.onerror = res; a.play().catch(res); });
    if (rec.url) {
      $('#spMine').onclick = () => play(rec.url);
      $('#spCmp').onclick = async () => { await TTS.speak(it.say || it.h); await sleep(250); await play(rec.url); };
    }
    $('#spRetry').onclick = () => { S.results = S.results.filter(x => x.it !== it); $('#spResult').innerHTML = ''; micFooter(it); };

    const foot = $('#spFoot');
    foot.className = 'lesson-foot ' + (pass ? 'ok' : 'bad');
    foot.innerHTML = `
      <div class="feedback">
        <div class="fb-avatar">${Characters.panda(r.total >= 90 ? 'praise' : pass ? 'happy' : 'encourage', 56)}</div>
        <div class="fb-text"><strong>${r.total >= 90 ? 'Phát âm rất chuẩn!' : pass ? 'Khá tốt!' : 'Gần được rồi, thử lại nhé!'}</strong>
        ${pass ? '' : '<div class="fb-answer">Cần từ 60 điểm để qua câu này</div>'}</div>
      </div>
      <button class="btn ${pass ? 'success' : 'danger'} block" id="spNext">${pass ? 'Tiếp tục' : 'Thử lại'}</button>
      ${pass ? '' : '<button class="btn ghost block" id="spSkip2">Bỏ qua lần này</button>'}`;
    if (pass) { SFX.correct(); $('#spNext').onclick = next; }
    else {
      SFX.wrong();
      $('#spNext').onclick = $('#spRetry').onclick;
      $('#spSkip2').onclick = () => { S.results = S.results.filter(x => x.it !== it); S.results.push({ skipped: true, it }); next(); };
    }
  }

  /* ---------- Kết thúc phiên ---------- */
  function finish() {
    const scored = S.results.filter(x => !x.skipped);
    const avg = scored.length ? Math.round(scored.reduce((a, x) => a + x.score, 0) / scored.length) : 0;
    const weak = scored.filter(x => x.score < PASS).map(x => x.it.h);
    SFX.done();
    $('#spBar').style.width = '100%';
    $('#spBody').innerHTML = `
      <div class="result">
        ${Characters.panda(avg >= 80 ? 'praise' : avg >= 60 ? 'happy' : 'encourage', 130)}
        <h2>${scored.length ? 'Luyện nói xong!' : 'Bạn đã bỏ qua tất cả'}</h2>
        <p class="muted">${esc(S.opts.title || '')}</p>
        <div class="stats">
          <div><b class="${scored.length ? scoreClass(avg) : ''}">${scored.length ? avg : '—'}</b><span>Điểm TB</span></div>
          <div><b>${scored.length}</b><span>Câu đã nói</span></div>
          <div><b>${S.results.length - scored.length}</b><span>Bỏ qua</span></div>
        </div>
        ${weak.length ? `<p class="muted">Cần luyện thêm: <span class="hz">${weak.map(esc).join('、')}</span></p>` : ''}
        ${S.roleplay && Object.keys(S.recs).length ? '<button class="btn ghost block" id="spReplay">🎧 Nghe lại cả đoạn hội thoại</button>' : ''}
        <div id="spReplayBox" class="sp-replay"></div>
      </div>`;
    $('#spFoot').className = 'lesson-foot';
    $('#spFoot').innerHTML = `<button class="btn primary block" id="spDone">${scored.length ? 'Xong' : 'Thoát'}</button>`;
    $('#spDone').onclick = () => leave(scored.length > 0, avg, scored.length);
    const rp = $('#spReplay');
    if (rp) rp.onclick = replay;
  }

  /* Nghe lại cả đoạn: nhân vật khác đọc bằng giọng máy, vai Minh là giọng thu của bạn */
  async function replay() {
    const box = $('#spReplayBox');
    const tok = S.token;
    const lines = S.items.map((it, i) => ({ it, i })).filter(x => x.it.type === 'listen' || x.it.type === 'turn');
    box.innerHTML = lines.map(x => `<div class="sp-ctx ${(SPEAKERS[x.it.who] || SPEAKERS.li).side}" data-k="${x.i}"><span class="sp-ctx-ava">${Characters.avatar(x.it.who, 28)}</span><span class="hz">${esc(x.it.h)}</span></div>`).join('');
    for (const x of lines) {
      if (S.token !== tok || !document.body.contains(box)) return;
      box.querySelectorAll('.sp-ctx').forEach(e => e.classList.toggle('active', +e.dataset.k === x.i));
      if (x.it.type === 'turn' && S.recs[x.i]) {
        await new Promise(res => { const a = new Audio(S.recs[x.i]); a.onended = res; a.onerror = res; a.play().catch(res); });
      } else {
        await TTS.speak(x.it.h);
      }
      await sleep(300);
    }
    box.querySelectorAll('.sp-ctx').forEach(e => e.classList.remove('active'));
  }

  /* ---------- Phần "Luyện nói" trong trang bài học ---------- */
  function startLesson(lesson, part, handlers) {
    const items = lessonItems(lesson);
    start(items, {
      title: `${lesson.title} · Luyện nói`,
      onQuit: handlers.onQuit,
      onFinish: (avg, count) => {
        const res = Store.finishPart(lesson, part.id, avg, [], new Set());
        handlers.onDone(res, avg);
      }
    });
  }

  /* ---------- Tab Luyện nói ---------- */
  function learnedLessons() {
    return CourseUtil.flatLessons().filter(l => Store.dev() || Store.lesson(l.id));
  }

  function renderTab(refresh) {
    const sup = Speech.support();
    const learned = learnedLessons();
    const days = Store.speakDays(7);
    const today = Store.speakAvgToday();
    const weak = Store.weakSpeak(PASS).slice(0, 10);
    const maxN = 100;
    const dlg = learned.filter(l => CourseUtil.extra(l.id).dialogue);
    $('#screen').innerHTML = `
      <header class="page-top"><h1>Luyện nói</h1></header>
      <section class="speak-home">
        <div class="hello">
          ${Characters.panda(today == null ? 'talk' : today >= 70 ? 'praise' : 'happy', 84)}
          <div class="bubble">
            ${today == null
              ? '<div class="bubble-title">Hôm nay chưa luyện nói</div><p>Chọn một kiểu luyện bên dưới nhé.</p>'
              : `<div class="bubble-title">Hôm nay: <span class="accent">${today}</span> điểm</div><p>Luyện đều mỗi ngày sẽ nói tự nhiên hơn.</p>`}
          </div>
        </div>
        ${sup.ok ? '' : `<div class="banner warn" style="margin:0">${esc(sup.why)}</div>`}
        ${learned.length === 0 ? '<div class="banner warn" style="margin:0">Hãy học xong ít nhất một phần của bài đầu tiên ở tab <b>Học</b> để có từ luyện nói.</div>' : ''}
        <div class="card chart7">
          <div class="chart7-title">Điểm trung bình 7 ngày</div>
          <div class="bars">${days.map(d => `<div class="bar-col"><div class="bar-val">${d.avg == null ? '' : d.avg}</div><div class="bar" style="height:${d.avg == null ? 3 : Math.max(6, d.avg / maxN * 80)}px" data-has="${d.avg == null ? 0 : 1}"></div><div class="bar-day">${d.day}</div></div>`).join('')}</div>
        </div>
        <button class="mode-card" id="spWords" ${sup.ok && learned.length ? '' : 'disabled'}><span class="mode-ico">🔤</span><span><b>Luyện từ</b><small>Đọc to 8 từ — ưu tiên từ điểm thấp</small></span></button>
        <button class="mode-card" id="spSents" ${sup.ok && learned.length ? '' : 'disabled'}><span class="mode-ico">🗣️</span><span><b>Nói theo câu</b><small>Nghe câu mẫu rồi nói lại, chấm từng chữ</small></span></button>
        <div class="section-h">Nhập vai hội thoại <span class="muted small">(bạn là Minh)</span></div>
        ${dlg.length ? dlg.map(l => `<button class="mode-card role" data-l="${l.id}" ${sup.ok ? '' : 'disabled'}><span class="mode-ico">${CourseUtil.extra(l.id).icon || '💬'}</span><span><b>${esc(l.title)}</b><small>${CourseUtil.extra(l.id).dialogue.length} câu · cùng ${esc((SPEAKERS[CourseUtil.extra(l.id).dialogue.find(x => x.s !== 'minh').s] || SPEAKERS.li).name)}</small></span></button>`).join('') : '<p class="muted small">Học xong bài có “Bài khóa” để mở hội thoại nhập vai.</p>'}
        <div class="section-h">Từ phát âm yếu <span class="muted small">(dưới ${PASS} điểm)</span></div>
        ${weak.length ? `<div class="card weak-list">${weak.map(w => `<div class="weak-row"><span class="hz">${esc(w.h)}</span><span class="py small">${esc(w.p || '')}</span><b class="${scoreClass(w.last)}">${w.last}</b></div>`).join('')}</div>
        <button class="btn ghost block" id="spWeak" ${sup.ok ? '' : 'disabled'}>Luyện lại các từ yếu</button>` : '<p class="muted small">Chưa có từ nào yếu. Tốt lắm!</p>'}
      </section>
      <footer class="app-foot">ChineseEZ v${window.APP_VERSION || ''}</footer>`;

    const back = () => refresh();
    const run = (items, title) => items.length ? start(items, { title, onQuit: back, onFinish: back }) : null;

    const w = $('#spWords');
    if (w) w.onclick = () => run(pickWords(8), 'Luyện từ');
    const s = $('#spSents');
    if (s) s.onclick = () => run(pickSentences(6), 'Nói theo câu');
    document.querySelectorAll('.mode-card.role').forEach(b => b.onclick = () => {
      const l = learned.find(x => x.id === b.dataset.l);
      run(dialogueItems(l), `Nhập vai: ${l.title}`);
    });
    const wk = $('#spWeak');
    if (wk) wk.onclick = () => run(weak.slice(0, 8).map(x => ({ type: 'word', h: x.h, p: x.p || '', v: x.v || '', say: x.h })), 'Luyện lại từ yếu');
  }

  function pickWords(n) {
    const learned = learnedLessons();
    const pool = [];
    learned.forEach(l => l.words.forEach(w => pool.push(wordItem(w))));
    const weakSet = new Set(Store.weakSpeak(PASS).map(x => x.h));
    const weak = LessonPlayer.shuffle(pool.filter(x => weakSet.has(x.h)));
    const never = LessonPlayer.shuffle(pool.filter(x => !Store.speakOf(x.h)));
    const rest = LessonPlayer.shuffle(pool.filter(x => Store.speakOf(x.h) && !weakSet.has(x.h)));
    const seen = new Set();
    return weak.concat(never, rest).filter(x => !seen.has(x.h) && seen.add(x.h)).slice(0, n);
  }

  function pickSentences(n) {
    const pool = [];
    learnedLessons().forEach(l => {
      (l.sentences || []).forEach(s => pool.push(sentItem(s)));
      const ex = CourseUtil.extra(l.id);
      if (ex.grammar) ex.grammar.examples.forEach(s => pool.push(sentItem(s)));
    });
    const seen = new Set();
    return LessonPlayer.shuffle(pool).filter(x => !seen.has(x.h) && seen.add(x.h)).slice(0, n);
  }

  return { start, startLesson, renderTab, lessonItems, support: Speech.support };
})();
