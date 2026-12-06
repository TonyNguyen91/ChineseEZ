/* Lưu tiến độ trong localStorage */
window.Store = (function () {
  const KEY = 'chineseez.v1';
  const blank = () => ({ version: 1, lessons: {}, words: {}, xp: 0, created: Date.now() });
  let data = load();

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return blank();
      const d = JSON.parse(raw);
      return Object.assign(blank(), d);
    } catch (e) {
      return blank();
    }
  }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) { /* bộ nhớ đầy hoặc bị chặn */ }
  }

  function lesson(id) { return data.lessons[id] || null; }

  /* Ghi kết quả bài học: giữ số sao cao nhất */
  function finishLesson(id, stars, pct, words, wrongSet) {
    const prev = data.lessons[id] || { stars: 0, best: 0, count: 0 };
    data.lessons[id] = {
      stars: Math.max(prev.stars, stars),
      best: Math.max(prev.best, pct),
      count: prev.count + 1,
      last: Date.now()
    };
    const now = Date.now();
    words.forEach(w => {
      // Từ mới: ôn lần đầu vào ngày mai; từ làm sai: ôn ngay
      const rec = data.words[w.h] || { h: w.h, p: w.p, v: w.v, lesson: id, added: now, due: startOfDay(now) + DAY, ease: 2.5, interval: 1, reps: 0, wrong: 0, star: false };
      if (wrongSet.has(w.h)) { rec.wrong += 1; rec.due = now; rec.interval = 0; }
      data.words[w.h] = rec;
    });
    data.xp += 10 + stars * 5;
    save();
  }

  const DAY = 24 * 3600 * 1000;
  function startOfDay(t) { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); }

  /* Thuật toán lặp lại ngắt quãng (SM-2 rút gọn)
   * q: 0 = Quên, 1 = Khó, 2 = Nhớ
   */
  function reviewWord(h, q) {
    const r = data.words[h];
    if (!r) return;
    const now = Date.now();
    if (q === 0) {
      r.reps = 0;
      r.interval = 0;
      r.ease = Math.max(1.3, r.ease - 0.2);
      r.wrong += 1;
      r.due = now + 10 * 60 * 1000; // 10 phút sau hỏi lại
    } else {
      r.interval = nextInterval(r, q);
      r.ease = q === 1 ? Math.max(1.3, r.ease - 0.15) : Math.min(3, r.ease + 0.05);
      r.reps += 1;
      r.due = startOfDay(now) + r.interval * DAY;
    }
    r.last = now;
    data.xp += 1;
    save();
    window.dispatchEvent(new Event('store-change'));
  }

  /* Số ngày đến lần ôn tiếp theo (dùng chung cho lưu và hiển thị trên nút) */
  function nextInterval(r, q) {
    const iv = Math.max(1, r.interval || 1);
    if (q === 1) return Math.max(1, Math.round(iv * 1.2));
    if (r.reps === 0) return 2;
    if (r.reps === 1) return 4;
    return Math.round(iv * r.ease);
  }

  function previewInterval(h, q) {
    const r = data.words[h];
    if (!r) return 1;
    return nextInterval(r, q);
  }

  function dueWords() {
    const now = Date.now();
    return Object.values(data.words).filter(w => w.due <= now).sort((a, b) => a.due - b.due);
  }

  /* Từ yếu: hay sai / độ dễ thấp — dùng khi không có từ đến hạn */
  function weakWords(n) {
    return Object.values(data.words)
      .sort((a, b) => (b.wrong - a.wrong) || (a.ease - b.ease))
      .slice(0, n);
  }

  /* ---------- Sao lưu ---------- */
  function exportJSON() {
    data.lastBackup = Date.now();
    save();
    return JSON.stringify({ app: 'ChineseEZ', format: 1, exported: new Date().toISOString(), data }, null, 2);
  }

  /* Kiểm tra file trước khi ghi đè; ném lỗi tiếng Việt nếu sai */
  function parseBackup(text) {
    let obj;
    try { obj = JSON.parse(text); } catch (e) { throw new Error('File không phải định dạng JSON.'); }
    if (!obj || obj.app !== 'ChineseEZ' || !obj.data) throw new Error('Đây không phải file tiến độ của ChineseEZ.');
    const d = obj.data;
    if (typeof d.lessons !== 'object' || typeof d.words !== 'object' || d.lessons === null || d.words === null) {
      throw new Error('File tiến độ bị hỏng hoặc thiếu dữ liệu.');
    }
    return d;
  }

  function importData(d) {
    data = Object.assign(blank(), d, { lastBackup: Date.now() });
    save();
    window.dispatchEvent(new Event('store-change'));
  }

  /* Nhắc sao lưu khi đã học và quá 7 ngày chưa xuất file */
  function needsBackup() {
    if (!Object.keys(data.words).length) return false;
    const since = data.lastBackup || data.created || Date.now();
    return Date.now() - since > 7 * DAY;
  }

  return {
    get data() { return data; },
    exportJSON, parseBackup, importData, needsBackup,
    lesson, finishLesson, save, reviewWord, dueWords, weakWords, previewInterval,
    reset() { data = blank(); save(); }
  };
})();
