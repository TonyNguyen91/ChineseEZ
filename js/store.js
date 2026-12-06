/* Lưu tiến độ trong localStorage — cấu trúc v2 (tiến độ theo từng phần của bài) */
window.Store = (function () {
  const KEY = 'chineseez.v1';
  const DAY = 24 * 3600 * 1000;
  const blank = () => ({ version: 2, lessons: {}, words: {}, xp: 0, daily: {}, created: Date.now() });
  let data = load();

  function startOfDay(t) { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); }
  function dayKey(t = Date.now()) {
    const d = new Date(t);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  /* Chuyển dữ liệu v1 (một kết quả / bài) sang v2 (kết quả từng phần) */
  function migrate(d) {
    d = Object.assign(blank(), d);
    if ((d.version || 1) < 2) {
      const lessons = {};
      CourseUtil.flatLessons().forEach(l => {
        const old = d.lessons[l.id];
        if (!old) return;
        const parts = {};
        CourseUtil.parts(l).filter(p => p.required).forEach(p => {
          parts[p.id] = { pct: old.best || 0, count: 1, last: old.last || Date.now() };
        });
        lessons[l.id] = { parts, done: true, stars: old.stars || 1, best: old.best || 0, last: old.last || Date.now() };
      });
      d.lessons = lessons;
      d.version = 2;
    }
    d.daily = d.daily || {};
    return d;
  }

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return blank();
      return migrate(JSON.parse(raw));
    } catch (e) {
      return blank();
    }
  }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) { /* bộ nhớ đầy hoặc bị chặn */ }
  }

  function changed() {
    save();
    window.dispatchEvent(new Event('store-change'));
  }

  function lesson(id) { return data.lessons[id] || null; }
  function isDone(id) { return !!(data.lessons[id] && data.lessons[id].done); }
  function part(lessonId, partId) {
    const l = data.lessons[lessonId];
    return l && l.parts ? l.parts[partId] || null : null;
  }

  /* Đưa từ vào hàng ôn tập: từ mới hẹn ngày mai, từ làm sai ôn ngay */
  function addWords(lessonId, words, wrongSet) {
    const now = Date.now();
    words.forEach(w => {
      const rec = data.words[w.h] || { h: w.h, p: w.p, v: w.v, lesson: lessonId, added: now, due: startOfDay(now) + DAY, ease: 2.5, interval: 1, reps: 0, wrong: 0, star: false };
      if (wrongSet.has(w.h)) { rec.wrong += 1; rec.due = now; rec.interval = 0; }
      data.words[w.h] = rec;
    });
  }

  /* Ghi kết quả một phần của bài. Trả về { completedNow, xp } */
  function finishPart(lessonObj, partId, pct, words, wrongSet) {
    const id = lessonObj.id;
    const rec = data.lessons[id] || { parts: {}, done: false, stars: 0, best: 0 };
    const prev = rec.parts[partId];
    rec.parts[partId] = { pct: Math.max(prev ? prev.pct : 0, pct), count: (prev ? prev.count : 0) + 1, last: Date.now() };
    rec.last = Date.now();
    addWords(id, words, wrongSet);
    let xp = 5 + Math.round(pct / 20);
    let completedNow = false;
    const required = CourseUtil.parts(lessonObj).filter(p => p.required);
    if (!rec.done && required.every(p => rec.parts[p.id])) {
      rec.done = true;
      completedNow = true;
      xp += 10;
    }
    if (rec.done) {
      const avg = Math.round(required.reduce((a, p) => a + (rec.parts[p.id] ? rec.parts[p.id].pct : 0), 0) / required.length);
      rec.best = avg;
      rec.stars = avg >= 90 ? 3 : avg >= 70 ? 2 : 1;
    }
    data.lessons[id] = rec;
    data.xp += xp;
    changed();
    return { completedNow, xp };
  }

  /* ---------- Thời gian học & chuỗi ngày ---------- */
  function addStudy(seconds) {
    if (!seconds || seconds < 0) return;
    const k = dayKey();
    data.daily[k] = (data.daily[k] || 0) + Math.min(seconds, 3600);
    changed();
  }
  function todayMinutes() { return Math.floor((data.daily[dayKey()] || 0) / 60); }
  function streak() {
    let n = 0;
    let t = Date.now();
    if (!(data.daily[dayKey(t)] >= 60)) t -= DAY; // hôm nay chưa học thì tính đến hôm qua
    while (data.daily[dayKey(t)] >= 60) { n += 1; t -= DAY; }
    return n;
  }

  /* ---------- Ôn tập (SM-2 rút gọn) — q: 0 Quên, 1 Khó, 2 Nhớ ---------- */
  function nextInterval(r, q) {
    const iv = Math.max(1, r.interval || 1);
    if (q === 1) return Math.max(1, Math.round(iv * 1.2));
    if (r.reps === 0) return 2;
    if (r.reps === 1) return 4;
    return Math.round(iv * r.ease);
  }
  function previewInterval(h, q) { return data.words[h] ? nextInterval(data.words[h], q) : 1; }

  function reviewWord(h, q) {
    const r = data.words[h];
    if (!r) return;
    const now = Date.now();
    if (q === 0) {
      r.reps = 0;
      r.interval = 0;
      r.ease = Math.max(1.3, r.ease - 0.2);
      r.wrong += 1;
      r.due = now + 10 * 60 * 1000;
    } else {
      r.interval = nextInterval(r, q);
      r.ease = q === 1 ? Math.max(1.3, r.ease - 0.15) : Math.min(3, r.ease + 0.05);
      r.reps += 1;
      r.due = startOfDay(now) + r.interval * DAY;
    }
    r.last = now;
    data.xp += 1;
    changed();
  }

  function dueWords() {
    const now = Date.now();
    return Object.values(data.words).filter(w => w.due <= now).sort((a, b) => a.due - b.due);
  }
  function weakWords(n) {
    return Object.values(data.words).sort((a, b) => (b.wrong - a.wrong) || (a.ease - b.ease)).slice(0, n);
  }

  /* ---------- Sao lưu ---------- */
  function exportJSON() {
    data.lastBackup = Date.now();
    save();
    return JSON.stringify({ app: 'ChineseEZ', format: 2, exported: new Date().toISOString(), data }, null, 2);
  }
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
    data = migrate(Object.assign({}, d, { lastBackup: Date.now() }));
    changed();
  }
  function needsBackup() {
    if (!Object.keys(data.words).length) return false;
    const since = data.lastBackup || data.created || Date.now();
    return Date.now() - since > 7 * DAY;
  }

  return {
    get data() { return data; },
    lesson, isDone, part, finishPart, save,
    addStudy, todayMinutes, streak,
    reviewWord, dueWords, weakWords, previewInterval,
    exportJSON, parseBackup, importData, needsBackup,
    reset() { data = blank(); changed(); }
  };
})();
