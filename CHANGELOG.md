# Changelog — ChineseEZ

## [1.9.2] — 2026-12-10
- **Sửa lỗi:** trên Chrome Android, vuốt xuống ở đầu màn hình làm hiện vòng tải lại và tải lại cả app (mất bài đang làm dở). Đã chặn pull-to-refresh bằng `overscroll-behavior-y` cho trang, vùng cuộn chính, thân bài học và hộp thoại.

## [1.9.1] — 2026-12-10
- **Sửa lỗi:** bản 1.9.0 bỏ qua toàn bộ lời giảng tiếng Việt khi Chrome không liệt kê giọng tiếng Việt (xảy ra trên Chrome Android dù máy vẫn đọc được). Giờ app luôn nhờ máy đọc tiếng Việt bằng giọng mặc định, không còn báo "máy không có giọng".
- Chọn giọng đọc: ô giọng tiếng Việt có thêm "Giọng mặc định của máy" và "Tắt — chỉ hiện chữ lời giảng" (cho máy đọc tiếng Việt bằng giọng nước ngoài).

## [1.9.0] — 2026-12-10
- **Sửa giọng đọc nghe lạ:** lời giảng tiếng Việt có lẫn chữ Hán (vd “Câu với 是”) giờ tự tách, chữ Hán đọc bằng giọng Trung, phần còn lại bằng giọng Việt — trước đây giọng Việt đọc cả chữ Hán.
- Ký hiệu pinyin trong lời giảng (b, p, zh, ü…) không còn bị giọng Việt đánh vần như chữ cái (“bê”, “pê”); giọng Trung đọc âm mẫu chuẩn theo cách dạy của Trung Quốc: b → 玻 bō, p → 坡 pō, zh → 知 zhī…
- Chọn giọng tốt nhất: ưu tiên giọng Google/Natural đúng tiếng Phổ thông (zh-CN), loại giọng Quảng Đông (zh-HK). Máy thiếu giọng tiếng Việt thì không đọc lời giảng bằng giọng nước ngoài nữa, chỉ hiện chữ và báo một lần cách cài.
- **Bảng phát âm chuẩn** (mới): thanh điệu (so với dấu tiếng Việt), 21 thanh mẫu, 34 vận mẫu, 9 cặp âm dễ nhầm (b–p, zh–z, u–ü…), mỗi âm có chữ mẫu để nghe và mẹo phát âm cho người Việt. Mở ở tab Tôi hoặc trong trang bài Pinyin.
- **Chọn giọng đọc:** tab Tôi → “Chọn & nghe thử giọng đọc” để đổi giọng Trung/Việt, kèm hướng dẫn cài giọng Google trên Android.
- Video 4 bài Pinyin (b p m f · d t n l · g k h j q x · zh ch sh r z c s) có thêm cảnh **Phát âm**: thầy Bảo Bảo đọc mẫu từng âm 2 lần rồi giảng mẹo.
- Sửa lỗi nhỏ: đóng video trong lúc chuyển câu không còn báo lỗi JS.
- File mới: `js/data/pron.js`, `js/pron.js`.

## [1.8.0] — 2026-12-09
- **Lộ trình HSK3:** thêm 5 chương (HSK3 · Phần 1–5), 20 bài, 290 từ mới của HSK3 (phủ đủ danh sách HSK3; từ đã học ở HSK1–2 không lặp lại), nối tiếp sau HSK2.
- Mỗi bài đủ 6 phần: Từ vựng 1–2, Ngữ pháp (20 điểm ngữ pháp HSK3: 又…又…, 一…就…, 先…然后…, 跟…一样, bổ ngữ xu hướng, 是…的, 越来越, 一边…一边…, 对…感兴趣, bổ ngữ kết quả, bổ ngữ thời lượng, 应该/必须/不用, câu chữ 把 và 被, 如果…就…, 除了…以外, cách nói giờ 刻/半/差, 越…越…), Bài khóa (nhiều tình huống công việc: họp, bàn với khách, khuôn mẫu, kiểm tra mẫu), Kiểm tra, Luyện nói.
- Video bài giảng cho 20 bài mới (tổng 50 bài). Dữ liệu nét luyện viết mở rộng từ 354 lên 618 chữ (đủ mọi chữ trong khóa học).
- Huy hiệu cấp độ hiện **L3** khi đang học HSK3.
- File mới: `js/data/course-hsk3.js`, `js/data/lessons-extra-hsk3.js`.

