# Progress — ChineseEZ

## Phiên 2026-12-10 — v1.9.0
### ✅ Đã làm
- Sửa giọng đọc nghe lạ (tách Việt/Trung, âm mẫu pinyin chuẩn, chọn giọng tốt nhất, chọn giọng thủ công), Bảng phát âm chuẩn, cảnh "Phát âm" trong video bài Pinyin.
- Test Playwright với speechSynthesis giả lập: tách đoạn, chọn giọng, thiếu giọng Việt, video py2, Bảng phát âm 5 tab, tab Tôi — không lỗi JS.
### 🔄 Đang dở
- Không.
### 🐞 Lỗi còn tồn
- Chưa nghe thử trên điện thoại thật (headless không có giọng thật). Chất lượng phụ thuộc giọng cài trong máy.
### ➡️ Bước tiếp theo
1. Tung mở app trên điện thoại (bấm "tải lại" khi có bản mới), vào Tôi → Chọn & nghe thử giọng đọc, chọn giọng Google; xem lại video bài "Thanh mẫu b p m f".
2. Nếu giọng máy vẫn chưa đạt: cân nhắc MP3 thu sẵn cho bảng phát âm (~60 âm).
### 📝 Ghi chú cho phiên sau
- Lời giảng tiếng Việt: ký hiệu pinyin viết `{b}`, hiển thị qua `TTS.plain()`.

## Phiên 2026-12-06 21:00 — v1.5.0 (bàn giao)
### ✅ Đã làm
- v1.1.0 Luyện nói chấm điểm: nhận dạng zh-CN + ghi âm + đo thanh điệu, chấm từng chữ (xanh/vàng/đỏ), biểu đồ thanh điệu, nghe lại/so sánh, đọc to từ, nói theo câu, nhập vai hội thoại (bạn là Minh), phần Luyện nói trong bài + tab Luyện nói (điểm 7 ngày, từ yếu).
- v1.2.0 Nhân vật có biểu cảm + khẩu hình; video bài giảng hoạt hình cho 18 bài (tự phát lần đầu, xem lại ở đầu trang bài); nhân vật phản hồi bài tập, pháo giấy khi ≥ 90%.
- v1.3.0 Sổ từ vựng: tìm chữ Hán/pinyin không dấu/nghĩa Việt, ⭐, chi tiết từ.
- v1.4.0 Luyện viết chữ Hán: xem thứ tự nét, tập viết chấm từng nét (182 chữ).
- v1.5.0 PWA: manifest, service worker (offline), icon, báo "Có bản mới".
- Test tự động (Playwright, 390×844, micro giả lập): luyện nói đúng/sai, nhập vai, Sổ từ, viết đủ 9 nét, video 5 cảnh, nhập/xuất sao lưu, chuyển dữ liệu v1→v3, offline — không lỗi JS.
### 🔄 Đang dở
- Chưa commit/push: phiên này không có shell trên máy Tung. File đã ghi vào `D:\Github\ChineseEZ` (thư mục chưa phải git repo; xem ghi chú).
### 🐞 Lỗi còn tồn
- Chưa thử trên điện thoại thật: micro (nhận dạng + ghi âm dùng chung micro trên Chrome Android), giọng đọc vi-VN/zh-CN, hình dạng video/khẩu hình, độ chính xác chấm thanh điệu.
- Tag v0.1.0 → v1.5.0 chưa lên GitHub.
- Dữ liệu nét lấy từ hanzi-writer-data (Arphic Public License) — chờ Tung đồng ý.
### ➡️ Bước tiếp theo
1. Tung commit/push v1.5.0 (xem ghi chú), chờ GitHub Pages cập nhật, mở trên điện thoại thử Luyện nói + video + cài PWA.
2. Gửi góp ý: điểm chấm có quá khắt/dễ không (ngưỡng ở `js/speech.js`: TOL tone `22`, `45`, `PASS 60`), video/nhân vật, bố cục.
3. Nội dung nhóm "Giao tiếp công việc / nhà máy" (NICE TO HAVE: khuôn mẫu, bản vẽ, kiểm hàng, báo giá, họp…).
4. HSK2, chế độ sáng, MP3 thu sẵn thay giọng máy.
### 📝 Ghi chú cho phiên sau
- Test: `python3 -m http.server 8765` trong repo; script Playwright ở `/home/claude/test` (t1–t4.py, ngoài repo). Micro giả lập qua `window.__SPEECH_MOCK = { listen() → Promise<{text, alts, frames}> }`.
- Mỗi lần phát hành: đổi `VERSION`, `APP_VERSION` (js/app.js), `VERSION` trong `sw.js`, thêm file mới vào `FILES` của `sw.js`.
- Cách đưa lên GitHub từ máy nhà (thư mục `D:\Github\ChineseEZ` chưa phải repo): clone repo mới `git clone https://github.com/TonyNguyen91/ChineseEZ` vào thư mục khác, chép toàn bộ nội dung `D:\Github\ChineseEZ` (trừ thư mục `ChineseEZ` lồng bên trong, `Claude outputs`, `PRD-template.md` nếu không muốn) đè lên, rồi `git add -A`, commit theo từng mốc v1.1.0 … v1.5.0 (hoặc một commit `feat: luyện nói, video, sổ từ, luyện viết, PWA (v 1.5.0)`), `git tag v1.5.0`, `git push && git push --tags`.
- Sinh lại kịch bản video: `node tools/gen-videos.js` (ghi đè `js/data/videos.js`).

