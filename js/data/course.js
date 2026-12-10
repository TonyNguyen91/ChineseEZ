/* Dữ liệu khóa học ChineseEZ
 * word: { h: chữ Hán, p: pinyin, v: nghĩa tiếng Việt, ex?: {h,p,v} câu ví dụ, say?: text đọc thay chữ }
 * sentence: { h: [các từ theo thứ tự], p: pinyin cả câu, v: nghĩa }
 * type 'pinyin' → có bài tập nhận diện thanh điệu; sounds: các âm của bài (xem js/data/pron.js), sayTitle: tên bài để giọng đọc
 * Trong intro/sayTitle: {b} = ký hiệu pinyin, giọng Trung đọc âm mẫu chuẩn (玻 bō); {ma=妈} = hiện "ma", đọc 妈
 */
window.COURSE = {
  chapters: [
    {
      id: 'py',
      title: 'Phát âm Pinyin',
      desc: 'Thanh điệu, thanh mẫu, vận mẫu',
      lessons: [
        {
          id: 'py1', type: 'pinyin', title: 'Bốn thanh điệu',
          intro: 'Tiếng Trung có 4 thanh điệu và 1 thanh nhẹ. Cùng âm {ma=妈} nhưng khác thanh là khác nghĩa!',
          words: [
            { h: '妈', p: 'mā', v: 'mẹ' },
            { h: '麻', p: 'má', v: 'cây gai; tê' },
            { h: '马', p: 'mǎ', v: 'con ngựa' },
            { h: '骂', p: 'mà', v: 'mắng' },
            { h: '吗', p: 'ma', v: 'không? (trợ từ hỏi)' }
          ]
        },
        {
          id: 'py2', type: 'pinyin', title: 'Thanh mẫu b p m f', sayTitle: 'Thanh mẫu {b}, {p}, {m}, {f}',
          sounds: ['b', 'p', 'm', 'f'],
          intro: '{b} và {p} khác nhau ở luồng hơi: {b} không bật hơi, {p} bật hơi mạnh. {f} đọc giống phụ âm đầu của chữ "phở".',
          words: [
            { h: '八', p: 'bā', v: 'số tám' },
            { h: '爸', p: 'bà', v: 'bố' },
            { h: '怕', p: 'pà', v: 'sợ' },
            { h: '米', p: 'mǐ', v: 'gạo; mét' },
            { h: '飞', p: 'fēi', v: 'bay' },
            { h: '不', p: 'bù', v: 'không' }
          ]
        },
        {
          id: 'py3', type: 'pinyin', title: 'Thanh mẫu d t n l', sayTitle: 'Thanh mẫu {d}, {t}, {n}, {l}',
          sounds: ['d', 't', 'n', 'l', 'ü'],
          intro: '{d} gần "t" tiếng Việt, {t} bật hơi mạnh hơn, gần "th". Vần {ü} đọc như "uy" nhưng giữ môi tròn.',
          words: [
            { h: '大', p: 'dà', v: 'to, lớn' },
            { h: '他', p: 'tā', v: 'anh ấy' },
            { h: '你', p: 'nǐ', v: 'bạn' },
            { h: '女', p: 'nǚ', v: 'nữ' },
            { h: '六', p: 'liù', v: 'số sáu' },
            { h: '来', p: 'lái', v: 'đến' }
          ]
        },
        {
          id: 'py4', type: 'pinyin', title: 'g k h · j q x', sayTitle: 'Thanh mẫu {g}, {k}, {h} và {j}, {q}, {x}',
          sounds: ['g', 'k', 'h', 'j', 'q', 'x'],
          intro: '{j}, {q}, {x} chỉ đứng trước vần "i" và {ü}. {q} gần "ch" tiếng Việt nhưng bật hơi, {x} gần "x" tiếng Việt, miệng dẹt như cười.',
          words: [
            { h: '哥', p: 'gē', v: 'anh trai' },
            { h: '口', p: 'kǒu', v: 'miệng' },
            { h: '喝', p: 'hē', v: 'uống' },
            { h: '九', p: 'jiǔ', v: 'số chín' },
            { h: '七', p: 'qī', v: 'số bảy' },
            { h: '小', p: 'xiǎo', v: 'nhỏ' }
          ]
        },
        {
          id: 'py5', type: 'pinyin', title: 'zh ch sh r · z c s', sayTitle: 'Thanh mẫu {zh}, {ch}, {sh}, {r} và {z}, {c}, {s}',
          sounds: ['zh', 'ch', 'sh', 'r', 'z', 'c', 's'],
          intro: '{zh}, {ch}, {sh}, {r}: cong đầu lưỡi lên. {z}, {c}, {s}: đầu lưỡi thẳng, chạm sau răng cửa.',
          words: [
            { h: '中', p: 'zhōng', v: 'giữa; Trung (Quốc)' },
            { h: '吃', p: 'chī', v: 'ăn' },
            { h: '十', p: 'shí', v: 'số mười' },
            { h: '热', p: 'rè', v: 'nóng' },
            { h: '字', p: 'zì', v: 'chữ' },
            { h: '四', p: 'sì', v: 'số bốn' }
          ]
        }
      ]
    },
    {
      id: 'h1a',
      title: 'HSK1 · Phần 1',
      desc: 'Chào hỏi, giới thiệu, số đếm',
      lessons: [
        {
          id: 'h1l1', title: 'Chào hỏi',
          intro: 'Những câu chào hỏi đầu tiên với đồng nghiệp người Trung.',
          words: [
            { h: '你好', p: 'nǐ hǎo', v: 'xin chào', ex: { h: '你好！我是明。', p: 'Nǐ hǎo! Wǒ shì Míng.', v: 'Xin chào! Tôi là Minh.' } },
            { h: '你', p: 'nǐ', v: 'bạn, anh, chị' },
            { h: '我', p: 'wǒ', v: 'tôi' },
            { h: '好', p: 'hǎo', v: 'tốt, khỏe' },
            { h: '很', p: 'hěn', v: 'rất' },
            { h: '谢谢', p: 'xièxie', v: 'cảm ơn' },
            { h: '不客气', p: 'bú kèqi', v: 'không có gì' },
            { h: '再见', p: 'zàijiàn', v: 'tạm biệt' },
            { h: '对不起', p: 'duìbuqǐ', v: 'xin lỗi' },
            { h: '没关系', p: 'méi guānxi', v: 'không sao' }
          ],
          sentences: [
            { h: ['我', '很', '好'], p: 'Wǒ hěn hǎo.', v: 'Tôi rất khỏe.' },
            { h: ['谢谢', '你'], p: 'Xièxie nǐ.', v: 'Cảm ơn bạn.' },
            { h: ['你', '好', '吗'], p: 'Nǐ hǎo ma?', v: 'Bạn khỏe không?' }
          ]
        },
        {
          id: 'h1l2', title: 'Giới thiệu bản thân',
          intro: 'Hỏi tên, nói mình là người nước nào.',
          words: [
            { h: '叫', p: 'jiào', v: 'gọi, tên là' },
            { h: '什么', p: 'shénme', v: 'cái gì' },
            { h: '名字', p: 'míngzi', v: 'tên' },
            { h: '是', p: 'shì', v: 'là' },
            { h: '人', p: 'rén', v: 'người' },
            { h: '中国', p: 'Zhōngguó', v: 'Trung Quốc' },
            { h: '越南', p: 'Yuènán', v: 'Việt Nam' },
            { h: '哪', p: 'nǎ', v: 'nào' },
            { h: '国', p: 'guó', v: 'nước, quốc gia' },
            { h: '呢', p: 'ne', v: 'còn … thì sao?' }
          ],
          sentences: [
            { h: ['你', '叫', '什么', '名字'], p: 'Nǐ jiào shénme míngzi?', v: 'Bạn tên là gì?' },
            { h: ['我', '是', '越南', '人'], p: 'Wǒ shì Yuènán rén.', v: 'Tôi là người Việt Nam.' },
            { h: ['你', '是', '哪', '国', '人'], p: 'Nǐ shì nǎ guó rén?', v: 'Bạn là người nước nào?' }
          ]
        },
        {
          id: 'h1l3', title: 'Số đếm 1–10',
          intro: 'Số đếm dùng hằng ngày: giá tiền, số lượng hàng, số điện thoại.',
          words: [
            { h: '一', p: 'yī', v: 'một' },
            { h: '二', p: 'èr', v: 'hai' },
            { h: '三', p: 'sān', v: 'ba' },
            { h: '四', p: 'sì', v: 'bốn' },
            { h: '五', p: 'wǔ', v: 'năm' },
            { h: '六', p: 'liù', v: 'sáu' },
            { h: '七', p: 'qī', v: 'bảy' },
            { h: '八', p: 'bā', v: 'tám' },
            { h: '九', p: 'jiǔ', v: 'chín' },
            { h: '十', p: 'shí', v: 'mười' }
          ],
          sentences: [
            { h: ['三', '十', '五'], p: 'sānshíwǔ', v: 'ba mươi lăm (35)' },
            { h: ['九', '十', '九'], p: 'jiǔshíjiǔ', v: 'chín mươi chín (99)' }
          ]
        },
        {
          id: 'h1l4', title: 'Gia đình',
          intro: 'Nói về gia đình mình: bố mẹ, con cái, nhà có mấy người.',
          words: [
            { h: '爸爸', p: 'bàba', v: 'bố' },
            { h: '妈妈', p: 'māma', v: 'mẹ' },
            { h: '儿子', p: 'érzi', v: 'con trai' },
            { h: '女儿', p: 'nǚ\'ér', v: 'con gái' },
            { h: '他', p: 'tā', v: 'anh ấy, ông ấy' },
            { h: '她', p: 'tā', v: 'cô ấy, bà ấy' },
            { h: '我们', p: 'wǒmen', v: 'chúng tôi' },
            { h: '谁', p: 'shéi', v: 'ai' },
            { h: '家', p: 'jiā', v: 'nhà, gia đình' },
            { h: '有', p: 'yǒu', v: 'có' },
            { h: '没有', p: 'méiyǒu', v: 'không có' },
            { h: '个', p: 'gè', v: 'cái, người (lượng từ)' }
          ],
          sentences: [
            { h: ['我', '家', '有', '四', '个', '人'], p: 'Wǒ jiā yǒu sì gè rén.', v: 'Nhà tôi có bốn người.' },
            { h: ['她', '是', '谁'], p: 'Tā shì shéi?', v: 'Cô ấy là ai?' },
            { h: ['我', '有', '一', '个', '儿子'], p: 'Wǒ yǒu yí gè érzi.', v: 'Tôi có một con trai.' }
          ]
        }
      ]
    },
    {
      id: 'h1b',
      title: 'HSK1 · Phần 2',
      desc: 'Công việc, ngày tháng, giờ giấc',
      lessons: [
        {
          id: 'h1l5', title: 'Đồng nghiệp & nghề nghiệp',
          intro: 'Làm quen đồng nghiệp mới, nói về nghề nghiệp và nơi làm việc.',
          words: [
            { h: '工作', p: 'gōngzuò', v: 'công việc; làm việc', ex: { h: '我在中国工作。', p: 'Wǒ zài Zhōngguó gōngzuò.', v: 'Tôi làm việc ở Trung Quốc.' } },
            { h: '老师', p: 'lǎoshī', v: 'giáo viên' },
            { h: '学生', p: 'xuésheng', v: 'học sinh' },
            { h: '医生', p: 'yīshēng', v: 'bác sĩ' },
            { h: '先生', p: 'xiānsheng', v: 'ông, ngài' },
            { h: '小姐', p: 'xiǎojiě', v: 'cô (gọi phụ nữ trẻ)' },
            { h: '朋友', p: 'péngyou', v: 'bạn bè' },
            { h: '同学', p: 'tóngxué', v: 'bạn học' },
            { h: '认识', p: 'rènshi', v: 'quen biết' },
            { h: '高兴', p: 'gāoxìng', v: 'vui vẻ' },
            { h: '的', p: 'de', v: 'của (trợ từ)' },
            { h: '在', p: 'zài', v: 'ở; đang' }
          ],
          sentences: [
            { h: ['认识', '你', '很', '高兴'], p: 'Rènshi nǐ hěn gāoxìng.', v: 'Rất vui được quen bạn.' },
            { h: ['他', '是', '我', '的', '朋友'], p: 'Tā shì wǒ de péngyou.', v: 'Anh ấy là bạn của tôi.' },
            { h: ['我', '在', '中国', '工作'], p: 'Wǒ zài Zhōngguó gōngzuò.', v: 'Tôi làm việc ở Trung Quốc.' }
          ]
        },
        {
          id: 'h1l6', title: 'Ngày tháng',
          intro: 'Hỏi hôm nay ngày mấy, thứ mấy — dùng khi hẹn lịch giao hàng, họp.',
          words: [
            { h: '今天', p: 'jīntiān', v: 'hôm nay' },
            { h: '明天', p: 'míngtiān', v: 'ngày mai' },
            { h: '昨天', p: 'zuótiān', v: 'hôm qua' },
            { h: '年', p: 'nián', v: 'năm' },
            { h: '月', p: 'yuè', v: 'tháng' },
            { h: '号', p: 'hào', v: 'ngày (trong tháng)' },
            { h: '星期', p: 'xīngqī', v: 'tuần; thứ' },
            { h: '几', p: 'jǐ', v: 'mấy' }
          ],
          sentences: [
            { h: ['今天', '几', '月', '几', '号'], p: 'Jīntiān jǐ yuè jǐ hào?', v: 'Hôm nay ngày mấy tháng mấy?' },
            { h: ['明天', '星期', '六'], p: 'Míngtiān xīngqīliù.', v: 'Ngày mai thứ Bảy.' },
            { h: ['昨天', '是', '五', '号'], p: 'Zuótiān shì wǔ hào.', v: 'Hôm qua là ngày 5.' }
          ]
        },
        {
          id: 'h1l7', title: 'Giờ giấc',
          intro: 'Nói giờ làm việc, giờ họp, tuổi tác.',
          words: [
            { h: '现在', p: 'xiànzài', v: 'bây giờ' },
            { h: '点', p: 'diǎn', v: 'giờ' },
            { h: '分钟', p: 'fēnzhōng', v: 'phút' },
            { h: '上午', p: 'shàngwǔ', v: 'buổi sáng' },
            { h: '中午', p: 'zhōngwǔ', v: 'buổi trưa' },
            { h: '下午', p: 'xiàwǔ', v: 'buổi chiều' },
            { h: '时候', p: 'shíhou', v: 'lúc, khi' },
            { h: '岁', p: 'suì', v: 'tuổi' }
          ],
          sentences: [
            { h: ['现在', '几', '点'], p: 'Xiànzài jǐ diǎn?', v: 'Bây giờ mấy giờ?' },
            { h: ['我', '上午', '八', '点', '工作'], p: 'Wǒ shàngwǔ bā diǎn gōngzuò.', v: 'Tôi làm việc lúc 8 giờ sáng.' },
            { h: ['我', '三', '十', '五', '岁'], p: 'Wǒ sānshíwǔ suì.', v: 'Tôi 35 tuổi.' }
          ]
        }
      ]
    },
    {
      id: 'h1c',
      title: 'HSK1 · Phần 3',
      desc: 'Ăn uống, mua sắm, đi lại',
      lessons: [
        {
          id: 'h1l8', title: 'Ăn uống',
          intro: 'Gọi món, mời đồng nghiệp uống trà, nói món mình thích.',
          words: [
            { h: '吃', p: 'chī', v: 'ăn' },
            { h: '喝', p: 'hē', v: 'uống' },
            { h: '菜', p: 'cài', v: 'món ăn; rau' },
            { h: '米饭', p: 'mǐfàn', v: 'cơm' },
            { h: '茶', p: 'chá', v: 'trà' },
            { h: '水', p: 'shuǐ', v: 'nước' },
            { h: '水果', p: 'shuǐguǒ', v: 'hoa quả' },
            { h: '苹果', p: 'píngguǒ', v: 'táo' },
            { h: '杯子', p: 'bēizi', v: 'cái cốc' },
            { h: '饭店', p: 'fàndiàn', v: 'nhà hàng; khách sạn' },
            { h: '想', p: 'xiǎng', v: 'muốn; nghĩ' },
            { h: '喜欢', p: 'xǐhuan', v: 'thích' },
            { h: '爱', p: 'ài', v: 'yêu; rất thích' }
          ],
          sentences: [
            { h: ['我', '想', '喝', '茶'], p: 'Wǒ xiǎng hē chá.', v: 'Tôi muốn uống trà.' },
            { h: ['你', '喜欢', '吃', '什么', '菜'], p: 'Nǐ xǐhuan chī shénme cài?', v: 'Bạn thích ăn món gì?' },
            { h: ['我', '爱', '吃', '米饭'], p: 'Wǒ ài chī mǐfàn.', v: 'Tôi rất thích ăn cơm.' }
          ]
        },
        {
          id: 'h1l9', title: 'Mua sắm',
          intro: 'Hỏi giá, mặc cả, mua đồ.',
          words: [
            { h: '买', p: 'mǎi', v: 'mua' },
            { h: '东西', p: 'dōngxi', v: 'đồ vật' },
            { h: '钱', p: 'qián', v: 'tiền' },
            { h: '块', p: 'kuài', v: 'đồng (tệ)' },
            { h: '多少', p: 'duōshao', v: 'bao nhiêu' },
            { h: '商店', p: 'shāngdiàn', v: 'cửa hàng' },
            { h: '衣服', p: 'yīfu', v: 'quần áo' },
            { h: '漂亮', p: 'piàoliang', v: 'đẹp' },
            { h: '太', p: 'tài', v: 'quá' },
            { h: '了', p: 'le', v: 'rồi (trợ từ)' },
            { h: '这', p: 'zhè', v: 'này, đây' },
            { h: '那', p: 'nà', v: 'kia, đó' },
            { h: '多', p: 'duō', v: 'nhiều' },
            { h: '少', p: 'shǎo', v: 'ít' }
          ],
          sentences: [
            { h: ['这', '个', '多少', '钱'], p: 'Zhège duōshao qián?', v: 'Cái này bao nhiêu tiền?' },
            { h: ['衣服', '太', '漂亮', '了'], p: 'Yīfu tài piàoliang le!', v: 'Quần áo đẹp quá!' },
            { h: ['我', '想', '买', '东西'], p: 'Wǒ xiǎng mǎi dōngxi.', v: 'Tôi muốn mua đồ.' }
          ]
        },
        {
          id: 'h1l10', title: 'Đi lại & nơi chốn',
          intro: 'Hỏi đường, đi taxi, nói nơi mình sống.',
          words: [
            { h: '去', p: 'qù', v: 'đi' },
            { h: '来', p: 'lái', v: 'đến' },
            { h: '回', p: 'huí', v: 'về' },
            { h: '哪儿', p: 'nǎr', v: 'ở đâu' },
            { h: '北京', p: 'Běijīng', v: 'Bắc Kinh' },
            { h: '学校', p: 'xuéxiào', v: 'trường học' },
            { h: '医院', p: 'yīyuàn', v: 'bệnh viện' },
            { h: '出租车', p: 'chūzūchē', v: 'taxi' },
            { h: '飞机', p: 'fēijī', v: 'máy bay' },
            { h: '坐', p: 'zuò', v: 'ngồi; đi (xe)' },
            { h: '住', p: 'zhù', v: 'sống, ở' },
            { h: '开', p: 'kāi', v: 'lái (xe); mở' }
          ],
          sentences: [
            { h: ['你', '去', '哪儿'], p: 'Nǐ qù nǎr?', v: 'Bạn đi đâu?' },
            { h: ['我', '坐', '出租车', '去', '医院'], p: 'Wǒ zuò chūzūchē qù yīyuàn.', v: 'Tôi đi taxi đến bệnh viện.' },
            { h: ['他', '住', '在', '北京'], p: 'Tā zhù zài Běijīng.', v: 'Anh ấy sống ở Bắc Kinh.' }
          ]
        }
      ]
    },
    {
      id: 'h1d',
      title: 'HSK1 · Phần 4',
      desc: 'Văn phòng, học tập, cuộc sống',
      lessons: [
        {
          id: 'h1l11', title: 'Văn phòng & vị trí',
          intro: 'Đồ vật trong văn phòng và cách nói vị trí: trên, dưới, trong, trước, sau.',
          words: [
            { h: '桌子', p: 'zhuōzi', v: 'cái bàn' },
            { h: '椅子', p: 'yǐzi', v: 'cái ghế' },
            { h: '电脑', p: 'diànnǎo', v: 'máy tính' },
            { h: '电视', p: 'diànshì', v: 'tivi' },
            { h: '上', p: 'shàng', v: 'trên' },
            { h: '下', p: 'xià', v: 'dưới' },
            { h: '里', p: 'lǐ', v: 'trong' },
            { h: '前面', p: 'qiánmian', v: 'phía trước' },
            { h: '后面', p: 'hòumian', v: 'phía sau' },
            { h: '猫', p: 'māo', v: 'con mèo' },
            { h: '狗', p: 'gǒu', v: 'con chó' }
          ],
          sentences: [
            { h: ['电脑', '在', '桌子', '上'], p: 'Diànnǎo zài zhuōzi shang.', v: 'Máy tính ở trên bàn.' },
            { h: ['椅子', '在', '桌子', '后面'], p: 'Yǐzi zài zhuōzi hòumian.', v: 'Ghế ở sau bàn.' },
            { h: ['杯子', '里', '有', '水'], p: 'Bēizi li yǒu shuǐ.', v: 'Trong cốc có nước.' }
          ]
        },
        {
          id: 'h1l12', title: 'Học tập',
          intro: 'Nói về việc học tiếng Trung: nghe, nói, đọc, viết.',
          words: [
            { h: '学习', p: 'xuéxí', v: 'học tập' },
            { h: '汉语', p: 'Hànyǔ', v: 'tiếng Trung' },
            { h: '字', p: 'zì', v: 'chữ' },
            { h: '写', p: 'xiě', v: 'viết' },
            { h: '读', p: 'dú', v: 'đọc' },
            { h: '说', p: 'shuō', v: 'nói' },
            { h: '听', p: 'tīng', v: 'nghe' },
            { h: '看', p: 'kàn', v: 'xem, nhìn' },
            { h: '看见', p: 'kànjiàn', v: 'nhìn thấy' },
            { h: '书', p: 'shū', v: 'sách' },
            { h: '本', p: 'běn', v: 'quyển (lượng từ)' },
            { h: '会', p: 'huì', v: 'biết (làm gì)' },
            { h: '能', p: 'néng', v: 'có thể' },
            { h: '请', p: 'qǐng', v: 'mời; xin vui lòng' }
          ],
          sentences: [
            { h: ['我', '会', '说', '汉语'], p: 'Wǒ huì shuō Hànyǔ.', v: 'Tôi biết nói tiếng Trung.' },
            { h: ['请', '写', '你', '的', '名字'], p: 'Qǐng xiě nǐ de míngzi.', v: 'Vui lòng viết tên của bạn.' },
            { h: ['我', '在', '学习', '汉语'], p: 'Wǒ zài xuéxí Hànyǔ.', v: 'Tôi đang học tiếng Trung.' }
          ]
        },
        {
          id: 'h1l13', title: 'Thời tiết & cuộc sống',
          intro: 'Hỏi thời tiết, gọi điện thoại, rủ bạn đi xem phim.',
          words: [
            { h: '天气', p: 'tiānqì', v: 'thời tiết' },
            { h: '冷', p: 'lěng', v: 'lạnh' },
            { h: '热', p: 'rè', v: 'nóng' },
            { h: '下雨', p: 'xiàyǔ', v: 'mưa' },
            { h: '怎么', p: 'zěnme', v: 'thế nào, sao' },
            { h: '怎么样', p: 'zěnmeyàng', v: 'như thế nào' },
            { h: '睡觉', p: 'shuìjiào', v: 'đi ngủ' },
            { h: '做', p: 'zuò', v: 'làm' },
            { h: '打电话', p: 'dǎ diànhuà', v: 'gọi điện thoại' },
            { h: '喂', p: 'wéi', v: 'alô' },
            { h: '电影', p: 'diànyǐng', v: 'phim' },
            { h: '都', p: 'dōu', v: 'đều' },
            { h: '和', p: 'hé', v: 'và, với' },
            { h: '一点儿', p: 'yìdiǎnr', v: 'một chút' },
            { h: '些', p: 'xiē', v: 'một vài, những' }
          ],
          sentences: [
            { h: ['今天', '天气', '怎么样'], p: 'Jīntiān tiānqì zěnmeyàng?', v: 'Hôm nay thời tiết thế nào?' },
            { h: ['喂', '你', '在', '做', '什么'], p: 'Wéi, nǐ zài zuò shénme?', v: 'Alô, bạn đang làm gì đấy?' },
            { h: ['我', '和', '朋友', '看', '电影'], p: 'Wǒ hé péngyou kàn diànyǐng.', v: 'Tôi xem phim với bạn.' }
          ]
        }
      ]
    }
  ]
};
