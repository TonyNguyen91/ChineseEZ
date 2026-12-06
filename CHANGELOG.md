# Changelog — ChineseEZ

## [1.0.0] — 2026-12-06
- **Làm lại giao diện kiểu SuperChinese (tối, xanh rêu + cam):**
  - Lộ trình nền tranh núi sông (SVG riêng `img/landscape.svg`), bài là vòng tròn lớn có hình minh họa, nối bằng đường uốn lượn, nhãn "Bắt đầu/Tiếp tục" nhảy.
  - Thanh trên: huy hiệu cấp độ (PY/L1), huy chương theo XP (Đồng/Bạc/Vàng), chuỗi ngày học 🔥.
  - Thanh dưới bản đồ: mục tiêu ngày "X/15 Phút" (đếm thời gian học thật) + nút Ôn tập có số từ đến hạn.
- **Trang chi tiết bài:** các phần Từ vựng 1, Từ vựng 2, Ngữ pháp, Bài khóa, Bài kiểm tra, Luyện nói (sắp có), mỗi phần có % và ✓; bài Pinyin có Học âm & thanh điệu + Bài kiểm tra.
- **Nội dung mới:** 13 điểm ngữ pháp (công thức, giải thích, ví dụ có phát âm) và 13 bài khóa hội thoại Minh – Lý Na – quản lý Vương – người bán (`js/data/lessons-extra.js`).
- Dạng bài mới: giảng ngữ pháp, xem bài khóa (nghe từng câu / cả bài, bật tắt pinyin & dịch), "Ai đó nói gì?", "Câu này nghĩa là gì?".
- Avatar SVG cho Minh, Lý Na, Vương, người bán.
- **Thay đổi cấu trúc dữ liệu (v2):** tiến độ lưu theo từng phần của bài, thêm thời gian học theo ngày; dữ liệu cũ (v1) và file sao lưu cũ được tự chuyển đổi.

## [0.5.0] — 2026-12-06
- Tab Tôi: Xuất tiến độ ra file `chineseez-tien-do-YYYY-MM-DD.json`, Nhập tiến độ từ file (kiểm tra định dạng, hỏi xác nhận trước khi thay thế, giới hạn 5 MB).
- Nhắc sao lưu ở trang chủ và tab Tôi khi đã hơn 7 ngày chưa xuất file.
- Thông báo ngắn (toast) cho thao tác thành công / lỗi.

## [0.4.0] — 2026-12-06
- Tab Ôn tập thông minh: lặp lại ngắt quãng (SM-2 rút gọn) — câu hỏi nhanh (nhìn chữ / nghe) rồi tự đánh giá Quên / Khó / Nhớ, nút hiện số ngày đến lần ôn sau.
- Từ mới học được hẹn ôn vào ngày mai; từ làm sai trong bài được đưa vào ôn ngay.
- Trang chủ hiện "Hôm nay cần ôn: N từ"; tab Ôn tập có huy hiệu số từ đến hạn.
- Chế độ "Ôn từ hay sai" (10 từ sai nhiều nhất); thống kê Từ đã học / Đang nhớ / Thuộc lòng.

## [0.3.0] — 2026-12-06
- Bổ sung toàn bộ HSK1: 149 từ, 13 bài theo chủ đề trong 4 phần (gia đình, đồng nghiệp, ngày tháng, giờ giấc, ăn uống, mua sắm, đi lại, văn phòng, học tập, thời tiết…), mỗi bài 3 câu sắp xếp.
- Sửa lỗi: đáp án nhiễu có thể trùng chữ Hán với đáp án đúng (chữ xuất hiện ở cả bài Pinyin và HSK).

## [0.2.0] — 2026-12-06
- Dựng khung app: thanh tab dưới (Học, Ôn tập, Luyện nói, Sổ từ, Tôi), giao diện tối ưu điện thoại.
- Tab Học: bản đồ lộ trình theo chương, mở khóa bài lần lượt, hiển thị số sao.
- Trình phát bài học: thẻ từ mới, nghe-chọn nghĩa, nghe-chọn chữ, chữ→nghĩa, nghĩa→chữ, chọn thanh điệu, ghép cặp, sắp xếp câu; câu sai hỏi lại cuối bài; màn hình kết quả.
- Nội dung: 5 bài Pinyin + 3 bài HSK1 đầu (chào hỏi, giới thiệu, số đếm).
- Phát âm bằng giọng đọc máy (zh-CN), nút đọc chậm; âm báo đúng/sai.
- Thầy Bảo Bảo (gấu trúc SVG) ở trang chủ, phản hồi bài tập, kết quả.
- Lưu tiến độ trong localStorage; tab Tôi có thống kê và nút xóa tiến độ.

## [0.1.0] — 2026-12-06
- Khởi tạo dự án: PRD v1.2, memory.md, Progress.md, CHANGELOG.md, VERSION.
