/* Phát âm bằng giọng đọc của máy (Web Speech API)
 * - Chọn giọng tốt nhất cho zh-CN và vi-VN (ưu tiên giọng Google / Natural), người dùng có thể tự chọn giọng.
 * - Câu tiếng Việt có lẫn chữ Hán: tự tách, phần chữ Hán đọc bằng giọng Trung, phần còn lại bằng giọng Việt.
 * - Ký hiệu pinyin trong câu tiếng Việt viết dạng {b} hoặc {ma=妈}: giọng Trung đọc âm mẫu chuẩn (b → 玻 bō)
 *   thay vì để giọng Việt đánh vần chữ cái. Hiển thị dùng TTS.plain(text) → "b", "ma".
 * - Không thấy giọng tiếng Việt trong danh sách: vẫn đọc với lang vi-VN (Android tự chọn giọng); người dùng có thể tắt giọng Việt. */
window.TTS = (function () {
  const synth = window.speechSynthesis;
  const PREF_KEY = 'chineseez.voice';
  const HAN = /[㐀-鿿豈-﫿]/;
  const HAN_RUN = /[㐀-鿿豈-﫿][㐀-鿿豈-﫿，。？！、：；…（）“”0-9０-９]*/g;
  let voices = [];
  let zhVoice = null;
  let viVoice = null;
  let token = 0;
  const live = []; // giữ tham chiếu utterance (Chrome Android hay "mất" onend nếu bị thu gom)
  const warned = {};
  let onMissing = null;

  function norm(lang) { return String(lang || '').replace('_', '-').toLowerCase(); }

  function prefs() {
    try { return JSON.parse(localStorage.getItem(PREF_KEY)) || {}; } catch (e) { return {}; }
  }

  /* Chấm điểm giọng: đúng ngôn ngữ trước, rồi giọng chất lượng cao */
  function scoreZh(v) {
    const l = norm(v.lang);
    if (/^(zh-hk|yue|zh-yue)/.test(l) || /cantonese|粤|粵|香港/i.test(v.name)) return -1;
    let s = 0;
    if (l === 'zh-cn' || l === 'cmn-cn' || l === 'cmn-hans-cn' || l === 'zh-hans-cn') s = 50;
    else if (/^(zh|cmn)/.test(l) && !/tw|hant/.test(l)) s = 30;
    else if (/^(zh|cmn)/.test(l)) s = 10; // Đài Loan: vẫn là tiếng Phổ thông, dùng khi không còn giọng khác
    else return -1;
    return s + quality(v);
  }

  function scoreVi(v) {
    if (!/^vi/.test(norm(v.lang))) return -1;
    return 50 + quality(v);
  }

  function quality(v) {
    let q = 0;
    if (/natural|neural|online|premium|enhanced/i.test(v.name)) q += 8;
    if (/google/i.test(v.name)) q += 6;
    if (/compact|eloquence|espeak/i.test(v.name)) q -= 10;
    if (v.default) q += 1;
    return q;
  }

  function best(scoreFn, prefName) {
    if (prefName) {
      const p = voices.find(v => v.name === prefName && scoreFn(v) >= 0);
      if (p) return p;
    }
    let top = null, ts = -1;
    voices.forEach(v => { const s = scoreFn(v); if (s > ts) { ts = s; top = v; } });
    return ts >= 0 ? top : null;
  }

  function pickVoices() {
    if (!synth) return;
    voices = synth.getVoices() || [];
    const pr = prefs();
    zhVoice = best(scoreZh, pr.zh);
    viVoice = best(scoreVi, pr.vi);
  }

  if (synth) {
    pickVoices();
    if (synth.addEventListener) synth.addEventListener('voiceschanged', pickVoices);
    else synth.onvoiceschanged = pickVoices;
  }

  /* Đổi ký hiệu {b} / {ma=妈} thành chữ hiển thị */
  function plain(text) {
    return String(text || '').replace(/\{([^{}=]+)(=[^{}]*)?\}/g, '$1');
  }

  /* Âm Hán để đọc cho một ký hiệu pinyin */
  function soundOf(key, explicit) {
    if (explicit) return explicit;
    const P = window.PRON;
    const it = P && P.find ? P.find(key) : null;
    return it ? it.h : key;
  }

  /* Tách câu thành các đoạn {lang, text}; gộp các đoạn tiếng Trung liền nhau */
  function segments(text, lang) {
    text = String(text || '');
    if (lang.startsWith('zh')) return [{ lang: 'zh', text: plain(text) }];
    const raw = [];
    let last = 0;
    text.replace(/\{([^{}=]+)(?:=([^{}]*))?\}/g, (m, key, ex, idx) => {
      if (idx > last) raw.push({ lang: 'vi', text: text.slice(last, idx) });
      raw.push({ lang: 'zh', text: soundOf(key.trim(), ex) });
      last = idx + m.length;
      return m;
    });
    if (last < text.length) raw.push({ lang: 'vi', text: text.slice(last) });
    // Chữ Hán lẫn trong câu tiếng Việt → đọc bằng giọng Trung
    const out = [];
    raw.forEach(sg => {
      if (sg.lang !== 'vi' || !HAN.test(sg.text)) { out.push(sg); return; }
      let i = 0;
      sg.text.replace(HAN_RUN, (m, idx) => {
        if (idx > i) out.push({ lang: 'vi', text: sg.text.slice(i, idx) });
        out.push({ lang: 'zh', text: m });
        i = idx + m.length;
        return m;
      });
      if (i < sg.text.length) out.push({ lang: 'vi', text: sg.text.slice(i) });
    });
    // Gộp: zh + (chỉ dấu câu/khoảng trắng) + zh → một lần đọc, đỡ ngắt quãng
    const merged = [];
    out.forEach(sg => {
      const prev = merged[merged.length - 1];
      const gap = merged[merged.length - 2];
      if (sg.lang === 'zh' && prev && prev.lang === 'vi' && /^[\s,.;:·–\-—/、]*$/.test(prev.text) && gap && gap.lang === 'zh') {
        merged.pop();
        gap.text += '，' + sg.text;
        return;
      }
      if (sg.lang === 'zh' && prev && prev.lang === 'zh') { prev.text += '，' + sg.text; return; }
      merged.push(sg);
    });
    // Bỏ đoạn tiếng Việt chỉ toàn dấu câu
    return merged.filter(sg => sg.lang === 'zh' ? sg.text.trim() : /[0-9A-Za-zÀ-ỹ]/.test(sg.text));
  }

  const sleep = ms => new Promise(r => setTimeout(r, ms));

  function warn(lang) {
    if (warned[lang]) return;
    warned[lang] = true;
    if (onMissing) onMissing(lang);
  }

  function say(text, lang, rate, my) {
    return new Promise(resolve => {
      if (my !== token) return resolve();
      const isZh = lang === 'zh';
      const voice = isZh ? zhVoice : viVoice;
      // Người dùng tắt giọng Việt → chỉ chờ cho kịp đọc phụ đề.
      // Không thấy giọng Việt trong danh sách vẫn đọc với lang vi-VN: Chrome Android thường không liệt kê đủ giọng
      // nhưng dịch vụ giọng nói của máy (Google) vẫn đọc được tiếng Việt.
      if (!isZh && prefs().viOff) {
        return setTimeout(resolve, Math.min(6000, Math.max(600, text.length * 55 / rate)));
      }
      if (!voice && voices.length) warn(lang);
      if (!isZh) text = text.replace(/\s&\s/g, ' và ').replace(/[·•]/g, ',').replace(/…/g, ' ');
      const u = new SpeechSynthesisUtterance(text);
      u.lang = voice ? voice.lang : (isZh ? 'zh-CN' : 'vi-VN');
      if (voice) u.voice = voice;
      u.rate = rate;
      let done = false;
      const fin = () => {
        if (done) return;
        done = true;
        const i = live.indexOf(u);
        if (i >= 0) live.splice(i, 1);
        resolve();
      };
      u.onend = fin;
      u.onerror = fin;
      live.push(u);
      synth.speak(u);
      // Phòng trường hợp onend không bắn trên một số máy
      setTimeout(fin, Math.max(1800, text.length * (isZh ? 520 : 130) / rate + 800));
    });
  }

  /* speak(text, { lang: 'zh-CN' | 'vi-VN', rate?, speed? })
   * rate: tốc độ của ngôn ngữ chính; speed: hệ số nhân chung (video tua nhanh/chậm). */
  async function speak(text, opts = {}) {
    if (!synth || !text) return;
    const my = ++token;
    if (synth.speaking || synth.pending) {
      synth.cancel();
      await sleep(60); // Chrome Android đôi khi bỏ qua câu nói ngay sau cancel()
      if (my !== token) return;
    }
    if (!voices.length) pickVoices();
    const lang = (opts.lang || 'zh-CN').startsWith('vi') ? 'vi' : 'zh';
    const speed = opts.speed || 1;
    const base = { zh: 0.85, vi: 1 };
    for (const sg of segments(text, lang)) {
      if (my !== token) return;
      const rate = (sg.lang === lang && opts.rate ? opts.rate : base[sg.lang]) * speed;
      await say(sg.text, sg.lang, rate, my);
    }
  }

  function stop() { token++; if (synth) synth.cancel(); }

  function list(lang) {
    pickVoices();
    const fn = lang === 'vi' ? scoreVi : scoreZh;
    return voices.filter(v => fn(v) >= 0).sort((a, b) => fn(b) - fn(a));
  }

  function setViOff(off) {
    const p = prefs();
    if (off) p.viOff = true; else delete p.viOff;
    try { localStorage.setItem(PREF_KEY, JSON.stringify(p)); } catch (e) { /* bỏ qua */ }
  }

  function setVoice(lang, name) {
    const p = prefs();
    if (name) p[lang] = name; else delete p[lang];
    try { localStorage.setItem(PREF_KEY, JSON.stringify(p)); } catch (e) { /* bỏ qua */ }
    pickVoices();
  }

  return {
    speak,
    stop,
    plain,
    segments,
    slow: text => speak(text, { rate: 0.55 }),
    list,
    setVoice,
    setViOff,
    get viOff() { return !!prefs().viOff; },
    current: lang => { pickVoices(); return lang === 'vi' ? viVoice : zhVoice; },
    set onMissing(fn) { onMissing = fn; },
    get supported() { return !!synth; },
    get hasChinese() { pickVoices(); return !!zhVoice; },
    get hasVietnamese() { pickVoices(); return !!viVoice; }
  };
})();
