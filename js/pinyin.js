/* Tiện ích pinyin: tách dấu thanh, lấy số thanh điệu */
window.Pinyin = (function () {
  const MARKS = {
    'ā': ['a', 1], 'á': ['a', 2], 'ǎ': ['a', 3], 'à': ['a', 4],
    'ē': ['e', 1], 'é': ['e', 2], 'ě': ['e', 3], 'è': ['e', 4],
    'ī': ['i', 1], 'í': ['i', 2], 'ǐ': ['i', 3], 'ì': ['i', 4],
    'ō': ['o', 1], 'ó': ['o', 2], 'ǒ': ['o', 3], 'ò': ['o', 4],
    'ū': ['u', 1], 'ú': ['u', 2], 'ǔ': ['u', 3], 'ù': ['u', 4],
    'ǖ': ['ü', 1], 'ǘ': ['ü', 2], 'ǚ': ['ü', 3], 'ǜ': ['ü', 4]
  };

  /* Số thanh của một âm tiết (5 = thanh nhẹ) */
  function tone(syl) {
    for (const ch of syl.normalize('NFC')) {
      if (MARKS[ch]) return MARKS[ch][1];
    }
    return 5;
  }

  /* Bỏ dấu thanh: "nǚ" → "nü" */
  function strip(s) {
    let out = '';
    for (const ch of s.normalize('NFC')) out += MARKS[ch] ? MARKS[ch][0] : ch;
    return out;
  }

  /* Đặt dấu thanh mới cho âm tiết theo quy tắc a/e > ou > nguyên âm cuối */
  function withTone(syl, t) {
    const base = strip(syl);
    if (t === 5) return base;
    const table = { a: 'āáǎà', e: 'ēéěè', i: 'īíǐì', o: 'ōóǒò', u: 'ūúǔù', 'ü': 'ǖǘǚǜ' };
    let idx = -1;
    if (base.includes('a')) idx = base.indexOf('a');
    else if (base.includes('e')) idx = base.indexOf('e');
    else if (base.includes('ou')) idx = base.indexOf('o');
    else {
      for (let i = base.length - 1; i >= 0; i--) {
        if (table[base[i]]) { idx = i; break; }
      }
    }
    if (idx < 0) return base;
    return base.slice(0, idx) + table[base[idx]][t - 1] + base.slice(idx + 1);
  }

  const TONE_NAMES = { 1: 'Thanh 1 ˉ (ngang)', 2: 'Thanh 2 ˊ (lên)', 3: 'Thanh 3 ˇ (xuống-lên)', 4: 'Thanh 4 ˋ (xuống)', 5: 'Thanh nhẹ' };

  /* So sánh không dấu, không phân biệt hoa thường (dùng cho tìm kiếm) */
  function loose(s) {
    return strip(s).replace(/ü/g, 'u').replace(/[^a-z]/gi, '').toLowerCase();
  }

  return { tone, strip, withTone, loose, TONE_NAMES };
})();
