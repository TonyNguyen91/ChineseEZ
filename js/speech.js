/* Luyện nói: nhận dạng giọng nói zh-CN + ghi âm + đo cao độ (thanh điệu) + chấm điểm
 * Lưu ý: điểm chỉ là ước lượng để luyện tập (nhận dạng giọng nói của trình duyệt + đo cao độ),
 * không chính xác như app chấm phát âm thương mại.
 */
window.Speech = (function () {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const PASS = 60;
  const isHan = c => c >= '一' && c <= '鿿';

  function support() {
    if (!SR) return { ok: false, why: 'Trình duyệt này chưa hỗ trợ nhận dạng giọng nói. Hãy mở bằng Chrome trên Android.' };
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return { ok: false, why: 'Trình duyệt không cho dùng micro (cần mở bằng HTTPS).' };
    return { ok: true };
  }

  /* ---------- Chuẩn bị đáp án: từng chữ Hán ↔ âm tiết ↔ thanh điệu ---------- */
  const CHAR_PY = {}; // chữ → tập các âm tiết (có dấu) từng gặp trong khóa học
  function addCharPinyin(h, p) {
    const chars = [...h].filter(isHan);
    const syl = Pinyin.syllables(p);
    const items = alignSyllables(chars, syl);
    chars.forEach((c, i) => { if (items[i]) (CHAR_PY[c] = CHAR_PY[c] || new Set()).add(items[i].toLowerCase()); });
  }
  /* Khớp chữ ↔ âm tiết; chữ 儿 (er hóa) gộp vào âm tiết trước */
  function alignSyllables(chars, syl) {
    const out = [];
    let si = 0;
    for (let i = 0; i < chars.length; i++) {
      if (chars[i] === '儿' && i > 0 && out[i - 1] && /[^e]r$/.test(Pinyin.strip(syl[si - 1] || '')) && syl.length < chars.length) {
        out.push(out[i - 1]);
        continue;
      }
      out.push(syl[si++] || null);
    }
    return out;
  }
  let built = false;
  function buildMap() {
    if (built || !window.COURSE) return;
    built = true;
    COURSE.chapters.forEach(c => c.lessons.forEach(l => {
      l.words.forEach(w => { addCharPinyin(w.h, w.p); if (w.ex) addCharPinyin(w.ex.h, w.ex.p); });
      (l.sentences || []).forEach(s => addCharPinyin(s.h.join(''), s.p));
    }));
    Object.values(window.LESSON_EXTRA || {}).forEach(e => {
      if (e.grammar) e.grammar.examples.forEach(s => addCharPinyin(s.h.join(''), s.p));
      if (e.dialogue) e.dialogue.forEach(l => addCharPinyin(l.h, l.p));
    });
  }

  /* Đáp án: [{ c, syl, tone (đã tính biến điệu), scored }] */
  function prepTarget(h, p) {
    buildMap();
    const chars = [...h].filter(isHan);
    const syl = alignSyllables(chars, Pinyin.syllables(p));
    const tones = syl.map(s => (s ? Pinyin.tone(s) : 5));
    // biến điệu thanh 3: 3 + 3 → 2 + 3
    for (let i = 0; i < tones.length - 1; i++) if (tones[i] === 3 && tones[i + 1] === 3) tones[i] = 2;
    return chars.map((c, i) => ({ c, syl: syl[i], tone: tones[i], scored: !!syl[i] && tones[i] !== 5 && !(c === '儿' && syl[i] === syl[i - 1]) }));
  }

  /* ---------- Chuẩn hóa kết quả nhận dạng ---------- */
  const DIGITS = '〇一二三四五六七八九';
  function numToZh(n) {
    n = +n;
    if (n < 10) return DIGITS[n];
    if (n < 20) return '十' + (n % 10 ? DIGITS[n % 10] : '');
    if (n < 100) return DIGITS[Math.floor(n / 10)] + '十' + (n % 10 ? DIGITS[n % 10] : '');
    return String(n).split('').map(d => DIGITS[+d]).join('');
  }
  function normText(t) {
    return [...String(t || '').replace(/\d+/g, m => numToZh(m))].filter(isHan);
  }

  /* LCS giữa chữ đáp án và chữ nhận dạng được → mảng chỉ số khớp */
  function lcsPairs(a, b) {
    const n = a.length, m = b.length;
    const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) {
      dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
    const pairs = [];
    let i = 0, j = 0;
    while (i < n && j < m) {
      if (a[i] === b[j]) { pairs.push([i, j]); i++; j++; }
      else if (dp[i + 1][j] >= dp[i][j + 1]) i++;
      else j++;
    }
    return pairs;
  }

  function fullPy(c) { return CHAR_PY[c] || null; }
  function basePy(c) { const s = fullPy(c); return s ? new Set([...s].map(x => Pinyin.strip(x))) : null; }

  /* So khớp chữ: trả về [{ c, status: ok|near|bad, got }] */
  function matchChars(target, recChars) {
    const t = target.map(x => x.c);
    const pairs = lcsPairs(t, recChars);
    const res = t.map(c => ({ c, status: 'bad', got: '' }));
    const usedR = new Set();
    pairs.forEach(([i, j]) => { res[i].status = 'ok'; res[i].got = recChars[j]; usedR.add(j); });
    // chữ chưa khớp: tìm chữ nhận dạng chưa dùng trong cùng khoảng, giống âm (đồng âm → ok, khác thanh → near)
    const anchorsT = [-1, ...pairs.map(p => p[0]), t.length];
    const anchorsR = [-1, ...pairs.map(p => p[1]), recChars.length];
    for (let k = 0; k < anchorsT.length - 1; k++) {
      const ts = []; const rs = [];
      for (let i = anchorsT[k] + 1; i < anchorsT[k + 1]; i++) ts.push(i);
      for (let j = anchorsR[k] + 1; j < anchorsR[k + 1]; j++) rs.push(j);
      ts.forEach(i => {
        const want = fullPy(t[i]);
        const wantBase = basePy(t[i]);
        for (const j of rs) {
          if (usedR.has(j)) continue;
          const g = recChars[j];
          const gp = fullPy(g);
          if (!gp || !want) continue;
          if ([...gp].some(x => want.has(x))) { res[i].status = 'ok'; res[i].got = g; usedR.add(j); return; }
          const gb = basePy(g);
          if ([...gb].some(x => wantBase.has(x))) { res[i].status = 'near'; res[i].got = g; res[i].note = 'tone'; usedR.add(j); return; }
        }
      });
    }
    return res;
  }

  /* ---------- Phân tích cao độ ---------- */
  const TEMPLATES = {
    1: [0, 0, 0, 0, 0],
    2: [-2.5, -1.5, 0, 1.5, 2.5],
    3: [1, -1.5, -3, -2, 1.5],
    4: [3, 1.5, 0, -1.5, -3]
  };
  // mức vẽ biểu đồ (thang 1–5 của thanh điệu)
  const LEVELS = { 1: [4.6, 4.6], 2: [3, 4.6], 3: [2.4, 1, 3.4], 4: [4.8, 1.2] };

  function median(a) { const s = a.slice().sort((x, y) => x - y); return s.length ? s[Math.floor(s.length / 2)] : 0; }

  /* frames: [{ t (ms), f0 (Hz, 0 = vô thanh), rms }] → đường cao độ semitone */
  function cleanPitch(frames) {
    const pts = frames.filter(f => f.f0 > 0).map(f => ({ t: f.t, st: 0, f0: f.f0 }));
    if (pts.length < 4) return [];
    const med = median(pts.map(p => p.f0));
    pts.forEach(p => { p.st = 12 * Math.log2(p.f0 / med); });
    // bỏ nhảy quãng tám / nhiễu
    const ok = pts.filter((p, i) => {
      const nb = [pts[i - 1], pts[i + 1]].filter(Boolean);
      return nb.length === 0 || nb.some(n => Math.abs(n.st - p.st) < 4);
    }).filter(p => Math.abs(p.st) < 14);
    // làm mượt trung vị 3 điểm
    return ok.map((p, i) => {
      const w = [ok[i - 1], p, ok[i + 1]].filter(Boolean).map(x => x.st);
      return { t: p.t, st: median(w) };
    });
  }

  function resample(seg, n) {
    const out = [];
    for (let k = 0; k < n; k++) {
      const a = Math.floor(k * seg.length / n);
      const b = Math.max(a + 1, Math.floor((k + 1) * seg.length / n));
      const sl = seg.slice(a, b);
      out.push(sl.reduce((s, x) => s + x.st, 0) / sl.length);
    }
    return out;
  }

  /* Chia đường cao độ thành N âm tiết: theo các đoạn có tiếng (nếu khớp số lượng), không thì chia đều theo thời gian có tiếng */
  function segmentSyllables(line, n) {
    if (!line.length || n < 1) return [];
    const runs = [];
    let cur = [line[0]];
    for (let i = 1; i < line.length; i++) {
      if (line[i].t - line[i - 1].t > 140) { runs.push(cur); cur = []; }
      cur.push(line[i]);
    }
    runs.push(cur);
    const good = runs.filter(r => r.length >= 3);
    if (good.length === n) return good;
    const flat = line;
    const out = [];
    for (let k = 0; k < n; k++) out.push(flat.slice(Math.floor(k * flat.length / n), Math.floor((k + 1) * flat.length / n)));
    return out;
  }

  function classify(contour) {
    let best = null;
    [1, 2, 3, 4].forEach(t => {
      const m = contour.reduce((s, x) => s + x, 0) / contour.length;
      const err = contour.reduce((s, x, i) => s + Math.abs(x - m - TEMPLATES[t][i]), 0) / contour.length;
      if (!best || err < best.err) best = { tone: t, err };
    });
    return best;
  }
  function toneError(contour, t) {
    const m = contour.reduce((s, x) => s + x, 0) / contour.length;
    return contour.reduce((s, x, i) => s + Math.abs(x - m - TEMPLATES[t][i]), 0) / contour.length;
  }

  const TONE_TIPS = {
    1: 'thanh 1 cần giữ ngang và cao',
    2: 'thanh 2 chưa lên đủ cao',
    3: 'thanh 3 chưa xuống đủ thấp',
    4: 'thanh 4 chưa dứt khoát, cần rơi mạnh từ cao xuống thấp'
  };

  /* Chấm toàn bộ: trả về { total, charPct, tonePct, chars, text, tips, chart, pitchOK, heard } */
  function score(h, p, rec) {
    const target = prepTarget(h, p);
    const alts = (rec.alts && rec.alts.length ? rec.alts : [rec.text || '']).map(normText);
    let best = null;
    alts.forEach(a => {
      const chars = matchChars(target, a);
      const pct = chars.reduce((s, c) => s + (c.status === 'ok' ? 100 : c.status === 'near' ? 60 : 0), 0) / Math.max(1, chars.length);
      if (!best || pct > best.pct) best = { chars, pct, rec: a };
    });
    const heard = best.rec.join('');
    if (!heard) return { total: 0, charPct: 0, tonePct: null, chars: best.chars.map(c => Object.assign({}, c, { status: 'bad' })), heard: '', tips: ['Không nghe rõ, thử lại nhé.'], pitchOK: false, empty: true, target };

    // thanh điệu
    let tonePct = null;
    const tips = [];
    let chart = null;
    const line = cleanPitch(rec.frames || []);
    const scoredIdx = target.map((x, i) => (x.scored ? i : -1)).filter(i => i >= 0);
    const pitchOK = line.length >= 6 && target.length >= 1;
    if (pitchOK) {
      const segs = segmentSyllables(line, target.length);
      const lo = percentile(line.map(x => x.st), 0.1);
      const hi = Math.max(percentile(line.map(x => x.st), 0.9), lo + 4);
      chart = { segs: [] };
      const toneScores = [];
      segs.forEach((seg, i) => {
        const tg = target[i];
        if (!tg) return;
        const lv = resample(seg.length ? seg : [{ st: 0 }], 5);
        chart.segs.push({ tone: tg.tone, user: lv.map(v => clamp(1 + 4 * (v - lo) / (hi - lo), 0.4, 5.6)) });
        if (!tg.scored || seg.length < 3) return;
        const err = toneError(lv, tg.tone);
        const sc = clamp(Math.round(100 - err * 22), 0, 100);
        best.chars[i].toneScore = sc;
        toneScores.push(sc);
        if (best.chars[i].status === 'ok' && sc < 45) {
          best.chars[i].status = 'near';
          best.chars[i].note = 'tone';
          const got = classify(lv);
          best.chars[i].tip = `${tg.c}: ${TONE_TIPS[tg.tone]}` + (got.tone !== tg.tone ? ` (bạn đọc giống thanh ${got.tone})` : '');
        }
      });
      if (toneScores.length) tonePct = Math.round(toneScores.reduce((a, b) => a + b, 0) / toneScores.length);
    }
    best.chars.forEach((c, i) => {
      const tg = target[i];
      c.py = tg.syl || '';
      c.tone = tg.tone;
      if (c.status === 'near' && c.note === 'tone' && !c.tip && c.got && c.got !== c.c) c.tip = `${c.c}: bạn đọc gần giống “${c.got}” — sai thanh điệu`;
      if (c.status === 'near' && c.tip) tips.push(c.tip);
      if (c.status === 'bad') tips.push(`${c.c} (${c.py}): chưa nghe rõ chữ này`);
    });
    const charPct = Math.round(best.pct);
    const total = tonePct == null ? charPct : Math.round(charPct * 0.7 + tonePct * 0.3);
    return { total: clamp(total, 0, 100), charPct, tonePct, chars: best.chars, heard, tips: tips.slice(0, 3), chart, pitchOK, target };
  }

  function percentile(a, q) { const s = a.slice().sort((x, y) => x - y); return s[Math.min(s.length - 1, Math.floor(q * s.length))]; }
  function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }

  /* ---------- Vẽ biểu đồ thanh điệu (mẫu xám nét đứt + giọng bạn màu cam) ---------- */
  function chartSVG(chart) {
    if (!chart || !chart.segs.length) return '';
    const n = chart.segs.length;
    const W = 300, H = 110, pad = 8, cw = (W - pad * 2) / n;
    const y = lv => H - 14 - (lv - 0.4) / 5.2 * (H - 28);
    let body = '';
    chart.segs.forEach((s, i) => {
      const x0 = pad + i * cw + 3, x1 = pad + (i + 1) * cw - 3;
      const tpl = LEVELS[s.tone];
      if (tpl) {
        const pts = tpl.map((lv, k) => `${(x0 + (x1 - x0) * k / (tpl.length - 1)).toFixed(1)},${y(lv).toFixed(1)}`).join(' ');
        body += `<polyline points="${pts}" fill="none" stroke="#9CA29E" stroke-width="4" stroke-dasharray="2 7" stroke-linecap="round" opacity=".8"/>`;
      }
      const up = s.user.map((lv, k) => `${(x0 + (x1 - x0) * k / 4).toFixed(1)},${y(lv).toFixed(1)}`).join(' ');
      body += `<polyline points="${up}" fill="none" stroke="#FF9F1C" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`;
      body += `<text x="${(x0 + x1) / 2}" y="${H - 2}" text-anchor="middle" font-size="11" fill="#9CA29E">${s.tone === 5 ? '·' : s.tone}</text>`;
      if (i) body += `<line x1="${pad + i * cw}" y1="6" x2="${pad + i * cw}" y2="${H - 16}" stroke="#3B3F3D" stroke-width="1"/>`;
    });
    return `<svg class="pitch-chart" viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Đường thanh điệu">${body}</svg>`;
  }

  /* ---------- Micro: ghi âm + đo cao độ ---------- */
  function autocorr(buf, sr) {
    let rms = 0;
    for (let i = 0; i < buf.length; i++) rms += buf[i] * buf[i];
    rms = Math.sqrt(rms / buf.length);
    if (rms < 0.012) return { f0: 0, rms };
    const minLag = Math.floor(sr / 400), maxLag = Math.floor(sr / 70);
    let best = 0, bestLag = 0;
    const n = buf.length - maxLag;
    let e0 = 0;
    for (let i = 0; i < n; i++) e0 += buf[i] * buf[i];
    for (let lag = minLag; lag <= maxLag; lag++) {
      let s = 0, e1 = 0;
      for (let i = 0; i < n; i++) { s += buf[i] * buf[i + lag]; e1 += buf[i + lag] * buf[i + lag]; }
      const c = s / Math.sqrt(e0 * e1 + 1e-9);
      if (c > best) { best = c; bestLag = lag; }
    }
    return best > 0.55 && bestLag ? { f0: sr / bestLag, rms } : { f0: 0, rms };
  }

  function openMic() {
    return navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: true } }).then(stream => {
      const m = { stream, frames: [], chunks: [], t0: performance.now(), timer: null, rec: null, ctx: null };
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        m.ctx = new AC();
        const src = m.ctx.createMediaStreamSource(stream);
        const an = m.ctx.createAnalyser();
        an.fftSize = 2048;
        src.connect(an);
        const buf = new Float32Array(an.fftSize);
        m.timer = setInterval(() => {
          an.getFloatTimeDomainData(buf);
          const r = autocorr(buf, m.ctx.sampleRate);
          m.frames.push({ t: performance.now() - m.t0, f0: r.f0, rms: r.rms });
        }, 25);
      } catch (e) { m.ctx = null; }
      try {
        const mime = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4'].find(t => window.MediaRecorder && MediaRecorder.isTypeSupported(t));
        m.rec = new MediaRecorder(stream, mime ? { mimeType: mime } : undefined);
        m.rec.ondataavailable = e => { if (e.data && e.data.size) m.chunks.push(e.data); };
        m.rec.start();
      } catch (e) { m.rec = null; }
      return m;
    });
  }

  function closeMic(m) {
    return new Promise(resolve => {
      if (!m) return resolve(null);
      clearInterval(m.timer);
      const finish = () => {
        m.stream.getTracks().forEach(t => t.stop());
        if (m.ctx) m.ctx.close().catch(() => {});
        const blob = m.chunks.length ? new Blob(m.chunks, { type: (m.rec && m.rec.mimeType) || 'audio/webm' }) : null;
        resolve({ frames: m.frames, url: blob ? URL.createObjectURL(blob) : null });
      };
      if (m.rec && m.rec.state !== 'inactive') { m.rec.onstop = finish; try { m.rec.stop(); } catch (e) { finish(); } } else finish();
    });
  }

  /* Nghe một lượt: trả về controller { stop(), done: Promise<{ text, alts, frames, url, pitchOK }> }
   * Có thể thay bằng window.__SPEECH_MOCK = { listen() → Promise<{text, alts, frames}> } khi kiểm thử. */
  function listen() {
    if (window.__SPEECH_MOCK) {
      let stopped;
      const p = window.__SPEECH_MOCK.listen().then(r => Object.assign({ url: null, pitchOK: !!(r.frames && r.frames.length) }, r));
      return { stop() { stopped = true; }, done: p };
    }
    let mic = null, recog = null, finished = false, settle;
    const done = new Promise(r => { settle = r; });
    const ctl = { stop() { try { if (recog) recog.stop(); } catch (e) { /* đã dừng */ } } };

    const fail = code => { if (finished) return; finished = true; closeMic(mic).then(() => settle({ error: code })); };
    const startRecog = (withMic) => {
      recog = new SR();
      recog.lang = 'zh-CN';
      recog.interimResults = false;
      recog.maxAlternatives = 3;
      recog.continuous = false;
      let got = null;
      recog.onresult = e => {
        const r = e.results[0];
        got = { text: r[0].transcript, alts: [...r].map(a => a.transcript) };
      };
      recog.onerror = e => {
        if (e.error === 'no-speech' || e.error === 'aborted') return;
        if (e.error === 'audio-capture' && withMic) {
          // Một số máy không cho nhận dạng và ghi âm dùng chung micro → ghi âm tắt, chỉ nhận dạng
          closeMic(mic).then(() => { mic = null; startRecog(false); });
          recog.onend = null;
          return;
        }
        if (e.error === 'not-allowed' || e.error === 'service-not-allowed') return fail('denied');
        if (e.error === 'network') return fail('offline');
        fail('other');
      };
      recog.onend = () => {
        if (finished) return;
        finished = true;
        closeMic(mic).then(m => settle(Object.assign({ text: '', alts: [] }, got || {}, { frames: m ? m.frames : [], url: m ? m.url : null, pitchOK: !!(m && m.frames.length) })));
      };
      try { recog.start(); } catch (err) { fail('other'); }
    };

    openMic().then(m => { mic = m; startRecog(true); }).catch(err => {
      const denied = err && (err.name === 'NotAllowedError' || err.name === 'SecurityError');
      if (denied) return fail('denied');
      // không mở được micro riêng → vẫn thử nhận dạng thuần
      startRecog(false);
    });
    return Object.assign(ctl, { done });
  }

  return { support, listen, score, chartSVG, prepTarget, normText, PASS, TONE_TIPS, _internals: { cleanPitch, segmentSyllables, toneError, matchChars, TEMPLATES } };
})();