## Phiên 2026-12-06 19:40 — v1.0.0 (bàn giao)
### ✅ Đã làm
- GitHub Pages đã bật: https://tonynguyen91.github.io/ChineseEZ/
- v1.0.0: làm lại giao diện tối kiểu SuperChinese (lộ trình nền núi sông, thanh trên cấp độ/huy chương/chuỗi ngày, thanh mục tiêu 15 phút + nút Ôn tập).
- Trang chi tiết bài 6 phần; soạn 13 điểm ngữ pháp + 13 bài khóa; dạng bài ngữ pháp, bài khóa, câu hỏi hiểu hội thoại.
- Store v2 (tiến độ theo phần, thời gian học, chuỗi ngày) + tự chuyển dữ liệu v1.
- Test tự động: 18 bài × mọi phần, chuyển dữ liệu v1, ôn tập, sao lưu — không lỗi JS.
### 🔄 Đang dở
- Phần "Luyện nói" trong trang chi tiết bài và tab Luyện nói, Sổ từ: chưa làm (hiện "Sắp có").
### 🐞 Lỗi còn tồn
- Tag v0.1.0 → v1.0.0 chưa lên GitHub (proxy cloud chặn push tag).
- Chưa thử trên điện thoại thật sau khi đổi giao diện.
### ➡️ Bước tiếp theo
1. Tung thử v1.0.0 trên điện thoại, góp ý giao diện.
2. Feature 3 — Luyện nói chấm điểm (phần "Luyện nói" của mỗi bài + tab Luyện nói).
3. Feature 6 — video bài giảng hoạt hình, khẩu hình nhân vật.
4. PWA (manifest + service worker), Sổ từ vựng, luyện viết chữ Hán.
### 📝 Ghi chú cho phiên sau
- Test: `python3 -m http.server 8765` trong repo; script Playwright `run2.py` (luồng bản đồ → chi tiết → phần), `review.py`, `backup.py`, `migrate.py` ở `/home/claude/test` (ngoài repo).
- Mở phiên mới: đọc `memory.md`, `Progress.md`, `PRD.md` (PRD v1.3 đã duyệt), chạy `git status` + `git log --oneline -5`.
- Phiên trước làm từ bản clone trên cloud rồi chép file về `D:\Github\ChineseEZ` — thư mục này CHƯA phải git repo. Nên `git clone https://github.com/TonyNguyen91/ChineseEZ` lại (hoặc `git init` + `git remote add origin` + `git fetch` + `git reset --hard origin/main`) trước khi làm tiếp.
- Tag v0.1.0 … v1.0.0 chưa có trên GitHub: tạo lại từ máy nhà bằng `git tag` theo commit trong `CHANGELOG.md`, rồi `git push --tags`.
- Feature 3 (Luyện nói) cần thử trên Chrome Android thật: SpeechRecognition zh-CN cần internet; có thể vướng micro khi ghi âm + nhận dạng cùng lúc (xem PRD mục ⑤).

