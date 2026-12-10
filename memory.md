# Memory — ChineseEZ

## Thông tin dự án
- Repo: https://github.com/TonyNguyen91/ChineseEZ (nhánh `main`)
- Mục tiêu: web app học tiếng Trung trên điện thoại (Chrome Android) theo kiểu SuperChinese, cho người Việt đi làm, học từ con số 0, mục tiêu giao tiếp công việc.
- Phiên bản hiện tại: 1.9.2
- Thư mục local của Tung: `D:\Github\ChineseEZ`

## Quyết định đã chốt
- [2026-12-06] v1.0.0 giao diện tối kiểu SuperChinese: nền xanh rêu `--map #4C7866`, điểm nhấn cam `--orange #FF9F1C`, xanh lá `--green #2ECC71` — Tung chọn theo ảnh SuperChinese.
- [2026-12-06] Mỗi bài HSK1 gồm: Từ vựng 1, Từ vựng 2, Ngữ pháp, Bài khóa, Bài kiểm tra (bắt buộc) + Luyện nói (không bắt buộc, làm ở v1.1.0). Bài Pinyin: Học âm + Kiểm tra. Bài xong khi đủ phần bắt buộc → mở bài sau.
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
- [2026-12-06] v1.1.0–1.5.0 làm trong một phiên (Luyện nói → Video/nhân vật → Sổ từ → Luyện viết → PWA). Phiên cloud không có shell trên máy Tung nên chưa commit/push — Tung cần commit từ máy nhà.
- [2026-12-06] Chấm nói: điểm = 70% khớp chữ (nhận dạng zh-CN, LCS) + 30% thanh điệu (đo cao độ, so với mẫu 4 thanh); chữ đúng nhưng thanh < 45 điểm → vàng; ≥ 60 mới qua. Có biến điệu thanh 3+3 → 2+3. Chỉ là ước lượng, không dùng dịch vụ trả phí.
- [2026-12-06] Video bài giảng sinh từ dữ liệu bài bằng `node tools/gen-videos.js` → `js/data/videos.js` (script GHI ĐÈ file; sau khi sửa tay kịch bản một bài thì đừng chạy lại).
- [2026-12-06] Luyện viết: không dùng thư viện Hanzi Writer, chỉ dùng DỮ LIỆU nét (hanzi-writer-data, Arphic Public License, trích 182 chữ trong khóa học vào `js/data/strokes.js`); phần vẽ/chấm tự viết. Nếu Tung không muốn dùng dữ liệu này: xóa `strokes.js`, `writer.js` và nút ✍️.
- [2026-12-06] PWA: `sw.js` có hằng `VERSION` — phải đổi cùng `VERSION`/`APP_VERSION` mỗi lần phát hành, và thêm file mới vào mảng `FILES`.
- [2026-12-06] Tự phát video lần đầu mở bài, lần sau chỉ xem lại ở hàng "Video bài giảng"; bài Pinyin chỉ có cảnh Mở đầu / Từ vựng / Kết.
- [2026-12-06] Erhua 儿 gộp vào âm tiết trước khi khớp pinyin–chữ (kiểm tra 327 từ/câu: chỉ 8 trường hợp erhua lệch số âm tiết).
- [2026-12-06] Chưa test micro thật (Playwright dùng mock). Rủi ro còn lại: nhận dạng + ghi âm dùng chung micro trên Chrome Android.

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
- `js/data/course-hsk2.js` — 4 chương HSK2 (h2a–h2d, bài h2l1–h2l12), `COURSE.chapters.push(...)`; nạp ngay sau course.js
- `js/data/course-hsk3.js` + `js/data/lessons-extra-hsk3.js` — 5 chương HSK3 (h3a–h3e, bài h3l1–h3l20), cùng cách nạp như HSK2
- `js/data/lessons-extra-hsk2.js` — icon/grammar/dialogue các bài HSK2, `Object.assign(LESSON_EXTRA, …)`
- `js/data/lessons-extra.js` — `LESSON_EXTRA` (icon, màu, grammar, dialogue theo id bài), `SPEAKERS`, `CourseUtil.parts(lesson)` / `flatLessons()`
- `img/landscape.svg` — nền phong cảnh lộ trình (lặp dọc)
- `js/pinyin.js` — tách dấu thanh, số thanh, đặt dấu thanh, `syllables()` tách âm tiết
- `js/store.js` — lưu tiến độ localStorage key `chineseez.v1` (data.version = 3): finishPart, addStudy/todayMinutes/streak, SRS, sao lưu, `speak` (lịch sử điểm nói), `videos` (đã xem), toggleStar, addXp
- `js/tts.js` — giọng đọc máy zh-CN / vi-VN: chấm điểm chọn giọng, tách câu Việt/Trung, `{b}`/`{ma=妈}` đọc âm mẫu, `TTS.plain()` để hiển thị, `TTS.stop()` để dừng (KHÔNG gọi speechSynthesis.cancel() trực tiếp)
- `js/data/pron.js` — `PRON` bảng phát âm (tones/initials/finals/pairs, `PRON.find(k)`); `js/pron.js` — `Pron.open({tab, keys})` màn Bảng phát âm + chọn giọng
- `js/sfx.js` — âm báo đúng/sai bằng Web Audio
- `js/characters.js` — `panda(mood)`, `avatar(id,size,mood)`, `scene()`, `setMood()`; mood: normal/talk/happy/praise/encourage/think/wow/sad
- `js/exercises.js` — `LessonPlayer.start(lesson, part, handlers)`: `buildPartSteps` theo loại phần (vocab/grammar/dialogue/test), các dạng bài tập, màn kết quả; xuất `distractors`, `shuffle`
- `js/review.js` — `Review.start(words, onExit)`: phiên ôn tập tối đa 20 từ
- `js/app.js` — `APP_VERSION`, điều hướng tab, bản đồ lộ trình (`renderLearn`), trang chi tiết bài (`renderDetail`: hàng video + 6 phần), tab Ôn tập, tab Tôi, đăng ký Service Worker + thanh "Có bản mới"
- `js/speech.js` — `Speech`: nhận dạng zh-CN + ghi âm + đo cao độ (tự tương quan), `score(h,p,rec)`, `chartSVG`; có `window.__SPEECH_MOCK` để test
- `js/speak.js` — `Speak`: phiên luyện nói (từ / câu / nhập vai), `startLesson`, tab Luyện nói (`renderTab`)
- `js/video.js` — `Video.play(lessonId)`: trình phát video hoạt hình; kịch bản ở `js/data/videos.js`
- `js/writer.js` — `Writer.open(word)`: xem nét + tập viết; dữ liệu `js/data/strokes.js` (nạp khi cần)
- `js/words.js` — `Words.render()`: tab Sổ từ + cửa sổ chi tiết từ
- `sw.js`, `manifest.webmanifest`, `img/icon-*.png` — PWA

