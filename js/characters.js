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

  return { panda, cheer: () => pick(CHEER), encourage: () => pick(ENCOURAGE) };
})();
