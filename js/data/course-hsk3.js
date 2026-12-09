/* Dữ liệu khóa học HSK3 — nạp sau course-hsk2.js, nối thêm chương vào window.COURSE.
 * Cùng cấu trúc với course.js. Gần 300 từ mới của HSK3 (không lặp lại từ đã học ở HSK1, HSK2).
 */
window.COURSE.chapters.push(
  {
    id: 'h3a',
    title: 'HSK3 · Phần 1',
    desc: 'Con người, gia đình, sinh hoạt, sức khỏe',
    lessons: [
      {
        id: 'h3l1', title: 'Ngoại hình & tính cách',
        intro: 'Tả dáng người, khuôn mặt và tính cách của đồng nghiệp, người thân.',
        words: [
          { h: '矮', p: 'ǎi', v: 'thấp (người)' },
          { h: '胖', p: 'pàng', v: 'béo' },
          { h: '瘦', p: 'shòu', v: 'gầy' },
          { h: '个子', p: 'gèzi', v: 'vóc dáng, chiều cao', ex: { h: '他个子很高。', p: 'Tā gèzi hěn gāo.', v: 'Anh ấy dáng người rất cao.' } },
          { h: '头发', p: 'tóufa', v: 'tóc' },
          { h: '脸', p: 'liǎn', v: 'mặt' },
          { h: '鼻子', p: 'bízi', v: 'mũi' },
          { h: '耳朵', p: 'ěrduo', v: 'tai' },
          { h: '腿', p: 'tuǐ', v: 'chân (cẳng chân)' },
          { h: '脚', p: 'jiǎo', v: 'bàn chân' },
          { h: '聪明', p: 'cōngming', v: 'thông minh' },
          { h: '可爱', p: 'kě\'ài', v: 'đáng yêu' },
          { h: '年轻', p: 'niánqīng', v: 'trẻ' },
          { h: '老', p: 'lǎo', v: 'già; cũ, lâu năm' },
          { h: '像', p: 'xiàng', v: 'giống', ex: { h: '儿子很像爸爸。', p: 'Érzi hěn xiàng bàba.', v: 'Con trai rất giống bố.' } }
        ],
        sentences: [
          { h: ['她', '的', '头发', '很', '长'], p: 'Tā de tóufa hěn cháng.', v: 'Tóc cô ấy rất dài.' },
          { h: ['我们', '经理', '很', '年轻'], p: 'Wǒmen jīnglǐ hěn niánqīng.', v: 'Giám đốc chúng tôi rất trẻ.' },
          { h: ['这', '个', '孩子', '又', '聪明', '又', '可爱'], p: 'Zhège háizi yòu cōngming yòu kě\'ài.', v: 'Đứa bé này vừa thông minh vừa đáng yêu.' }
        ]
      },
      {
        id: 'h3l2', title: 'Họ hàng & hàng xóm',
        intro: 'Nói về ông bà, cô chú, hàng xóm; chụp ảnh, tặng quà và chúc mừng ngày lễ.',
        words: [
          { h: '阿姨', p: 'āyí', v: 'cô, dì' },
          { h: '叔叔', p: 'shūshu', v: 'chú' },
          { h: '爷爷', p: 'yéye', v: 'ông nội' },
          { h: '奶奶', p: 'nǎinai', v: 'bà nội' },
          { h: '邻居', p: 'línjū', v: 'hàng xóm' },
          { h: '自己', p: 'zìjǐ', v: 'tự mình, bản thân' },
          { h: '别人', p: 'biérén', v: 'người khác' },
          { h: '结婚', p: 'jiéhūn', v: 'kết hôn' },
          { h: '照顾', p: 'zhàogù', v: 'chăm sóc' },
          { h: '关心', p: 'guānxīn', v: 'quan tâm' },
          { h: '关系', p: 'guānxi', v: 'quan hệ' },
          { h: '礼物', p: 'lǐwù', v: 'quà' },
          { h: '祝', p: 'zhù', v: 'chúc', ex: { h: '祝你节日快乐！', p: 'Zhù nǐ jiérì kuàilè!', v: 'Chúc bạn ngày lễ vui vẻ!' } },
          { h: '照片', p: 'zhàopiàn', v: 'tấm ảnh' },
          { h: '节日', p: 'jiérì', v: 'ngày lễ' }
        ],
        sentences: [
          { h: ['我', '奶奶', '今年', '八十', '岁', '了'], p: 'Wǒ nǎinai jīnnián bāshí suì le.', v: 'Bà nội tôi năm nay 80 tuổi rồi.' },
          { h: ['我们', '是', '邻居', '关系', '很', '好'], p: 'Wǒmen shì línjū, guānxi hěn hǎo.', v: 'Chúng tôi là hàng xóm, quan hệ rất tốt.' },
          { h: ['他', '下', '个', '月', '结婚'], p: 'Tā xià ge yuè jiéhūn.', v: 'Tháng sau anh ấy kết hôn.' }
        ]
      },
      {
        id: 'h3l3', title: 'Sinh hoạt hằng ngày',
        intro: 'Kể thói quen buổi sáng, dọn dẹp nhà cửa và thứ tự làm việc: trước, sau đó, sau này.',
        words: [
          { h: '刷牙', p: 'shuāyá', v: 'đánh răng' },
          { h: '洗澡', p: 'xǐzǎo', v: 'tắm' },
          { h: '洗手间', p: 'xǐshǒujiān', v: 'nhà vệ sinh' },
          { h: '打扫', p: 'dǎsǎo', v: 'quét dọn' },
          { h: '干净', p: 'gānjìng', v: 'sạch sẽ' },
          { h: '习惯', p: 'xíguàn', v: 'thói quen; quen', ex: { h: '我习惯早上洗澡。', p: 'Wǒ xíguàn zǎoshang xǐzǎo.', v: 'Tôi quen tắm buổi sáng.' } },
          { h: '一般', p: 'yìbān', v: 'thông thường' },
          { h: '经常', p: 'jīngcháng', v: 'thường xuyên' },
          { h: '总是', p: 'zǒngshì', v: 'luôn luôn' },
          { h: '一直', p: 'yìzhí', v: 'liên tục, suốt; thẳng' },
          { h: '先', p: 'xiān', v: 'trước' },
          { h: '然后', p: 'ránhòu', v: 'sau đó' },
          { h: '后来', p: 'hòulái', v: 'về sau, sau này' },
          { h: '刚才', p: 'gāngcái', v: 'vừa nãy' },
          { h: '一会儿', p: 'yíhuìr', v: 'một lát' }
        ],
        sentences: [
          { h: ['我', '先', '刷牙', '然后', '洗澡'], p: 'Wǒ xiān shuāyá, ránhòu xǐzǎo.', v: 'Tôi đánh răng trước, sau đó tắm.' },
          { h: ['他', '总是', '把', '房间', '打扫', '得', '很', '干净'], p: 'Tā zǒngshì bǎ fángjiān dǎsǎo de hěn gānjìng.', v: 'Anh ấy luôn dọn phòng rất sạch.' },
          { h: ['请', '等', '一会儿'], p: 'Qǐng děng yíhuìr.', v: 'Xin đợi một lát.' }
        ]
      },
      {
        id: 'h3l4', title: 'Ốm đau & cảm xúc',
        intro: 'Đi khám bệnh, báo sốt, đau; nói đói, no, khát và các cảm xúc lo, sợ, yên tâm.',
        words: [
          { h: '感冒', p: 'gǎnmào', v: 'bị cảm' },
          { h: '发烧', p: 'fāshāo', v: 'sốt' },
          { h: '疼', p: 'téng', v: 'đau', ex: { h: '我头很疼。', p: 'Wǒ tóu hěn téng.', v: 'Tôi rất đau đầu.' } },
          { h: '舒服', p: 'shūfu', v: 'dễ chịu, khỏe' },
          { h: '健康', p: 'jiànkāng', v: 'khỏe mạnh' },
          { h: '锻炼', p: 'duànliàn', v: 'rèn luyện' },
          { h: '检查', p: 'jiǎnchá', v: 'kiểm tra' },
          { h: '饿', p: 'è', v: 'đói' },
          { h: '饱', p: 'bǎo', v: 'no' },
          { h: '渴', p: 'kě', v: 'khát' },
          { h: '哭', p: 'kū', v: 'khóc' },
          { h: '害怕', p: 'hàipà', v: 'sợ' },
          { h: '担心', p: 'dānxīn', v: 'lo lắng' },
          { h: '放心', p: 'fàngxīn', v: 'yên tâm' },
          { h: '着急', p: 'zháojí', v: 'sốt ruột, vội' }
        ],
        sentences: [
          { h: ['我', '感冒', '了', '还', '有点儿', '发烧'], p: 'Wǒ gǎnmào le, hái yǒudiǎnr fāshāo.', v: 'Tôi bị cảm, còn hơi sốt.' },
          { h: ['医生', '给', '我', '检查', '了', '身体'], p: 'Yīshēng gěi wǒ jiǎnchá le shēntǐ.', v: 'Bác sĩ đã khám sức khỏe cho tôi.' },
          { h: ['别', '担心', '我', '很', '快', '就', '好', '了'], p: 'Bié dānxīn, wǒ hěn kuài jiù hǎo le.', v: 'Đừng lo, tôi sắp khỏi rồi.' }
        ]
      }
    ]
  },
  {
    id: 'h3b',
    title: 'HSK3 · Phần 2',
    desc: 'Ăn uống, quần áo, mua sắm, đi lại',
    lessons: [
      {
        id: 'h3l5', title: 'Ở nhà hàng',
        intro: 'Xem thực đơn, gọi đồ uống, hỏi tổng cộng bao nhiêu tiền.',
        words: [
          { h: '菜单', p: 'càidān', v: 'thực đơn' },
          { h: '筷子', p: 'kuàizi', v: 'đũa' },
          { h: '盘子', p: 'pánzi', v: 'cái đĩa' },
          { h: '碗', p: 'wǎn', v: 'bát' },
          { h: '面包', p: 'miànbāo', v: 'bánh mì' },
          { h: '蛋糕', p: 'dàngāo', v: 'bánh ngọt, bánh kem' },
          { h: '香蕉', p: 'xiāngjiāo', v: 'chuối' },
          { h: '啤酒', p: 'píjiǔ', v: 'bia' },
          { h: '饮料', p: 'yǐnliào', v: 'đồ uống' },
          { h: '甜', p: 'tián', v: 'ngọt' },
          { h: '新鲜', p: 'xīnxiān', v: 'tươi' },
          { h: '瓶子', p: 'píngzi', v: 'cái chai' },
          { h: '冰箱', p: 'bīngxiāng', v: 'tủ lạnh' },
          { h: '一共', p: 'yígòng', v: 'tổng cộng', ex: { h: '一共多少钱？', p: 'Yígòng duōshao qián?', v: 'Tổng cộng bao nhiêu tiền?' } },
          { h: '元', p: 'yuán', v: 'đồng tệ (viết)' }
        ],
        sentences: [
          { h: ['服务员', '请', '给', '我', '菜单'], p: 'Fúwùyuán, qǐng gěi wǒ càidān.', v: 'Phục vụ ơi, cho tôi xem thực đơn.' },
          { h: ['冰箱', '里', '有', '饮料'], p: 'Bīngxiāng li yǒu yǐnliào.', v: 'Trong tủ lạnh có đồ uống.' },
          { h: ['一共', '一百', '二十', '元'], p: 'Yígòng yìbǎi èrshí yuán.', v: 'Tổng cộng 120 tệ.' }
        ]
      },
      {
        id: 'h3l6', title: 'Quần áo',
        intro: 'Thử quần áo, đổi cỡ, đổi màu và so sánh hai món có giống nhau không.',
        words: [
          { h: '衬衫', p: 'chènshān', v: 'áo sơ mi' },
          { h: '裙子', p: 'qúnzi', v: 'váy' },
          { h: '裤子', p: 'kùzi', v: 'quần' },
          { h: '帽子', p: 'màozi', v: 'mũ' },
          { h: '皮鞋', p: 'píxié', v: 'giày da' },
          { h: '双', p: 'shuāng', v: 'đôi' },
          { h: '条', p: 'tiáo', v: 'chiếc (lượng từ cho vật dài: quần, váy, cá)' },
          { h: '试', p: 'shì', v: 'thử', ex: { h: '我可以试试吗？', p: 'Wǒ kěyǐ shìshi ma?', v: 'Tôi thử được không?' } },
          { h: '换', p: 'huàn', v: 'đổi, thay' },
          { h: '短', p: 'duǎn', v: 'ngắn' },
          { h: '蓝', p: 'lán', v: 'xanh lam' },
          { h: '绿', p: 'lǜ', v: 'xanh lá' },
          { h: '旧', p: 'jiù', v: 'cũ' },
          { h: '一样', p: 'yíyàng', v: 'giống nhau' },
          { h: '角', p: 'jiǎo', v: 'hào (1/10 tệ); góc' }
        ],
        sentences: [
          { h: ['这', '条', '裤子', '有点儿', '短'], p: 'Zhè tiáo kùzi yǒudiǎnr duǎn.', v: 'Chiếc quần này hơi ngắn.' },
          { h: ['我', '想', '换', '一', '件', '蓝', '的'], p: 'Wǒ xiǎng huàn yí jiàn lán de.', v: 'Tôi muốn đổi một chiếc màu xanh lam.' },
          { h: ['我', '买', '了', '一', '双', '皮鞋'], p: 'Wǒ mǎi le yì shuāng píxié.', v: 'Tôi đã mua một đôi giày da.' }
        ]
      },
      {
        id: 'h3l7', title: 'Siêu thị & ngân hàng',
        intro: 'Đi siêu thị, trả bằng thẻ, rút tiền ở ngân hàng, mang đồ về.',
        words: [
          { h: '超市', p: 'chāoshì', v: 'siêu thị' },
          { h: '银行', p: 'yínháng', v: 'ngân hàng' },
          { h: '信用卡', p: 'xìnyòngkǎ', v: 'thẻ tín dụng' },
          { h: '万', p: 'wàn', v: 'vạn, mười nghìn' },
          { h: '花', p: 'huā', v: 'tiêu (tiền, thời gian); hoa', ex: { h: '这个月我花了很多钱。', p: 'Zhège yuè wǒ huā le hěn duō qián.', v: 'Tháng này tôi tiêu nhiều tiền.' } },
          { h: '借', p: 'jiè', v: 'mượn, cho mượn' },
          { h: '张', p: 'zhāng', v: 'tờ, tấm (lượng từ)' },
          { h: '种', p: 'zhǒng', v: 'loại' },
          { h: '选择', p: 'xuǎnzé', v: 'lựa chọn' },
          { h: '满意', p: 'mǎnyì', v: 'hài lòng' },
          { h: '需要', p: 'xūyào', v: 'cần' },
          { h: '拿', p: 'ná', v: 'cầm, lấy' },
          { h: '带', p: 'dài', v: 'mang theo' },
          { h: '放', p: 'fàng', v: 'đặt, để' },
          { h: '包', p: 'bāo', v: 'túi, cặp' }
        ],
        sentences: [
          { h: ['可以', '用', '信用卡', '吗'], p: 'Kěyǐ yòng xìnyòngkǎ ma?', v: 'Dùng thẻ tín dụng được không?' },
          { h: ['这', '种', '水果', '很', '新鲜'], p: 'Zhè zhǒng shuǐguǒ hěn xīnxiān.', v: 'Loại hoa quả này rất tươi.' },
          { h: ['你', '带', '包', '了', '吗'], p: 'Nǐ dài bāo le ma?', v: 'Bạn mang túi chưa?' }
        ]
      },
      {
        id: 'h3l8', title: 'Giao thông & phương hướng',
        intro: 'Đi tàu điện ngầm, đi xe đạp, xem bản đồ, hỏi đông tây nam bắc.',
        words: [
          { h: '地铁', p: 'dìtiě', v: 'tàu điện ngầm' },
          { h: '司机', p: 'sījī', v: 'tài xế' },
          { h: '辆', p: 'liàng', v: 'chiếc (lượng từ xe)' },
          { h: '船', p: 'chuán', v: 'thuyền, tàu thủy' },
          { h: '骑', p: 'qí', v: 'cưỡi, đi (xe đạp, xe máy)' },
          { h: '站', p: 'zhàn', v: 'ga, bến; đứng' },
          { h: '街道', p: 'jiēdào', v: 'đường phố' },
          { h: '地图', p: 'dìtú', v: 'bản đồ' },
          { h: '附近', p: 'fùjìn', v: 'gần đây, lân cận', ex: { h: '附近有地铁站吗？', p: 'Fùjìn yǒu dìtiě zhàn ma?', v: 'Gần đây có ga tàu điện ngầm không?' } },
          { h: '东', p: 'dōng', v: 'phía đông' },
          { h: '西', p: 'xī', v: 'phía tây' },
          { h: '南', p: 'nán', v: 'phía nam' },
          { h: '北方', p: 'běifāng', v: 'phương bắc, miền bắc' },
          { h: '中间', p: 'zhōngjiān', v: 'ở giữa' },
          { h: '向', p: 'xiàng', v: 'hướng về' }
        ],
        sentences: [
          { h: ['我', '每天', '骑', '自行车', '上班'], p: 'Wǒ měi tiān qí zìxíngchē shàngbān.', v: 'Hằng ngày tôi đi xe đạp đi làm.' },
          { h: ['坐', '地铁', '比', '坐', '出租车', '快'], p: 'Zuò dìtiě bǐ zuò chūzūchē kuài.', v: 'Đi tàu điện ngầm nhanh hơn đi taxi.' },
          { h: ['银行', '在', '超市', '和', '饭店', '中间'], p: 'Yínháng zài chāoshì hé fàndiàn zhōngjiān.', v: 'Ngân hàng ở giữa siêu thị và nhà hàng.' }
        ]
      }
    ]
  },
  {
    id: 'h3c',
    title: 'HSK3 · Phần 3',
    desc: 'Du lịch, thiên nhiên, nhà ở, giải trí',
    lessons: [
      {
        id: 'h3l9', title: 'Du lịch',
        intro: 'Chuẩn bị hộ chiếu, va li, đi thăm danh lam nổi tiếng và tìm hiểu văn hóa.',
        words: [
          { h: '护照', p: 'hùzhào', v: 'hộ chiếu' },
          { h: '行李箱', p: 'xínglixiāng', v: 'va li' },
          { h: '起飞', p: 'qǐfēi', v: 'cất cánh' },
          { h: '照相机', p: 'zhàoxiàngjī', v: 'máy ảnh' },
          { h: '爬山', p: 'páshān', v: 'leo núi' },
          { h: '公园', p: 'gōngyuán', v: 'công viên' },
          { h: '有名', p: 'yǒumíng', v: 'nổi tiếng' },
          { h: '历史', p: 'lìshǐ', v: 'lịch sử' },
          { h: '文化', p: 'wénhuà', v: 'văn hóa' },
          { h: '世界', p: 'shìjiè', v: 'thế giới' },
          { h: '国家', p: 'guójiā', v: 'quốc gia, đất nước' },
          { h: '城市', p: 'chéngshì', v: 'thành phố' },
          { h: '地方', p: 'dìfang', v: 'nơi, chỗ', ex: { h: '这个地方很有名。', p: 'Zhège dìfang hěn yǒumíng.', v: 'Nơi này rất nổi tiếng.' } },
          { h: '留学', p: 'liúxué', v: 'du học' },
          { h: '黄河', p: 'Huáng Hé', v: 'sông Hoàng Hà' }
        ],
        sentences: [
          { h: ['别', '忘', '了', '带', '护照'], p: 'Bié wàng le dài hùzhào.', v: 'Đừng quên mang hộ chiếu.' },
          { h: ['飞机', '十', '点', '起飞'], p: 'Fēijī shí diǎn qǐfēi.', v: 'Máy bay cất cánh lúc 10 giờ.' },
          { h: ['北京', '是', '一', '个', '有', '历史', '的', '城市'], p: 'Běijīng shì yí ge yǒu lìshǐ de chéngshì.', v: 'Bắc Kinh là một thành phố có lịch sử.' }
        ]
      },
      {
        id: 'h3l10', title: 'Bốn mùa & thiên nhiên',
        intro: 'Bốn mùa xuân hạ thu đông, mặt trời, mặt trăng, cây cỏ và động vật.',
        words: [
          { h: '春', p: 'chūn', v: 'mùa xuân' },
          { h: '夏', p: 'xià', v: 'mùa hè' },
          { h: '秋', p: 'qiū', v: 'mùa thu' },
          { h: '冬', p: 'dōng', v: 'mùa đông' },
          { h: '季节', p: 'jìjié', v: 'mùa', ex: { h: '你最喜欢哪个季节？', p: 'Nǐ zuì xǐhuan nǎge jìjié?', v: 'Bạn thích mùa nào nhất?' } },
          { h: '刮风', p: 'guāfēng', v: 'nổi gió' },
          { h: '太阳', p: 'tàiyáng', v: 'mặt trời' },
          { h: '月亮', p: 'yuèliang', v: 'mặt trăng' },
          { h: '树', p: 'shù', v: 'cây' },
          { h: '草', p: 'cǎo', v: 'cỏ' },
          { h: '鸟', p: 'niǎo', v: 'chim' },
          { h: '动物', p: 'dòngwù', v: 'động vật' },
          { h: '熊猫', p: 'xióngmāo', v: 'gấu trúc' },
          { h: '环境', p: 'huánjìng', v: 'môi trường' },
          { h: '变化', p: 'biànhuà', v: 'thay đổi, biến đổi' }
        ],
        sentences: [
          { h: ['今天', '刮风', '了', '有点儿', '冷'], p: 'Jīntiān guāfēng le, yǒudiǎnr lěng.', v: 'Hôm nay nổi gió, hơi lạnh.' },
          { h: ['熊猫', '是', '中国', '有名', '的', '动物'], p: 'Xióngmāo shì Zhōngguó yǒumíng de dòngwù.', v: 'Gấu trúc là loài vật nổi tiếng của Trung Quốc.' },
          { h: ['这', '里', '的', '环境', '变化', '很', '大'], p: 'Zhèli de huánjìng biànhuà hěn dà.', v: 'Môi trường ở đây thay đổi rất nhiều.' }
        ]
      },
      {
        id: 'h3l11', title: 'Nhà ở',
        intro: 'Chuyển nhà, thang máy, đèn, điều hòa hỏng; dự định và làm hai việc cùng lúc.',
        words: [
          { h: '搬', p: 'bān', v: 'chuyển, khuân' },
          { h: '层', p: 'céng', v: 'tầng' },
          { h: '楼', p: 'lóu', v: 'tòa nhà; tầng' },
          { h: '电梯', p: 'diàntī', v: 'thang máy' },
          { h: '灯', p: 'dēng', v: 'đèn' },
          { h: '空调', p: 'kōngtiáo', v: 'điều hòa' },
          { h: '安静', p: 'ānjìng', v: 'yên tĩnh' },
          { h: '方便', p: 'fāngbiàn', v: 'tiện lợi' },
          { h: '关', p: 'guān', v: 'đóng, tắt' },
          { h: '坏', p: 'huài', v: 'hỏng; xấu' },
          { h: '伞', p: 'sǎn', v: 'ô, dù' },
          { h: '声音', p: 'shēngyīn', v: 'âm thanh, tiếng' },
          { h: '小心', p: 'xiǎoxīn', v: 'cẩn thận' },
          { h: '一边', p: 'yìbiān', v: 'vừa … vừa …; một bên' },
          { h: '打算', p: 'dǎsuàn', v: 'dự định', ex: { h: '你打算什么时候搬家？', p: 'Nǐ dǎsuàn shénme shíhou bānjiā?', v: 'Bạn định khi nào chuyển nhà?' } }
        ],
        sentences: [
          { h: ['我', '家', '在', '十二', '层'], p: 'Wǒ jiā zài shí\'èr céng.', v: 'Nhà tôi ở tầng 12.' },
          { h: ['电梯', '坏', '了', '我们', '走', '上去', '吧'], p: 'Diàntī huài le, wǒmen zǒu shàngqu ba.', v: 'Thang máy hỏng rồi, mình đi bộ lên nhé.' },
          { h: ['出门', '的', '时候', '请', '关', '灯'], p: 'Chūmén de shíhou qǐng guān dēng.', v: 'Khi ra khỏi nhà xin tắt đèn.' }
        ]
      },
      {
        id: 'h3l12', title: 'Sở thích & giải trí',
        intro: 'Âm nhạc, trò chơi, thể thao, chương trình TV và nói chuyện về sở thích.',
        words: [
          { h: '爱好', p: 'àihào', v: 'sở thích' },
          { h: '音乐', p: 'yīnyuè', v: 'âm nhạc' },
          { h: '游戏', p: 'yóuxì', v: 'trò chơi' },
          { h: '节目', p: 'jiémù', v: 'chương trình' },
          { h: '表演', p: 'biǎoyǎn', v: 'biểu diễn' },
          { h: '比赛', p: 'bǐsài', v: 'trận đấu, cuộc thi' },
          { h: '体育', p: 'tǐyù', v: 'thể dục thể thao' },
          { h: '上网', p: 'shàngwǎng', v: 'lên mạng' },
          { h: '聊天', p: 'liáotiān', v: 'tán gẫu, nói chuyện' },
          { h: '画', p: 'huà', v: 'vẽ; bức tranh' },
          { h: '故事', p: 'gùshi', v: 'câu chuyện' },
          { h: '新闻', p: 'xīnwén', v: 'tin tức' },
          { h: '啊', p: 'a', v: 'à, nhé (trợ từ cảm thán)' },
          { h: '感兴趣', p: 'gǎn xìngqù', v: 'cảm thấy hứng thú', ex: { h: '我对音乐很感兴趣。', p: 'Wǒ duì yīnyuè hěn gǎn xìngqù.', v: 'Tôi rất hứng thú với âm nhạc.' } },
          { h: '特别', p: 'tèbié', v: 'đặc biệt' }
        ],
        sentences: [
          { h: ['你', '有', '什么', '爱好'], p: 'Nǐ yǒu shénme àihào?', v: 'Bạn có sở thích gì?' },
          { h: ['晚上', '我', '看', '了', '一', '场', '足球', '比赛'], p: 'Wǎnshang wǒ kàn le yì chǎng zúqiú bǐsài.', v: 'Tối qua tôi xem một trận bóng đá.' },
          { h: ['我', '每天', '上网', '看', '新闻'], p: 'Wǒ měi tiān shàngwǎng kàn xīnwén.', v: 'Hằng ngày tôi lên mạng xem tin tức.' }
        ]
      }
    ]
  },
  {
    id: 'h3d',
    title: 'HSK3 · Phần 4',
    desc: 'Công ty, bàn bạc, học tập, thái độ',
    lessons: [
      {
        id: 'h3l13', title: 'Công việc văn phòng',
        intro: 'Họp, đi muộn, xin nghỉ, gửi email và giải quyết việc quan trọng.',
        words: [
          { h: '同事', p: 'tóngshì', v: 'đồng nghiệp' },
          { h: '经理', p: 'jīnglǐ', v: 'giám đốc, quản lý' },
          { h: '办公室', p: 'bàngōngshì', v: 'văn phòng' },
          { h: '会议', p: 'huìyì', v: 'cuộc họp, hội nghị' },
          { h: '迟到', p: 'chídào', v: 'đến muộn' },
          { h: '请假', p: 'qǐngjià', v: 'xin nghỉ phép', ex: { h: '我明天想请假。', p: 'Wǒ míngtiān xiǎng qǐngjià.', v: 'Mai tôi muốn xin nghỉ.' } },
          { h: '电子邮件', p: 'diànzǐ yóujiàn', v: 'thư điện tử, email' },
          { h: '笔记本', p: 'bǐjìběn', v: 'sổ ghi chép; máy tính xách tay' },
          { h: '完成', p: 'wánchéng', v: 'hoàn thành' },
          { h: '结束', p: 'jiéshù', v: 'kết thúc' },
          { h: '帮忙', p: 'bāngmáng', v: 'giúp một tay' },
          { h: '解决', p: 'jiějué', v: 'giải quyết' },
          { h: '办法', p: 'bànfǎ', v: 'cách, biện pháp' },
          { h: '重要', p: 'zhòngyào', v: 'quan trọng' },
          { h: '主要', p: 'zhǔyào', v: 'chủ yếu' }
        ],
        sentences: [
          { h: ['会议', '几', '点', '结束'], p: 'Huìyì jǐ diǎn jiéshù?', v: 'Cuộc họp mấy giờ kết thúc?' },
          { h: ['对不起', '我', '迟到', '了'], p: 'Duìbuqǐ, wǒ chídào le.', v: 'Xin lỗi, tôi đến muộn.' },
          { h: ['我', '给', '你', '发', '了', '一', '封', '电子邮件'], p: 'Wǒ gěi nǐ fā le yì fēng diànzǐ yóujiàn.', v: 'Tôi đã gửi cho anh một email.' }
        ]
      },
      {
        id: 'h3l14', title: 'Bàn bạc với khách hàng',
        intro: 'Đón khách, nêu ý kiến, đồng ý hay không, đưa ra yêu cầu và quyết định.',
        words: [
          { h: '客人', p: 'kèrén', v: 'khách' },
          { h: '见面', p: 'jiànmiàn', v: 'gặp mặt' },
          { h: '接', p: 'jiē', v: 'đón; nhận (điện thoại)' },
          { h: '讲', p: 'jiǎng', v: 'nói, giảng' },
          { h: '表示', p: 'biǎoshì', v: 'tỏ ý, bày tỏ' },
          { h: '同意', p: 'tóngyì', v: 'đồng ý' },
          { h: '认为', p: 'rènwéi', v: 'cho rằng', ex: { h: '我认为这个办法很好。', p: 'Wǒ rènwéi zhège bànfǎ hěn hǎo.', v: 'Tôi cho rằng cách này rất tốt.' } },
          { h: '决定', p: 'juédìng', v: 'quyết định' },
          { h: '要求', p: 'yāoqiú', v: 'yêu cầu' },
          { h: '相信', p: 'xiāngxìn', v: 'tin tưởng' },
          { h: '了解', p: 'liǎojiě', v: 'hiểu rõ, tìm hiểu' },
          { h: '明白', p: 'míngbai', v: 'hiểu, rõ' },
          { h: '清楚', p: 'qīngchu', v: 'rõ ràng' },
          { h: '其实', p: 'qíshí', v: 'thực ra' },
          { h: '当然', p: 'dāngrán', v: 'đương nhiên' }
        ],
        sentences: [
          { h: ['明天', '我', '去', '机场', '接', '客人'], p: 'Míngtiān wǒ qù jīchǎng jiē kèrén.', v: 'Mai tôi ra sân bay đón khách.' },
          { h: ['经理', '同意', '了', '客人', '的', '要求'], p: 'Jīnglǐ tóngyì le kèrén de yāoqiú.', v: 'Giám đốc đã đồng ý yêu cầu của khách.' },
          { h: ['你', '讲', '得', '很', '清楚'], p: 'Nǐ jiǎng de hěn qīngchu.', v: 'Anh nói rất rõ ràng.' }
        ]
      },
      {
        id: 'h3l15', title: 'Học tập & trình độ',
        intro: 'Ôn bài, làm bài tập, nâng cao trình độ tiếng Trung và tra từ điển.',
        words: [
          { h: '复习', p: 'fùxí', v: 'ôn tập' },
          { h: '练习', p: 'liànxí', v: 'luyện tập; bài luyện' },
          { h: '作业', p: 'zuòyè', v: 'bài tập về nhà' },
          { h: '成绩', p: 'chéngjì', v: 'thành tích, điểm số' },
          { h: '水平', p: 'shuǐpíng', v: 'trình độ' },
          { h: '提高', p: 'tígāo', v: 'nâng cao', ex: { h: '我想提高汉语水平。', p: 'Wǒ xiǎng tígāo Hànyǔ shuǐpíng.', v: 'Tôi muốn nâng cao trình độ tiếng Trung.' } },
          { h: '句子', p: 'jùzi', v: 'câu' },
          { h: '词典', p: 'cídiǎn', v: 'từ điển' },
          { h: '数学', p: 'shùxué', v: 'toán học' },
          { h: '中文', p: 'Zhōngwén', v: 'tiếng Trung, Trung văn' },
          { h: '图书馆', p: 'túshūguǎn', v: 'thư viện' },
          { h: '校长', p: 'xiàozhǎng', v: 'hiệu trưởng' },
          { h: '教', p: 'jiāo', v: 'dạy' },
          { h: '认真', p: 'rènzhēn', v: 'chăm chỉ, nghiêm túc' },
          { h: '年级', p: 'niánjí', v: 'lớp, khối (năm học)' }
        ],
        sentences: [
          { h: ['他', '学习', '很', '认真'], p: 'Tā xuéxí hěn rènzhēn.', v: 'Anh ấy học rất chăm chỉ.' },
          { h: ['我', '学', '了', '一', '年', '中文'], p: 'Wǒ xué le yì nián Zhōngwén.', v: 'Tôi đã học tiếng Trung một năm.' },
          { h: ['这', '个', '句子', '是', '什么', '意思'], p: 'Zhège jùzi shì shénme yìsi?', v: 'Câu này nghĩa là gì?' }
        ]
      },
      {
        id: 'h3l16', title: 'Thái độ & cảm xúc',
        intro: 'Nói giận, buồn, lạ; nên làm, phải làm; nhớ và quên; gặp chuyện bất ngờ.',
        words: [
          { h: '生气', p: 'shēngqì', v: 'tức giận' },
          { h: '难过', p: 'nánguò', v: 'buồn' },
          { h: '奇怪', p: 'qíguài', v: 'kỳ lạ' },
          { h: '热情', p: 'rèqíng', v: 'nhiệt tình' },
          { h: '愿意', p: 'yuànyì', v: 'sẵn lòng, muốn' },
          { h: '努力', p: 'nǔlì', v: 'cố gắng' },
          { h: '应该', p: 'yīnggāi', v: 'nên', ex: { h: '你应该早点儿休息。', p: 'Nǐ yīnggāi zǎo diǎnr xiūxi.', v: 'Bạn nên nghỉ sớm một chút.' } },
          { h: '必须', p: 'bìxū', v: 'bắt buộc phải' },
          { h: '记得', p: 'jìde', v: 'nhớ' },
          { h: '忘记', p: 'wàngjì', v: 'quên' },
          { h: '发现', p: 'fāxiàn', v: 'phát hiện' },
          { h: '突然', p: 'tūrán', v: 'đột nhiên' },
          { h: '遇到', p: 'yùdào', v: 'gặp phải' },
          { h: '终于', p: 'zhōngyú', v: 'cuối cùng (thì)' },
          { h: '机会', p: 'jīhuì', v: 'cơ hội' }
        ],
        sentences: [
          { h: ['别', '生气', '了'], p: 'Bié shēngqì le.', v: 'Đừng giận nữa.' },
          { h: ['我', '终于', '完成', '了', '工作'], p: 'Wǒ zhōngyú wánchéng le gōngzuò.', v: 'Cuối cùng tôi đã hoàn thành công việc.' },
          { h: ['你', '还', '记得', '我', '吗'], p: 'Nǐ hái jìde wǒ ma?', v: 'Bạn còn nhớ tôi không?' }
        ]
      }
    ]
  },
  {
    id: 'h3e',
    title: 'HSK3 · Phần 5',
    desc: 'Câu 把/被, từ nối, thời gian, đánh giá',
    lessons: [
      {
        id: 'h3l17', title: 'Câu chữ 把 & 被',
        intro: 'Hai mẫu câu đặc trưng của HSK3: 把 (xử lý đồ vật) và 被 (bị động), cùng các phó từ chỉ mức độ.',
        words: [
          { h: '把', p: 'bǎ', v: '(giới từ đưa tân ngữ lên trước động từ)', ex: { h: '请把门关上。', p: 'Qǐng bǎ mén guānshang.', v: 'Làm ơn đóng cửa lại.' } },
          { h: '被', p: 'bèi', v: 'bị, được (bị động)' },
          { h: '用', p: 'yòng', v: 'dùng' },
          { h: '差', p: 'chà', v: 'kém; thiếu' },
          { h: '才', p: 'cái', v: 'mới (muộn, ít hơn dự kiến)' },
          { h: '又', p: 'yòu', v: 'lại (đã xảy ra); vừa … vừa …' },
          { h: '更', p: 'gèng', v: 'càng, hơn nữa' },
          { h: '越', p: 'yuè', v: 'càng … càng …' },
          { h: '比较', p: 'bǐjiào', v: 'khá, tương đối; so sánh' },
          { h: '极', p: 'jí', v: 'cực kỳ' },
          { h: '多么', p: 'duōme', v: 'biết bao' },
          { h: '几乎', p: 'jīhū', v: 'hầu như' },
          { h: '只', p: 'zhǐ', v: 'chỉ' }
        ],
        sentences: [
          { h: ['我', '把', '作业', '写', '完', '了'], p: 'Wǒ bǎ zuòyè xiě wán le.', v: 'Tôi làm xong bài tập rồi.' },
          { h: ['我', '的', '手机', '被', '弟弟', '拿', '走', '了'], p: 'Wǒ de shǒujī bèi dìdi ná zǒu le.', v: 'Điện thoại của tôi bị em trai lấy mất rồi.' },
          { h: ['他', '十', '点', '才', '来'], p: 'Tā shí diǎn cái lái.', v: 'Mười giờ anh ấy mới đến.' }
        ]
      },
      {
        id: 'h3l18', title: 'Từ nối & giới từ',
        intro: 'Nếu … thì, ngoài … ra, hoặc, hay là, về, căn cứ vào: nối câu cho tự nhiên.',
        words: [
          { h: '除了', p: 'chúle', v: 'ngoài … ra' },
          { h: '或者', p: 'huòzhě', v: 'hoặc (câu trần thuật)' },
          { h: '还是', p: 'háishi', v: 'hay là (câu hỏi); vẫn' },
          { h: '如果', p: 'rúguǒ', v: 'nếu', ex: { h: '如果下雨，我就不去了。', p: 'Rúguǒ xiàyǔ, wǒ jiù bú qù le.', v: 'Nếu trời mưa thì tôi không đi nữa.' } },
          { h: '为', p: 'wèi', v: 'cho, vì' },
          { h: '为了', p: 'wèile', v: 'để, vì (mục đích)' },
          { h: '关于', p: 'guānyú', v: 'về, liên quan đến' },
          { h: '根据', p: 'gēnjù', v: 'căn cứ vào' },
          { h: '跟', p: 'gēn', v: 'với, cùng' },
          { h: '只有', p: 'zhǐyǒu', v: 'chỉ có' },
          { h: '其他', p: 'qítā', v: 'khác' },
          { h: '一定', p: 'yídìng', v: 'nhất định' },
          { h: '地', p: 'de', v: '(trợ từ trạng ngữ: … một cách …)' },
          { h: '起来', p: 'qǐlai', v: 'đứng dậy; (bổ ngữ: bắt đầu, xem ra)' }
        ],
        sentences: [
          { h: ['你', '喝', '茶', '还是', '喝', '咖啡'], p: 'Nǐ hē chá háishi hē kāfēi?', v: 'Bạn uống trà hay cà phê?' },
          { h: ['为了', '工作', '我', '学习', '汉语'], p: 'Wèile gōngzuò, wǒ xuéxí Hànyǔ.', v: 'Vì công việc, tôi học tiếng Trung.' },
          { h: ['他', '高兴', '地', '笑', '了'], p: 'Tā gāoxìng de xiào le.', v: 'Anh ấy vui vẻ cười.' }
        ]
      },
      {
        id: 'h3l19', title: 'Thời gian & lịch hẹn',
        intro: 'Nói giờ kém, giờ rưỡi, mười lăm phút; trước đây, cuối tuần, gần đây, bao lâu.',
        words: [
          { h: '半', p: 'bàn', v: 'rưỡi, một nửa' },
          { h: '刻', p: 'kè', v: '15 phút (khắc)', ex: { h: '现在三点一刻。', p: 'Xiànzài sān diǎn yí kè.', v: 'Bây giờ là 3 giờ 15.' } },
          { h: '分', p: 'fēn', v: 'phút; xu (1/100 tệ); điểm' },
          { h: '过去', p: 'guòqù', v: 'quá khứ; đi qua' },
          { h: '以前', p: 'yǐqián', v: 'trước đây, trước khi' },
          { h: '周末', p: 'zhōumò', v: 'cuối tuần' },
          { h: '久', p: 'jiǔ', v: 'lâu' },
          { h: '段', p: 'duàn', v: 'đoạn, quãng (thời gian)' },
          { h: '最近', p: 'zuìjìn', v: 'gần đây, dạo này' },
          { h: '班', p: 'bān', v: 'lớp; ca làm' },
          { h: '离开', p: 'líkāi', v: 'rời khỏi' },
          { h: '位', p: 'wèi', v: 'vị (lượng từ lịch sự cho người)' }
        ],
        sentences: [
          { h: ['现在', '差', '五', '分', '八', '点'], p: 'Xiànzài chà wǔ fēn bā diǎn.', v: 'Bây giờ là 8 giờ kém 5.' },
          { h: ['好', '久', '不', '见'], p: 'Hǎo jiǔ bú jiàn!', v: 'Lâu lắm không gặp!' },
          { h: ['你', '最近', '忙', '什么', '呢'], p: 'Nǐ zuìjìn máng shénme ne?', v: 'Dạo này bạn bận gì thế?' }
        ]
      },
      {
        id: 'h3l20', title: 'Khó dễ & ảnh hưởng',
        intro: 'Đánh giá việc khó hay dễ, chú ý điều gì, tham gia hoạt động và nói về tác động.',
        words: [
          { h: '容易', p: 'róngyì', v: 'dễ' },
          { h: '简单', p: 'jiǎndān', v: 'đơn giản' },
          { h: '难', p: 'nán', v: 'khó' },
          { h: '影响', p: 'yǐngxiǎng', v: 'ảnh hưởng' },
          { h: '作用', p: 'zuòyòng', v: 'tác dụng' },
          { h: '注意', p: 'zhùyì', v: 'chú ý', ex: { h: '开车要注意安全。', p: 'Kāichē yào zhùyì ānquán.', v: 'Lái xe phải chú ý an toàn.' } },
          { h: '参加', p: 'cānjiā', v: 'tham gia' },
          { h: '公斤', p: 'gōngjīn', v: 'ki-lô-gam' },
          { h: '经过', p: 'jīngguò', v: 'đi qua; trải qua' },
          { h: '黑板', p: 'hēibǎn', v: 'bảng đen' },
          { h: '字典', p: 'zìdiǎn', v: 'tự điển' }
        ],
        sentences: [
          { h: ['这', '个', '问题', '很', '简单'], p: 'Zhège wèntí hěn jiǎndān.', v: 'Câu hỏi này rất đơn giản.' },
          { h: ['我', '想', '参加', '这', '次', '比赛'], p: 'Wǒ xiǎng cānjiā zhè cì bǐsài.', v: 'Tôi muốn tham gia cuộc thi lần này.' },
          { h: ['睡', '得', '太', '少', '会', '影响', '工作'], p: 'Shuì de tài shǎo huì yǐngxiǎng gōngzuò.', v: 'Ngủ quá ít sẽ ảnh hưởng công việc.' }
        ]
      }
    ]
  }
);