## Lỗi đã gặp & cách sửa
- [2026-12-06] pinyin.js `syllables()`: dải ký tự regex thiếu chữ có dấu Latin-1 (à, è, ì…) làm tách sai → dùng \u00C0-\u024F; chữ hoa (Èr) phải hạ chữ thường trước khi bỏ dấu.
- [2026-12-06] Video: nút ⏭ ở cảnh cuối phải dẫn tới màn kết thúc (trước đó kẹt ở cảnh cuối).
- [2026-12-06] `img/landscape.svg` không nằm trong bản chép về cloud → khi test nhớ chép cả thư mục `img/`.
- [2026-12-06] Nhãn "Bắt đầu" của bài đầu chương đè lên tiêu đề chương → node đầu cách đỉnh `TOP_Y = 100px`.
- [2026-12-06] Đáp án nhiễu trùng chữ Hán khác nghĩa ghi (vd 四 ở py5 và h1l3) → hàm `distractors` loại cả từ trùng `h`.
- [2026-12-06] Push tag từ phiên cloud bị proxy git trả 403 — tag chỉ có ở máy cloud; push code bình thường. Tung tự push tag từ máy nhà hoặc tạo release trên GitHub.
- [2026-12-06] scrollIntoView ở trang chủ làm mất phần đầu — chỉ cuộn khi bài tiếp theo nằm ngoài màn hình.
- [2026-12-10] v1.9.2: vuốt xuống trên Chrome Android kích hoạt pull-to-refresh → tải lại app. Sửa bằng `overscroll-behavior-y: none` trên html/body + `contain` trên #screen, .lesson-body, .modal-card. Vùng cuộn mới cũng phải thêm `contain`.

## Không làm
- Không dùng nội dung/nhân vật/âm thanh/logo của SuperChinese.
- Không dùng dịch vụ trả phí (chấm phát âm, TTS, AI) trong MVP.
- Không tài khoản/đăng nhập, không bảng xếp hạng, không push notification trong MVP.

- [2026-12-06] v1.6.0: chế độ nhà phát triển (7 lần chạm dòng Phiên bản hoặc ?dev=1) mở khóa hết bài để thử nghiệm; cờ lưu riêng key `chineseez.dev`, không nằm trong tiến độ.
- [2026-12-06] v1.7.0: HSK2 = 151 từ mới (bộ HSK 2.0, bỏ từ đã có ở HSK1), 12 bài/4 chương theo chủ đề công việc; dữ liệu nét strokes.js sinh lại từ gói npm hanzi-writer-data cho mọi chữ trong course (354 chữ). Thêm bài mới: thêm dữ liệu + chạy `node tools/gen-videos.js` + sinh lại strokes.
- [2026-12-09] v1.8.0: HSK3 = 290 từ mới (đối chiếu đủ danh sách HSK3 2.0, từ đã có ở HSK1–2 hoặc chương Pinyin thì bỏ: 宾馆 欢迎 过 还 回 回答 口 马 米 长), 20 bài/5 chương; bài khóa thiên về công việc nhà máy.
- [2026-12-10] v1.9.0: Tung thấy giọng đọc lúc học "rất lạ" → nguyên nhân: giọng Việt đánh vần ký hiệu pinyin (b, p…) và đọc chữ Hán lẫn trong lời giảng. Quy ước: trong lời giảng tiếng Việt (intro, sayTitle, mẹo PRON) viết ký hiệu pinyin dạng `{b}`; chữ Hán tự tách sang giọng Trung. Bài Pinyin có `sounds` (+ cảnh "Phát âm" trong video) và `sayTitle`.
- [2026-12-10] v1.9.1: Chrome Android trên máy Tung KHÔNG liệt kê giọng vi-VN trong getVoices() dù máy vẫn đọc được tiếng Việt → không được dựa vào danh sách để bỏ qua; luôn đọc với lang vi-VN, người dùng tự chọn "Tắt — chỉ hiện chữ" trong Chọn giọng đọc (pref `viOff` trong localStorage `chineseez.voice`).
