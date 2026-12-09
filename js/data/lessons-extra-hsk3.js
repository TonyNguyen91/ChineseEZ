/* Nội dung bổ sung cho các bài HSK3 (biểu tượng, ngữ pháp, bài khóa) — nạp sau lessons-extra-hsk2.js.
 * Cùng cấu trúc với LESSON_EXTRA trong lessons-extra.js.
 */
Object.assign(window.LESSON_EXTRA, {
  h3l1: {
    icon: '🧑', color: '#7986CB',
    grammar: {
      title: 'Vừa … vừa …: 又 A 又 B · Giống: A 像 B',
      formula: 'Chủ ngữ + 又 + Tính từ 1 + 又 + Tính từ 2\nA + (很) 像 + B',
      explain: '又…又… nối hai tính chất cùng có, giống "vừa … vừa …". 像 nghĩa là giống: 他像他爸爸. Khi tả ngoại hình, tiếng Trung hay dùng "bộ phận + tính từ": 个子很高, 头发很长.',
      examples: [
        { h: ['她', '又', '聪明', '又', '可爱'], p: 'Tā yòu cōngming yòu kě\'ài.', v: 'Cô ấy vừa thông minh vừa đáng yêu.' },
        { h: ['你', '很', '像', '你', '妈妈'], p: 'Nǐ hěn xiàng nǐ māma.', v: 'Bạn rất giống mẹ bạn.' },
        { h: ['他', '个子', '不', '高', '有点儿', '胖'], p: 'Tā gèzi bù gāo, yǒudiǎnr pàng.', v: 'Anh ấy không cao, hơi béo.' }
      ]
    },
    dialogue: [
      { s: 'li', h: '明，新来的同事你见过吗？', p: 'Míng, xīn lái de tóngshì nǐ jiàn guo ma?', v: 'Minh, anh gặp đồng nghiệp mới chưa?' },
      { s: 'minh', h: '见过。他个子很高，有点儿瘦。', p: 'Jiàn guo. Tā gèzi hěn gāo, yǒudiǎnr shòu.', v: 'Gặp rồi. Anh ấy cao, hơi gầy.' },
      { s: 'li', h: '他很年轻吧？', p: 'Tā hěn niánqīng ba?', v: 'Anh ấy trẻ lắm nhỉ?' },
      { s: 'minh', h: '对，才二十五岁，又聪明又热情。', p: 'Duì, cái èrshíwǔ suì, yòu cōngming yòu rèqíng.', v: 'Đúng, mới 25 tuổi, vừa thông minh vừa nhiệt tình.' },
      { s: 'li', h: '我觉得他很像王经理。', p: 'Wǒ juéde tā hěn xiàng Wáng jīnglǐ.', v: 'Tôi thấy anh ấy rất giống quản lý Vương.' },
      { s: 'minh', h: '是啊，他们的眼睛和鼻子都很像！', p: 'Shì a, tāmen de yǎnjing hé bízi dōu hěn xiàng!', v: 'Đúng thế, mắt và mũi họ đều rất giống!' }
    ]
  },

  h3l2: {
    icon: '🎁', color: '#F06292',
    grammar: {
      title: 'Chúc: 祝 + người + lời chúc · Quan tâm: 关心 / 照顾',
      formula: '祝 + (你) + điều chúc\nA + 照顾 / 关心 + B',
      explain: '祝 dùng để chúc ai đó: 祝你生日快乐, 祝你身体健康. 照顾 là chăm sóc (việc cụ thể), 关心 là quan tâm (tình cảm). 自己 nghĩa là tự mình: 我自己做.',
      examples: [
        { h: ['祝', '你', '身体', '健康'], p: 'Zhù nǐ shēntǐ jiànkāng!', v: 'Chúc bạn mạnh khỏe!' },
        { h: ['奶奶', '照顾', '我', '的', '孩子'], p: 'Nǎinai zhàogù wǒ de háizi.', v: 'Bà chăm sóc con tôi.' },
        { h: ['我', '自己', '去', '吧'], p: 'Wǒ zìjǐ qù ba.', v: 'Để tôi tự đi.' }
      ]
    },
    dialogue: [
      { s: 'li', h: '明，春节你回越南吗？', p: 'Míng, Chūnjié nǐ huí Yuènán ma?', v: 'Minh, Tết anh về Việt Nam không?' },
      { s: 'minh', h: '回。我要给爷爷奶奶买礼物。', p: 'Huí. Wǒ yào gěi yéye nǎinai mǎi lǐwù.', v: 'Có. Tôi phải mua quà cho ông bà.' },
      { s: 'li', h: '你的孩子谁照顾？', p: 'Nǐ de háizi shéi zhàogù?', v: 'Con anh ai chăm?' },
      { s: 'minh', h: '我妈妈和邻居阿姨帮我照顾。', p: 'Wǒ māma hé línjū āyí bāng wǒ zhàogù.', v: 'Mẹ tôi và cô hàng xóm giúp tôi chăm.' },
      { s: 'li', h: '这是给你孩子的，祝你们节日快乐！', p: 'Zhè shì gěi nǐ háizi de, zhù nǐmen jiérì kuàilè!', v: 'Cái này cho con anh, chúc cả nhà ngày lễ vui vẻ!' },
      { s: 'minh', h: '谢谢你这么关心我们！', p: 'Xièxie nǐ zhème guānxīn wǒmen!', v: 'Cảm ơn chị đã quan tâm nhà tôi như vậy!' }
    ]
  },

  h3l3: {
    icon: '🪥', color: '#4DD0E1',
    grammar: {
      title: 'Trước … sau đó …: 先 … 然后 …',
      formula: '先 + việc 1，然后 + việc 2\n总是 / 经常 / 一般 + Động từ',
      explain: '先…然后… kể các việc theo thứ tự. Các phó từ tần suất 总是 (luôn), 经常 (thường xuyên), 一般 (thường thì) đứng trước động từ.',
      examples: [
        { h: ['我', '先', '吃', '饭', '然后', '上班'], p: 'Wǒ xiān chī fàn, ránhòu shàngbān.', v: 'Tôi ăn cơm trước rồi đi làm.' },
        { h: ['他', '经常', '迟到'], p: 'Tā jīngcháng chídào.', v: 'Anh ấy thường xuyên đến muộn.' },
        { h: ['我', '一般', '十一', '点', '睡觉'], p: 'Wǒ yìbān shíyī diǎn shuìjiào.', v: 'Tôi thường ngủ lúc 11 giờ.' }
      ]
    },
    dialogue: [
      { s: 'li', h: '你早上起床以后先做什么？', p: 'Nǐ zǎoshang qǐchuáng yǐhòu xiān zuò shénme?', v: 'Sáng dậy anh làm gì trước?' },
      { s: 'minh', h: '我先刷牙洗脸，然后跑步。', p: 'Wǒ xiān shuāyá xǐ liǎn, ránhòu pǎobù.', v: 'Tôi đánh răng rửa mặt trước, rồi chạy bộ.' },
      { s: 'li', h: '你一直有这个习惯吗？', p: 'Nǐ yìzhí yǒu zhège xíguàn ma?', v: 'Anh vẫn luôn có thói quen này à?' },
      { s: 'minh', h: '以前没有，后来身体不好，才开始锻炼。', p: 'Yǐqián méiyǒu, hòulái shēntǐ bù hǎo, cái kāishǐ duànliàn.', v: 'Trước thì không, sau này sức khỏe kém mới bắt đầu tập.' },
      { s: 'li', h: '我总是起得很晚，一会儿就要迟到了！', p: 'Wǒ zǒngshì qǐ de hěn wǎn, yíhuìr jiù yào chídào le!', v: 'Tôi lúc nào cũng dậy muộn, lát nữa sắp muộn làm rồi!' }
    ]
  },

  h3l4: {
    icon: '🤒', color: '#E57373',
    grammar: {
      title: 'Hễ … là …: 一 … 就 …',
      formula: 'Chủ ngữ + 一 + Động từ 1 + 就 + Động từ 2',
      explain: '一…就… nói hai việc xảy ra nối tiếp ngay, hoặc cứ việc này là có việc kia: 我一感冒就发烧 = hễ cảm là tôi sốt.',
      examples: [
        { h: ['我', '一', '感冒', '就', '发烧'], p: 'Wǒ yì gǎnmào jiù fāshāo.', v: 'Cứ bị cảm là tôi sốt.' },
        { h: ['他', '一', '回家', '就', '睡觉'], p: 'Tā yì huíjiā jiù shuìjiào.', v: 'Anh ấy vừa về nhà là ngủ.' },
        { h: ['我', '饿', '了', '也', '渴', '了'], p: 'Wǒ è le, yě kě le.', v: 'Tôi đói rồi, cũng khát rồi.' }
      ]
    },
    dialogue: [
      { s: 'wang', h: '明，你脸色不好，哪儿不舒服？', p: 'Míng, nǐ liǎnsè bù hǎo, nǎr bù shūfu?', v: 'Minh, sắc mặt anh không tốt, khó chịu ở đâu?' },
      { s: 'minh', h: '我头疼，好像发烧了。', p: 'Wǒ tóu téng, hǎoxiàng fāshāo le.', v: 'Tôi đau đầu, hình như bị sốt.' },
      { s: 'wang', h: '你感冒了吧？去医院检查一下。', p: 'Nǐ gǎnmào le ba? Qù yīyuàn jiǎnchá yíxià.', v: 'Chắc anh bị cảm rồi? Đi viện khám đi.' },
      { s: 'minh', h: '可是今天的工作还没完成，我很着急。', p: 'Kěshì jīntiān de gōngzuò hái méi wánchéng, wǒ hěn zháojí.', v: 'Nhưng việc hôm nay chưa xong, tôi rất sốt ruột.' },
      { s: 'wang', h: '别担心，身体最重要。工作我让李娜做。', p: 'Bié dānxīn, shēntǐ zuì zhòngyào. Gōngzuò wǒ ràng Lǐ Nà zuò.', v: 'Đừng lo, sức khỏe quan trọng nhất. Việc tôi để Lý Na làm.' },
      { s: 'minh', h: '谢谢经理，那我就放心了。', p: 'Xièxie jīnglǐ, nà wǒ jiù fàngxīn le.', v: 'Cảm ơn giám đốc, vậy tôi yên tâm rồi.' }
    ]
  },

  h3l5: {
    icon: '🍰', color: '#FFB74D',
    grammar: {
      title: 'Lượng từ đồ ăn: 一碗、一盘、一瓶 · 一共',
      formula: 'số + 碗 / 盘 / 瓶 / 杯 + món\n一共 + số tiền',
      explain: 'Đồ ăn uống đếm bằng vật chứa: 一碗面 (một bát mì), 一盘菜 (một đĩa rau), 一瓶啤酒 (một chai bia). 一共 nghĩa là tổng cộng, dùng khi tính tiền.',
      examples: [
        { h: ['来', '两', '瓶', '啤酒'], p: 'Lái liǎng píng píjiǔ.', v: 'Cho hai chai bia.' },
        { h: ['一', '盘', '饺子', '一', '碗', '米饭'], p: 'Yì pán jiǎozi, yì wǎn mǐfàn.', v: 'Một đĩa sủi cảo, một bát cơm.' },
        { h: ['一共', '八十', '五', '元'], p: 'Yígòng bāshíwǔ yuán.', v: 'Tổng cộng 85 tệ.' }
      ]
    },
    dialogue: [
      { s: 'shop', h: '您好，这是菜单。', p: 'Nín hǎo, zhè shì càidān.', v: 'Xin chào, đây là thực đơn.' },
      { s: 'minh', h: '我要一盘鱼，一碗米饭。', p: 'Wǒ yào yì pán yú, yì wǎn mǐfàn.', v: 'Tôi lấy một đĩa cá, một bát cơm.' },
      { s: 'shop', h: '喝什么饮料？', p: 'Hē shénme yǐnliào?', v: 'Uống đồ uống gì ạ?' },
      { s: 'minh', h: '一瓶啤酒。你们的蛋糕新鲜吗？', p: 'Yì píng píjiǔ. Nǐmen de dàngāo xīnxiān ma?', v: 'Một chai bia. Bánh ngọt ở đây có tươi không?' },
      { s: 'shop', h: '很新鲜，不太甜。', p: 'Hěn xīnxiān, bú tài tián.', v: 'Rất tươi, không ngọt lắm.' },
      { s: 'minh', h: '好，再来一个蛋糕。一共多少钱？', p: 'Hǎo, zài lái yí ge dàngāo. Yígòng duōshao qián?', v: 'Được, thêm một cái bánh. Tổng cộng bao nhiêu?' },
      { s: 'shop', h: '一共九十八元。', p: 'Yígòng jiǔshíbā yuán.', v: 'Tổng cộng 98 tệ.' }
    ]
  },

  h3l6: {
    icon: '👕', color: '#9575CD',
    grammar: {
      title: 'So sánh bằng: A 跟 B 一样 · Lặp động từ: 试试',
      formula: 'A + 跟 + B + 一样 (+ Tính từ)\nĐộng từ + Động từ (thử, một chút)',
      explain: 'A 跟 B 一样 = A giống B; phủ định 不一样. Lặp động từ làm câu nhẹ nhàng, nghĩa "thử làm một chút": 试试, 看看, 听听.',
      examples: [
        { h: ['这', '件', '跟', '那', '件', '一样'], p: 'Zhè jiàn gēn nà jiàn yíyàng.', v: 'Chiếc này giống chiếc kia.' },
        { h: ['我', '的', '帽子', '跟', '你', '的', '不', '一样'], p: 'Wǒ de màozi gēn nǐ de bù yíyàng.', v: 'Mũ của tôi khác mũ của bạn.' },
        { h: ['你', '试试', '这', '条', '裙子'], p: 'Nǐ shìshi zhè tiáo qúnzi.', v: 'Bạn thử chiếc váy này xem.' }
      ]
    },
    dialogue: [
      { s: 'minh', h: '你好，这件衬衫我可以试试吗？', p: 'Nǐ hǎo, zhè jiàn chènshān wǒ kěyǐ shìshi ma?', v: 'Chào bạn, tôi thử áo sơ mi này được không?' },
      { s: 'shop', h: '可以。你穿多大的？', p: 'Kěyǐ. Nǐ chuān duō dà de?', v: 'Được ạ. Anh mặc cỡ nào?' },
      { s: 'minh', h: '这件有点儿短，能换一件吗？', p: 'Zhè jiàn yǒudiǎnr duǎn, néng huàn yí jiàn ma?', v: 'Chiếc này hơi ngắn, đổi chiếc khác được không?' },
      { s: 'shop', h: '这件大一点儿，颜色跟那件一样。', p: 'Zhè jiàn dà yìdiǎnr, yánsè gēn nà jiàn yíyàng.', v: 'Chiếc này to hơn chút, màu giống chiếc kia.' },
      { s: 'minh', h: '有没有蓝的或者绿的？', p: 'Yǒu méiyǒu lán de huòzhě lǜ de?', v: 'Có màu xanh lam hoặc xanh lá không?' },
      { s: 'shop', h: '有蓝的，你看看。', p: 'Yǒu lán de, nǐ kànkan.', v: 'Có màu xanh lam, anh xem thử.' }
    ]
  },

  h3l7: {
    icon: '🏦', color: '#4DB6AC',
    grammar: {
      title: 'Số rất lớn: 万 · Bổ ngữ xu hướng: 带来、拿去',
      formula: 'số + 万 (= số × 10.000)\nĐộng từ + 来 (về phía người nói) / 去 (ra xa)',
      explain: 'Tiếng Trung đếm theo vạn: 一万 = 10.000, 十万 = 100.000. Sau động từ di chuyển, 来 chỉ hướng về phía người nói, 去 chỉ hướng ra xa: 拿来 (mang lại đây), 拿去 (mang đi).',
      examples: [
        { h: ['这', '辆', '车', '十', '五', '万', '元'], p: 'Zhè liàng chē shíwǔ wàn yuán.', v: 'Chiếc xe này 150.000 tệ.' },
        { h: ['请', '把', '护照', '拿', '来'], p: 'Qǐng bǎ hùzhào ná lái.', v: 'Xin mang hộ chiếu lại đây.' },
        { h: ['你', '带', '伞', '去', '吧'], p: 'Nǐ dài sǎn qù ba.', v: 'Bạn mang ô đi đi.' }
      ]
    },
    dialogue: [
      { s: 'shop', h: '您好，您需要办什么？', p: 'Nín hǎo, nín xūyào bàn shénme?', v: 'Xin chào, anh cần làm gì ạ?' },
      { s: 'minh', h: '我想换钱，把越南盾换成人民币。', p: 'Wǒ xiǎng huàn qián, bǎ Yuènándùn huàn chéng rénmínbì.', v: 'Tôi muốn đổi tiền, đổi đồng Việt Nam sang nhân dân tệ.' },
      { s: 'shop', h: '请把护照给我。您换多少？', p: 'Qǐng bǎ hùzhào gěi wǒ. Nín huàn duōshao?', v: 'Xin đưa tôi hộ chiếu. Anh đổi bao nhiêu?' },
      { s: 'minh', h: '换三千元。可以办一张信用卡吗？', p: 'Huàn sānqiān yuán. Kěyǐ bàn yì zhāng xìnyòngkǎ ma?', v: 'Đổi 3000 tệ. Làm một thẻ tín dụng được không?' },
      { s: 'shop', h: '可以，这几种卡您可以选择。', p: 'Kěyǐ, zhè jǐ zhǒng kǎ nín kěyǐ xuǎnzé.', v: 'Được, anh có thể chọn mấy loại thẻ này.' },
      { s: 'minh', h: '好的，谢谢，我很满意。', p: 'Hǎo de, xièxie, wǒ hěn mǎnyì.', v: 'Vâng, cảm ơn, tôi rất hài lòng.' }
    ]
  },

  h3l8: {
    icon: '🚇', color: '#4FC3F7',
    grammar: {
      title: 'Phương hướng: 向 / 往 + hướng · 在 A 和 B 中间',
      formula: '向 / 往 + 东 / 西 / 南 / 北 + Động từ\nX + 在 + A 和 B + 中间',
      explain: '向 và 往 đều chỉ hướng đi: 向东走 = đi về phía đông. Muốn nói vật ở giữa hai vật, dùng 在 A 和 B 中间.',
      examples: [
        { h: ['一直', '向', '东', '走'], p: 'Yìzhí xiàng dōng zǒu.', v: 'Đi thẳng về phía đông.' },
        { h: ['地铁站', '在', '银行', '和', '公园', '中间'], p: 'Dìtiězhàn zài yínháng hé gōngyuán zhōngjiān.', v: 'Ga tàu điện ở giữa ngân hàng và công viên.' },
        { h: ['我', '骑', '车', '去', '公司'], p: 'Wǒ qí chē qù gōngsī.', v: 'Tôi đạp xe đến công ty.' }
      ]
    },
    dialogue: [
      { s: 'minh', h: '师傅，去东方工厂。', p: 'Shīfu, qù Dōngfāng gōngchǎng.', v: 'Bác tài, đến nhà máy Đông Phương.' },
      { s: 'shop', h: '东方工厂在哪儿？你有地图吗？', p: 'Dōngfāng gōngchǎng zài nǎr? Nǐ yǒu dìtú ma?', v: 'Nhà máy Đông Phương ở đâu? Anh có bản đồ không?' },
      { s: 'minh', h: '有，在地铁站附近，银行和超市中间。', p: 'Yǒu, zài dìtiě zhàn fùjìn, yínháng hé chāoshì zhōngjiān.', v: 'Có, gần ga tàu điện, giữa ngân hàng và siêu thị.' },
      { s: 'shop', h: '我知道了。先向南开，然后向西。', p: 'Wǒ zhīdào le. Xiān xiàng nán kāi, ránhòu xiàng xī.', v: 'Tôi biết rồi. Đi về phía nam trước, rồi rẽ tây.' },
      { s: 'minh', h: '要多长时间？', p: 'Yào duō cháng shíjiān?', v: 'Mất bao lâu ạ?' },
      { s: 'shop', h: '二十分钟。现在路上车不多。', p: 'Èrshí fēnzhōng. Xiànzài lù shang chē bù duō.', v: 'Hai mươi phút. Giờ đường không đông xe.' }
    ]
  },

  h3l9: {
    icon: '✈️', color: '#64B5F6',
    grammar: {
      title: 'Nhấn mạnh: 是 … 的',
      formula: 'Chủ ngữ + 是 + thời gian / nơi / cách + Động từ + 的',
      explain: 'Khi việc đã xảy ra và muốn nhấn mạnh lúc nào, ở đâu, bằng cách nào, dùng 是…的: 我是坐飞机来的 = tôi đến bằng máy bay.',
      examples: [
        { h: ['我', '是', '坐', '飞机', '来', '的'], p: 'Wǒ shì zuò fēijī lái de.', v: 'Tôi đến bằng máy bay.' },
        { h: ['你', '是', '什么', '时候', '到', '的'], p: 'Nǐ shì shénme shíhou dào de?', v: 'Bạn đến lúc nào?' },
        { h: ['他', '是', '在', '北京', '留学', '的'], p: 'Tā shì zài Běijīng liúxué de.', v: 'Anh ấy du học ở Bắc Kinh.' }
      ]
    },
    dialogue: [
      { s: 'li', h: '明，你是什么时候到北京的？', p: 'Míng, nǐ shì shénme shíhou dào Běijīng de?', v: 'Minh, anh đến Bắc Kinh lúc nào?' },
      { s: 'minh', h: '我是昨天晚上到的，飞机十点才起飞。', p: 'Wǒ shì zuótiān wǎnshang dào de, fēijī shí diǎn cái qǐfēi.', v: 'Tôi đến tối qua, máy bay 10 giờ mới cất cánh.' },
      { s: 'li', h: '周末你打算去哪儿玩？', p: 'Zhōumò nǐ dǎsuàn qù nǎr wán?', v: 'Cuối tuần anh định đi đâu chơi?' },
      { s: 'minh', h: '我想去爬山，看看有名的地方。', p: 'Wǒ xiǎng qù páshān, kànkan yǒumíng de dìfang.', v: 'Tôi muốn đi leo núi, xem mấy nơi nổi tiếng.' },
      { s: 'li', h: '北京的历史和文化都很有意思。', p: 'Běijīng de lìshǐ hé wénhuà dōu hěn yǒu yìsi.', v: 'Lịch sử và văn hóa Bắc Kinh đều rất thú vị.' },
      { s: 'minh', h: '对，我带了照相机，多照几张照片。', p: 'Duì, wǒ dài le zhàoxiàngjī, duō zhào jǐ zhāng zhàopiàn.', v: 'Đúng, tôi mang máy ảnh, chụp thêm mấy tấm.' }
    ]
  },

  h3l10: {
    icon: '🍂', color: '#AED581',
    grammar: {
      title: 'Ngày càng …: 越来越 + tính từ',
      formula: 'Chủ ngữ + 越来越 + Tính từ / Động từ tâm lý',
      explain: '越来越 diễn tả sự thay đổi tăng dần theo thời gian: 天气越来越冷 = trời ngày càng lạnh. Không thêm 很 trước tính từ.',
      examples: [
        { h: ['天气', '越来越', '冷', '了'], p: 'Tiānqì yuè lái yuè lěng le.', v: 'Trời ngày càng lạnh.' },
        { h: ['我', '越来越', '喜欢', '北京', '了'], p: 'Wǒ yuè lái yuè xǐhuan Běijīng le.', v: 'Tôi ngày càng thích Bắc Kinh.' },
        { h: ['这', '里', '的', '环境', '越来越', '好'], p: 'Zhèli de huánjìng yuè lái yuè hǎo.', v: 'Môi trường ở đây ngày càng tốt.' }
      ]
    },
    dialogue: [
      { s: 'li', h: '越南有几个季节？', p: 'Yuènán yǒu jǐ ge jìjié?', v: 'Việt Nam có mấy mùa?' },
      { s: 'minh', h: '北方有春夏秋冬，南方只有两个季节。', p: 'Běifāng yǒu chūn xià qiū dōng, nánfāng zhǐyǒu liǎng ge jìjié.', v: 'Miền bắc có xuân hạ thu đông, miền nam chỉ có hai mùa.' },
      { s: 'li', h: '北京的冬天经常刮风，越来越冷了。', p: 'Běijīng de dōngtiān jīngcháng guāfēng, yuè lái yuè lěng le.', v: 'Mùa đông Bắc Kinh hay có gió, ngày càng lạnh.' },
      { s: 'minh', h: '我最喜欢秋天，太阳不太热。', p: 'Wǒ zuì xǐhuan qiūtiān, tàiyáng bú tài rè.', v: 'Tôi thích mùa thu nhất, nắng không quá gắt.' },
      { s: 'li', h: '秋天去公园看树和鸟，特别漂亮。', p: 'Qiūtiān qù gōngyuán kàn shù hé niǎo, tèbié piàoliang.', v: 'Mùa thu ra công viên ngắm cây và chim, đẹp lắm.' }
    ]
  },

  h3l11: {
    icon: '🏠', color: '#A1887F',
    grammar: {
      title: 'Vừa … vừa … (hai hành động): 一边 … 一边 …',
      formula: 'Chủ ngữ + 一边 + Động từ 1 + 一边 + Động từ 2',
      explain: '一边…一边… nói hai hành động diễn ra cùng lúc: 一边吃饭一边看电视. Khác với 又…又… (hai tính chất).',
      examples: [
        { h: ['他', '一边', '吃', '饭', '一边', '看', '新闻'], p: 'Tā yìbiān chī fàn yìbiān kàn xīnwén.', v: 'Anh ấy vừa ăn cơm vừa xem tin tức.' },
        { h: ['我们', '一边', '走', '一边', '聊天'], p: 'Wǒmen yìbiān zǒu yìbiān liáotiān.', v: 'Chúng tôi vừa đi vừa nói chuyện.' },
        { h: ['我', '打算', '下', '个', '月', '搬家'], p: 'Wǒ dǎsuàn xià ge yuè bānjiā.', v: 'Tôi định tháng sau chuyển nhà.' }
      ]
    },
    dialogue: [
      { s: 'li', h: '听说你搬家了？新家怎么样？', p: 'Tīngshuō nǐ bānjiā le? Xīn jiā zěnmeyàng?', v: 'Nghe nói anh chuyển nhà rồi? Nhà mới thế nào?' },
      { s: 'minh', h: '很好，离公司很近，上班很方便。', p: 'Hěn hǎo, lí gōngsī hěn jìn, shàngbān hěn fāngbiàn.', v: 'Rất tốt, gần công ty, đi làm rất tiện.' },
      { s: 'li', h: '你住几层？有电梯吗？', p: 'Nǐ zhù jǐ céng? Yǒu diàntī ma?', v: 'Anh ở tầng mấy? Có thang máy không?' },
      { s: 'minh', h: '十五层，有电梯。可是空调坏了。', p: 'Shíwǔ céng, yǒu diàntī. Kěshì kōngtiáo huài le.', v: 'Tầng 15, có thang máy. Nhưng điều hòa hỏng rồi.' },
      { s: 'li', h: '那里安静吗？', p: 'Nàli ānjìng ma?', v: 'Ở đó yên tĩnh không?' },
      { s: 'minh', h: '很安静，晚上我可以一边听音乐一边学习。', p: 'Hěn ānjìng, wǎnshang wǒ kěyǐ yìbiān tīng yīnyuè yìbiān xuéxí.', v: 'Rất yên tĩnh, buổi tối tôi có thể vừa nghe nhạc vừa học.' }
    ]
  },

  h3l12: {
    icon: '🎮', color: '#BA68C8',
    grammar: {
      title: 'Hứng thú với: 对 … 感兴趣',
      formula: 'Chủ ngữ + 对 + sự vật + (很 / 不) 感兴趣',
      explain: '对 … 感兴趣 = có hứng thú với cái gì. Phủ định: 对 … 不感兴趣. 对 cũng dùng trong 对 … 有影响 (có ảnh hưởng đến).',
      examples: [
        { h: ['我', '对', '中国', '文化', '很', '感兴趣'], p: 'Wǒ duì Zhōngguó wénhuà hěn gǎn xìngqù.', v: 'Tôi rất hứng thú với văn hóa Trung Quốc.' },
        { h: ['他', '对', '游戏', '不', '感兴趣'], p: 'Tā duì yóuxì bù gǎn xìngqù.', v: 'Anh ấy không hứng thú với trò chơi.' },
        { h: ['你', '对', '什么', '感兴趣'], p: 'Nǐ duì shénme gǎn xìngqù?', v: 'Bạn hứng thú với cái gì?' }
      ]
    },
    dialogue: [
      { s: 'li', h: '明，你有什么爱好？', p: 'Míng, nǐ yǒu shénme àihào?', v: 'Minh, anh có sở thích gì?' },
      { s: 'minh', h: '我喜欢体育，特别是足球比赛。', p: 'Wǒ xǐhuan tǐyù, tèbié shì zúqiú bǐsài.', v: 'Tôi thích thể thao, đặc biệt là bóng đá.' },
      { s: 'li', h: '我对体育不太感兴趣，我喜欢音乐和画画儿。', p: 'Wǒ duì tǐyù bú tài gǎn xìngqù, wǒ xǐhuan yīnyuè hé huà huàr.', v: 'Tôi không hứng thú lắm với thể thao, tôi thích nhạc và vẽ.' },
      { s: 'minh', h: '今天晚上有一个音乐节目，你看吗？', p: 'Jīntiān wǎnshang yǒu yí ge yīnyuè jiémù, nǐ kàn ma?', v: 'Tối nay có một chương trình âm nhạc, chị xem không?' },
      { s: 'li', h: '当然看！是谁表演？', p: 'Dāngrán kàn! Shì shéi biǎoyǎn?', v: 'Xem chứ! Ai biểu diễn vậy?' },
      { s: 'minh', h: '我也不清楚，我上网看看。', p: 'Wǒ yě bù qīngchu, wǒ shàngwǎng kànkan.', v: 'Tôi cũng không rõ, để tôi lên mạng xem.' }
    ]
  },

  h3l13: {
    icon: '💼', color: '#90A4AE',
    grammar: {
      title: 'Bổ ngữ kết quả: Động từ + 完 / 好 / 到',
      formula: 'Động từ + 完 (xong) / 好 (xong xuôi, tốt) / 到 (đạt được)\nPhủ định: 没 + Động từ + 完',
      explain: 'Bổ ngữ kết quả đứng ngay sau động từ để nói kết quả của hành động: 做完 (làm xong), 准备好 (chuẩn bị xong), 找到 (tìm thấy). Phủ định dùng 没.',
      examples: [
        { h: ['报告', '我', '写', '完', '了'], p: 'Bàogào wǒ xiě wán le.', v: 'Báo cáo tôi viết xong rồi.' },
        { h: ['会议', '准备', '好', '了', '吗'], p: 'Huìyì zhǔnbèi hǎo le ma?', v: 'Cuộc họp chuẩn bị xong chưa?' },
        { h: ['我', '没', '找', '到', '他'], p: 'Wǒ méi zhǎo dào tā.', v: 'Tôi không tìm thấy anh ấy.' }
      ]
    },
    dialogue: [
      { s: 'wang', h: '明，下午的会议准备好了吗？', p: 'Míng, xiàwǔ de huìyì zhǔnbèi hǎo le ma?', v: 'Minh, cuộc họp chiều chuẩn bị xong chưa?' },
      { s: 'minh', h: '准备好了。资料我已经发电子邮件给大家了。', p: 'Zhǔnbèi hǎo le. Zīliào wǒ yǐjīng fā diànzǐ yóujiàn gěi dàjiā le.', v: 'Xong rồi. Tài liệu tôi đã gửi email cho mọi người.' },
      { s: 'wang', h: '很好。会议主要讲新模具的问题。', p: 'Hěn hǎo. Huìyì zhǔyào jiǎng xīn mújù de wèntí.', v: 'Tốt. Cuộc họp chủ yếu nói vấn đề khuôn mới.' },
      { s: 'minh', h: '那个问题很重要，我想了几个办法。', p: 'Nàge wèntí hěn zhòngyào, wǒ xiǎng le jǐ ge bànfǎ.', v: 'Vấn đề đó rất quan trọng, tôi đã nghĩ vài cách.' },
      { s: 'wang', h: '太好了，希望今天能解决。别迟到啊！', p: 'Tài hǎo le, xīwàng jīntiān néng jiějué. Bié chídào a!', v: 'Tuyệt, mong hôm nay giải quyết được. Đừng đến muộn nhé!' }
    ]
  },

  h3l14: {
    icon: '🤝', color: '#81C784',
    grammar: {
      title: 'Nêu ý kiến: 我认为 … · 其实 … · 当然',
      formula: '我认为 / 我觉得 + ý kiến\n其实 + sự thật (trái với suy nghĩ)',
      explain: '认为 trang trọng hơn 觉得, hay dùng khi bàn công việc. 其实 nghĩa là "thực ra", dùng để nói điều khác với điều người kia nghĩ. 当然 = đương nhiên.',
      examples: [
        { h: ['我', '认为', '这', '个', '价格', '比较', '高'], p: 'Wǒ rènwéi zhège jiàgé bǐjiào gāo.', v: 'Tôi cho rằng giá này khá cao.' },
        { h: ['其实', '这', '个', '问题', '不', '难'], p: 'Qíshí zhège wèntí bù nán.', v: 'Thực ra vấn đề này không khó.' },
        { h: ['我', '当然', '同意'], p: 'Wǒ dāngrán tóngyì.', v: 'Tôi đương nhiên đồng ý.' }
      ]
    },
    dialogue: [
      { s: 'wang', h: '明，客人对我们的样品有什么要求？', p: 'Míng, kèrén duì wǒmen de yàngpǐn yǒu shénme yāoqiú?', v: 'Minh, khách có yêu cầu gì với mẫu của chúng ta?' },
      { s: 'minh', h: '他们表示颜色要换，时间要短一点儿。', p: 'Tāmen biǎoshì yánsè yào huàn, shíjiān yào duǎn yìdiǎnr.', v: 'Họ nói phải đổi màu, thời gian phải ngắn hơn.' },
      { s: 'wang', h: '你认为我们能做到吗？', p: 'Nǐ rènwéi wǒmen néng zuò dào ma?', v: 'Anh cho rằng chúng ta làm được không?' },
      { s: 'minh', h: '其实不难，我已经了解清楚了。', p: 'Qíshí bù nán, wǒ yǐjīng liǎojiě qīngchu le.', v: 'Thực ra không khó, tôi đã tìm hiểu rõ rồi.' },
      { s: 'wang', h: '好，我相信你。明天跟客人见面，你来讲。', p: 'Hǎo, wǒ xiāngxìn nǐ. Míngtiān gēn kèrén jiànmiàn, nǐ lái jiǎng.', v: 'Được, tôi tin anh. Mai gặp khách, anh trình bày.' },
      { s: 'minh', h: '明白了，我一定准备好。', p: 'Míngbai le, wǒ yídìng zhǔnbèi hǎo.', v: 'Rõ rồi, tôi nhất định chuẩn bị kỹ.' }
    ]
  },

  h3l15: {
    icon: '📚', color: '#FFD54F',
    grammar: {
      title: 'Bổ ngữ thời lượng: Động từ + 了 + thời gian',
      formula: 'Chủ ngữ + Động từ + 了 + thời lượng + (Tân ngữ)',
      explain: 'Muốn nói làm việc gì trong bao lâu, đặt thời lượng sau động từ: 我学了两年汉语 = tôi đã học tiếng Trung hai năm. Thêm 了 ở cuối câu nghĩa là vẫn đang tiếp tục.',
      examples: [
        { h: ['我', '学', '了', '两', '年', '汉语'], p: 'Wǒ xué le liǎng nián Hànyǔ.', v: 'Tôi đã học tiếng Trung hai năm.' },
        { h: ['他', '在', '图书馆', '看', '了', '三', '个', '小时', '书'], p: 'Tā zài túshūguǎn kàn le sān ge xiǎoshí shū.', v: 'Anh ấy đọc sách ở thư viện ba tiếng.' },
        { h: ['我', '每天', '复习', '半', '个', '小时'], p: 'Wǒ měi tiān fùxí bàn ge xiǎoshí.', v: 'Mỗi ngày tôi ôn nửa tiếng.' }
      ]
    },
    dialogue: [
      { s: 'li', h: '明，你的中文水平提高得很快！', p: 'Míng, nǐ de Zhōngwén shuǐpíng tígāo de hěn kuài!', v: 'Minh, trình độ tiếng Trung của anh tiến bộ nhanh quá!' },
      { s: 'minh', h: '谢谢！我学了一年了，每天都认真复习。', p: 'Xièxie! Wǒ xué le yì nián le, měi tiān dōu rènzhēn fùxí.', v: 'Cảm ơn! Tôi học một năm rồi, ngày nào cũng ôn chăm chỉ.' },
      { s: 'li', h: '你用什么办法学习？', p: 'Nǐ yòng shénme bànfǎ xuéxí?', v: 'Anh học bằng cách nào?' },
      { s: 'minh', h: '我经常用手机查词典，还做很多练习。', p: 'Wǒ jīngcháng yòng shǒujī chá cídiǎn, hái zuò hěn duō liànxí.', v: 'Tôi hay dùng điện thoại tra từ điển, còn làm nhiều bài luyện.' },
      { s: 'li', h: '有不懂的句子可以问我。', p: 'Yǒu bù dǒng de jùzi kěyǐ wèn wǒ.', v: 'Có câu nào không hiểu thì hỏi tôi.' }
    ]
  },

  h3l16: {
    icon: '😤', color: '#FF8A65',
    grammar: {
      title: 'Nên / phải / không cần: 应该 · 必须 · 不用',
      formula: '应该 + Động từ (nên)\n必须 + Động từ (bắt buộc)\n不用 + Động từ (không cần)',
      explain: '应该 là lời khuyên, 必须 là bắt buộc. Phủ định của 必须 không phải 不必须 mà là 不用 (không cần).',
      examples: [
        { h: ['你', '应该', '早', '点儿', '休息'], p: 'Nǐ yīnggāi zǎo diǎnr xiūxi.', v: 'Bạn nên nghỉ sớm chút.' },
        { h: ['我们', '必须', '今天', '完成'], p: 'Wǒmen bìxū jīntiān wánchéng.', v: 'Chúng ta bắt buộc phải hoàn thành hôm nay.' },
        { h: ['你', '不用', '着急'], p: 'Nǐ búyòng zháojí.', v: 'Bạn không cần vội.' }
      ]
    },
    dialogue: [
      { s: 'li', h: '王经理今天怎么这么生气？', p: 'Wáng jīnglǐ jīntiān zěnme zhème shēngqì?', v: 'Hôm nay sao quản lý Vương giận thế?' },
      { s: 'minh', h: '他突然发现样品有问题。', p: 'Tā tūrán fāxiàn yàngpǐn yǒu wèntí.', v: 'Ông ấy đột nhiên phát hiện mẫu có vấn đề.' },
      { s: 'li', h: '奇怪，我记得上次检查没问题啊。', p: 'Qíguài, wǒ jìde shàng cì jiǎnchá méi wèntí a.', v: 'Lạ thật, tôi nhớ lần trước kiểm tra không có vấn đề mà.' },
      { s: 'minh', h: '我们应该再检查一次，必须今天解决。', p: 'Wǒmen yīnggāi zài jiǎnchá yí cì, bìxū jīntiān jiějué.', v: 'Chúng ta nên kiểm tra lại, phải giải quyết hôm nay.' },
      { s: 'li', h: '好，我愿意帮忙。我们一起努力吧！', p: 'Hǎo, wǒ yuànyì bāngmáng. Wǒmen yìqǐ nǔlì ba!', v: 'Được, tôi sẵn lòng giúp. Cùng cố gắng nhé!' }
    ]
  },

  h3l17: {
    icon: '🔧', color: '#4DB6AC',
    grammar: {
      title: 'Câu chữ 把 và câu bị động 被',
      formula: 'A + 把 + vật + Động từ + thành phần khác\nVật + 被 + (người) + Động từ + thành phần khác',
      explain: '把 đưa vật bị tác động lên trước động từ, nhấn mạnh xử lý vật đó thế nào: 把门关上. 被 là câu bị động, thường mang nghĩa không mong muốn: 我的车被借走了. Sau động từ luôn phải có thêm thành phần như 了, 完, 上, 走.',
      examples: [
        { h: ['请', '把', '空调', '关', '了'], p: 'Qǐng bǎ kōngtiáo guān le.', v: 'Làm ơn tắt điều hòa đi.' },
        { h: ['我', '把', '钱', '放', '在', '包', '里', '了'], p: 'Wǒ bǎ qián fàng zài bāo li le.', v: 'Tôi để tiền trong túi rồi.' },
        { h: ['我', '的', '伞', '被', '别人', '拿', '走', '了'], p: 'Wǒ de sǎn bèi biérén ná zǒu le.', v: 'Ô của tôi bị người khác lấy mất.' }
      ]
    },
    dialogue: [
      { s: 'li', h: '明，你看见我的笔记本了吗？', p: 'Míng, nǐ kànjiàn wǒ de bǐjìběn le ma?', v: 'Minh, anh có thấy máy tính xách tay của tôi không?' },
      { s: 'minh', h: '刚才被王经理拿走了。', p: 'Gāngcái bèi Wáng jīnglǐ ná zǒu le.', v: 'Vừa nãy bị quản lý Vương cầm đi rồi.' },
      { s: 'li', h: '啊？里面的资料我还没用完！', p: 'Á? Lǐmiàn de zīliào wǒ hái méi yòng wán!', v: 'Hả? Tài liệu trong đó tôi chưa dùng xong!' },
      { s: 'minh', h: '别着急，他说十分钟就把它送回来。', p: 'Bié zháojí, tā shuō shí fēnzhōng jiù bǎ tā sòng huílai.', v: 'Đừng vội, ông ấy nói mười phút sẽ mang trả lại.' },
      { s: 'li', h: '好吧。那我先把这些文件放好。', p: 'Hǎo ba. Nà wǒ xiān bǎ zhèxiē wénjiàn fàng hǎo.', v: 'Thôi được. Vậy tôi sắp xếp mấy tài liệu này trước.' }
    ]
  },

  h3l18: {
    icon: '🔗', color: '#9FA8DA',
    grammar: {
      title: 'Nếu … thì …: 如果 … 就 … · Ngoài … ra: 除了 … 以外，还 / 都 …',
      formula: '如果 + điều kiện，(Chủ ngữ) + 就 + kết quả\n除了 A 以外，还 + B (thêm vào)\n除了 A 以外，都 + B (loại trừ)',
      explain: '如果…就… là câu điều kiện. 除了…以外 đi với 还 nghĩa là "ngoài A còn B", đi với 都 nghĩa là "trừ A ra thì đều …". Câu hỏi lựa chọn dùng 还是, câu trần thuật dùng 或者.',
      examples: [
        { h: ['如果', '你', '有', '时间', '就', '来', '吧'], p: 'Rúguǒ nǐ yǒu shíjiān jiù lái ba.', v: 'Nếu bạn có thời gian thì đến nhé.' },
        { h: ['除了', '汉语', '以外', '我', '还', '会', '说', '英语'], p: 'Chúle Hànyǔ yǐwài, wǒ hái huì shuō Yīngyǔ.', v: 'Ngoài tiếng Trung, tôi còn biết nói tiếng Anh.' },
        { h: ['明天', '或者', '后天', '都', '可以'], p: 'Míngtiān huòzhě hòutiān dōu kěyǐ.', v: 'Mai hoặc ngày kia đều được.' }
      ]
    },
    dialogue: [
      { s: 'wang', h: '明，关于下个月的会议，你有什么想法？', p: 'Míng, guānyú xià ge yuè de huìyì, nǐ yǒu shénme xiǎngfǎ?', v: 'Minh, về cuộc họp tháng sau, anh có ý gì không?' },
      { s: 'minh', h: '如果客人同意，我们就在工厂开。', p: 'Rúguǒ kèrén tóngyì, wǒmen jiù zài gōngchǎng kāi.', v: 'Nếu khách đồng ý thì chúng ta họp ở nhà máy.' },
      { s: 'wang', h: '你去还是李娜去？', p: 'Nǐ qù háishi Lǐ Nà qù?', v: 'Anh đi hay Lý Na đi?' },
      { s: 'minh', h: '除了我以外，李娜也去。她跟客人很熟。', p: 'Chúle wǒ yǐwài, Lǐ Nà yě qù. Tā gēn kèrén hěn shú.', v: 'Ngoài tôi ra, Lý Na cũng đi. Cô ấy quen khách.' },
      { s: 'wang', h: '好。为了这次合作，你们一定要准备好。', p: 'Hǎo. Wèile zhè cì hézuò, nǐmen yídìng yào zhǔnbèi hǎo.', v: 'Được. Vì lần hợp tác này, các anh nhất định phải chuẩn bị kỹ.' }
    ]
  },

  h3l19: {
    icon: '🕒', color: '#4FC3F7',
    grammar: {
      title: 'Cách nói giờ: 刻、半、差 · Trước khi: … 以前',
      formula: 'giờ + 点 + 一刻 (15) / 半 (30) / 三刻 (45)\n差 + phút + giờ + 点 (kém)\nViệc / thời điểm + 以前',
      explain: '一刻 = 15 phút, 半 = 30 phút, 差五分八点 = 8 giờ kém 5. 以前 đứng sau thời điểm hoặc sự việc nghĩa là "trước": 上班以前 = trước khi đi làm.',
      examples: [
        { h: ['现在', '九', '点', '一', '刻'], p: 'Xiànzài jiǔ diǎn yí kè.', v: 'Bây giờ là 9 giờ 15.' },
        { h: ['会议', '差', '十', '分', '三', '点', '开始'], p: 'Huìyì chà shí fēn sān diǎn kāishǐ.', v: 'Cuộc họp bắt đầu lúc 3 giờ kém 10.' },
        { h: ['上班', '以前', '我', '先', '喝', '咖啡'], p: 'Shàngbān yǐqián wǒ xiān hē kāfēi.', v: 'Trước khi đi làm tôi uống cà phê.' }
      ]
    },
    dialogue: [
      { s: 'li', h: '明，好久不见！你最近怎么样？', p: 'Míng, hǎo jiǔ bú jiàn! Nǐ zuìjìn zěnmeyàng?', v: 'Minh, lâu quá không gặp! Dạo này anh thế nào?' },
      { s: 'minh', h: '这段时间很忙，周末也上班。', p: 'Zhè duàn shíjiān hěn máng, zhōumò yě shàngbān.', v: 'Thời gian này bận lắm, cuối tuần cũng đi làm.' },
      { s: 'li', h: '这个周末我们一起吃饭吧？', p: 'Zhège zhōumò wǒmen yìqǐ chī fàn ba?', v: 'Cuối tuần này mình ăn cơm cùng nhé?' },
      { s: 'minh', h: '好啊，星期六晚上六点半，怎么样？', p: 'Hǎo a, xīngqīliù wǎnshang liù diǎn bàn, zěnmeyàng?', v: 'Được, tối thứ bảy 6 rưỡi, thế nào?' },
      { s: 'li', h: '没问题。离开公司以前给我打个电话。', p: 'Méi wèntí. Líkāi gōngsī yǐqián gěi wǒ dǎ ge diànhuà.', v: 'Không vấn đề. Trước khi rời công ty gọi cho tôi nhé.' }
    ]
  },

  h3l20: {
    icon: '🎯', color: '#F06292',
    grammar: {
      title: 'Ảnh hưởng đến: 对 … 有影响 · Càng … càng …: 越 A 越 B',
      formula: 'A + 对 + B + 有 / 没有 + 影响 / 作用\nChủ ngữ + 越 + A + 越 + B',
      explain: '对…有影响 = có ảnh hưởng đến, 对…有作用 = có tác dụng với. 越A越B = càng A càng B: 越学越容易 = càng học càng dễ.',
      examples: [
        { h: ['天气', '对', '工作', '有', '影响'], p: 'Tiānqì duì gōngzuò yǒu yǐngxiǎng.', v: 'Thời tiết có ảnh hưởng đến công việc.' },
        { h: ['汉语', '越', '学', '越', '容易'], p: 'Hànyǔ yuè xué yuè róngyì.', v: 'Tiếng Trung càng học càng dễ.' },
        { h: ['这', '种', '药', '对', '感冒', '很', '有', '作用'], p: 'Zhè zhǒng yào duì gǎnmào hěn yǒu zuòyòng.', v: 'Loại thuốc này rất có tác dụng với bệnh cảm.' }
      ]
    },
    dialogue: [
      { s: 'li', h: '明，你参加下个月的考试吗？', p: 'Míng, nǐ cānjiā xià ge yuè de kǎoshì ma?', v: 'Minh, anh có tham gia kỳ thi tháng sau không?' },
      { s: 'minh', h: '参加，我考三级。你觉得难吗？', p: 'Cānjiā, wǒ kǎo sān jí. Nǐ juéde nán ma?', v: 'Có, tôi thi cấp 3. Chị thấy có khó không?' },
      { s: 'li', h: '不太难。汉语越学越容易。', p: 'Bú tài nán. Hànyǔ yuè xué yuè róngyì.', v: 'Không khó lắm. Tiếng Trung càng học càng dễ.' },
      { s: 'minh', h: '我要注意什么？', p: 'Wǒ yào zhùyì shénme?', v: 'Tôi cần chú ý gì?' },
      { s: 'li', h: '考试以前要好好儿休息，睡得少对成绩有影响。', p: 'Kǎoshì yǐqián yào hǎohāor xiūxi, shuì de shǎo duì chéngjì yǒu yǐngxiǎng.', v: 'Trước khi thi phải nghỉ ngơi tốt, ngủ ít ảnh hưởng đến điểm.' },
      { s: 'minh', h: '明白了，谢谢你！', p: 'Míngbai le, xièxie nǐ!', v: 'Hiểu rồi, cảm ơn chị!' }
    ]
  }
});
