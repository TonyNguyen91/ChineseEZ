# Memory — ChineseEZ

## Thông tin dự án
- Repo: https://github.com/TonyNguyen91/ChineseEZ (nhánh `main`)
- Mục tiêu: web app học tiếng Trung trên điện thoại (Chrome Android) theo kiểu SuperChinese, cho người Việt đi làm, học từ con số 0, mục tiêu giao tiếp công việc.
- Phiên bản hiện tại: 1.0.0
- Thư mục local của Tung: `D:\Github\ChineseEZ`

## Quyết định đã chốt
- [2026-12-06] v1.0.0 giao diện tối kiểu SuperChinese: nền xanh rêu `--map #4C7866`, điểm nhấn cam `--orange #FF9F1C`, xanh lá `--green #2ECC71` — Tung chọn theo ảnh SuperChinese.
- [2026-12-06] Mỗi bài HSK1 gồm: Từ vựng 1, Từ vựng 2, Ngữ pháp, Bài khóa, Bài kiểm tra (bắt buộc) + Luyện nói (không bắt buộc, chờ Feature 3). Bài Pinyin: Học âm + Kiểm tra. Bài xong khi đủ phần bắt buộc → mở bài sau.
- [2026-12-06] Store v2: `lessons[id] = { parts: {partId: {pct,count,last}}, done, stars, best }`, `daily[YYYY-MM-DD] = giây học`; tự migrate từ v1.
- [2026-12-06] Chuỗi ngày tính ngày có ≥ 1 phút học; mục tiêu ngày 15 phút.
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
- `js/data/lessons-extra.js` — `LESSON_EXTRA` (icon, màu, grammar, dialogue theo id bài), `SPEAKERS`, `CourseUtil.parts(lesson)` / `flatLessons()`
- `img/landscape.svg` — nền phong cảnh lộ trình (lặp dọc)
- `js/pinyin.js` — tách dấu thanh, số thanh, đặt dấu thanh
- `js/store.js` — lưu tiến độ localStorage key `chineseez.v1` (data.version = 2): finishPart, addStudy/todayMinutes/streak, SRS, sao lưu
- `js/tts.js` — giọng đọc máy zh-CN / vi-VN
- `js/sfx.js` — âm báo đúng/sai bằng Web Audio
- `js/characters.js` — `panda(mood)` Thầy Bảo Bảo, `avatar(id)` Minh/Lý Na/Vương/người bán
- `js/exercises.js` — `LessonPlayer.start(lesson, part, handlers)`: `buildPartSteps` theo loại phần (vocab/grammar/dialogue/test), các dạng bài tập, màn kết quả; xuất `distractors`, `shuffle`
- `js/review.js` — `Review.start(words, onExit)`: phiên ôn tập tối đa 20 từ
- `js/app.js` — `APP_VERSION`, điều hướng tab, bản đồ lộ trình (`renderLearn`), trang chi tiết bài (`renderDetail`), tab Ôn tập, tab Tôi

## Lỗi đã gặp & cách sửa
- [2026-12-06] Nhãn "Bắt đầu" của bài đầu chương đè lên tiêu đề chương → node đầu cách đỉnh `TOP_Y = 100px`.
- [2026-12-06] Đáp án nhiễu trùng chữ Hán khác nghĩa ghi (vd 四 ở py5 và h1l3) → hàm `distractors` loại cả từ trùng `h`.
- [2026-12-06] Push tag từ phiên cloud bị proxy git trả 403 — tag chỉ có ở máy cloud; push code bình thường. Tung tự push tag từ máy nhà hoặc tạo release trên GitHub.
- [2026-12-06] scrollIntoView ở trang chủ làm mất phần đầu — chỉ cuộn khi bài tiếp theo nằm ngoài màn hình.

## Không làm
- Không dùng nội dung/nhân vật/âm thanh/logo của SuperChinese.
- Không dùng dịch vụ trả phí (chấm phát âm, TTS, AI) trong MVP.
- Không tài khoản/đăng nhập, không bảng xếp hạng, không push notification trong MVP.