## Phiên 2026-12-06 19:45 — v0.5.0
### ✅ Đã làm
- v0.3.0: đủ 149 từ HSK1, 13 bài theo chủ đề (4 phần); sửa lỗi đáp án nhiễu trùng chữ.
- v0.4.0: tab Ôn tập thông minh (SM-2 rút gọn), "Hôm nay cần ôn" ở trang chủ, huy hiệu trên tab, chế độ ôn từ hay sai.
- v0.5.0: xuất/nhập tiến độ JSON ở tab Tôi, nhắc sao lưu sau 7 ngày, toast.
- Test tự động: đi hết 18 bài, một phiên ôn 12 từ, xuất/nhập file hợp lệ và sai định dạng — không lỗi JS.
### 🔄 Đang dở
- Tab Luyện nói, Sổ từ vẫn là màn "Sắp có".
### 🐞 Lỗi còn tồn
- Tag v0.1.0 → v0.5.0 chưa lên GitHub (proxy cloud chặn push tag, lỗi 403).
- Chưa thử trên điện thoại thật.
### ➡️ Bước tiếp theo
1. Bật GitHub Pages (Tung tự bật hoặc cho phép).
2. Feature 3 — Luyện nói chấm điểm: nhận dạng giọng nói, tô màu từng chữ, đo thanh điệu, ghi âm nghe lại, tab Luyện nói, lịch sử điểm.
3. Feature 6 — Nhân vật Minh, Lý Na, Vương + video bài giảng hoạt hình + nhập vai hội thoại.
4. PWA: manifest + service worker.
5. SHOULD: Sổ từ vựng, XP/chuỗi ngày/mục tiêu, luyện viết chữ Hán.
### 📝 Ghi chú cho phiên sau
- Test: `python3 -m http.server 8765` trong repo; script Playwright ở `/home/claude/test` (không nằm trong repo).

## Phiên 2026-12-06 19:20 — v0.2.0
### ✅ Đã làm
- Khung app + thanh tab 5 mục; tab Học có bản đồ lộ trình, mở khóa lần lượt, số sao.
- LessonPlayer với 8 dạng màn: thẻ từ, nghe-chọn nghĩa, nghe-chọn chữ, chữ→nghĩa, nghĩa→chữ, thanh điệu, ghép cặp, sắp câu; hỏi lại câu sai; màn kết quả.
- Nội dung: 5 bài Pinyin + 3 bài HSK1 (chào hỏi, giới thiệu, số đếm) ≈ 53 từ.
- Giọng đọc zh-CN, âm báo, Thầy Bảo Bảo SVG, lưu tiến độ localStorage.
- Đã test tự động trên Chrome khung 390×844: đi hết 7 bài, không lỗi JS.
### 🔄 Đang dở
- Tab Ôn tập, Luyện nói, Sổ từ đang là màn "Sắp có" (`js/app.js` → `TABS`).
- Store đã có sẵn trường SRS (`due`, `ease`, `interval`, `reps`) nhưng chưa dùng.
### 🐞 Lỗi còn tồn
- Tag v0.1.0, v0.2.0 chưa lên GitHub (proxy cloud chặn push tag, lỗi 403).
- Chưa thử trên điện thoại thật (giọng đọc và mic phụ thuộc máy).
### ➡️ Bước tiếp theo
1. Bật GitHub Pages để mở trên điện thoại (cần Tung đồng ý / tự bật trong Settings → Pages).
2. Bổ sung toàn bộ HSK1 (~150 từ) vào `js/data/course.js`, chia bài theo chủ đề.
3. Feature 4 — Ôn tập thông minh (SM-2) ở tab Ôn tập + số từ cần ôn ở trang chủ.
4. Feature 5 — Xuất/nhập tiến độ ở tab Tôi.
5. Feature 3 — Luyện nói chấm điểm (nhận dạng giọng nói, tô màu từng chữ, thanh điệu, ghi âm, tab Luyện nói).
6. Feature 6 — Nhân vật Minh, Lý Na, Vương + video bài giảng hoạt hình.
7. PWA: manifest + service worker (offline, cài như app).
### 📝 Ghi chú cho phiên sau
- Test tự động: chạy `python3 -m http.server` trong repo rồi dùng Playwright với Chrome khung 390×844.
- Thư mục `D:\Github\ChineseEZ` trên máy Tung chưa phải git clone — file được chép thủ công từ cloud.

## Phiên 2026-12-06 18:50 — v0.1.0
### ✅ Đã làm
- Phỏng vấn và viết PRD (v1 → v1.2), Tung đã duyệt.
- Kết nối repo GitHub, tạo file nền.
### 🔄 Đang dở
- Chưa có code app.
### 🐞 Lỗi còn tồn
- (không)
### ➡️ Bước tiếp theo
1. Dựng khung app (index.html, style.css, app.js), lộ trình bài học, bài học tương tác đầu tiên.
### 📝 Ghi chú cho phiên sau
- Thư mục `D:\Github\ChineseEZ` trên máy Tung chưa phải git clone — nên clone lại từ GitHub.
