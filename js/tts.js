/* Phát âm bằng giọng đọc của máy (Web Speech API) */
window.TTS = (function () {
  const synth = window.speechSynthesis;
  let zhVoice = null;
  let viVoice = null;

  function pickVoices() {
    if (!synth) return;
    const voices = synth.getVoices();
    zhVoice = voices.find(v => /zh[-_]CN/i.test(v.lang)) || voices.find(v => /^zh/i.test(v.lang)) || null;
    viVoice = voices.find(v => /^vi/i.test(v.lang)) || null;
  }

  if (synth) {
    pickVoices();
    synth.onvoiceschanged = pickVoices;
  }

  function speak(text, opts = {}) {
    if (!synth || !text) return Promise.resolve();
    synth.cancel();
    return new Promise(resolve => {
      const u = new SpeechSynthesisUtterance(text);
      const lang = opts.lang || 'zh-CN';
      u.lang = lang;
      const voice = lang.startsWith('vi') ? viVoice : zhVoice;
      if (voice) u.voice = voice;
      u.rate = opts.rate || (lang.startsWith('zh') ? 0.85 : 1);
      u.onend = resolve;
      u.onerror = resolve;
      synth.speak(u);
      // Phòng trường hợp onend không bắn trên một số máy
      setTimeout(resolve, Math.max(1500, text.length * 600));
    });
  }

  return {
    speak,
    slow: text => speak(text, { rate: 0.55 }),
    get supported() { return !!synth; },
    get hasChinese() { pickVoices(); return !!zhVoice; }
  };
})();
