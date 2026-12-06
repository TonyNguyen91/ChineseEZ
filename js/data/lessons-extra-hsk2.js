/* Nội dung bổ sung cho các bài HSK2 (biểu tượng, ngữ pháp, bài khóa) — nạp sau lessons-extra.js.
 * Cùng cấu trúc với LESSON_EXTRA trong lessons-extra.js.
 */
Object.assign(window.LESSON_EXTRA, {
  h2l1: {
    icon: '⏰', color: '#29B6F6',
    grammar: {
      title: 'Đang làm: 正在 … (呢) · Đã xong: 已经 … 了',
      formula: 'Chủ ngữ + 正在 + Động từ (+ 呢)\nChủ ngữ + 已经 + Động từ + 了',
      explain: '正在 đặt trước động từ để nói hành động đang diễn ra, cuối câu hay thêm 呢. 已经 … 了 nói việc đã xảy ra rồi. Động từ + 完 nghĩa là làm xong.',
      examples: [
        { h: ['我', '正在', '工作', '呢'], p: 'Wǒ zhèngzài gōngzuò ne.', v: 'Tôi đang làm việc.' },
        { h: ['他', '已经', '下班', '了'], p: 'Tā yǐjīng xiàbān le.', v: 'Anh ấy đã tan làm rồi.' },
        { h: ['我', '吃', '完', '饭', '了'], p: 'Wǒ chī wán fàn le.', v: 'Tôi ăn cơm xong rồi.' }
      ]
    },
    dialogue: [
      { s: 'li', h: '明，你每天几点起床？', p: 'Míng, nǐ měi tiān jǐ diǎn qǐchuáng?', v: 'Minh, mỗi ngày anh dậy lúc mấy giờ?' },
      { s: 'minh', h: '我早上六点半起床，八点上班。', p: 'Wǒ zǎoshang liù diǎn bàn qǐchuáng, bā diǎn shàngbān.', v: 'Tôi dậy lúc 6 rưỡi sáng, 8 giờ đi làm.' },
      { s: 'li', h: '你每天工作几个小时？', p: 'Nǐ měi tiān gōngzuò jǐ ge xiǎoshí?', v: 'Mỗi ngày anh làm mấy tiếng?' },
      { s: 'minh', h: '八个小时。现在我正在准备会。', p: 'Bā ge xiǎoshí. Xiànzài wǒ zhèngzài zhǔnbèi huì.', v: 'Tám tiếng. Bây giờ tôi đang chuẩn bị cuộc họp.' },
      { s: 'li', h: '会几点开始？', p: 'Huì jǐ diǎn kāishǐ?', v: 'Cuộc họp mấy giờ bắt đầu?' },
      { s: 'minh', h: '十点。开完会我们一起休息吧。', p: 'Shí diǎn. Kāi wán huì wǒmen yìqǐ xiūxi ba.', v: 'Mười giờ. Họp xong chúng ta cùng nghỉ nhé.' }
    ]
  },

  h2l2: {
    icon: '👨‍👩‍👧', color: '#EC407A',
    grammar: {
      title: 'Hỏi họ lịch sự: 您贵姓？ · Giới thiệu: 介绍一下',
      formula: '您贵姓？ → 我姓 + họ\n我来介绍一下：这是 + người',
      explain: 'Với người lớn tuổi hoặc khách hàng, dùng 您 thay cho 你 và hỏi họ bằng 您贵姓. Trả lời bằng 我姓…, không lặp lại chữ 贵. Khi giới thiệu người khác, nói 我来介绍一下 rồi 这是….',
      examples: [
        { h: ['您', '贵', '姓'], p: 'Nín guì xìng?', v: 'Ông/bà họ gì ạ?' },
        { h: ['我', '姓', '王'], p: 'Wǒ xìng Wáng.', v: 'Tôi họ Vương.' },
        { h: ['这', '是', '我', '妻子'], p: 'Zhè shì wǒ qīzi.', v: 'Đây là vợ tôi.' }
      ]
    },
    dialogue: [
      { s: 'wang', h: '欢迎欢迎！您贵姓？', p: 'Huānyíng huānyíng! Nín guì xìng?', v: 'Hoan nghênh! Anh họ gì ạ?' },
      { s: 'minh', h: '我姓阮，叫明。', p: 'Wǒ xìng Ruǎn, jiào Míng.', v: 'Tôi họ Nguyễn, tên Minh.' },
      { s: 'wang', h: '我来介绍一下，这是我妻子。', p: 'Wǒ lái jièshào yíxià, zhè shì wǒ qīzi.', v: 'Để tôi giới thiệu, đây là vợ tôi.' },
      { s: 'minh', h: '您好！认识您很高兴。', p: 'Nín hǎo! Rènshi nín hěn gāoxìng.', v: 'Chào chị! Rất vui được làm quen.' },
      { s: 'wang', h: '你有孩子吗？', p: 'Nǐ yǒu háizi ma?', v: 'Anh có con chưa?' },
      { s: 'minh', h: '有，一个儿子。我还有一个姐姐和一个弟弟。', p: 'Yǒu, yí ge érzi. Wǒ hái yǒu yí ge jiějie hé yí ge dìdi.', v: 'Có, một con trai. Tôi còn có một chị gái và một em trai.' }
    ]
  },

  h2l3: {
    icon: '💪', color: '#66BB6A',
    grammar: {
      title: 'Cảm thấy: 觉得 … · Hơi: 有点儿 + tính từ',
      formula: 'Chủ ngữ + 觉得 + nhận xét\n有点儿 + Tính từ (điều không mong muốn)',
      explain: '觉得 dùng để nói cảm giác hoặc ý kiến của mình. 有点儿 đứng trước tính từ, mang nghĩa "hơi …", thường dùng cho điều không vừa ý như mệt, đắt, xa.',
      examples: [
        { h: ['我', '觉得', '很', '累'], p: 'Wǒ juéde hěn lèi.', v: 'Tôi thấy rất mệt.' },
        { h: ['今天', '有点儿', '冷'], p: 'Jīntiān yǒudiǎnr lěng.', v: 'Hôm nay hơi lạnh.' },
        { h: ['我', '觉得', '游泳', '很', '好'], p: 'Wǒ juéde yóuyǒng hěn hǎo.', v: 'Tôi thấy bơi rất tốt.' }
      ]
    },
    dialogue: [
      { s: 'li', h: '明，你怎么了？', p: 'Míng, nǐ zěnme le?', v: 'Minh, anh sao thế?' },
      { s: 'minh', h: '我觉得有点儿累，眼睛也不舒服。', p: 'Wǒ juéde yǒudiǎnr lèi, yǎnjing yě bù shūfu.', v: 'Tôi thấy hơi mệt, mắt cũng khó chịu.' },
      { s: 'li', h: '你生病了吗？吃药了吗？', p: 'Nǐ shēngbìng le ma? Chī yào le ma?', v: 'Anh bị ốm à? Uống thuốc chưa?' },
      { s: 'minh', h: '吃了。最近工作太忙了。', p: 'Chī le. Zuìjìn gōngzuò tài máng le.', v: 'Uống rồi. Dạo này công việc bận quá.' },
      { s: 'li', h: '你要多运动。我每天早上跑步。', p: 'Nǐ yào duō yùndòng. Wǒ měi tiān zǎoshang pǎobù.', v: 'Anh phải vận động nhiều vào. Sáng nào tôi cũng chạy bộ.' },
      { s: 'minh', h: '好，周末我们一起去游泳吧。', p: 'Hǎo, zhōumò wǒmen yìqǐ qù yóuyǒng ba.', v: 'Được, cuối tuần mình cùng đi bơi nhé.' }
    ]
  },

  h2l4: {
    icon: '🧭', color: '#FFA726',
    grammar: {
      title: 'Khoảng cách: A 离 B 远/近 · Hướng: 往 + phương hướng + 走',
      formula: 'A + 离 + B + (很) 远 / 近\n往 + 前 / 左 / 右 + 走',
      explain: '离 dùng để nói khoảng cách giữa hai nơi. 往 chỉ hướng di chuyển: 往左走 là rẽ trái, 往前走 là đi thẳng.',
      examples: [
        { h: ['工厂', '离', '宾馆', '很', '远'], p: 'Gōngchǎng lí bīnguǎn hěn yuǎn.', v: 'Nhà máy cách khách sạn rất xa.' },
        { h: ['往', '右', '走'], p: 'Wǎng yòu zǒu.', v: 'Rẽ phải.' },
        { h: ['我', '家', '离', '公司', '很', '近'], p: 'Wǒ jiā lí gōngsī hěn jìn.', v: 'Nhà tôi cách công ty rất gần.' }
      ]
    },
    dialogue: [
      { s: 'minh', h: '请问，二号工厂怎么走？', p: 'Qǐngwèn, èr hào gōngchǎng zěnme zǒu?', v: 'Xin hỏi, đến xưởng số 2 đi thế nào?' },
      { s: 'li', h: '出门往左走，就在办公室旁边。', p: 'Chū mén wǎng zuǒ zǒu, jiù zài bàngōngshì pángbiān.', v: 'Ra cửa rẽ trái, ở ngay cạnh văn phòng.' },
      { s: 'minh', h: '离这儿远吗？', p: 'Lí zhèr yuǎn ma?', v: 'Cách đây có xa không?' },
      { s: 'li', h: '不远，走路五分钟。', p: 'Bù yuǎn, zǒulù wǔ fēnzhōng.', v: 'Không xa, đi bộ năm phút.' },
      { s: 'minh', h: '我可以进去吗？', p: 'Wǒ kěyǐ jìnqu ma?', v: 'Tôi vào trong được không?' },
      { s: 'li', h: '可以，进门的时候要穿工作服。', p: 'Kěyǐ, jìn mén de shíhou yào chuān gōngzuòfú.', v: 'Được, lúc vào cửa phải mặc đồ bảo hộ.' }
    ]
  },

  h2l5: {
    icon: '🧳', color: '#5C6BC0',
    grammar: {
      title: 'Từ … đến …: 从 A 到 B',
      formula: '从 + A + 到 + B (+ 要 + thời gian)',
      explain: '从 … 到 … dùng cho cả nơi chốn và thời gian: 从宾馆到机场 (từ khách sạn đến sân bay), 从八点到五点 (từ 8 giờ đến 5 giờ).',
      examples: [
        { h: ['从', '宾馆', '到', '机场', '要', '一', '个', '小时'], p: 'Cóng bīnguǎn dào jīchǎng yào yí ge xiǎoshí.', v: 'Từ khách sạn ra sân bay mất một tiếng.' },
        { h: ['我', '从', '八', '点', '到', '五', '点', '上班'], p: 'Wǒ cóng bā diǎn dào wǔ diǎn shàngbān.', v: 'Tôi làm từ 8 giờ đến 5 giờ.' },
        { h: ['从', '这儿', '到', '那儿', '很', '近'], p: 'Cóng zhèr dào nàr hěn jìn.', v: 'Từ đây đến đó rất gần.' }
      ]
    },
    dialogue: [
      { s: 'shop', h: '您好，欢迎来我们宾馆！', p: 'Nín hǎo, huānyíng lái wǒmen bīnguǎn!', v: 'Xin chào, chào mừng quý khách đến khách sạn!' },
      { s: 'minh', h: '你好，我要一个房间，住三天。', p: 'Nǐ hǎo, wǒ yào yí ge fángjiān, zhù sān tiān.', v: 'Chào bạn, tôi cần một phòng, ở ba ngày.' },
      { s: 'shop', h: '好的，您的房间在八楼。', p: 'Hǎo de, nín de fángjiān zài bā lóu.', v: 'Vâng, phòng của quý khách ở tầng 8.' },
      { s: 'minh', h: '从这儿到机场要多长时间？', p: 'Cóng zhèr dào jīchǎng yào duō cháng shíjiān?', v: 'Từ đây ra sân bay mất bao lâu?' },
      { s: 'shop', h: '坐出租车很快，四十分钟。坐公共汽车很慢。', p: 'Zuò chūzūchē hěn kuài, sìshí fēnzhōng. Zuò gōnggòng qìchē hěn màn.', v: 'Đi taxi nhanh, 40 phút. Đi xe buýt thì chậm.' },
      { s: 'minh', h: '谢谢！我明天坐出租车去。', p: 'Xièxie! Wǒ míngtiān zuò chūzūchē qù.', v: 'Cảm ơn! Mai tôi đi taxi.' }
    ]
  },

  h2l6: {
    icon: '🎨', color: '#AB47BC',
    grammar: {
      title: 'Cấu trúc 的 bỏ danh từ: 红的、新的',
      formula: 'Tính từ + 的 (thay cho danh từ đã biết)\n真 / 非常 + Tính từ',
      explain: 'Khi đã rõ đang nói về vật gì, có thể bỏ danh từ: 我要红的 = tôi lấy cái màu đỏ. 真 (thật là) và 非常 (vô cùng) dùng để nhấn mạnh tính từ.',
      examples: [
        { h: ['我', '要', '红', '的'], p: 'Wǒ yào hóng de.', v: 'Tôi lấy cái màu đỏ.' },
        { h: ['这', '是', '新', '的', '吗'], p: 'Zhè shì xīn de ma?', v: 'Cái này là cái mới à?' },
        { h: ['今天', '非常', '热'], p: 'Jīntiān fēicháng rè.', v: 'Hôm nay cực kỳ nóng.' }
      ]
    },
    dialogue: [
      { s: 'wang', h: '明，客人要什么颜色的？', p: 'Míng, kèrén yào shénme yánsè de?', v: 'Minh, khách muốn màu gì?' },
      { s: 'minh', h: '他们要白的和黑的，不要红的。', p: 'Tāmen yào bái de hé hēi de, bú yào hóng de.', v: 'Họ muốn màu trắng và đen, không lấy màu đỏ.' },
      { s: 'wang', h: '好。新的样品做完了吗？', p: 'Hǎo. Xīn de yàngpǐn zuò wán le ma?', v: 'Được. Mẫu mới làm xong chưa?' },
      { s: 'minh', h: '做完了，非常漂亮。', p: 'Zuò wán le, fēicháng piàoliang.', v: 'Xong rồi, rất đẹp.' },
      { s: 'wang', h: '今天是晴天，你下午送过去吧。', p: 'Jīntiān shì qíngtiān, nǐ xiàwǔ sòng guòqu ba.', v: 'Hôm nay trời nắng, chiều anh mang qua nhé.' },
      { s: 'minh', h: '好的，没问题。', p: 'Hǎo de, méi wèntí.', v: 'Vâng, không vấn đề gì.' }
    ]
  },

  h2l7: {
    icon: '🍜', color: '#EF5350',
    grammar: {
      title: 'Gợi ý, rủ rê: … 吧 · Thêm nữa: 再',
      formula: 'Câu đề nghị + 吧\n再 + Động từ (làm thêm lần nữa)',
      explain: '吧 ở cuối câu làm lời đề nghị mềm hơn, giống "nhé", "đi". 再 đặt trước động từ nghĩa là làm thêm, làm lại: 再来一个 = cho thêm một cái.',
      examples: [
        { h: ['我们', '吃', '面条', '吧'], p: 'Wǒmen chī miàntiáo ba.', v: 'Chúng ta ăn mì nhé.' },
        { h: ['再', '来', '一', '杯', '咖啡'], p: 'Zài lái yì bēi kāfēi.', v: 'Cho thêm một cốc cà phê.' },
        { h: ['你', '先', '洗', '手', '吧'], p: 'Nǐ xiān xǐ shǒu ba.', v: 'Bạn rửa tay trước đi.' }
      ]
    },
    dialogue: [
      { s: 'shop', h: '你们好，要吃什么？', p: 'Nǐmen hǎo, yào chī shénme?', v: 'Chào các anh, muốn ăn gì ạ?' },
      { s: 'minh', h: '我要一碗羊肉面条。', p: 'Wǒ yào yì wǎn yángròu miàntiáo.', v: 'Tôi lấy một bát mì thịt cừu.' },
      { s: 'shop', h: '要鸡蛋吗？', p: 'Yào jīdàn ma?', v: 'Có thêm trứng không ạ?' },
      { s: 'minh', h: '要一个。再来一个鱼吧。', p: 'Yào yí ge. Zài lái yí ge yú ba.', v: 'Một quả. Cho thêm một món cá nữa.' },
      { s: 'shop', h: '喝什么？我们有咖啡和牛奶。', p: 'Hē shénme? Wǒmen yǒu kāfēi hé niúnǎi.', v: 'Uống gì ạ? Chúng tôi có cà phê và sữa.' },
      { s: 'minh', h: '一杯咖啡。你们的菜真好吃！', p: 'Yì bēi kāfēi. Nǐmen de cài zhēn hǎochī!', v: 'Một cốc cà phê. Đồ ăn ở đây ngon thật!' }
    ]
  },

  h2l8: {
    icon: '💰', color: '#FFCA28',
    grammar: {
      title: 'Số lớn: 百、千 · 两 và 二',
      formula: 'số + 千 + số + 百 + số + 十 + số\n两 + lượng từ (两个、两千)',
      explain: 'Đếm số lớn ghép như tiếng Việt: 三千五百 = ba nghìn năm trăm. Khi ở giữa có hàng trống thì đọc 零: 一千零五 = 1005. Trước lượng từ và trước 百, 千 thường dùng 两 thay cho 二.',
      examples: [
        { h: ['两', '千', '块'], p: 'Liǎng qiān kuài.', v: 'Hai nghìn tệ.' },
        { h: ['一', '千', '零', '五', '十'], p: 'Yì qiān líng wǔshí.', v: 'Một nghìn không trăm năm mươi.' },
        { h: ['我', '买', '两', '件', '衣服'], p: 'Wǒ mǎi liǎng jiàn yīfu.', v: 'Tôi mua hai chiếc áo.' }
      ]
    },
    dialogue: [
      { s: 'minh', h: '你好，这个手表多少钱？', p: 'Nǐ hǎo, zhège shǒubiǎo duōshao qián?', v: 'Chào bạn, chiếc đồng hồ này bao nhiêu tiền?' },
      { s: 'shop', h: '一千二百块。', p: 'Yì qiān èr bǎi kuài.', v: 'Một nghìn hai trăm tệ.' },
      { s: 'minh', h: '太贵了！便宜一点儿吧。', p: 'Tài guì le! Piányi yìdiǎnr ba.', v: 'Đắt quá! Rẻ chút đi.' },
      { s: 'shop', h: '一千块，怎么样？', p: 'Yì qiān kuài, zěnmeyàng?', v: 'Một nghìn tệ, thế nào?' },
      { s: 'minh', h: '好，我买。这件衣服卖多少钱？', p: 'Hǎo, wǒ mǎi. Zhè jiàn yīfu mài duōshao qián?', v: 'Được, tôi mua. Chiếc áo này bán bao nhiêu?' },
      { s: 'shop', h: '两百块。你穿很漂亮。', p: 'Liǎng bǎi kuài. Nǐ chuān hěn piàoliang.', v: 'Hai trăm tệ. Anh mặc rất đẹp.' }
    ]
  },

  h2l9: {
    icon: '⚖️', color: '#26A69A',
    grammar: {
      title: 'So sánh: A 比 B + tính từ · Đã từng: Động từ + 过',
      formula: 'A + 比 + B + Tính từ\nĐộng từ + 过 (đã từng)\nĐộng từ + 得 + 很 + Tính từ',
      explain: '比 dùng để so sánh hơn, KHÔNG thêm 很 trước tính từ. 过 sau động từ nói về trải nghiệm đã từng có. 得 nối động từ với lời nhận xét về cách làm: 说得很好 = nói rất giỏi.',
      examples: [
        { h: ['这', '个', '比', '那', '个', '贵'], p: 'Zhège bǐ nàge guì.', v: 'Cái này đắt hơn cái kia.' },
        { h: ['我', '来', '过', '这', '个', '工厂'], p: 'Wǒ lái guo zhège gōngchǎng.', v: 'Tôi từng đến nhà máy này.' },
        { h: ['你', '汉语', '说', '得', '很', '好'], p: 'Nǐ Hànyǔ shuō de hěn hǎo.', v: 'Bạn nói tiếng Trung rất giỏi.' }
      ]
    },
    dialogue: [
      { s: 'wang', h: '明，这两个样品，哪个好？', p: 'Míng, zhè liǎng ge yàngpǐn, nǎge hǎo?', v: 'Minh, hai mẫu này cái nào tốt hơn?' },
      { s: 'minh', h: '我觉得第一个比第二个好。', p: 'Wǒ juéde dì yī ge bǐ dì èr ge hǎo.', v: 'Tôi thấy cái thứ nhất tốt hơn cái thứ hai.' },
      { s: 'wang', h: '对，可是第一个也比第二个贵。', p: 'Duì, kěshì dì yī ge yě bǐ dì èr ge guì.', v: 'Đúng, nhưng cái thứ nhất cũng đắt hơn.' },
      { s: 'minh', h: '这个工厂我去过两次，他们做得最好。', p: 'Zhège gōngchǎng wǒ qù guo liǎng cì, tāmen zuò de zuì hǎo.', v: 'Nhà máy này tôi đến hai lần rồi, họ làm tốt nhất.' },
      { s: 'wang', h: '好，那就要第一个吧。', p: 'Hǎo, nà jiù yào dì yī ge ba.', v: 'Được, vậy lấy cái thứ nhất nhé.' }
    ]
  },

  h2l10: {
    icon: '🏢', color: '#78909C',
    grammar: {
      title: 'Bảo ai làm gì: A 让 B + động từ · Đưa cho: 给 + người',
      formula: 'A + 让 + B + Động từ\nĐộng từ + 给 + người / 给 + người + Động từ',
      explain: '让 nghĩa là "bảo, để cho": 经理让我去 = quản lý bảo tôi đi. 给 vừa là "đưa", vừa là "cho (ai)": 给他打电话 = gọi điện cho anh ấy. Động từ + 一下 làm câu nhẹ nhàng hơn: 等一下 = đợi một lát.',
      examples: [
        { h: ['经理', '让', '我', '给', '你', '打电话'], p: 'Jīnglǐ ràng wǒ gěi nǐ dǎ diànhuà.', v: 'Quản lý bảo tôi gọi điện cho anh.' },
        { h: ['请', '告诉', '他', '一下'], p: 'Qǐng gàosu tā yíxià.', v: 'Làm ơn báo cho anh ấy một tiếng.' },
        { h: ['我', '送', '你', '一', '本', '书'], p: 'Wǒ sòng nǐ yì běn shū.', v: 'Tôi tặng bạn một quyển sách.' }
      ]
    },
    dialogue: [
      { s: 'wang', h: '明，你现在忙吗？', p: 'Míng, nǐ xiànzài máng ma?', v: 'Minh, bây giờ anh có bận không?' },
      { s: 'minh', h: '不忙。王经理，有什么事情？', p: 'Bù máng. Wáng jīnglǐ, yǒu shénme shìqing?', v: 'Không bận. Quản lý Vương, có việc gì ạ?' },
      { s: 'wang', h: '客人明天来公司，你知道吗？', p: 'Kèrén míngtiān lái gōngsī, nǐ zhīdào ma?', v: 'Mai khách đến công ty, anh biết chưa?' },
      { s: 'minh', h: '我不知道。要我做什么？', p: 'Wǒ bù zhīdào. Yào wǒ zuò shénme?', v: 'Tôi chưa biết. Cần tôi làm gì ạ?' },
      { s: 'wang', h: '请你给李娜打电话，让她准备一下。', p: 'Qǐng nǐ gěi Lǐ Nà dǎ diànhuà, ràng tā zhǔnbèi yíxià.', v: 'Anh gọi cho Lý Na, bảo cô ấy chuẩn bị.' },
      { s: 'minh', h: '好的，我现在就告诉她。', p: 'Hǎo de, wǒ xiànzài jiù gàosu tā.', v: 'Vâng, tôi báo cô ấy ngay.' }
    ]
  },

  h2l11: {
    icon: '📝', color: '#8D6E63',
    grammar: {
      title: 'Đừng: 别 + động từ · Có lẽ: 可能',
      formula: '别 + Động từ (+ 了)\n可能 + Động từ / Tính từ\nĐộng từ + 懂 (nghe hiểu, đọc hiểu)',
      explain: '别 dùng để khuyên hoặc ra lệnh "đừng làm gì". 可能 đặt trước động từ, nghĩa là "có lẽ". 听懂, 看懂 là nghe hiểu, đọc hiểu; phủ định là 听不懂.',
      examples: [
        { h: ['别', '说话', '了'], p: 'Bié shuōhuà le.', v: 'Đừng nói chuyện nữa.' },
        { h: ['明天', '可能', '下雨'], p: 'Míngtiān kěnéng xiàyǔ.', v: 'Ngày mai có lẽ mưa.' },
        { h: ['我', '听', '不', '懂'], p: 'Wǒ tīng bu dǒng.', v: 'Tôi nghe không hiểu.' }
      ]
    },
    dialogue: [
      { s: 'minh', h: '李娜，这个字是什么意思？', p: 'Lǐ Nà, zhège zì shì shénme yìsi?', v: 'Lý Na, chữ này nghĩa là gì?' },
      { s: 'li', h: '是“考试”的“考”。你要考试吗？', p: 'Shì “kǎoshì” de “kǎo”. Nǐ yào kǎoshì ma?', v: 'Là chữ “khảo” trong “thi cử”. Anh định đi thi à?' },
      { s: 'minh', h: '对，下个月考二级。有些题我看不懂。', p: 'Duì, xià ge yuè kǎo èr jí. Yǒuxiē tí wǒ kàn bu dǒng.', v: 'Đúng, tháng sau thi cấp 2. Có vài câu tôi đọc không hiểu.' },
      { s: 'li', h: '别着急，有问题就问我。', p: 'Bié zháojí, yǒu wèntí jiù wèn wǒ.', v: 'Đừng lo, có câu hỏi thì cứ hỏi tôi.' },
      { s: 'minh', h: '太好了！谢谢你！', p: 'Tài hǎo le! Xièxie nǐ!', v: 'Tuyệt quá! Cảm ơn chị!' }
    ]
  },

  h2l12: {
    icon: '🎂', color: '#FF7043',
    grammar: {
      title: 'Vì … nên …: 因为 … 所以 … · Tuy … nhưng …: 虽然 … 但是 …',
      formula: '因为 + lý do，所以 + kết quả\n虽然 + sự thật，但是 + ý trái ngược',
      explain: 'Khác tiếng Anh, tiếng Trung thường dùng cả cặp từ nối: 因为…所以… và 虽然…但是…. Hỏi lý do bằng 为什么.',
      examples: [
        { h: ['因为', '很', '忙', '所以', '我', '没', '去'], p: 'Yīnwèi hěn máng, suǒyǐ wǒ méi qù.', v: 'Vì rất bận nên tôi không đi.' },
        { h: ['虽然', '很', '累', '但是', '我', '很', '快乐'], p: 'Suīrán hěn lèi, dànshì wǒ hěn kuàilè.', v: 'Tuy rất mệt nhưng tôi rất vui.' },
        { h: ['你', '为什么', '学习', '汉语'], p: 'Nǐ wèi shénme xuéxí Hànyǔ?', v: 'Tại sao bạn học tiếng Trung?' }
      ]
    },
    dialogue: [
      { s: 'li', h: '明，今天是我的生日！', p: 'Míng, jīntiān shì wǒ de shēngrì!', v: 'Minh, hôm nay là sinh nhật tôi!' },
      { s: 'minh', h: '祝你生日快乐！这是送你的。', p: 'Zhù nǐ shēngrì kuàilè! Zhè shì sòng nǐ de.', v: 'Chúc chị sinh nhật vui vẻ! Đây là quà tặng chị.' },
      { s: 'li', h: '谢谢！晚上我们去唱歌，你来吗？', p: 'Xièxie! Wǎnshang wǒmen qù chànggē, nǐ lái ma?', v: 'Cảm ơn! Tối nay bọn tôi đi hát, anh đến không?' },
      { s: 'minh', h: '虽然很忙，但是我一定去。', p: 'Suīrán hěn máng, dànshì wǒ yídìng qù.', v: 'Tuy bận nhưng tôi nhất định sẽ đi.' },
      { s: 'li', h: '去年你为什么没来？', p: 'Qùnián nǐ wèi shénme méi lái?', v: 'Năm ngoái sao anh không đến?' },
      { s: 'minh', h: '因为我在越南，所以没来。', p: 'Yīnwèi wǒ zài Yuènán, suǒyǐ méi lái.', v: 'Vì tôi ở Việt Nam nên không đến được.' }
    ]
  }
});
