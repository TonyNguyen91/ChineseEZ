/* Nội dung bổ sung cho từng bài: biểu tượng, ngữ pháp, bài khóa (hội thoại)
 * grammar: { title, formula, explain, examples: [{ h: [từ], p, v }] }
 * dialogue: [{ s: mã nhân vật (li | minh | wang | shop), h, p, v }]
 */
window.LESSON_EXTRA = {
  py1: { icon: '🎵', color: '#4FC3F7' },
  py2: { icon: '🗣️', color: '#FF8A65' },
  py3: { icon: '👅', color: '#BA68C8' },
  py4: { icon: '🔤', color: '#4DB6AC' },
  py5: { icon: '🌀', color: '#FFB74D' },

  h1l1: {
    icon: '👋', color: '#26C281',
    grammar: {
      title: 'Chủ ngữ + 很 + tính từ · Câu hỏi với 吗',
      formula: 'Chủ ngữ + 很 + Tính từ\nCâu trần thuật + 吗？',
      explain: 'Trong tiếng Trung, tính từ làm vị ngữ trực tiếp, không cần "là". Thường thêm 很 (rất) phía trước. Muốn hỏi "có … không?", chỉ cần thêm 吗 vào cuối câu.',
      examples: [
        { h: ['我', '很', '好'], p: 'Wǒ hěn hǎo.', v: 'Tôi rất khỏe.' },
        { h: ['你', '好', '吗'], p: 'Nǐ hǎo ma?', v: 'Bạn khỏe không?' },
        { h: ['你', '很', '好'], p: 'Nǐ hěn hǎo.', v: 'Bạn rất tốt.' }
      ]
    },
    dialogue: [
      { s: 'li', h: '你好！', p: 'Nǐ hǎo!', v: 'Chào anh!' },
      { s: 'minh', h: '你好！', p: 'Nǐ hǎo!', v: 'Chào chị!' },
      { s: 'li', h: '你好吗？', p: 'Nǐ hǎo ma?', v: 'Anh khỏe không?' },
      { s: 'minh', h: '我很好，谢谢！', p: 'Wǒ hěn hǎo, xièxie!', v: 'Tôi rất khỏe, cảm ơn!' },
      { s: 'li', h: '不客气。再见！', p: 'Bú kèqi. Zàijiàn!', v: 'Không có gì. Tạm biệt!' },
      { s: 'minh', h: '再见！', p: 'Zàijiàn!', v: 'Tạm biệt!' }
    ]
  },

  h1l2: {
    icon: '🪪', color: '#FF7058',
    grammar: {
      title: 'Câu với 是: A 是 B',
      formula: 'A + 是 + B\nA + 不是 + B',
      explain: '是 nghĩa là "là", nối hai danh từ. Phủ định thêm 不 trước 是. Hỏi lại người kia bằng 你呢？ (còn bạn thì sao?).',
      examples: [
        { h: ['我', '是', '越南', '人'], p: 'Wǒ shì Yuènán rén.', v: 'Tôi là người Việt Nam.' },
        { h: ['你', '是', '中国', '人', '吗'], p: 'Nǐ shì Zhōngguó rén ma?', v: 'Bạn là người Trung Quốc à?' },
        { h: ['我', '不', '是', '中国', '人'], p: 'Wǒ bú shì Zhōngguó rén.', v: 'Tôi không phải người Trung Quốc.' }
      ]
    },
    dialogue: [
      { s: 'li', h: '你好！你叫什么名字？', p: 'Nǐ hǎo! Nǐ jiào shénme míngzi?', v: 'Chào anh! Anh tên là gì?' },
      { s: 'minh', h: '我叫明。你呢？', p: 'Wǒ jiào Míng. Nǐ ne?', v: 'Tôi tên Minh. Còn chị?' },
      { s: 'li', h: '我叫李娜。你是哪国人？', p: 'Wǒ jiào Lǐ Nà. Nǐ shì nǎ guó rén?', v: 'Tôi tên Lý Na. Anh là người nước nào?' },
      { s: 'minh', h: '我是越南人。你呢？', p: 'Wǒ shì Yuènán rén. Nǐ ne?', v: 'Tôi là người Việt Nam. Còn chị?' },
      { s: 'li', h: '我是中国人。', p: 'Wǒ shì Zhōngguó rén.', v: 'Tôi là người Trung Quốc.' }
    ]
  },

  h1l3: {
    icon: '🔢', color: '#7E6CF6',
    grammar: {
      title: 'Số đếm 11 – 99',
      formula: '十 + số → 11–19\nsố + 十 → 20, 30…\nsố + 十 + số → 21–99',
      explain: 'Số tiếng Trung ghép rất giống tiếng Việt: 十五 = mười lăm, 二十 = hai mươi, 八十八 = tám mươi tám.',
      examples: [
        { h: ['十', '五'], p: 'shíwǔ', v: 'mười lăm (15)' },
        { h: ['二', '十'], p: 'èrshí', v: 'hai mươi (20)' },
        { h: ['八', '十', '八'], p: 'bāshíbā', v: 'tám mươi tám (88)' }
      ]
    },
    dialogue: [
      { s: 'li', h: '明，你说：一、二、三。', p: 'Míng, nǐ shuō: yī, èr, sān.', v: 'Minh, anh nói đi: một, hai, ba.' },
      { s: 'minh', h: '一、二、三、四、五！', p: 'Yī, èr, sān, sì, wǔ!', v: 'Một, hai, ba, bốn, năm!' },
      { s: 'li', h: '很好！六、七、八、九、十！', p: 'Hěn hǎo! Liù, qī, bā, jiǔ, shí!', v: 'Rất tốt! Sáu, bảy, tám, chín, mười!' },
      { s: 'minh', h: '六、七、八、九、十！', p: 'Liù, qī, bā, jiǔ, shí!', v: 'Sáu, bảy, tám, chín, mười!' },
      { s: 'li', h: '二十五呢？', p: 'Èrshíwǔ ne?', v: 'Còn 25 thì sao?' },
      { s: 'minh', h: '二十五！', p: 'Èrshíwǔ!', v: 'Hai mươi lăm!' }
    ]
  },

  h1l4: {
    icon: '👨‍👩‍👦', color: '#F7B32B',
    grammar: {
      title: 'Số + 个 + danh từ · Phủ định 没有',
      formula: 'Số + 个 + Danh từ\n有 ↔ 没有',
      explain: 'Khi đếm người hay vật phải có lượng từ, phổ biến nhất là 个. Phủ định của 有 (có) là 没有 (không có) — không dùng 不有.',
      examples: [
        { h: ['我', '有', '一', '个', '女儿'], p: 'Wǒ yǒu yí gè nǚ\'ér.', v: 'Tôi có một con gái.' },
        { h: ['我', '没有', '儿子'], p: 'Wǒ méiyǒu érzi.', v: 'Tôi không có con trai.' },
        { h: ['她', '家', '有', '三', '个', '人'], p: 'Tā jiā yǒu sān gè rén.', v: 'Nhà cô ấy có ba người.' }
      ]
    },
    dialogue: [
      { s: 'li', h: '明，你家有几个人？', p: 'Míng, nǐ jiā yǒu jǐ gè rén?', v: 'Minh, nhà anh có mấy người?' },
      { s: 'minh', h: '我家有四个人：爸爸、妈妈、我和我儿子。', p: 'Wǒ jiā yǒu sì gè rén: bàba, māma, wǒ hé wǒ érzi.', v: 'Nhà tôi có bốn người: bố, mẹ, tôi và con trai tôi.' },
      { s: 'li', h: '你有女儿吗？', p: 'Nǐ yǒu nǚ\'ér ma?', v: 'Anh có con gái không?' },
      { s: 'minh', h: '我没有女儿。你呢？', p: 'Wǒ méiyǒu nǚ\'ér. Nǐ ne?', v: 'Tôi không có con gái. Còn chị?' },
      { s: 'li', h: '我家有三个人。', p: 'Wǒ jiā yǒu sān gè rén.', v: 'Nhà tôi có ba người.' }
    ]
  },

  h1l5: {
    icon: '💼', color: '#3FA7F5',
    grammar: {
      title: 'Trợ từ 的: A 的 B',
      formula: 'Người / Vật A + 的 + B\n→ B của A',
      explain: '的 đặt giữa hai danh từ để chỉ sở hữu, ngược thứ tự với tiếng Việt: 我的朋友 = bạn của tôi.',
      examples: [
        { h: ['我', '的', '朋友'], p: 'wǒ de péngyou', v: 'bạn của tôi' },
        { h: ['她', '是', '我', '的', '老师'], p: 'Tā shì wǒ de lǎoshī.', v: 'Cô ấy là giáo viên của tôi.' },
        { h: ['他', '是', '我', '的', '同学'], p: 'Tā shì wǒ de tóngxué.', v: 'Anh ấy là bạn học của tôi.' }
      ]
    },
    dialogue: [
      { s: 'wang', h: '你好！我是王经理。', p: 'Nǐ hǎo! Wǒ shì Wáng jīnglǐ.', v: 'Chào cậu! Tôi là quản lý Vương.' },
      { s: 'minh', h: '王经理，你好！我叫明，我是越南人。', p: 'Wáng jīnglǐ, nǐ hǎo! Wǒ jiào Míng, wǒ shì Yuènán rén.', v: 'Chào quản lý Vương! Tôi tên Minh, tôi là người Việt Nam.' },
      { s: 'wang', h: '认识你很高兴！', p: 'Rènshi nǐ hěn gāoxìng!', v: 'Rất vui được quen cậu!' },
      { s: 'minh', h: '认识你很高兴！', p: 'Rènshi nǐ hěn gāoxìng!', v: 'Rất vui được quen anh!' },
      { s: 'wang', h: '李娜是你的同学吗？', p: 'Lǐ Nà shì nǐ de tóngxué ma?', v: 'Lý Na là bạn học của cậu à?' },
      { s: 'minh', h: '不是，她是我的朋友。', p: 'Bú shì, tā shì wǒ de péngyou.', v: 'Không ạ, cô ấy là bạn của tôi.' }
    ]
  },

  h1l6: {
    icon: '📅', color: '#EF5DA8',
    grammar: {
      title: 'Thứ tự nói ngày tháng',
      formula: 'năm → 月 tháng → 号 ngày → 星期 thứ',
      explain: 'Tiếng Trung nói từ lớn đến nhỏ: năm, tháng, ngày rồi đến thứ. 星期一 là thứ Hai, … 星期六 là thứ Bảy. Hỏi "mấy" dùng 几.',
      examples: [
        { h: ['今天', '十二', '月', '六', '号'], p: 'Jīntiān shí\'èr yuè liù hào.', v: 'Hôm nay ngày 6 tháng 12.' },
        { h: ['明天', '星期', '一'], p: 'Míngtiān xīngqīyī.', v: 'Ngày mai thứ Hai.' },
        { h: ['今天', '星期', '几'], p: 'Jīntiān xīngqī jǐ?', v: 'Hôm nay thứ mấy?' }
      ]
    },
    dialogue: [
      { s: 'minh', h: '李娜，今天几号？', p: 'Lǐ Nà, jīntiān jǐ hào?', v: 'Lý Na, hôm nay ngày mấy?' },
      { s: 'li', h: '今天十二月六号。', p: 'Jīntiān shí\'èr yuè liù hào.', v: 'Hôm nay ngày 6 tháng 12.' },
      { s: 'minh', h: '明天星期几？', p: 'Míngtiān xīngqī jǐ?', v: 'Ngày mai thứ mấy?' },
      { s: 'li', h: '明天星期一。', p: 'Míngtiān xīngqīyī.', v: 'Ngày mai thứ Hai.' },
      { s: 'minh', h: '谢谢！', p: 'Xièxie!', v: 'Cảm ơn!' }
    ]
  },

  h1l7: {
    icon: '⏰', color: '#5C6BC0',
    grammar: {
      title: 'Nói giờ · Thời gian đứng trước động từ',
      formula: 'số + 点 (+ số + 分)\nChủ ngữ + Thời gian + Động từ',
      explain: '八点 = 8 giờ. Từ chỉ thời gian (上午, 下午, 八点…) đứng TRƯỚC động từ, khác tiếng Việt: 我八点工作 = 8 giờ tôi làm việc.',
      examples: [
        { h: ['现在', '八', '点'], p: 'Xiànzài bā diǎn.', v: 'Bây giờ là 8 giờ.' },
        { h: ['我', '下午', '三', '点', '工作'], p: 'Wǒ xiàwǔ sān diǎn gōngzuò.', v: 'Tôi làm việc lúc 3 giờ chiều.' },
        { h: ['你', '几', '点', '回', '家'], p: 'Nǐ jǐ diǎn huí jiā?', v: 'Mấy giờ bạn về nhà?' }
      ]
    },
    dialogue: [
      { s: 'minh', h: '现在几点？', p: 'Xiànzài jǐ diǎn?', v: 'Bây giờ mấy giờ?' },
      { s: 'li', h: '现在八点。', p: 'Xiànzài bā diǎn.', v: 'Bây giờ 8 giờ.' },
      { s: 'minh', h: '你几点工作？', p: 'Nǐ jǐ diǎn gōngzuò?', v: 'Mấy giờ chị làm việc?' },
      { s: 'li', h: '我上午九点工作。', p: 'Wǒ shàngwǔ jiǔ diǎn gōngzuò.', v: 'Tôi làm việc lúc 9 giờ sáng.' },
      { s: 'minh', h: '你下午几点回家？', p: 'Nǐ xiàwǔ jǐ diǎn huí jiā?', v: 'Buổi chiều mấy giờ chị về nhà?' },
      { s: 'li', h: '下午五点。', p: 'Xiàwǔ wǔ diǎn.', v: 'Năm giờ chiều.' }
    ]
  },

  h1l8: {
    icon: '🍵', color: '#43A047',
    grammar: {
      title: '想 + động từ: muốn làm gì',
      formula: 'Chủ ngữ + 想 + Động từ + Tân ngữ',
      explain: '想 đứng trước động từ để nói mong muốn: 我想喝茶 = Tôi muốn uống trà. Hỏi "muốn … gì" dùng 什么 ở cuối.',
      examples: [
        { h: ['我', '想', '喝', '水'], p: 'Wǒ xiǎng hē shuǐ.', v: 'Tôi muốn uống nước.' },
        { h: ['你', '想', '吃', '什么'], p: 'Nǐ xiǎng chī shénme?', v: 'Bạn muốn ăn gì?' },
        { h: ['我', '想', '吃', '苹果'], p: 'Wǒ xiǎng chī píngguǒ.', v: 'Tôi muốn ăn táo.' }
      ]
    },
    dialogue: [
      { s: 'li', h: '明，你想喝什么？', p: 'Míng, nǐ xiǎng hē shénme?', v: 'Minh, anh muốn uống gì?' },
      { s: 'minh', h: '我想喝茶。', p: 'Wǒ xiǎng hē chá.', v: 'Tôi muốn uống trà.' },
      { s: 'li', h: '你喜欢吃什么菜？', p: 'Nǐ xǐhuan chī shénme cài?', v: 'Anh thích ăn món gì?' },
      { s: 'minh', h: '我喜欢吃中国菜。', p: 'Wǒ xǐhuan chī Zhōngguó cài.', v: 'Tôi thích ăn món Trung Quốc.' },
      { s: 'li', h: '好，我们去饭店。', p: 'Hǎo, wǒmen qù fàndiàn.', v: 'Được, chúng ta đi nhà hàng.' }
    ]
  },

  h1l9: {
    icon: '🛍️', color: '#E5484D',
    grammar: {
      title: '太 + tính từ + 了: … quá!',
      formula: '太 + Tính từ + 了',
      explain: 'Dùng để cảm thán mức độ cao: 太贵了 (đắt quá), 太漂亮了 (đẹp quá). Hỏi giá dùng 多少钱.',
      examples: [
        { h: ['太', '多', '了'], p: 'Tài duō le!', v: 'Nhiều quá!' },
        { h: ['这', '个', '太', '漂亮', '了'], p: 'Zhège tài piàoliang le!', v: 'Cái này đẹp quá!' },
        { h: ['那', '个', '多少', '钱'], p: 'Nàge duōshao qián?', v: 'Cái kia bao nhiêu tiền?' }
      ]
    },
    dialogue: [
      { s: 'minh', h: '你好！这个多少钱？', p: 'Nǐ hǎo! Zhège duōshao qián?', v: 'Chào chị! Cái này bao nhiêu tiền?' },
      { s: 'shop', h: '五十块。', p: 'Wǔshí kuài.', v: 'Năm mươi tệ.' },
      { s: 'minh', h: '太多了！三十块，好吗？', p: 'Tài duō le! Sānshí kuài, hǎo ma?', v: 'Đắt quá! Ba mươi tệ được không?' },
      { s: 'shop', h: '好！', p: 'Hǎo!', v: 'Được!' },
      { s: 'minh', h: '这些衣服太漂亮了！', p: 'Zhèxiē yīfu tài piàoliang le!', v: 'Mấy bộ quần áo này đẹp quá!' }
    ]
  },

  h1l10: {
    icon: '🚕', color: '#FFB300',
    grammar: {
      title: '去 + nơi chốn · 坐 + phương tiện',
      formula: 'Chủ ngữ + 去 + Nơi chốn\nChủ ngữ + 坐 + Phương tiện + 去 + Nơi chốn',
      explain: 'Đi đâu: 去 + nơi chốn. Đi bằng gì: 坐 (ngồi) + phương tiện đặt trước 去.',
      examples: [
        { h: ['我', '去', '学校'], p: 'Wǒ qù xuéxiào.', v: 'Tôi đi đến trường.' },
        { h: ['他', '坐', '飞机', '去', '北京'], p: 'Tā zuò fēijī qù Běijīng.', v: 'Anh ấy đi máy bay đến Bắc Kinh.' },
        { h: ['你', '去', '哪儿'], p: 'Nǐ qù nǎr?', v: 'Bạn đi đâu?' }
      ]
    },
    dialogue: [
      { s: 'li', h: '明，你去哪儿？', p: 'Míng, nǐ qù nǎr?', v: 'Minh, anh đi đâu thế?' },
      { s: 'minh', h: '我去医院。', p: 'Wǒ qù yīyuàn.', v: 'Tôi đi bệnh viện.' },
      { s: 'li', h: '你坐出租车去吗？', p: 'Nǐ zuò chūzūchē qù ma?', v: 'Anh đi taxi à?' },
      { s: 'minh', h: '是，我坐出租车去。', p: 'Shì, wǒ zuò chūzūchē qù.', v: 'Ừ, tôi đi taxi.' },
      { s: 'li', h: '好，再见！', p: 'Hǎo, zàijiàn!', v: 'Được, tạm biệt!' }
    ]
  },

  h1l11: {
    icon: '🖥️', color: '#00ACC1',
    grammar: {
      title: 'Vật + 在 + nơi + 上 / 里 / 后面',
      formula: 'Vật + 在 + Nơi chốn + Từ phương vị',
      explain: 'Nói đồ vật ở đâu: 在 + nơi + từ chỉ vị trí đặt SAU: 桌子上 = trên bàn, 杯子里 = trong cốc.',
      examples: [
        { h: ['书', '在', '桌子', '上'], p: 'Shū zài zhuōzi shang.', v: 'Sách ở trên bàn.' },
        { h: ['狗', '在', '桌子', '后面'], p: 'Gǒu zài zhuōzi hòumian.', v: 'Con chó ở sau cái bàn.' },
        { h: ['猫', '在', '哪儿'], p: 'Māo zài nǎr?', v: 'Con mèo ở đâu?' }
      ]
    },
    dialogue: [
      { s: 'wang', h: '明，我的电脑在哪儿？', p: 'Míng, wǒ de diànnǎo zài nǎr?', v: 'Minh, máy tính của tôi ở đâu?' },
      { s: 'minh', h: '你的电脑在桌子上。', p: 'Nǐ de diànnǎo zài zhuōzi shang.', v: 'Máy tính của anh ở trên bàn.' },
      { s: 'wang', h: '杯子呢？', p: 'Bēizi ne?', v: 'Còn cái cốc?' },
      { s: 'minh', h: '杯子在电脑后面。', p: 'Bēizi zài diànnǎo hòumian.', v: 'Cái cốc ở sau máy tính.' },
      { s: 'wang', h: '谢谢！', p: 'Xièxie!', v: 'Cảm ơn!' }
    ]
  },

  h1l12: {
    icon: '📚', color: '#8E6CF0',
    grammar: {
      title: '会 + động từ: biết làm gì',
      formula: 'Chủ ngữ + 会 + Động từ\nChủ ngữ + 不会 + Động từ',
      explain: '会 chỉ kỹ năng học được: 我会说汉语 = Tôi biết nói tiếng Trung. Phủ định: 不会.',
      examples: [
        { h: ['他', '会', '说', '汉语'], p: 'Tā huì shuō Hànyǔ.', v: 'Anh ấy biết nói tiếng Trung.' },
        { h: ['你', '会', '写', '这', '个', '字', '吗'], p: 'Nǐ huì xiě zhège zì ma?', v: 'Bạn biết viết chữ này không?' },
        { h: ['我', '不', '会', '开', '飞机'], p: 'Wǒ bú huì kāi fēijī.', v: 'Tôi không biết lái máy bay.' }
      ]
    },
    dialogue: [
      { s: 'li', h: '明，你会说汉语吗？', p: 'Míng, nǐ huì shuō Hànyǔ ma?', v: 'Minh, anh biết nói tiếng Trung không?' },
      { s: 'minh', h: '我会说一点儿汉语。', p: 'Wǒ huì shuō yìdiǎnr Hànyǔ.', v: 'Tôi biết nói một chút tiếng Trung.' },
      { s: 'li', h: '你会写字吗？', p: 'Nǐ huì xiě zì ma?', v: 'Anh biết viết chữ không?' },
      { s: 'minh', h: '我会写我的名字。', p: 'Wǒ huì xiě wǒ de míngzi.', v: 'Tôi biết viết tên của mình.' },
      { s: 'li', h: '很好！', p: 'Hěn hǎo!', v: 'Giỏi lắm!' }
    ]
  },

  h1l13: {
    icon: '🌦️', color: '#29B6F6',
    grammar: {
      title: 'Câu hỏi … 怎么样？',
      formula: 'Chủ đề + 怎么样？\nĐề nghị, … 怎么样？',
      explain: '怎么样 dùng để hỏi tình trạng (thời tiết thế nào?) hoặc hỏi ý kiến sau một đề nghị (…, được không?).',
      examples: [
        { h: ['天气', '怎么样'], p: 'Tiānqì zěnmeyàng?', v: 'Thời tiết thế nào?' },
        { h: ['你', '的', '汉语', '怎么样'], p: 'Nǐ de Hànyǔ zěnmeyàng?', v: 'Tiếng Trung của bạn thế nào?' },
        { h: ['我们', '看', '电影', '怎么样'], p: 'Wǒmen kàn diànyǐng, zěnmeyàng?', v: 'Chúng ta xem phim nhé, được không?' }
      ]
    },
    dialogue: [
      { s: 'minh', h: '喂，李娜，你在做什么？', p: 'Wéi, Lǐ Nà, nǐ zài zuò shénme?', v: 'Alô, Lý Na, chị đang làm gì đấy?' },
      { s: 'li', h: '我在看电视。', p: 'Wǒ zài kàn diànshì.', v: 'Tôi đang xem tivi.' },
      { s: 'minh', h: '今天天气怎么样？', p: 'Jīntiān tiānqì zěnmeyàng?', v: 'Hôm nay thời tiết thế nào?' },
      { s: 'li', h: '今天很冷，下雨了。', p: 'Jīntiān hěn lěng, xiàyǔ le.', v: 'Hôm nay rất lạnh, trời mưa rồi.' },
      { s: 'minh', h: '我们明天去看电影，怎么样？', p: 'Wǒmen míngtiān qù kàn diànyǐng, zěnmeyàng?', v: 'Mai mình đi xem phim nhé, được không?' },
      { s: 'li', h: '好！', p: 'Hǎo!', v: 'Được!' }
    ]
  }
};

