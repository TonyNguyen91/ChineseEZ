# Memory — ChineseEZ

## Thông tin dự án
- Repo: https://github.com/TonyNguyen91/ChineseEZ (nhánh `main`)
- Mục tiêu: web app học tiếng Trung trên điện thoại (Chrome Android) theo kiểu SuperChinese, cho người Việt đi làm, học từ con số 0, mục tiêu giao tiếp công việc.
- Phiên bản hiện tại: 0.4.0
- Thư mục local của Tung: `D:\Github\ChineseEZ`

## Quyết định đã chốt
- [2026-12-06] SRS: Quên → 10 phút; Khó → interval×1.2; Nhớ → 2 ngày, 4 ngày, rồi interval×ease; từ mới hẹn ôn ngày mai; "Thuộc lòng" khi interval ≥ 21 ngày.
- [2026-12-06] PRD v1.2 đã duyệt — MUST: lộ trình Pinyin→HSK1 (~150 từ), bài học tương tác, luyện nói chấm điểm kiểu SuperChinese, ôn tập SRS, sao lưu xuất/nhập, nhân vật hoạt hình + video bài giảng dựng trong app.
- [2026-12-06] HTML/CSS/JS thuần, không build, không backend — đúng quy tắc chung.
- [2026-12-06] Lưu tiến độ bằng localStorage + xuất/nhập file JSON — không cần tài khoản.
- [2026-12-06] Hosting GitHub Pages + PWA — cần HTTPS cho mic, cài như app.
- [2026-12-06] Phát âm bằng giọng đọc máy (SpeechSynthesis zh-CN) — miễn phí.
- [2026-12-06] Nhân vật riêng vẽ SVG: Thầy Bảo Bảo (gấu trúc), Minh (kỹ sư Việt), Lý Na (đồng nghiệp Trung), Vương (quản lý) — không dùng tài nguyên có bản quyền của SuperChinese.
- [2026-12-06] Video bài giảng dựng trong trình duyệt (SVG + CSS/JS + TTS + phụ đề), không dùng MP4.

## Quy ước & sở thích
- Giao diện tiếng Việt; trả lời Tung bằng tiếng Việt.
- Thiết bị mục tiêu: Chrome Android, khung 360–430px.
- Mục tiêu học 15 phút/ngày.
- Commit message tiếng Việt, dạng `<loại>: <mô tả> (v x.y.z)`.

## Cấu trúc file
- `PRD.md` — xương sống tính năng
- `memory.md`, `Progress.md`, `CHANGELOG.md`, `VERSION`
- `index.html` — khung app + thanh tab; nạp script theo thứ tự (data → tiện ích → app)
- `css/style.css` — toàn bộ giao diện (biến màu ở `:root`, màu thanh điệu --t1..--t5)
- `js/data/course.js` — dữ liệu khóa học `window.COURSE` (chapters → lessons → words/sentences)
- `js/pinyin.js` — tách dấu thanh, số thanh, đặt dấu thanh
- `js/store.js` — lưu tiến độ localStorage key `chineseez.v1` (lessons, words + trường SRS, xp)
- `js/tts.js` — giọng đọc máy zh-CN / vi-VN
- `js/sfx.js` — âm báo đúng/sai bằng Web Audio
- `js/characters.js` — nhân vật SVG (hiện có Thầy Bảo Bảo)
- `js/exercises.js` — `LessonPlayer`: xây chuỗi bước, các dạng bài tập, màn kết quả; xuất `distractors`, `shuffle`
- `js/review.js` — `Review.start(words, onExit)`: phiên ôn tập tối đa 20 từ
- `js/app.js` — `APP_VERSION`, điều hướng tab, trang chủ lộ trình, tab Tôi

## Lỗi đã gặp & cách sửa
- [2026-12-06] Đáp án nhiễu trùng chữ Hán khác nghĩa ghi (vd 四 ở py5 và h1l3) → hàm `distractors` loại cả từ trùng `h`.
- [2026-12-06] Push tag từ phiên cloud bị proxy git trả 403 — tag chỉ có ở máy cloud; push code bình thường. Tung tự push tag từ máy nhà hoặc tạo release trên GitHub.
- [2026-12-06] scrollIntoView ở trang chủ làm mất phần đầu — chỉ cuộn khi bài tiếp theo nằm ngoài màn hình.

## Không làm
- Không dùng nội dung/nhân vật/âm thanh/logo của SuperChinese.
- Không dùng dịch vụ trả phí (chấm phát âm, TTS, AI) trong MVP.
- Không tài khoản/đăng nhập, không bảng xếp hạng, không push notification trong MVP.
