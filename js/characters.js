/* Nhân vật ChineseEZ vẽ bằng SVG — bản đầu: Thầy Bảo Bảo (gấu trúc)
 * Feature 6 sẽ mở rộng: Minh, Lý Na, Vương, khẩu hình, video bài giảng.
 */
window.Characters = (function () {
  const MOUTHS = {
    normal: '<path d="M52 74 Q60 80 68 74" stroke="#222" stroke-width="2.5" fill="none" stroke-linecap="round"/>',
    happy: '<path d="M50 72 Q60 86 70 72 Z" fill="#c0392b" stroke="#222" stroke-width="2"/>',
    sad: '<path d="M52 79 Q60 73 68 79" stroke="#222" stroke-width="2.5" fill="none" stroke-linecap="round"/>',
    talk: '<ellipse cx="60" cy="76" rx="6" ry="5" fill="#c0392b" stroke="#222" stroke-width="2"/>',
    wow: '<circle cx="60" cy="77" r="5" fill="#c0392b" stroke="#222" stroke-width="2"/>'
  };

  function eyes(mood) {
    if (mood === 'happy') {
      return '<path d="M38 55 Q44 49 50 55" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>' +
             '<path d="M70 55 Q76 49 82 55" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>';
    }
    return '<circle cx="45" cy="55" r="4.5" fill="#fff"/><circle cx="46" cy="54" r="2" fill="#222"/>' +
           '<circle cx="75" cy="55" r="4.5" fill="#fff"/><circle cx="76" cy="54" r="2" fill="#222"/>';
  }

  /* mood: normal | happy | sad | talk | wow */
  function panda(mood = 'normal', size = 96) {
    const blush = mood === 'happy' ? '<ellipse cx="34" cy="70" rx="6" ry="3.5" fill="#ff9aa2" opacity=".8"/><ellipse cx="86" cy="70" rx="6" ry="3.5" fill="#ff9aa2" opacity=".8"/>' : '';
    return `<svg class="panda mood-${mood}" width="${size}" height="${size}" viewBox="0 0 120 120" aria-label="Thầy Bảo Bảo">
      <circle cx="26" cy="28" r="15" fill="#222"/>
      <circle cx="94" cy="28" r="15" fill="#222"/>
      <ellipse cx="60" cy="62" rx="44" ry="40" fill="#fff" stroke="#222" stroke-width="3"/>
      <ellipse cx="45" cy="56" rx="11" ry="13" fill="#222" transform="rotate(-20 45 56)"/>
      <ellipse cx="75" cy="56" rx="11" ry="13" fill="#222" transform="rotate(20 75 56)"/>
      ${eyes(mood)}
      <ellipse cx="60" cy="67" rx="6" ry="4" fill="#222"/>
      ${MOUTHS[mood] || MOUTHS.normal}
      ${blush}
      <path d="M40 22 L60 12 L80 22 L60 30 Z" fill="#E8453C"/>
    </svg>`;
  }

  const CHEER = ['Giỏi lắm!', 'Chính xác!', 'Tuyệt vời!', 'Đúng rồi!', '太棒了!'];
  const ENCOURAGE = ['Không sao, thử lại nhé!', 'Gần đúng rồi!', 'Cố lên!', 'Nhớ kỹ đáp án này nhé!'];
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];

  /* Avatar tròn cho nhân vật hội thoại (bản đơn giản; Feature 6 sẽ thêm biểu cảm, khẩu hình) */
  const PEOPLE = {
    minh: { bg: '#26C281', skin: '#F6C9A0', hair: '#5B3A29', shirt: '#FF7043', hairPath: 'M30 42 Q32 20 60 20 Q88 20 90 42 Q84 30 60 32 Q40 32 30 42 Z' },
    li: { bg: '#FF8A80', skin: '#FADBC3', hair: '#2B2B2B', shirt: '#E53935', hairPath: 'M28 50 Q26 18 60 18 Q94 18 92 50 Q90 34 60 30 Q34 32 28 50 Z', bun: true },
    wang: { bg: '#5C6BC0', skin: '#F2C7A0', hair: '#555', shirt: '#37474F', hairPath: 'M32 40 Q36 22 60 22 Q84 22 88 40 Q80 30 60 30 Q42 30 32 40 Z', glasses: true, tie: true },
    shop: { bg: '#FFB300', skin: '#F6CFAE', hair: '#6D4C41', shirt: '#43A047', hairPath: 'M30 46 Q30 20 60 20 Q90 20 90 46 Q86 30 60 30 Q36 30 30 46 Z' }
  };
  function avatar(id, size = 44) {
    if (id === 'panda') return panda('normal', size);
    const c = PEOPLE[id] || PEOPLE.minh;
    return `<svg class="avatar" width="${size}" height="${size}" viewBox="0 0 120 120">
      <circle cx="60" cy="60" r="58" fill="${c.bg}"/>
      <path d="M22 118 Q24 86 60 86 Q96 86 98 118 Z" fill="${c.shirt}"/>
      ${c.tie ? '<path d="M56 88 L64 88 L62 112 L58 112 Z" fill="#E53935"/>' : ''}
      <circle cx="60" cy="54" r="28" fill="${c.skin}"/>
      ${c.bun ? `<circle cx="60" cy="16" r="10" fill="${c.hair}"/>` : ''}
      <path d="${c.hairPath}" fill="${c.hair}"/>
      <circle cx="50" cy="56" r="3.2" fill="#2B2B2B"/><circle cx="70" cy="56" r="3.2" fill="#2B2B2B"/>
      ${c.glasses ? '<circle cx="50" cy="56" r="8" fill="none" stroke="#2B2B2B" stroke-width="2.5"/><circle cx="70" cy="56" r="8" fill="none" stroke="#2B2B2B" stroke-width="2.5"/><path d="M58 56 L62 56" stroke="#2B2B2B" stroke-width="2.5"/>' : ''}
      <path d="M52 68 Q60 74 68 68" stroke="#B5533C" stroke-width="3" fill="none" stroke-linecap="round"/>
      <ellipse cx="43" cy="65" rx="5" ry="3" fill="#FF8A80" opacity=".6"/><ellipse cx="77" cy="65" rx="5" ry="3" fill="#FF8A80" opacity=".6"/>
    </svg>`;
  }

  return { panda, avatar, cheer: () => pick(CHEER), encourage: () => pick(ENCOURAGE) };
})();