## [1.7.0] — 2026-12-06
- **Lộ trình HSK2:** thêm 4 chương (HSK2 · Phần 1–4), 12 bài, 151 từ mới của HSK2 (không lặp từ HSK1), nối tiếp sau HSK1 trên bản đồ. Chủ đề hướng công việc: một ngày làm việc, gia đình, sức khỏe, hỏi đường, đi công tác, màu sắc & thời tiết, gọi món, mua bán, so sánh, ở công ty, lớp học & kỳ thi, lý do & mong muốn.
- Mỗi bài đủ 6 phần như HSK1: Từ vựng 1–2 (kèm câu ví dụ), Ngữ pháp (12 điểm ngữ pháp HSK2: 正在/已经…了, 离/往, 从…到…, 比, 过, 得, 让/给, 别, 因为…所以…, 虽然…但是…), Bài khóa (hội thoại với Lý Na, quản lý Vương, nhân viên khách sạn/nhà hàng), Kiểm tra, Luyện nói.
- Video bài giảng cho 12 bài mới (sinh bằng `tools/gen-videos.js`, tổng 30 bài).
- Luyện viết: dữ liệu nét mở rộng từ 182 lên 354 chữ (đủ mọi chữ trong khóa học).
- Huy hiệu cấp độ hiện **L2** khi đang học HSK2.
- File mới: `js/data/course-hsk2.js`, `js/data/lessons-extra-hsk2.js` (đã thêm vào `index.html` và cache offline `sw.js`).

## [1.6.0] — 2026-12-06
- **Chế độ nhà phát triển:** mở khóa tất cả bài học (kể cả tab Luyện nói dùng toàn bộ bài) để thử nghiệm. Bật: bấm 7 lần vào dòng "Phiên bản" ở tab Tôi, hoặc mở link có `?dev=1` (`?dev=0` để tắt). Cờ lưu riêng (`chineseez.dev`), không bị xuất/nhập/xóa cùng tiến độ; trang Học hiện nhãn tím, tab Tôi hiện "DEV" và nút tắt.

## [1.5.0] — 2026-12-06
- **PWA:** `manifest.webmanifest`, biểu tượng app (192/512/maskable), `sw.js` lưu toàn bộ file để chạy offline; có bản mới thì hiện thanh "Có bản mới — tải lại". Tab Tôi hiện trạng thái offline và micro.

## [1.4.0] — 2026-12-06
- **Luyện viết chữ Hán (Feature 7):** hoạt ảnh thứ tự nét, tập viết bằng ngón tay, chấm từng nét (đúng nét / sai thứ tự / gợi ý sau 3 lần sai), tính sao theo số nét sai. Mở từ nút "✍️ Tập viết" ở thẻ từ trong bài và từ Sổ từ.
- Dữ liệu nét `js/data/strokes.js` (182 chữ) trích từ hanzi-writer-data (Make Me a Hanzi, Arphic Public License); nạp khi cần, **không dùng thư viện JS ngoài** — phần vẽ và chấm nét tự viết (`js/writer.js`).

## [1.3.0] — 2026-12-06
- **Sổ từ vựng (Feature 9):** tab Sổ từ — danh sách từ đã học, tìm theo chữ Hán / pinyin không dấu / nghĩa tiếng Việt (không dấu cũng được), lọc ⭐ và "Hay sai", đánh dấu ⭐, cửa sổ chi tiết từ (ví dụ, số lần sai, điểm nói, luyện viết, luyện nói).

## [1.2.0] — 2026-12-06
- **Nhân vật & video bài giảng (Feature 6):** Thầy Bảo Bảo, Minh, Lý Na, Vương, người bán có biểu cảm (bình thường, nói, vui, khen, động viên, suy nghĩ, ngạc nhiên) và khẩu hình chuyển động khi nói.
- Video bài giảng hoạt hình cho cả 18 bài (dựng bằng SVG + CSS + giọng đọc máy + phụ đề chữ Hán/pinyin/Việt); trình phát có phát/tạm dừng, tua cảnh, tốc độ 0.75×, bật/tắt phụ đề, bỏ qua; tự phát lần đầu mở bài, xem lại ở đầu trang bài. Kịch bản lưu ở `js/data/videos.js`.
- Phản hồi bài tập: nhân vật vui mừng khi đúng, động viên khi sai, khen khi đạt ≥ 90%; màn kết quả có pháo giấy khi đạt ≥ 90%; lời chào ở trang chủ nhắc số từ cần ôn.

## [1.1.0] — 2026-12-06
- **Luyện nói chấm điểm (Feature 3):** nhận dạng giọng nói zh-CN, ghi âm, đo cao độ (thanh điệu), chấm 0–100 và tô màu từng chữ (xanh / vàng / đỏ), biểu đồ thanh điệu mẫu so với giọng bạn, nghe lại giọng mình và so sánh với giọng mẫu, câu nhận xét thanh điệu.
- Đọc to từ, nói theo câu, **nhập vai hội thoại** (bạn là Minh, nghe lại cả đoạn cuối buổi); đạt ≥ 60 điểm mới qua, có nút "Bỏ qua lần này".
- Phần **Luyện nói** trong trang bài (không bắt buộc) và **tab Luyện nói**: điểm trung bình 7 ngày, danh sách từ phát âm yếu, luyện lại từ yếu.
- Báo rõ khi trình duyệt không hỗ trợ / từ chối quyền micro / mất mạng. Nếu máy không cho ghi âm và nhận dạng dùng chung micro thì tự chuyển sang chỉ nhận dạng.
- Dữ liệu v3: thêm lịch sử luyện nói và video đã xem (tự chuyển từ v1/v2, file sao lưu cũ vẫn nhập được).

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
