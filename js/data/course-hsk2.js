/* Dữ liệu khóa học HSK2 — nạp sau course.js, nối thêm chương vào window.COURSE.
 * Cùng cấu trúc với course.js. 151 từ mới của HSK2 (không lặp lại từ đã học ở HSK1).
 */
window.COURSE.chapters.push(
  {
    id: 'h2a',
    title: 'HSK2 · Phần 1',
    desc: 'Một ngày làm việc, gia đình, sức khỏe',
    lessons: [
      {
        id: 'h2l1', title: 'Một ngày làm việc',
        intro: 'Kể về lịch làm việc trong ngày: mấy giờ dậy, mấy giờ đi làm, làm bao lâu.',
        words: [
          { h: '早上', p: 'zǎoshang', v: 'buổi sáng (sớm)', ex: { h: '我早上七点起床。', p: 'Wǒ zǎoshang qī diǎn qǐchuáng.', v: 'Tôi dậy lúc 7 giờ sáng.' } },
          { h: '晚上', p: 'wǎnshang', v: 'buổi tối' },
          { h: '起床', p: 'qǐchuáng', v: 'thức dậy' },
          { h: '上班', p: 'shàngbān', v: 'đi làm' },
          { h: '小时', p: 'xiǎoshí', v: 'tiếng (giờ đồng hồ)', ex: { h: '我每天工作八个小时。', p: 'Wǒ měi tiān gōngzuò bā ge xiǎoshí.', v: 'Mỗi ngày tôi làm việc 8 tiếng.' } },
          { h: '时间', p: 'shíjiān', v: 'thời gian' },
          { h: '每', p: 'měi', v: 'mỗi' },
          { h: '已经', p: 'yǐjīng', v: 'đã (rồi)' },
          { h: '正在', p: 'zhèngzài', v: 'đang' },
          { h: '准备', p: 'zhǔnbèi', v: 'chuẩn bị' },
          { h: '开始', p: 'kāishǐ', v: 'bắt đầu' },
          { h: '完', p: 'wán', v: 'xong, hết' },
          { h: '休息', p: 'xiūxi', v: 'nghỉ ngơi' }
        ],
        sentences: [
          { h: ['我', '每天', '八点', '上班'], p: 'Wǒ měi tiān bā diǎn shàngbān.', v: 'Mỗi ngày tôi đi làm lúc 8 giờ.' },
          { h: ['他', '正在', '准备', '会'], p: 'Tā zhèngzài zhǔnbèi huì.', v: 'Anh ấy đang chuẩn bị cuộc họp.' },
          { h: ['我们', '中午', '休息', '一', '个', '小时'], p: 'Wǒmen zhōngwǔ xiūxi yí ge xiǎoshí.', v: 'Buổi trưa chúng tôi nghỉ một tiếng.' }
        ]
      },
      {
        id: 'h2l2', title: 'Gia đình & làm quen',
        intro: 'Giới thiệu anh chị em, vợ chồng, con cái và hỏi họ của người khác một cách lịch sự.',
        words: [
          { h: '哥哥', p: 'gēge', v: 'anh trai' },
          { h: '姐姐', p: 'jiějie', v: 'chị gái' },
          { h: '弟弟', p: 'dìdi', v: 'em trai' },
          { h: '妹妹', p: 'mèimei', v: 'em gái' },
          { h: '丈夫', p: 'zhàngfu', v: 'chồng' },
          { h: '妻子', p: 'qīzi', v: 'vợ' },
          { h: '孩子', p: 'háizi', v: 'con, đứa trẻ' },
          { h: '男', p: 'nán', v: 'nam' },
          { h: '您', p: 'nín', v: 'ngài, ông, bà (lịch sự)' },
          { h: '姓', p: 'xìng', v: 'họ; mang họ', ex: { h: '您贵姓？我姓王。', p: 'Nín guì xìng? Wǒ xìng Wáng.', v: 'Ông họ gì ạ? Tôi họ Vương.' } },
          { h: '大家', p: 'dàjiā', v: 'mọi người' },
          { h: '介绍', p: 'jièshào', v: 'giới thiệu' },
          { h: '欢迎', p: 'huānyíng', v: 'hoan nghênh, chào mừng' }
        ],
        sentences: [
          { h: ['我', '有', '一', '个', '哥哥', '和', '一', '个', '妹妹'], p: 'Wǒ yǒu yí ge gēge hé yí ge mèimei.', v: 'Tôi có một anh trai và một em gái.' },
          { h: ['我', '来', '介绍', '一下'], p: 'Wǒ lái jièshào yíxià.', v: 'Để tôi giới thiệu một chút.' },
          { h: ['欢迎', '大家', '来', '我们', '公司'], p: 'Huānyíng dàjiā lái wǒmen gōngsī.', v: 'Chào mừng mọi người đến công ty chúng tôi.' }
        ]
      },
      {
        id: 'h2l3', title: 'Sức khỏe & thể thao',
        intro: 'Báo ốm, hỏi thăm sức khỏe đồng nghiệp và nói về môn thể thao yêu thích.',
        words: [
          { h: '身体', p: 'shēntǐ', v: 'cơ thể, sức khỏe' },
          { h: '生病', p: 'shēngbìng', v: 'bị ốm' },
          { h: '药', p: 'yào', v: 'thuốc' },
          { h: '眼睛', p: 'yǎnjing', v: 'mắt' },
          { h: '累', p: 'lèi', v: 'mệt' },
          { h: '忙', p: 'máng', v: 'bận' },
          { h: '觉得', p: 'juéde', v: 'cảm thấy', ex: { h: '我觉得有点儿累。', p: 'Wǒ juéde yǒudiǎnr lèi.', v: 'Tôi thấy hơi mệt.' } },
          { h: '跑步', p: 'pǎobù', v: 'chạy bộ' },
          { h: '运动', p: 'yùndòng', v: 'vận động, thể thao' },
          { h: '游泳', p: 'yóuyǒng', v: 'bơi' },
          { h: '打篮球', p: 'dǎ lánqiú', v: 'chơi bóng rổ' },
          { h: '踢足球', p: 'tī zúqiú', v: 'đá bóng' }
        ],
        sentences: [
          { h: ['我', '生病', '了', '今天', '不', '上班'], p: 'Wǒ shēngbìng le, jīntiān bú shàngbān.', v: 'Tôi bị ốm, hôm nay không đi làm.' },
          { h: ['你', '身体', '怎么样'], p: 'Nǐ shēntǐ zěnmeyàng?', v: 'Sức khỏe của bạn thế nào?' },
          { h: ['我', '每天', '早上', '跑步'], p: 'Wǒ měi tiān zǎoshang pǎobù.', v: 'Sáng nào tôi cũng chạy bộ.' }
        ]
      }
    ]
  },
  {
    id: 'h2b',
    title: 'HSK2 · Phần 2',
    desc: 'Phương hướng, đi lại, thời tiết',
    lessons: [
      {
        id: 'h2l4', title: 'Hỏi đường & vị trí',
        intro: 'Hỏi đường đến xưởng, văn phòng; nói bên trái, bên phải, xa hay gần.',
        words: [
          { h: '左边', p: 'zuǒbian', v: 'bên trái' },
          { h: '右边', p: 'yòubian', v: 'bên phải' },
          { h: '旁边', p: 'pángbiān', v: 'bên cạnh' },
          { h: '外', p: 'wài', v: 'ngoài' },
          { h: '离', p: 'lí', v: 'cách (khoảng cách)', ex: { h: '公司离我家很近。', p: 'Gōngsī lí wǒ jiā hěn jìn.', v: 'Công ty cách nhà tôi rất gần.' } },
          { h: '远', p: 'yuǎn', v: 'xa' },
          { h: '近', p: 'jìn', v: 'gần' },
          { h: '路', p: 'lù', v: 'đường' },
          { h: '往', p: 'wǎng', v: 'về phía, hướng' },
          { h: '走', p: 'zǒu', v: 'đi (bộ)' },
          { h: '进', p: 'jìn', v: 'vào' },
          { h: '出', p: 'chū', v: 'ra' },
          { h: '门', p: 'mén', v: 'cửa' }
        ],
        sentences: [
          { h: ['往', '前', '走', '就', '到', '了'], p: 'Wǎng qián zǒu jiù dào le.', v: 'Đi thẳng về phía trước là đến.' },
          { h: ['办公室', '在', '工厂', '旁边'], p: 'Bàngōngshì zài gōngchǎng pángbiān.', v: 'Văn phòng ở cạnh nhà xưởng.' },
          { h: ['机场', '离', '这儿', '远', '吗'], p: 'Jīchǎng lí zhèr yuǎn ma?', v: 'Sân bay cách đây có xa không?' }
        ]
      },
      {
        id: 'h2l5', title: 'Đi công tác',
        intro: 'Đi xe buýt, ra sân bay, đặt phòng khách sạn khi sang Trung Quốc công tác.',
        words: [
          { h: '公共汽车', p: 'gōnggòng qìchē', v: 'xe buýt' },
          { h: '机场', p: 'jīchǎng', v: 'sân bay' },
          { h: '票', p: 'piào', v: 'vé' },
          { h: '宾馆', p: 'bīnguǎn', v: 'khách sạn' },
          { h: '房间', p: 'fángjiān', v: 'phòng' },
          { h: '服务员', p: 'fúwùyuán', v: 'nhân viên phục vụ' },
          { h: '旅游', p: 'lǚyóu', v: 'du lịch' },
          { h: '到', p: 'dào', v: 'đến' },
          { h: '从', p: 'cóng', v: 'từ', ex: { h: '我从河内来。', p: 'Wǒ cóng Hénèi lái.', v: 'Tôi đến từ Hà Nội.' } },
          { h: '快', p: 'kuài', v: 'nhanh' },
          { h: '慢', p: 'màn', v: 'chậm' },
          { h: '一起', p: 'yìqǐ', v: 'cùng nhau' }
        ],
        sentences: [
          { h: ['我们', '一起', '坐', '出租车', '去', '机场'], p: 'Wǒmen yìqǐ zuò chūzūchē qù jīchǎng.', v: 'Chúng ta cùng đi taxi ra sân bay.' },
          { h: ['从', '宾馆', '到', '工厂', '要', '多', '长', '时间'], p: 'Cóng bīnguǎn dào gōngchǎng yào duō cháng shíjiān?', v: 'Từ khách sạn đến nhà máy mất bao lâu?' },
          { h: ['服务员', '我', '的', '房间', '在', '几', '楼'], p: 'Fúwùyuán, wǒ de fángjiān zài jǐ lóu?', v: 'Phục vụ ơi, phòng tôi ở tầng mấy?' }
        ]
      },
      {
        id: 'h2l6', title: 'Màu sắc & thời tiết',
        intro: 'Tả màu sắc, kích thước của đồ vật và nói về trời nắng, trời âm u, tuyết rơi.',
        words: [
          { h: '晴', p: 'qíng', v: 'nắng, trời quang' },
          { h: '阴', p: 'yīn', v: 'âm u, nhiều mây' },
          { h: '雪', p: 'xuě', v: 'tuyết' },
          { h: '颜色', p: 'yánsè', v: 'màu sắc', ex: { h: '你喜欢什么颜色？', p: 'Nǐ xǐhuan shénme yánsè?', v: 'Bạn thích màu gì?' } },
          { h: '白', p: 'bái', v: 'trắng' },
          { h: '黑', p: 'hēi', v: 'đen' },
          { h: '红', p: 'hóng', v: 'đỏ' },
          { h: '新', p: 'xīn', v: 'mới' },
          { h: '长', p: 'cháng', v: 'dài' },
          { h: '高', p: 'gāo', v: 'cao' },
          { h: '真', p: 'zhēn', v: 'thật là' },
          { h: '非常', p: 'fēicháng', v: 'vô cùng, rất' }
        ],
        sentences: [
          { h: ['今天', '是', '晴天', '不', '冷'], p: 'Jīntiān shì qíngtiān, bù lěng.', v: 'Hôm nay trời nắng, không lạnh.' },
          { h: ['这', '个', '颜色', '真', '漂亮'], p: 'Zhège yánsè zhēn piàoliang.', v: 'Màu này đẹp thật.' },
          { h: ['北京', '冬天', '下', '雪', '吗'], p: 'Běijīng dōngtiān xià xuě ma?', v: 'Mùa đông Bắc Kinh có tuyết không?' }
        ]
      }
    ]
  },
  {
    id: 'h2c',
    title: 'HSK2 · Phần 3',
    desc: 'Ăn uống, mua sắm, so sánh',
    lessons: [
      {
        id: 'h2l7', title: 'Gọi món',
        intro: 'Gọi món ở nhà hàng, rủ đồng nghiệp đi ăn và nói món nào ngon.',
        words: [
          { h: '鸡蛋', p: 'jīdàn', v: 'trứng gà' },
          { h: '面条', p: 'miàntiáo', v: 'mì sợi' },
          { h: '羊肉', p: 'yángròu', v: 'thịt dê, thịt cừu' },
          { h: '鱼', p: 'yú', v: 'cá' },
          { h: '牛奶', p: 'niúnǎi', v: 'sữa bò' },
          { h: '咖啡', p: 'kāfēi', v: 'cà phê' },
          { h: '西瓜', p: 'xīguā', v: 'dưa hấu' },
          { h: '好吃', p: 'hǎochī', v: 'ngon' },
          { h: '吧', p: 'ba', v: 'nhé, đi (trợ từ gợi ý)', ex: { h: '我们去吃饭吧！', p: 'Wǒmen qù chī fàn ba!', v: 'Chúng ta đi ăn cơm thôi!' } },
          { h: '要', p: 'yào', v: 'muốn; cần' },
          { h: '再', p: 'zài', v: 'lại, thêm nữa' },
          { h: '洗', p: 'xǐ', v: 'rửa, giặt' }
        ],
        sentences: [
          { h: ['我', '要', '一', '碗', '面条'], p: 'Wǒ yào yì wǎn miàntiáo.', v: 'Tôi muốn một bát mì.' },
          { h: ['这', '个', '鱼', '非常', '好吃'], p: 'Zhège yú fēicháng hǎochī.', v: 'Món cá này rất ngon.' },
          { h: ['我们', '喝', '杯', '咖啡', '吧'], p: 'Wǒmen hē bēi kāfēi ba.', v: 'Chúng ta uống cốc cà phê nhé.' }
        ]
      },
      {
        id: 'h2l8', title: 'Mua bán & giá cả',
        intro: 'Hỏi giá, mặc cả, đếm số lớn hàng trăm, hàng nghìn.',
        words: [
          { h: '卖', p: 'mài', v: 'bán' },
          { h: '贵', p: 'guì', v: 'đắt' },
          { h: '便宜', p: 'piányi', v: 'rẻ', ex: { h: '太贵了，便宜一点儿吧。', p: 'Tài guì le, piányi yìdiǎnr ba.', v: 'Đắt quá, rẻ chút đi.' } },
          { h: '件', p: 'jiàn', v: 'chiếc, cái (lượng từ áo, việc)' },
          { h: '穿', p: 'chuān', v: 'mặc, đi (giày)' },
          { h: '手表', p: 'shǒubiǎo', v: 'đồng hồ đeo tay' },
          { h: '手机', p: 'shǒujī', v: 'điện thoại di động' },
          { h: '铅笔', p: 'qiānbǐ', v: 'bút chì' },
          { h: '报纸', p: 'bàozhǐ', v: 'báo (giấy)' },
          { h: '百', p: 'bǎi', v: 'trăm' },
          { h: '千', p: 'qiān', v: 'nghìn' },
          { h: '零', p: 'líng', v: 'số không' },
          { h: '两', p: 'liǎng', v: 'hai (trước lượng từ)' }
        ],
        sentences: [
          { h: ['这', '件', '衣服', '多少', '钱'], p: 'Zhè jiàn yīfu duōshao qián?', v: 'Chiếc áo này bao nhiêu tiền?' },
          { h: ['两', '千', '五', '百', '块'], p: 'Liǎng qiān wǔ bǎi kuài.', v: 'Hai nghìn năm trăm tệ.' },
          { h: ['这', '个', '手机', '太', '贵', '了'], p: 'Zhège shǒujī tài guì le.', v: 'Chiếc điện thoại này đắt quá.' }
        ]
      },
      {
        id: 'h2l9', title: 'So sánh & kinh nghiệm',
        intro: 'So sánh hai sản phẩm, nói đúng sai, kể việc đã từng làm.',
        words: [
          { h: '比', p: 'bǐ', v: 'so với, hơn', ex: { h: '这个比那个便宜。', p: 'Zhège bǐ nàge piányi.', v: 'Cái này rẻ hơn cái kia.' } },
          { h: '最', p: 'zuì', v: 'nhất' },
          { h: '还', p: 'hái', v: 'còn, vẫn' },
          { h: '也', p: 'yě', v: 'cũng' },
          { h: '就', p: 'jiù', v: 'thì, liền, ngay' },
          { h: '次', p: 'cì', v: 'lần' },
          { h: '第一', p: 'dì yī', v: 'thứ nhất' },
          { h: '对', p: 'duì', v: 'đúng' },
          { h: '错', p: 'cuò', v: 'sai' },
          { h: '得', p: 'de', v: '(trợ từ bổ ngữ mức độ)' },
          { h: '着', p: 'zhe', v: '(trợ từ: đang, vẫn đang)' },
          { h: '过', p: 'guo', v: '(trợ từ: đã từng)' }
        ],
        sentences: [
          { h: ['我', '去', '过', '两', '次', '中国'], p: 'Wǒ qù guo liǎng cì Zhōngguó.', v: 'Tôi đã từng đi Trung Quốc hai lần.' },
          { h: ['他', '说', '得', '很', '快'], p: 'Tā shuō de hěn kuài.', v: 'Anh ấy nói rất nhanh.' },
          { h: ['这', '个', '颜色', '最', '好看'], p: 'Zhège yánsè zuì hǎokàn.', v: 'Màu này đẹp nhất.' }
        ]
      }
    ]
  },
  {
    id: 'h2d',
    title: 'HSK2 · Phần 4',
    desc: 'Công ty, học tập, cuộc sống',
    lessons: [
      {
        id: 'h2l10', title: 'Ở công ty',
        intro: 'Nhờ đồng nghiệp giúp, chuyển tài liệu, báo cho sếp biết một việc.',
        words: [
          { h: '公司', p: 'gōngsī', v: 'công ty' },
          { h: '事情', p: 'shìqing', v: 'sự việc, việc' },
          { h: '帮助', p: 'bāngzhù', v: 'giúp đỡ' },
          { h: '找', p: 'zhǎo', v: 'tìm' },
          { h: '给', p: 'gěi', v: 'cho, đưa; cho (ai)', ex: { h: '请给我这本书。', p: 'Qǐng gěi wǒ zhè běn shū.', v: 'Làm ơn đưa tôi quyển sách này.' } },
          { h: '送', p: 'sòng', v: 'tặng; đưa, tiễn' },
          { h: '告诉', p: 'gàosu', v: 'nói cho biết' },
          { h: '知道', p: 'zhīdào', v: 'biết' },
          { h: '让', p: 'ràng', v: 'để, bảo (ai làm gì)' },
          { h: '等', p: 'děng', v: 'đợi' },
          { h: '一下', p: 'yíxià', v: 'một chút, một lát' },
          { h: '可以', p: 'kěyǐ', v: 'có thể, được' }
        ],
        sentences: [
          { h: ['王', '经理', '让', '我', '找', '你'], p: 'Wáng jīnglǐ ràng wǒ zhǎo nǐ.', v: 'Quản lý Vương bảo tôi tìm anh.' },
          { h: ['请', '等', '一下'], p: 'Qǐng děng yíxià.', v: 'Xin vui lòng đợi một lát.' },
          { h: ['你', '可以', '帮助', '我', '吗'], p: 'Nǐ kěyǐ bāngzhù wǒ ma?', v: 'Bạn có thể giúp tôi không?' }
        ]
      },
      {
        id: 'h2l11', title: 'Lớp học & kỳ thi',
        intro: 'Hỏi nghĩa của từ, trả lời câu hỏi và nói chuyện về kỳ thi HSK.',
        words: [
          { h: '教室', p: 'jiàoshì', v: 'phòng học' },
          { h: '课', p: 'kè', v: 'bài học, tiết học' },
          { h: '考试', p: 'kǎoshì', v: 'thi, kỳ thi' },
          { h: '题', p: 'tí', v: 'đề, câu hỏi (bài tập)' },
          { h: '问', p: 'wèn', v: 'hỏi' },
          { h: '问题', p: 'wèntí', v: 'câu hỏi; vấn đề' },
          { h: '回答', p: 'huídá', v: 'trả lời' },
          { h: '懂', p: 'dǒng', v: 'hiểu' },
          { h: '意思', p: 'yìsi', v: 'ý nghĩa', ex: { h: '这个字是什么意思？', p: 'Zhège zì shì shénme yìsi?', v: 'Chữ này nghĩa là gì?' } },
          { h: '说话', p: 'shuōhuà', v: 'nói chuyện' },
          { h: '别', p: 'bié', v: 'đừng' },
          { h: '可能', p: 'kěnéng', v: 'có lẽ, có thể' }
        ],
        sentences: [
          { h: ['老师', '我', '有', '一', '个', '问题'], p: 'Lǎoshī, wǒ yǒu yí ge wèntí.', v: 'Thưa thầy, em có một câu hỏi.' },
          { h: ['你', '听', '懂', '了', '吗'], p: 'Nǐ tīng dǒng le ma?', v: 'Bạn nghe hiểu chưa?' },
          { h: ['考试', '的', '时候', '别', '说话'], p: 'Kǎoshì de shíhou bié shuōhuà.', v: 'Lúc thi đừng nói chuyện.' }
        ]
      },
      {
        id: 'h2l12', title: 'Lý do & mong muốn',
        intro: 'Hỏi "tại sao", giải thích lý do, chúc mừng sinh nhật đồng nghiệp.',
        words: [
          { h: '为什么', p: 'wèi shénme', v: 'tại sao' },
          { h: '因为', p: 'yīnwèi', v: 'bởi vì' },
          { h: '所以', p: 'suǒyǐ', v: 'cho nên' },
          { h: '虽然', p: 'suīrán', v: 'tuy, mặc dù' },
          { h: '但是', p: 'dànshì', v: 'nhưng' },
          { h: '希望', p: 'xīwàng', v: 'hy vọng, mong' },
          { h: '生日', p: 'shēngrì', v: 'sinh nhật', ex: { h: '祝你生日快乐！', p: 'Zhù nǐ shēngrì kuàilè!', v: 'Chúc bạn sinh nhật vui vẻ!' } },
          { h: '快乐', p: 'kuàilè', v: 'vui vẻ' },
          { h: '笑', p: 'xiào', v: 'cười' },
          { h: '唱歌', p: 'chànggē', v: 'hát' },
          { h: '跳舞', p: 'tiàowǔ', v: 'nhảy múa' },
          { h: '玩', p: 'wán', v: 'chơi' },
          { h: '它', p: 'tā', v: 'nó (con vật, đồ vật)' },
          { h: '去年', p: 'qùnián', v: 'năm ngoái' },
          { h: '日', p: 'rì', v: 'ngày' }
        ],
        sentences: [
          { h: ['你', '为什么', '不', '来'], p: 'Nǐ wèi shénme bù lái?', v: 'Tại sao bạn không đến?' },
          { h: ['因为', '下雨', '所以', '我', '没', '去'], p: 'Yīnwèi xiàyǔ, suǒyǐ wǒ méi qù.', v: 'Vì trời mưa nên tôi không đi.' },
          { h: ['希望', '你', '明天', '能', '来'], p: 'Xīwàng nǐ míngtiān néng lái.', v: 'Mong bạn mai có thể đến.' }
        ]
      }
    ]
  }
);
