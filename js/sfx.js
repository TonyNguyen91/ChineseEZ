/* Âm báo đúng/sai tạo bằng Web Audio (không cần file âm thanh) */
window.SFX = (function () {
  let ctx = null;
  function ac() {
    if (!ctx) {
      const C = window.AudioContext || window.webkitAudioContext;
      if (!C) return null;
      ctx = new C();
    }
    return ctx;
  }
  function beep(freqs, dur = 0.12, type = 'sine') {
    const c = ac();
    if (!c) return;
    let t = c.currentTime;
    freqs.forEach(f => {
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = type;
      o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.25, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g).connect(c.destination);
      o.start(t);
      o.stop(t + dur + 0.02);
      t += dur * 0.9;
    });
  }
  return {
    correct: () => beep([660, 990], 0.12),
    wrong: () => beep([300, 220], 0.16, 'triangle'),
    done: () => beep([523, 659, 784, 1046], 0.13)
  };
})();
