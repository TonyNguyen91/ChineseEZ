# PRD — ChineseEZ

> Mô tả ngắn: Web app học tiếng Trung trên điện thoại, theo phong cách SuperChinese — bài học ngắn, tương tác, có luyện nói chấm điểm và ôn tập thông minh — dành cho người Việt đi làm, học từ con số 0.

---

## ① Overview

- **App name:** ChineseEZ
- **Tagline:** Học tiếng Trung mỗi ngày, dễ như chơi.
- **Problem:** Người đi làm muốn học tiếng Trung để giao tiếp công việc nhưng ít thời gian, không biết bắt đầu từ đâu; app có sẵn (SuperChinese) thu phí và không có giao diện tiếng Việt tối ưu.
- **Solution:** App học 15 phút/ngày theo lộ trình Pinyin → HSK1, mỗi bài gồm học từ/câu, bài tập tương tác, luyện nói có chấm điểm, và ôn tập lặp lại ngắt quãng. Tính năng & trải nghiệm theo SuperChinese, nhưng nội dung, hình ảnh, giao diện là của riêng ChineseEZ (không dùng tài nguyên có bản quyền của SuperChinese).
- **Platform:** Web, tối ưu cho điện thoại (Chrome Android), có thể "Thêm vào màn hình chính" như app (PWA).

---

## ② Target User

**Persona chính:**
- Tên / độ tuổi / nghề nghiệp: Tung, ~35 tuổi, kỹ sư thiết kế cơ khí tại nhà máy đồ chơi (Hải Phòng).
- Họ đang làm gì hàng ngày: Làm việc giờ hành chính, có lúc làm việc với đồng nghiệp/nhà cung cấp nói tiếng Trung.
- Nỗi đau cụ thể: Chưa biết gì tiếng Trung (từ con số 0), ít thời gian, cần học cái dùng được ngay trong công việc.
- Họ dùng tool nào hiện tại: SuperChinese (tham khảo), điện thoại Android + Chrome.

**Ngôn ngữ giao diện:** Tiếng Việt.

---

## ③ Features & User Stories

### 🟢 MUST (bắt buộc có trong MVP)

#### Feature 1: Lộ trình bài học
**Story:** Là người mới học, tôi muốn thấy một bản đồ bài học rõ ràng từ Pinyin đến HSK1, để biết hôm nay học gì và mình đang ở đâu.

**Done khi:**
- ✅ Màn hình chính hiển thị các chương (Pinyin, HSK1 theo chủ đề) và danh sách bài trong mỗi chương.
- ✅ Bài đầu tiên mở sẵn; hoàn thành bài trước thì mở khóa bài sau.
- ✅ Mỗi bài hiển thị trạng thái: khóa / đang học / đã xong (kèm số sao 0–3 theo điểm).
- ✅ Nội dung: chương Pinyin (thanh mẫu, vận mẫu, 4 thanh điệu + thanh nhẹ) + toàn bộ ~150 từ HSK1 chia thành các bài theo chủ đề (chào hỏi, số đếm, thời gian, gia đình, công việc, mua sắm…).
- ❌ Không làm HSK2 trở lên trong MVP.

#### Feature 2: Bài học tương tác
**Story:** Là người học, tôi muốn mỗi bài ngắn (~5 phút) gồm học từ mới, câu mẫu và bài tập đa dạng, để nhớ lâu mà không chán.

**Done khi:**
- ✅ Phần học: thẻ từ (chữ Hán, pinyin có dấu thanh, nghĩa tiếng Việt, câu ví dụ), bấm để nghe phát âm.
- ✅ Các dạng bài tập: nghe → chọn nghĩa; nhìn chữ → chọn pinyin/nghĩa; ghép cặp (chữ ↔ nghĩa); sắp xếp từ thành câu; chọn thanh điệu đúng (chương Pinyin).
- ✅ Thanh tiến độ trong bài, phản hồi đúng/sai ngay (màu + âm báo), hiện đáp án đúng khi sai.
- ✅ Câu sai được hỏi lại cuối bài.
- ✅ Màn hình kết quả: % đúng, số sao, số từ mới, nút học tiếp / ôn lại.
- ✅ Phát âm bằng giọng đọc có sẵn của máy (Web Speech API, `zh-CN`).
- ❌ Không có video bài giảng, không có nhân vật hoạt hình.

#### Feature 3: Luyện nói chấm điểm
**Story:** Là người học, tôi muốn đọc từ/câu vào mic và được chấm điểm, để biết mình phát âm đúng chưa.