/* Nhân vật trong bài khóa */
window.SPEAKERS = {
  li: { name: 'Lý Na', zh: '李娜', side: 'left' },
  wang: { name: 'Q.lý Vương', zh: '王经理', side: 'left' },
  shop: { name: 'Người bán', zh: '店员', side: 'left' },
  minh: { name: 'Minh', zh: '明', side: 'right' }
};

/* Danh sách các phần của một bài (trang chi tiết bài kiểu SuperChinese) */
window.CourseUtil = {
  parts(lesson) {
    const ex = window.LESSON_EXTRA[lesson.id] || {};
    const words = lesson.words;
    if (lesson.type === 'pinyin') {
      return [
        { id: 'v1', kind: 'vocab', title: 'Học âm & thanh điệu', sub: words.map(w => w.p).join(', '), words, required: true },
        { id: 'test', kind: 'test', title: 'Bài kiểm tra', sub: 'Nghe và nhận diện thanh điệu', words, required: true }
      ];
    }
    const half = Math.ceil(words.length / 2);
    const list = [
      { id: 'v1', kind: 'vocab', title: 'Từ vựng 1', sub: words.slice(0, half).map(w => w.h).join('，'), words: words.slice(0, half), required: true },
      { id: 'v2', kind: 'vocab', title: 'Từ vựng 2', sub: words.slice(half).map(w => w.h).join('，'), words: words.slice(half), required: true }
    ];
    if (ex.grammar) list.push({ id: 'gr', kind: 'grammar', title: 'Ngữ pháp', sub: ex.grammar.title, words: [], required: true });
    if (ex.dialogue) list.push({ id: 'dl', kind: 'dialogue', title: 'Bài khóa', sub: 'Hội thoại: ' + lesson.title.toLowerCase(), words: [], required: true });
    list.push({ id: 'test', kind: 'test', title: 'Bài kiểm tra', sub: 'Củng cố kiến thức đã học', words, required: true });
    list.push({ id: 'sp', kind: 'speak', title: 'Luyện nói', sub: 'Đọc to, chấm điểm phát âm', words, required: false, soon: true });
    return list;
  },
  extra(id) { return window.LESSON_EXTRA[id] || {}; },
  flatLessons() {
    const out = [];
    window.COURSE.chapters.forEach(c => c.lessons.forEach(l => out.push(Object.assign({ chapter: c.id }, l))));
    return out;
  }
};
