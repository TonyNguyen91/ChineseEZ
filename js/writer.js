/* Luyện viết chữ Hán: xem thứ tự nét (hoạt ảnh) + tập viết bằng ngón tay, chấm từng nét
 * Dữ liệu nét lấy từ js/data/strokes.js (hanzi-writer-data / Make Me a Hanzi, Arphic Public License), nạp khi cần.
 * Không dùng thư viện ngoài — phần vẽ và chấm nét tự viết.
 */
window.Writer = (function () {
  const $ = (sel, root = document) => root.querySelector(sel);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const isHan = c => c >= '一' && c <= '鿿';
  let loading = null;
  let W = null;

  function loadData() {
    if (window.STROKES) return Promise.resolve();
    if (loading) return loading;
    loading = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = 'js/data/strokes.js';
      s.onload = resolve;
      s.onerror = () => { loading = null; reject(new Error('load')); };
      document.head.appendChild(s);
    });
    return loading;
  }

  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  function pathLen(pts) { let L = 0; for (let i = 1; i < pts.length; i++) L += dist(pts[i - 1], pts[i]); return L; }
  function resample(pts, n) {
    const L = pathLen(pts);
    if (L === 0) return Array.from({ length: n }, () => pts[0]);
    const out = [pts[0]];
    let acc = 0, i = 1, prev = pts[0];
    const step = L / (n - 1);
    let need = step;
    while (out.length < n - 1 && i < pts.length) {
      const d = dist(prev, pts[i]);
      if (acc + d >= need) {
        const t = (need - acc) / d;
        const p = [prev[0] + (pts[i][0] - prev[0]) * t, prev[1] + (pts[i][1] - prev[1]) * t];
        out.push(p);
        prev = p; acc = 0; need = step;
      } else { acc += d; prev = pts[i]; i++; }
    }
    out.push(pts[pts.length - 1]);
    while (out.length < n) out.push(pts[pts.length - 1]);
    return out;
  }

  /* So nét người dùng với đường trung tâm của nét mẫu. Trả về độ lệch trung bình (đơn vị 1024) hoặc Infinity nếu không khớp */
  function strokeError(user, med) {
    if (user.length < 2) return Infinity;
    const ul = pathLen(user), ml = pathLen(med);
    const short = ml < 160;
    if (!short && (ul < ml * 0.45 || ul > ml * 2.4)) return Infinity;
    if (dist(user[0], med[0]) > 230 || dist(user[user.length - 1], med[med.length - 1]) > 260) return Infinity;
    const a = resample(user, 10), b = resample(med, 10);
    return a.reduce((s, p, i) => s + dist(p, b[i]), 0) / a.length;
  }
  const TOL = 150;

  /* ---------- Mở cửa sổ luyện viết cho một từ ---------- */
  function open(word, opts = {}) {
    const chars = [...word.h].filter(isHan);
    if (!chars.length) return;
    W = { word, chars, ci: 0, mode: 'learn', anim: 0, opts, done: new Set() };
    const modal = document.createElement('div');
    modal.className = 'modal writer';
    modal.innerHTML = `
      <div class="modal-card">
        <header class="modal-top">
          <div><b class="hz">${esc(word.h)}</b> <span class="py small">${esc(word.p || '')}</span><div class="vi small">${esc(word.v || '')}</div></div>
          <button class="icon-btn light" id="wrClose" aria-label="Đóng">✕</button>
        </header>
        <div class="wr-tabs" id="wrTabs"></div>
        <div class="wr-box" id="wrBox"><div class="wr-loading muted">Đang tải dữ liệu nét…</div></div>
        <div class="wr-info" id="wrInfo"></div>
        <div class="wr-btns" id="wrBtns"></div>
      </div>`;
    $('#app').appendChild(modal);
    W.modal = modal;
    $('#wrClose').onclick = close;
    loadData().then(() => { if (W) render(); }).catch(() => {
      if (W) $('#wrBox').innerHTML = '<div class="wr-loading muted">Không tải được dữ liệu nét. Kiểm tra kết nối rồi thử lại.</div>';
    });
  }

  function close() {
    if (!W) return;
    cancelAnimationFrame(W.raf);
    W.modal.remove();
    const o = W.opts;
    W = null;
    if (o.onClose) o.onClose();
  }

  function data() { return window.STROKES[W.chars[W.ci]]; }

  function render() {
    const d = data();
    $('#wrTabs').innerHTML = W.chars.length > 1
      ? W.chars.map((c, i) => `<button class="wr-tab hz ${i === W.ci ? 'on' : ''}" data-i="${i}">${esc(c)}</button>`).join('')
      : '';
    $('#wrTabs').querySelectorAll('.wr-tab').forEach(b => b.onclick = () => { W.ci = +b.dataset.i; W.mode = 'learn'; render(); });
    if (!d) {
      $('#wrBox').innerHTML = `<div class="wr-loading muted">Chưa có dữ liệu nét cho chữ “${esc(W.chars[W.ci])}”.</div>`;
      $('#wrBtns').innerHTML = '';
      return;
    }
    cancelAnimationFrame(W.raf);
    W.state = { sIdx: 0, misses: 0, drawn: [], wrongTotal: 0 };
    const strokes = d.s.map((p, i) => `<clipPath id="wcp${i}"><path d="${p}"/></clipPath>`).join('');
    $('#wrBox').innerHTML = `
      <svg id="wrSvg" viewBox="0 0 1024 1024" width="100%" style="touch-action:none">
        <rect x="2" y="2" width="1020" height="1020" fill="none" stroke="#4A4D4B" stroke-width="4"/>
        <path d="M0 0 L1024 1024 M1024 0 L0 1024 M512 0 L512 1024 M0 512 L1024 512" stroke="#3B3F3D" stroke-width="3" stroke-dasharray="14 14"/>
        <g transform="scale(1,-1) translate(0,-900)">
          <defs>${strokes}</defs>
          <g id="wrGuide" opacity="0.22">${d.s.map(p => `<path d="${p}" fill="#9CA29E"/>`).join('')}</g>
          <g id="wrDone">${d.s.map((p, i) => `<path id="wrS${i}" d="${p}" fill="#F2F2EE" style="display:none"/>`).join('')}</g>
          <g id="wrAnim"></g>
        </g>
        <g id="wrUser"></g>
      </svg>`;
    if (W.mode === 'learn') startLearn(); else startQuiz();
    buttons();
  }

  function buttons() {
    const d = data();
    $('#wrInfo').innerHTML = W.mode === 'learn'
      ? `Chữ <b class="hz">${esc(W.chars[W.ci])}</b> có <b>${d.s.length}</b> nét. Xem thứ tự nét rồi bấm “Tập viết”.`
      : `Viết từng nét theo đúng thứ tự — nét ${Math.min(W.state.sIdx + 1, d.s.length)}/${d.s.length}.`;
    const last = W.ci === W.chars.length - 1;
    $('#wrBtns').innerHTML = `
      <button class="pill" id="wrSay">🔊</button>
      <button class="pill" id="wrWatch">▶ Xem nét</button>
      ${W.mode === 'quiz' ? '<button class="pill" id="wrHint">💡 Gợi ý</button>' : ''}
      <button class="pill play" id="wrPractice">${W.mode === 'quiz' ? '↻ Viết lại' : '✏️ Tập viết'}</button>
      ${W.chars.length > 1 && W.ci < W.chars.length - 1 ? '<button class="pill" id="wrNext">Chữ sau ›</button>' : ''}`;
    $('#wrSay').onclick = () => TTS.speak(W.chars[W.ci]);
    $('#wrWatch').onclick = () => { W.mode = 'learn'; render(); };
    $('#wrPractice').onclick = () => { W.mode = 'quiz'; render(); };
    const h = $('#wrHint');
    if (h) h.onclick = () => hint();
    const nx = $('#wrNext');
    if (nx) nx.onclick = () => { W.ci += 1; W.mode = 'learn'; render(); };
  }

  /* ---------- Xem thứ tự nét ---------- */
  function startLearn() {
    const d = data();
    const svgAnim = $('#wrAnim');
    let i = 0;
    const token = ++W.anim;
    const run = () => {
      if (!W || W.anim !== token) return;
      if (i >= d.s.length) { setTimeout(() => { if (W && W.anim === token) { $('#wrDone').querySelectorAll('path').forEach(p => (p.style.display = 'none')); svgAnim.innerHTML = ''; i = 0; setTimeout(run, 300); } }, 1400); return; }
      const med = d.m[i];
      const L = pathLen(med);
      const poly = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
      poly.setAttribute('points', med.map(p => p.join(',')).join(' '));
      poly.setAttribute('fill', 'none');
      poly.setAttribute('stroke', '#FF9F1C');
      poly.setAttribute('stroke-width', '150');
      poly.setAttribute('stroke-linecap', 'round');
      poly.setAttribute('clip-path', `url(#wcp${i})`);
      poly.setAttribute('stroke-dasharray', L + 2);
      poly.setAttribute('stroke-dashoffset', L + 2);
      svgAnim.appendChild(poly);
      const t0 = performance.now();
      const dur = 450 + L * 0.9;
      const idx = i;
      const tick = now => {
        if (!W || W.anim !== token) return;
        const t = Math.min(1, (now - t0) / dur);
        poly.setAttribute('stroke-dashoffset', (L + 2) * (1 - t));
        if (t < 1) W.raf = requestAnimationFrame(tick);
        else {
          $('#wrS' + idx).style.display = '';
          poly.remove();
          i += 1;
          setTimeout(run, 220);
        }
      };
      W.raf = requestAnimationFrame(tick);
    };
    run();
  }

  /* ---------- Tập viết ---------- */
  function startQuiz() {
    W.anim += 1;
    const svg = $('#wrSvg');
    const user = $('#wrUser');
    let pts = null;
    let line = null;
    const toData = e => {
      const r = svg.getBoundingClientRect();
      const X = (e.clientX - r.left) / r.width * 1024;
      const Y = (e.clientY - r.top) / r.height * 1024;
      return [X, 900 - Y];
    };
    const toSvg = p => [p[0], 900 - p[1]];
    svg.onpointerdown = e => {
      if (W.state.sIdx >= data().s.length) return;
      svg.setPointerCapture(e.pointerId);
      pts = [toData(e)];
      line = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
      line.setAttribute('fill', 'none'); line.setAttribute('stroke', '#4FA8FF'); line.setAttribute('stroke-width', '34'); line.setAttribute('stroke-linecap', 'round'); line.setAttribute('stroke-linejoin', 'round');
      user.appendChild(line);
      line.setAttribute('points', toSvg(pts[0]).join(','));
    };
    svg.onpointermove = e => {
      if (!pts) return;
      pts.push(toData(e));
      line.setAttribute('points', pts.map(p => toSvg(p).join(',')).join(' '));
    };
    const end = () => {
      if (!pts) return;
      const got = pts; pts = null;
      judge(got, line);
    };
    svg.onpointerup = end;
    svg.onpointercancel = end;
  }

  function judge(got, line) {
    const d = data();
    const st = W.state;
    const med = d.m[st.sIdx];
    const err = got.length > 1 ? strokeError(got, med) : Infinity;
    if (err <= TOL) {
      line.remove();
      $('#wrS' + st.sIdx).style.display = '';
      SFX.correct();
      st.sIdx += 1;
      st.misses = 0;
      if (st.sIdx >= d.s.length) return complete();
      buttons();
      return;
    }
    // có khớp nét khác chưa viết không?
    let other = -1;
    for (let k = st.sIdx + 1; k < d.s.length; k++) if (strokeError(got, d.m[k]) <= TOL) { other = k; break; }
    line.setAttribute('stroke', '#FF5A5F');
    setTimeout(() => line.remove(), 450);
    SFX.wrong();
    st.misses += 1;
    st.wrongTotal += 1;
    $('#wrInfo').innerHTML = other > 0 ? '<b style="color:var(--bad)">Chưa đúng thứ tự nét.</b> Hãy viết nét kế tiếp theo thứ tự.' : '<b style="color:var(--bad)">Nét chưa đúng.</b> Thử lại hoặc bấm 💡 Gợi ý.';
    if (st.misses >= 3) hint();
  }

  /* Gợi ý: nhấp nháy nét kế tiếp */
  function hint() {
    const d = data();
    const st = W.state;
    if (st.sIdx >= d.s.length) return;
    const g = $('#wrAnim');
    g.innerHTML = `<path d="${d.s[st.sIdx]}" fill="#FF9F1C" opacity=".75"><animate attributeName="opacity" values=".15;.8;.15" dur="1s" repeatCount="3"/></path>`;
    setTimeout(() => { if (W && $('#wrAnim')) $('#wrAnim').innerHTML = ''; }, 3100);
  }

  function complete() {
    const d = data();
    const st = W.state;
    const stars = st.wrongTotal === 0 ? 3 : st.wrongTotal <= 2 ? 2 : 1;
    W.done.add(W.ci);
    Store.addXp(2 + stars);
    SFX.done();
    $('#wrInfo').innerHTML = `<b style="color:var(--green)">Hoàn thành chữ ${esc(W.chars[W.ci])}!</b> ${'★'.repeat(stars)}${'☆'.repeat(3 - stars)} <span class="muted small">(${st.wrongTotal} nét sai)</span>`;
    $('#wrAnim').innerHTML = '';
    const nextBtn = W.ci < W.chars.length - 1;
    $('#wrBtns').innerHTML = `
      <button class="pill" id="wrSay">🔊</button>
      <button class="pill" id="wrWatch">▶ Xem nét</button>
      <button class="pill" id="wrPractice">↻ Viết lại</button>
      ${nextBtn ? '<button class="pill play" id="wrNext">Chữ sau ›</button>' : '<button class="pill play" id="wrFin">Xong</button>'}`;
    $('#wrSay').onclick = () => TTS.speak(W.chars[W.ci]);
    $('#wrWatch').onclick = () => { W.mode = 'learn'; render(); };
    $('#wrPractice').onclick = () => { W.mode = 'quiz'; render(); };
    const nx = $('#wrNext'); if (nx) nx.onclick = () => { W.ci += 1; W.mode = 'quiz'; render(); };
    const fin = $('#wrFin'); if (fin) fin.onclick = close;
  }

  return { open, close, _internals: { strokeError, resample, pathLen } };
})();