**Done khi:**
- ✅ Dạng bài tập "Đọc to": nghe mẫu → bấm mic → đọc → app nhận dạng (SpeechRecognition `zh-CN`).
- ✅ Chấm điểm 0–100 bằng cách so chữ Hán/pinyin nhận dạng được với đáp án; hiện từ nào đúng (xanh) / sai (đỏ).
- ✅ Cho phép đọc lại, hoặc bỏ qua nếu không tiện nói.
- ✅ Nếu trình duyệt không hỗ trợ mic/nhận dạng: ẩn bài nói và báo rõ cho người dùng.
- ❌ Không chấm chi tiết từng thanh điệu theo phổ âm (chỉ dựa trên kết quả nhận dạng).

#### Feature 4: Ôn tập thông minh
**Story:** Là người học, tôi muốn app tự nhắc ôn những từ sắp quên hoặc hay sai, để không phải tự nhớ cần ôn gì.

**Done khi:**
- ✅ Mỗi từ đã học có lịch ôn theo thuật toán lặp lại ngắt quãng (SM-2 rút gọn).
- ✅ Màn hình chính hiển thị "Hôm nay cần ôn: N từ".
- ✅ Phiên ôn tập dạng flashcard + câu hỏi nhanh; tự đánh giá Quên / Khó / Nhớ.
- ✅ Từ trả lời sai trong bài học được đưa vào hàng ôn sớm.
- ❌ Không có thông báo đẩy (push notification) trong MVP.

#### Feature 5: Sao lưu tiến độ
**Story:** Là người dùng, tôi muốn xuất/nhập tiến độ ra file, để không mất dữ liệu khi đổi máy hay xóa trình duyệt.

**Done khi:**
- ✅ Tiến độ lưu tự động trong máy (localStorage).
- ✅ Màn hình Cài đặt có nút "Xuất tiến độ" (tải file .json) và "Nhập tiến độ" (chọn file).
- ✅ Nút "Xóa toàn bộ tiến độ" có hộp xác nhận.
- ❌ Không có tài khoản/đăng nhập, không đồng bộ đám mây.

---

### 🔵 SHOULD (nên có, không gấp)

#### Feature 6: Luyện viết chữ Hán
**Story:** Là người học, tôi muốn xem thứ tự nét và tập viết bằng ngón tay, để nhớ mặt chữ.

**Done khi:**
- ✅ Hoạt ảnh thứ tự nét cho từng chữ trong bài; chế độ tập viết có chấm đúng/sai nét.
- ❌ Không nhận dạng chữ viết tự do ngoài danh sách bài.
- Ghi chú: cần thư viện Hanzi Writer (MIT) — sẽ hỏi lại trước khi thêm.

#### Feature 7: Điểm XP, chuỗi ngày, mục tiêu ngày
**Story:** Là người học, tôi muốn thấy XP, chuỗi ngày học liên tiếp và mục tiêu 15 phút/ngày, để có động lực học đều.

**Done khi:**
- ✅ Cộng XP theo bài/ôn tập; đếm chuỗi ngày (streak); vòng tiến độ mục tiêu ngày.
- ❌ Không có bảng xếp hạng với người khác.

#### Feature 8: Sổ từ vựng & tra cứu
**Story:** Là người học, tôi muốn xem lại tất cả từ đã học, tìm kiếm và đánh dấu từ khó, để tra nhanh khi cần trong công việc.

**Done khi:**
- ✅ Danh sách từ đã học, tìm theo chữ Hán / pinyin (không dấu cũng được) / nghĩa tiếng Việt; đánh dấu ⭐.
- ❌ Không tra từ ngoài dữ liệu của app.

---

### 🟠 NICE TO HAVE (sau này thêm)

- [ ] Chủ đề giao tiếp công việc / nhà máy — từ vựng & hội thoại: khuôn mẫu, bản vẽ, kiểm hàng, báo giá, họp…
- [ ] HSK2, HSK3 — mở rộng lộ trình.
- [ ] Hội thoại tình huống — nghe đoạn hội thoại ngắn và chọn câu trả lời.
- [ ] Thầy giáo AI hội thoại — cần API AI trả phí, có internet.
- [ ] Chế độ tối (dark mode).
- [ ] File âm thanh MP3 thu sẵn thay cho giọng đọc của máy.

---

## ④ Tech Stack

| Layer | Tech | Lý do chọn |
|---|---|---|
| Frontend | HTML + CSS + JavaScript thuần (không build) | Mở là chạy, dễ sửa, đúng quy tắc chung |
| Backend | Không có | App cá nhân, không cần máy chủ |
| Database | localStorage + file JSON xuất/nhập | Đơn giản, offline, không cần tài khoản |
| Dữ liệu bài học | File JS/JSON tĩnh trong repo (`data/`) | Dễ bổ sung bài mới |
| Auth | Không có | Một người dùng |
| Hosting | GitHub Pages + Service Worker (PWA) | Miễn phí, HTTPS (cần cho mic), dùng offline, cài như app |

