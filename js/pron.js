/* Bảng phát âm chuẩn: thanh điệu, thanh mẫu, vận mẫu, cặp dễ nhầm + chọn giọng đọc.
 * Pron.open({ tab?: 'tones'|'initials'|'finals'|'pairs'|'voice', keys?: ['b','p'] (tô nổi các âm của bài), onClose? }) */
window.Pron = (function () {
  const $ = (sel, root = document) => root.querySelector(sel);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const TABS = [
    { id: 'tones', name: 'Thanh điệu' },
    { id: 'initials', name: 'Thanh mẫu' },
    { id: 'finals', name: 'Vận mẫu' },
    { id: 'pairs', name: 'Dễ nhầm' },
    { id: 'voice', name: 'Giọng đọc' }
  ];
  let M = null;

  function open(opts = {}) {
    close();
    const modal = document.createElement('div');
    modal.className = 'modal pron';
    modal.innerHTML = `
      <div class="modal-card">
        <header class="modal-top">
          <div><b>Bảng phát âm chuẩn</b><div class="muted small">Chạm vào âm để nghe giọng đọc mẫu</div></div>
          <button class="icon-btn light" id="prClose" aria-label="Đóng">✕</button>
        </header>
        <div class="pr-tabs" id="prTabs">${TABS.map(t => `<button data-tab="${t.id}">${t.name}</button>`).join('')}</div>
        <div id="prBody"></div>
      </div>`;
    $('#app').appendChild(modal);
    M = { modal, opts, keys: new Set(opts.keys || []) };
    $('#prClose').onclick = close;
    modal.addEventListener('click', e => { if (e.target === modal) close(); });
    $('#prTabs').querySelectorAll('button').forEach(b => b.onclick = () => render(b.dataset.tab));
    render(opts.tab || 'tones');
  }

  function close() {
    if (!M) return;
    TTS.stop();
    M.modal.remove();
    const o = M.opts;
    M = null;
    if (o.onClose) o.onClose();
  }

  function row(it, cls = '') {
    const hot = M.keys.has(it.k) ? ' hot' : '';
    return `
      <button class="pr-row${hot} ${cls}" data-say="${esc(it.h)}">
        <span class="pr-key">${esc(it.k)}</span>
        <span class="pr-txt">
          <span class="pr-sample"><span class="hz">${esc(it.h)}</span> ${esc(it.p)}${it.ex ? ` · <span class="muted">vd: <span class="hz">${esc(it.ex)}</span></span>` : ''}</span>
          <span class="pr-tip">${esc(TTS.plain(it.vi))}</span>
        </span>
        <span class="pr-play">🔊</span>
      </button>`;
  }

  function render(tab) {
    if (!M) return;
    M.tab = tab;
    $('#prTabs').querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.tab === tab));
    const P = window.PRON;
    const body = $('#prBody');
    if (tab === 'tones') {
      body.innerHTML = `
        <p class="pr-note">Cùng âm “ma” nhưng 4 thanh khác nhau là 4 nghĩa khác nhau. So với dấu tiếng Việt để dễ nhớ:</p>
        ${P.tones.map(t => row(Object.assign({}, t, { k: t.k === '5' ? '·' : t.k }), 'tone t' + t.k)).join('')}
        <button class="btn ghost block" id="prAll">🔊 Nghe liền 4 thanh: mā má mǎ mà</button>`;
      $('#prAll').onclick = () => TTS.speak('妈，麻，马，骂', { rate: 0.7 });
    } else if (tab === 'initials') {
      body.innerHTML = `
        <p class="pr-note">Thanh mẫu (phụ âm đầu) không đọc theo tên chữ cái. Giọng mẫu đọc kèm vận mẫu theo cách dạy chuẩn: b → <span class="hz">玻</span> bō. Chú ý cặp <b>không bật hơi / bật hơi</b> (b–p, d–t, g–k, j–q, zh–ch, z–c).</p>
        ${P.initials.map(it => row(it)).join('')}`;
    } else if (tab === 'finals') {
      body.innerHTML = `
        <p class="pr-note">Vận mẫu (phần vần). Chạm để nghe chữ mẫu có vần đó.</p>
        ${P.finals.map(it => row(it)).join('')}`;
    } else if (tab === 'pairs') {
      body.innerHTML = `
        <p class="pr-note">Nghe lần lượt hai âm để phân biệt. Đặt tờ giấy trước miệng: âm bật hơi làm giấy rung.</p>
        ${P.pairs.map((x, i) => `
          <div class="pr-pair">
            <div class="pr-pair-t">${esc(x.vi)}</div>
            <div class="pr-pair-b">
              <button class="pill" data-say="${esc(x.a.h)}"><span class="hz">${esc(x.a.h)}</span> ${esc(x.a.p)}</button>
              <button class="pill" data-say="${esc(x.b.h)}"><span class="hz">${esc(x.b.h)}</span> ${esc(x.b.p)}</button>
              <button class="pill" data-both="${i}">🔁 Cả hai</button>
            </div>
          </div>`).join('')}`;
      body.querySelectorAll('[data-both]').forEach(b => b.onclick = () => {
        const x = P.pairs[+b.dataset.both];
        TTS.speak(`${x.a.h}，${x.b.h}，${x.a.h}，${x.b.h}`, { rate: 0.7 });
      });
    } else {
      renderVoice(body);
    }
    body.querySelectorAll('[data-say]').forEach(b => b.onclick = () => {
      body.querySelectorAll('.playing').forEach(x => x.classList.remove('playing'));
      b.classList.add('playing');
      TTS.speak(b.dataset.say, { rate: 0.75 }).then(() => b.classList.remove('playing'));
    });
    if (tab !== 'voice') {
      const hot = body.querySelector('.hot');
      if (hot) setTimeout(() => hot.scrollIntoView({ block: 'center' }), 50);
    }
  }

  function voiceSelect(lang) {
    const list = TTS.list(lang);
    const cur = TTS.current(lang);
    const off = lang === 'vi' && TTS.viOff;
    const opts = list.map(v => `<option value="${esc(v.name)}"${!off && cur && cur.name === v.name ? ' selected' : ''}>${esc(v.name)} (${esc(v.lang)})</option>`);
    if (!list.length) opts.push(`<option value=""${off ? '' : ' selected'}>Giọng mặc định của máy</option>`);
    if (lang === 'vi') opts.push(`<option value="__off"${off ? ' selected' : ''}>Tắt — chỉ hiện chữ lời giảng</option>`);
    const note = !list.length ? `<div class="pr-missing">Chrome không liệt kê giọng ${lang === 'vi' ? 'tiếng Việt' : 'tiếng Trung'} nào. App vẫn nhờ máy đọc bằng giọng mặc định — bấm Nghe thử: nếu nghe đúng thì dùng bình thường, nếu sai hãy cài giọng theo hướng dẫn bên dưới${lang === 'vi' ? ' hoặc chọn Tắt' : ''}.</div>` : '';
    return `<select class="pr-sel" data-lang="${lang}">${opts.join('')}</select>${note}`;
  }

  function renderVoice(body) {
    body.innerHTML = `
      <p class="pr-note">App dùng giọng đọc có sẵn trong máy. Giọng nghe lạ, rè hoặc đọc sai thường do máy đang dùng giọng kém hoặc thiếu gói ngôn ngữ. Hãy chọn giọng khác hoặc cài thêm giọng.</p>
      <div class="card pr-voice">
        <div class="pr-vl">🇨🇳 Giọng tiếng Trung</div>
        ${voiceSelect('zh')}
        <button class="pill" id="prTestZh">🔊 Nghe thử</button>
      </div>
      <div class="card pr-voice">
        <div class="pr-vl">🇻🇳 Giọng tiếng Việt (thầy Bảo Bảo giảng)</div>
        ${voiceSelect('vi')}
        <button class="pill" id="prTestVi">🔊 Nghe thử</button>
      </div>
      <div class="card pr-guide">
        <b>Cài giọng chuẩn trên Android</b>
        <ol>
          <li>Mở <b>Cài đặt</b> → tìm “<b>Chuyển văn bản thành giọng nói</b>” (Text-to-speech).</li>
          <li>Chọn công cụ ưu tiên là <b>Dịch vụ lời nói của Google</b> (Speech Services by Google).</li>
          <li>Bấm ⚙️ → <b>Cài đặt dữ liệu giọng nói</b> → tải <b>Tiếng Trung (Trung Quốc)</b> và <b>Tiếng Việt</b>.</li>
          <li>Đóng hẳn Chrome rồi mở lại app.</li>
        </ol>
        <p class="muted small">Nếu nghe lời giảng tiếng Việt bị đọc bằng giọng nước ngoài, chọn “Tắt — chỉ hiện chữ lời giảng” ở ô giọng tiếng Việt; phần tiếng Trung vẫn đọc bình thường.</p>
      </div>`;
    body.querySelectorAll('.pr-sel').forEach(s => s.onchange = () => {
      if (s.dataset.lang === 'vi') {
        TTS.setViOff(s.value === '__off');
        if (s.value === '__off') return;
      }
      TTS.setVoice(s.dataset.lang, s.value);
      if (s.dataset.lang === 'zh') TTS.speak('你好，我是宝宝老师。');
      else TTS.speak('Xin chào, mình là thầy Bảo Bảo.', { lang: 'vi-VN' });
    });
    $('#prTestZh').onclick = () => TTS.speak('你好，我是宝宝老师。八，怕，飞。');
    $('#prTestVi').onclick = () => TTS.speak('Xin chào, mình là thầy Bảo Bảo. Âm {b} và âm {p} khác nhau ở hơi bật ra.', { lang: 'vi-VN' });
  }

  return { open, close };
})();
