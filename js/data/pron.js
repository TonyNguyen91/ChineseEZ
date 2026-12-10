/* Bảng phát âm chuẩn — thanh điệu, thanh mẫu, vận mẫu (dùng cho Bảng phát âm, video bài Pinyin và giọng đọc).
 * Mỗi âm: k = ký hiệu pinyin, h = chữ Hán mẫu (giọng máy đọc chữ này để ra âm chuẩn), p = pinyin của chữ mẫu,
 * vi = mẹo phát âm cho người Việt (ký hiệu pinyin viết {b} để giọng đọc phát âm mẫu, hiển thị bằng TTS.plain), ex? = từ ví dụ trong khóa học.
 * Thanh mẫu không tự đứng một mình: theo cách dạy chuẩn của Trung Quốc, mỗi thanh mẫu đọc kèm một vận mẫu (b → bō 玻). */
window.PRON = {
  tones: [
    { k: '1', h: '妈', p: 'mā', vi: 'Cao và đều, giữ giọng cao như hát một nốt cao. Cao hơn thanh ngang tiếng Việt.' },
    { k: '2', h: '麻', p: 'má', vi: 'Đi từ giữa lên cao, gần dấu sắc tiếng Việt nhưng kéo dài, đều hơn.' },
    { k: '3', h: '马', p: 'mǎ', vi: 'Hạ xuống thấp rồi lên nhẹ, gần dấu hỏi. Khi nói nhanh trong câu thường chỉ hạ thấp.' },
    { k: '4', h: '骂', p: 'mà', vi: 'Rơi mạnh từ cao xuống thấp, dứt khoát như ra lệnh. Không giống dấu huyền (huyền thấp và đều).' },
    { k: '5', h: '吗', p: 'ma', vi: 'Thanh nhẹ: đọc ngắn, nhẹ, không nhấn, cao độ theo chữ đứng trước.' }
  ],
  initials: [
    { k: 'b', h: '玻', p: 'bō', vi: 'Gần “p” trong “pin” của tiếng Việt: môi bật ra nhưng KHÔNG bật hơi. Không phải “b” tiếng Việt.', ex: '八 bā' },
    { k: 'p', h: '坡', p: 'pō', vi: 'Như {b} nhưng bật hơi mạnh — để tờ giấy trước miệng sẽ thấy giấy rung.', ex: '怕 pà' },
    { k: 'm', h: '摸', p: 'mō', vi: 'Giống “m” tiếng Việt.', ex: '米 mǐ' },
    { k: 'f', h: '佛', p: 'fó', vi: 'Giống phụ âm “ph” trong “phở”: răng trên chạm môi dưới.', ex: '飞 fēi' },
    { k: 'd', h: '得', p: 'dé', vi: 'Gần “t” tiếng Việt (không bật hơi). Không phải “đ”.', ex: '大 dà' },
    { k: 't', h: '特', p: 'tè', vi: 'Gần “th” tiếng Việt: bật hơi mạnh.', ex: '他 tā' },
    { k: 'n', h: '讷', p: 'nè', vi: 'Giống “n” tiếng Việt.', ex: '你 nǐ' },
    { k: 'l', h: '勒', p: 'lè', vi: 'Giống “l” tiếng Việt.', ex: '六 liù' },
    { k: 'g', h: '哥', p: 'gē', vi: 'Gần “c/k” tiếng Việt (không bật hơi). Không phải “g” tiếng Việt.', ex: '哥哥 gēge' },
    { k: 'k', h: '科', p: 'kē', vi: 'Như {g} nhưng bật hơi mạnh. Không phải “kh” tiếng Việt.', ex: '口 kǒu' },
    { k: 'h', h: '喝', p: 'hē', vi: 'Gần “kh” tiếng Việt: hơi cọ ở cuống lưỡi.', ex: '喝 hē' },
    { k: 'j', h: '鸡', p: 'jī', vi: 'Gần “ch” trong “chi”, mặt lưỡi áp lợi trên, miệng dẹt như cười. Không bật hơi.', ex: '九 jiǔ' },
    { k: 'q', h: '七', p: 'qī', vi: 'Như {j} nhưng bật hơi mạnh. Không đọc là “quy”.', ex: '七 qī' },
    { k: 'x', h: '西', p: 'xī', vi: 'Gần “x” tiếng Việt, miệng dẹt như cười.', ex: '小 xiǎo' },
    { k: 'zh', h: '知', p: 'zhī', vi: 'Cong đầu lưỡi lên chạm vòm, gần “tr” uốn lưỡi. Không bật hơi.', ex: '中 zhōng' },
    { k: 'ch', h: '吃', p: 'chī', vi: 'Như {zh} nhưng bật hơi mạnh.', ex: '吃 chī' },
    { k: 'sh', h: '诗', p: 'shī', vi: 'Cong đầu lưỡi, gần “s” uốn lưỡi của tiếng Việt.', ex: '十 shí' },
    { k: 'r', h: '日', p: 'rì', vi: 'Cong lưỡi như {sh} nhưng có rung họng, gần “r” uốn lưỡi nhẹ. Không rung đầu lưỡi.', ex: '热 rè' },
    { k: 'z', h: '资', p: 'zī', vi: 'Đầu lưỡi thẳng chạm sau răng cửa, đọc liền “t + x”. Không bật hơi.', ex: '字 zì' },
    { k: 'c', h: '词', p: 'cí', vi: 'Như {z} nhưng bật hơi mạnh.', ex: '菜 cài' },
    { k: 's', h: '思', p: 'sī', vi: 'Giống “x” tiếng Việt, đầu lưỡi sau răng cửa.', ex: '四 sì' }
  ],
  finals: [
    { k: 'a', h: '啊', p: 'ā', vi: 'Như “a”, miệng mở to.' },
    { k: 'o', h: '喔', p: 'ō', vi: 'Gần “ô” rồi trượt nhẹ sang “ua”, môi tròn.' },
    { k: 'e', h: '鹅', p: 'é', vi: 'Giữa “ơ” và “ưa”, môi không tròn. Không đọc là “e”.' },
    { k: 'i', h: '衣', p: 'yī', vi: 'Như “i”. Sau {zh}, {ch}, {sh}, {r}, {z}, {c}, {s} thì “i” chỉ là âm kéo dài của phụ âm, không đọc “i”.' },
    { k: 'u', h: '乌', p: 'wū', vi: 'Như “u”, môi tròn chu ra.' },
    { k: 'ü', h: '鱼', p: 'yú', vi: 'Đặt lưỡi như đọc “i” rồi tròn môi, gần “uy” nhưng giữ môi tròn suốt. Sau {j}, {q}, {x} thì viết là u.' },
    { k: 'ai', h: '爱', p: 'ài', vi: 'Như “ai”.' },
    { k: 'ei', h: '杯', p: 'bēi', vi: 'Gần “ây”.' },
    { k: 'ao', h: '熬', p: 'áo', vi: 'Như “ao”.' },
    { k: 'ou', h: '欧', p: 'ōu', vi: 'Gần “âu”.' },
    { k: 'an', h: '安', p: 'ān', vi: 'Như “an”.' },
    { k: 'en', h: '恩', p: 'ēn', vi: 'Gần “ân”.' },
    { k: 'ang', h: '昂', p: 'áng', vi: 'Gần “ang”, âm mũi ở cuối.' },
    { k: 'eng', h: '灯', p: 'dēng', vi: 'Gần “âng”.' },
    { k: 'ong', h: '东', p: 'dōng', vi: 'Gần “ung”.' },
    { k: 'er', h: '二', p: 'èr', vi: 'Đọc “ơ” rồi cong đầu lưỡi lên.' },
    { k: 'ia', h: '鸭', p: 'yā', vi: 'Gần “ia” đọc nhanh thành “i-a”.' },
    { k: 'ie', h: '椰', p: 'yē', vi: 'Gần “iê”.' },
    { k: 'iao', h: '腰', p: 'yāo', vi: 'Gần “i-eo”.' },
    { k: 'iu', h: '优', p: 'yōu', vi: 'Gần “iâu”.' },
    { k: 'ian', h: '烟', p: 'yān', vi: 'Đọc là “iên”, không đọc “ian”.' },
    { k: 'in', h: '音', p: 'yīn', vi: 'Như “in”.' },
    { k: 'iang', h: '羊', p: 'yáng', vi: 'Gần “i-ang”.' },
    { k: 'ing', h: '英', p: 'yīng', vi: 'Gần “inh”.' },
    { k: 'ua', h: '蛙', p: 'wā', vi: 'Gần “oa”.' },
    { k: 'uo', h: '窝', p: 'wō', vi: 'Gần “uô”.' },
    { k: 'uai', h: '外', p: 'wài', vi: 'Gần “oai”.' },
    { k: 'ui', h: '威', p: 'wēi', vi: 'Gần “uây”.' },
    { k: 'uan', h: '弯', p: 'wān', vi: 'Gần “oan”.' },
    { k: 'un', h: '温', p: 'wēn', vi: 'Gần “uân”.' },
    { k: 'uang', h: '王', p: 'wáng', vi: 'Gần “oang”.' },
    { k: 'üe', h: '月', p: 'yuè', vi: 'Gần “uê” nhưng tròn môi như {ü}.' },
    { k: 'üan', h: '远', p: 'yuǎn', vi: 'Gần “uyên” tròn môi.' },
    { k: 'ün', h: '云', p: 'yún', vi: 'Gần “uyn” tròn môi.' }
  ],
  // Cặp dễ nhầm: khác nhau ở bật hơi hoặc vị trí lưỡi
  pairs: [
    { a: { h: '八', p: 'bā' }, b: { h: '趴', p: 'pā' }, vi: 'b – p: không bật hơi / bật hơi' },
    { a: { h: '大', p: 'dà' }, b: { h: '踏', p: 'tà' }, vi: 'd – t: không bật hơi / bật hơi' },
    { a: { h: '哥', p: 'gē' }, b: { h: '科', p: 'kē' }, vi: 'g – k: không bật hơi / bật hơi' },
    { a: { h: '鸡', p: 'jī' }, b: { h: '七', p: 'qī' }, vi: 'j – q: không bật hơi / bật hơi' },
    { a: { h: '知', p: 'zhī' }, b: { h: '资', p: 'zī' }, vi: 'zh – z: uốn lưỡi / lưỡi thẳng' },
    { a: { h: '吃', p: 'chī' }, b: { h: '词', p: 'cí' }, vi: 'ch – c: uốn lưỡi / lưỡi thẳng' },
    { a: { h: '十', p: 'shí' }, b: { h: '四', p: 'sì' }, vi: 'sh – s: uốn lưỡi / lưỡi thẳng' },
    { a: { h: '西', p: 'xī' }, b: { h: '诗', p: 'shī' }, vi: 'x – sh: miệng dẹt / cong lưỡi' },
    { a: { h: '路', p: 'lù' }, b: { h: '绿', p: 'lǜ' }, vi: 'u – ü: môi chu / lưỡi như “i” + môi tròn' }
  ]
};

/* Tra nhanh theo ký hiệu: PRON.find('b') → mục thanh mẫu/vận mẫu */
window.PRON.find = function (k) {
  const P = window.PRON;
  return P.initials.find(x => x.k === k) || P.finals.find(x => x.k === k) || null;
};
