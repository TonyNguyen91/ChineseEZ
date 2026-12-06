/* Dữ liệu khóa học ChineseEZ
 * word: { h: chữ Hán, p: pinyin, v: nghĩa tiếng Việt, ex?: {h,p,v} câu ví dụ, say?: text đọc thay chữ }
 * sentence: { h: [các từ theo thứ tự], p: pinyin cả câu, v: nghĩa }
 * type 'pinyin' → có bài tập nhận diện thanh điệu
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
          intro: 'Tiếng Trung có 4 thanh điệu và 1 thanh nhẹ. Cùng âm "ma" nhưng khác thanh là khác nghĩa!',
          words: [
            { h: '妈', p: 'mā', v: 'mẹ' },
            { h: '麻', p: 'má', v: 'cây gai; tê' },
            { h: '马', p: 'mǎ', v: 'con ngựa' },
            { h: '骂', p: 'mà', v: 'mắng' },
            { h: '吗', p: 'ma', v: 'không? (trợ từ hỏi)' }
          ]
        },
        {
          id: 'py2', type: 'pinyin', title: 'Thanh mẫu b p m f',
          intro: 'b – p khác nhau ở hơi bật ra: p bật hơi mạnh. f giống "ph" tiếng Việt.',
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
          id: 'py3', type: 'pinyin', title: 'Thanh mẫu d t n l',
          intro: 't bật hơi mạnh hơn d. ü đọc như "uy" chu môi tròn.',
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
          id: 'py4', type: 'pinyin', title: 'g k h · j q x',
          intro: 'j q x đứng trước i, ü. q đọc gần "ch" bật hơi, x gần "x" nhẹ.',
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
          id: 'py5', type: 'pinyin', title: 'zh ch sh r · z c s',
          intro: 'zh ch sh r: uốn lưỡi. z c s: đầu lưỡi thẳng, chạm sau răng.',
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
        }
      ]
    }
  ]
};
