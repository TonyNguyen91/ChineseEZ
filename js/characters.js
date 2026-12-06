/* Nhân vật ChineseEZ vẽ bằng SVG (thiết kế riêng, không dùng nhân vật của bên thứ ba)
 * Thầy Bảo Bảo (gấu trúc), Minh, Lý Na, Vương, người bán.
 * Biểu cảm: normal | talk | happy | praise | encourage | think | wow | sad
 * Khẩu hình: thêm class "talking" cho thẻ SVG (hoặc cha của nó) → miệng mở/đóng bằng CSS.
 */
window.Characters = (function () {
  /* ---------- Thầy Bảo Bảo ---------- */
  function pandaMouth(mood) {
    if (mood === 'happy' || mood === 'praise') return '<path d="M50 72 Q60 86 70 72 Z" fill="#c0392b" stroke="#222" stroke-width="2"/>';
    if (mood === 'sad' || mood === 'encourage') return '<path d="M52 79 Q60 73 68 79" stroke="#222" stroke-width="2.5" fill="none" stroke-linecap="round"/>';
    if (mood === 'wow') return '<circle cx="60" cy="77" r="5" fill="#c0392b" stroke="#222" stroke-width="2"/>';
    if (mood === 'think') return '<path d="M54 76 L66 76" stroke="#222" stroke-width="2.5" stroke-linecap="round"/>';
    if (mood === 'talk') return '<g class="mouth"><ellipse cx="60" cy="76" rx="6" ry="5" fill="#c0392b" stroke="#222" stroke-width="2"/></g>';
    return '<path d="M52 74 Q60 80 68 74" stroke="#222" stroke-width="2.5" fill="none" stroke-linecap="round"/>';
  }

  function pandaEyes(mood) {
    if (mood === 'happy' || mood === 'praise') {
      return '<path d="M38 55 Q44 49 50 55" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>' +
             '<path d="M70 55 Q76 49 82 55" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>';
    }
    const dy = mood === 'think' ? -2 : 0;
    const r = mood === 'wow' ? 5.5 : 4.5;
    return `<circle cx="45" cy="55" r="${r}" fill="#fff"/><circle cx="${mood === 'think' ? 48 : 46}" cy="${54 + dy}" r="2" fill="#222"/>` +
           `<circle cx="75" cy="55" r="${r}" fill="#fff"/><circle cx="${mood === 'think' ? 78 : 76}" cy="${54 + dy}" r="2" fill="#222"/>`;
  }

  function pandaExtra(mood) {
    if (mood === 'happy' || mood === 'praise') return '<ellipse cx="34" cy="70" rx="6" ry="3.5" fill="#ff9aa2" opacity=".8"/><ellipse cx="86" cy="70" rx="6" ry="3.5" fill="#ff9aa2" opacity=".8"/>';
    if (mood === 'encourage') return '<path d="M96 40 q4 8 0 12 q-4 -4 0 -12z" fill="#4FC3F7"/>';
    if (mood === 'think') return '<text x="92" y="30" font-size="22" font-weight="700" fill="#FFC83D">?</text>';
    return '';
  }

  /* mood: normal | happy | sad | talk | wow | praise | encourage | think */
  function panda(mood = 'normal', size = 96) {
    return `<svg class="panda mood-${mood}" width="${size}" height="${size}" viewBox="0 0 120 120" aria-label="Thầy Bảo Bảo">
      <circle cx="26" cy="28" r="15" fill="#222"/>
      <circle cx="94" cy="28" r="15" fill="#222"/>
      <ellipse cx="60" cy="62" rx="44" ry="40" fill="#fff" stroke="#222" stroke-width="3"/>
      <ellipse cx="45" cy="56" rx="11" ry="13" fill="#222" transform="rotate(-20 45 56)"/>
      <ellipse cx="75" cy="56" rx="11" ry="13" fill="#222" transform="rotate(20 75 56)"/>
      ${pandaEyes(mood)}
      <ellipse cx="60" cy="67" rx="6" ry="4" fill="#222"/>
      ${pandaMouth(mood)}
      ${pandaExtra(mood)}
      <path d="M40 22 L60 12 L80 22 L60 30 Z" fill="#E8453C"/>
      ${mood === 'praise' ? '<text x="88" y="106" font-size="24">👍</text>' : ''}
    </svg>`;
  }

  /* Thầy Bảo Bảo nói được (miệng chuyển động khi có class talking) */
  function pandaTalker(size = 120, mood = 'talk') { return panda(mood, size); }

  const CHEER = ['Giỏi lắm!', 'Chính xác!', 'Tuyệt vời!', 'Đúng rồi!', '太棒了!'];
  const ENCOURAGE = ['Không sao, thử lại nhé!', 'Gần đúng rồi!', 'Cố lên!', 'Nhớ kỹ đáp án này nhé!'];
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];

  /* ---------- Minh, Lý Na, Vương, người bán ---------- */
  const PEOPLE = {
    minh: { bg: '#26C281', skin: '#F6C9A0', hair: '#5B3A29', shirt: '#FF7043', hairPath: 'M30 42 Q32 20 60 20 Q88 20 90 42 Q84 30 60 32 Q40 32 30 42 Z' },
    li: { bg: '#FF8A80', skin: '#FADBC3', hair: '#2B2B2B', shirt: '#E53935', hairPath: 'M28 50 Q26 18 60 18 Q94 18 92 50 Q90 34 60 30 Q34 32 28 50 Z', bun: true },
    wang: { bg: '#5C6BC0', skin: '#F2C7A0', hair: '#555', shirt: '#37474F', hairPath: 'M32 40 Q36 22 60 22 Q84 22 88 40 Q80 30 60 30 Q42 30 32 40 Z', glasses: true, tie: true },
    shop: { bg: '#FFB300', skin: '#F6CFAE', hair: '#6D4C41', shirt: '#43A047', hairPath: 'M30 46 Q30 20 60 20 Q90 20 90 46 Q86 30 60 30 Q36 30 30 46 Z' }
  };

  function personEyes(mood) {
    if (mood === 'happy' || mood === 'praise') {
      return '<path d="M44 56 Q50 49 56 56" stroke="#2B2B2B" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M64 56 Q70 49 76 56" stroke="#2B2B2B" stroke-width="3" fill="none" stroke-linecap="round"/>';
    }
    if (mood === 'wow') return '<circle cx="50" cy="56" r="4.6" fill="#2B2B2B"/><circle cx="70" cy="56" r="4.6" fill="#2B2B2B"/>';
    if (mood === 'think') return '<circle cx="52" cy="54" r="3.2" fill="#2B2B2B"/><circle cx="72" cy="54" r="3.2" fill="#2B2B2B"/>';
    return '<circle cx="50" cy="56" r="3.2" fill="#2B2B2B"/><circle cx="70" cy="56" r="3.2" fill="#2B2B2B"/>';
  }
  function personBrows(mood) {
    if (mood === 'encourage' || mood === 'sad') return '<path d="M42 45 L56 49 M78 45 L64 49" stroke="#2B2B2B" stroke-width="2.5" stroke-linecap="round"/>';
    if (mood === 'wow') return '<path d="M42 44 Q50 38 58 44 M62 44 Q70 38 78 44" stroke="#2B2B2B" stroke-width="2.5" fill="none" stroke-linecap="round"/>';
    return '';
  }
  function personMouth(mood) {
    if (mood === 'talk') return '<g class="mouth"><ellipse cx="60" cy="69" rx="7" ry="5" fill="#B5533C" stroke="#7A2E1F" stroke-width="1.5"/></g>';
    if (mood === 'happy' || mood === 'praise') return '<path d="M50 66 Q60 80 70 66 Z" fill="#B5533C" stroke="#7A2E1F" stroke-width="1.5"/>';
    if (mood === 'wow') return '<ellipse cx="60" cy="71" rx="5" ry="6" fill="#B5533C"/>';
    if (mood === 'sad' || mood === 'encourage') return '<path d="M52 72 Q60 66 68 72" stroke="#B5533C" stroke-width="3" fill="none" stroke-linecap="round"/>';
    if (mood === 'think') return '<path d="M54 70 L66 70" stroke="#B5533C" stroke-width="3" stroke-linecap="round"/>';
    return '<path d="M52 68 Q60 74 68 68" stroke="#B5533C" stroke-width="3" fill="none" stroke-linecap="round"/>';
  }

  function avatar(id, size = 44, mood = 'normal') {
    if (id === 'panda') return panda(mood === 'normal' ? 'normal' : mood, size);
    const c = PEOPLE[id] || PEOPLE.minh;
    return `<svg class="avatar mood-${mood}" width="${size}" height="${size}" viewBox="0 0 120 120">
      <circle cx="60" cy="60" r="58" fill="${c.bg}"/>
      <path d="M22 118 Q24 86 60 86 Q96 86 98 118 Z" fill="${c.shirt}"/>
      ${c.tie ? '<path d="M56 88 L64 88 L62 112 L58 112 Z" fill="#E53935"/>' : ''}
      <circle cx="60" cy="54" r="28" fill="${c.skin}"/>
      ${c.bun ? `<circle cx="60" cy="16" r="10" fill="${c.hair}"/>` : ''}
      <path d="${c.hairPath}" fill="${c.hair}"/>
      ${personEyes(mood)}
      ${personBrows(mood)}
      ${c.glasses ? '<circle cx="50" cy="56" r="8" fill="none" stroke="#2B2B2B" stroke-width="2.5"/><circle cx="70" cy="56" r="8" fill="none" stroke="#2B2B2B" stroke-width="2.5"/><path d="M58 56 L62 56" stroke="#2B2B2B" stroke-width="2.5"/>' : ''}
      ${personMouth(mood)}
      <ellipse cx="43" cy="65" rx="5" ry="3" fill="#FF8A80" opacity="${mood === 'happy' || mood === 'praise' ? .9 : .55}"/><ellipse cx="77" cy="65" rx="5" ry="3" fill="#FF8A80" opacity="${mood === 'happy' || mood === 'praise' ? .9 : .55}"/>
      ${mood === 'think' ? '<text x="88" y="30" font-size="22" font-weight="700" fill="#FFC83D">?</text>' : ''}
      ${mood === 'praise' ? '<text x="84" y="34" font-size="22">⭐</text>' : ''}
      ${mood === 'encourage' ? '<path d="M96 40 q4 8 0 12 q-4 -4 0 -12z" fill="#4FC3F7"/>' : ''}
    </svg>`;
  }

  /* Cảnh phim hoạt hình: nền + 1–2 nhân vật to; phần tử có data-who để điều khiển miệng/biểu cảm */
  const BG = {
    class: ['#3F6B5A', '#2F5446'],
    office: ['#4C5B8A', '#3A466D'],
    street: ['#7A5C3E', '#5A422B'],
    shop: ['#8A6A2F', '#6A5122']
  };
  function scene(bg, chars) {
    const colors = BG[bg] || BG.class;
    return `<div class="stage" style="background:linear-gradient(${colors[0]},${colors[1]})">
      <div class="stage-floor"></div>
      ${chars.map(c => `<div class="actor ${c.pos}" data-who="${c.id}">${avatar(c.id, 124, c.mood || 'normal')}<span class="actor-name">${nameOf(c.id)}</span></div>`).join('')}
    </div>`;
  }
  function nameOf(id) {
    return { panda: 'Thầy Bảo Bảo', minh: 'Minh', li: 'Lý Na', wang: 'Q.lý Vương', shop: 'Người bán' }[id] || '';
  }

  /* Đổi biểu cảm / bật tắt miệng cho một nhân vật trong cảnh */
  function setMood(actorEl, id, mood, talking) {
    const holder = actorEl.querySelector('svg');
    const size = holder ? holder.getAttribute('width') : 124;
    const html = id === 'panda' ? panda(mood, size) : avatar(id, size, mood);
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    holder.replaceWith(tmp.firstElementChild);
    actorEl.classList.toggle('talking', !!talking);
  }

  return { panda, pandaTalker, avatar, scene, setMood, nameOf, cheer: () => pick(CHEER), encourage: () => pick(ENCOURAGE) };
})();