---

## ⑤ Integration Points

### Web Speech API — Đọc phát âm (SpeechSynthesis)
1. Khi tải app, lấy danh sách giọng, ưu tiên giọng `zh-CN`.
2. Bấm nút loa → đọc chữ Hán với tốc độ thường; có nút đọc chậm (rate 0.6).
3. Nếu máy không có giọng tiếng Trung → hiện hướng dẫn cài "Google Text-to-Speech" gói tiếng Trung.
❌ Không xử lý: chất lượng giọng khác nhau giữa các máy.

### Web Speech API — Nhận dạng giọng nói (SpeechRecognition)
1. Bấm mic → xin quyền micro (lần đầu) → nghe với `lang = zh-CN`.
2. Nhận kết quả văn bản → so với đáp án (chữ Hán + chuyển pinyin) → tính điểm.
3. Hết thời gian/không nghe thấy → báo "Không nghe rõ, thử lại".
❌ Không xử lý: nhận dạng offline (Chrome Android cần internet cho nhận dạng); iPhone/Firefox không đảm bảo.

---

## ⑥ Non-Functional Requirements

- **Performance:** Mở app < 2 giây trên Android tầm trung; chuyển màn hình tức thì.
- **Security:** Chỉ HTTPS (GitHub Pages); không thu thập dữ liệu cá nhân; không có API key trong code.
- **Responsive:** Ưu tiên điện thoại (360–430px chiều ngang), dùng được trên máy tính (khung giữa màn hình).
- **Concurrency:** Không áp dụng (một người dùng, chạy trên máy).
- **Uptime:** Theo GitHub Pages; app vẫn chạy offline nhờ Service Worker (trừ nhận dạng giọng nói).
- **Trình duyệt mục tiêu:** Chrome Android bản mới nhất.

---

## ⑦ Edge Cases & Error States

| Tình huống | Hành vi mong muốn |
|---|---|
| Người dùng chọn sai đáp án | Báo đỏ, hiện đáp án đúng, đưa câu đó vào cuối bài và vào hàng ôn tập |
| Mất mạng giữa chừng | Bài học, phát âm vẫn chạy (nếu giọng đã cài); bài nói báo "Cần internet để chấm phát âm" và cho bỏ qua |
| Từ chối quyền micro | Hiện hướng dẫn bật lại quyền; tạm ẩn bài nói |
| Máy không có giọng đọc tiếng Trung | Banner hướng dẫn cài giọng đọc; vẫn hiển thị pinyin |
| Thoát giữa bài | Không lưu kết quả bài dở; lần sau học lại từ đầu bài |
| Nhập file tiến độ sai định dạng | Báo lỗi, không ghi đè dữ liệu hiện tại |
| localStorage đầy/bị xóa | Nhắc người dùng xuất tiến độ định kỳ (mỗi 7 ngày) |
| Có phiên bản app mới | Service Worker cập nhật, hiện thông báo "Có bản mới — tải lại" |

---

## ⑧ Success Metrics

- **Tuần 1:** Học xong chương Pinyin; dùng app ≥ 5/7 ngày, ~15 phút/ngày.
- **Tháng 1:** Hoàn thành ~50% HSK1 (~75 từ); chuỗi ngày ≥ 20; điểm luyện nói trung bình ≥ 70.
- **Tháng 3:** Hoàn thành toàn bộ HSK1 (~150 từ); nhớ ≥ 80% từ trong phiên ôn tập; chào hỏi, giới thiệu bản thân, nói số/giờ được bằng tiếng Trung.

---

## ⑨ Constraints & Assumptions

**Giới hạn:**
- Budget: 0đ (không dùng dịch vụ trả phí).
- Timeline: TBD — đề xuất MVP (Feature 1–5) trong khoảng 5–7 phiên làm việc.
- Team size: 1 người (Tung) + trợ lý AI.
- Tech constraints: Không build, không backend; thư viện ngoài chỉ thêm khi Tung đồng ý.

**Assumptions (giả định):**
- Dùng chủ yếu trên Chrome Android, có giọng đọc Google TTS tiếng Trung.
- Nội dung bài học do trợ lý AI biên soạn từ danh sách từ HSK1 chuẩn; Tung sẽ kiểm tra lại.
- Một người dùng trên một máy; đổi máy thì dùng xuất/nhập file.

---

## Changelog

| Ngày | Thay đổi | Người cập nhật |
|---|---|---|
| 2026-12-06 | v1 — draft đầu tiên | Claude + Tung |
