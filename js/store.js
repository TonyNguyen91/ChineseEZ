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
      const rec = data.words[w.h] || { h: w.h, p: w.p, v: w.v, lesson: id, added: now, due: now, ease: 2.5, interval: 0, reps: 0, wrong: 0 };
      if (wrongSet.has(w.h)) { rec.wrong += 1; rec.due = now; }
      data.words[w.h] = rec;
    });
    data.xp += 10 + stars * 5;
    save();
  }

  return {
    get data() { return data; },
    lesson, finishLesson, save,
    reset() { data = blank(); save(); }
  };
})();
