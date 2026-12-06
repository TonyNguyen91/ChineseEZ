# Progress — ChineseEZ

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
