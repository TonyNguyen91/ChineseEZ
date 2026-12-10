# PRD — ChineseEZ

> Mô tả ngắn: Web app học tiếng Trung trên điện thoại, theo phong cách SuperChinese — video bài giảng hoạt hình với thầy gấu trúc, bài học ngắn, tương tác, có luyện nói chấm điểm và ôn tập thông minh — dành cho người Việt đi làm, học từ con số 0.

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
- ✅ **Giao diện kiểu SuperChinese (từ v1.0.0):** nền tối xanh rêu với tranh phong cảnh núi sông (vẽ SVG riêng), các bài là vòng tròn lớn có hình minh họa, nối bằng đường uốn lượn.
- ✅ Thanh trên cùng: huy hiệu cấp độ (PY / L1 / L2 / L3), huy chương theo XP (Đồng / Bạc / Vàng), chuỗi ngày học 🔥.
- ✅ Thanh dưới bản đồ: mục tiêu ngày "X/15 phút" (đếm thời gian học thật trong bài & ôn tập) + nút Ôn tập lớn có số từ đến hạn.
- ✅ Nội dung: chương Pinyin (thanh mẫu, vận mẫu, 4 thanh điệu + thanh nhẹ) + toàn bộ ~150 từ HSK1 chia thành các bài theo chủ đề (chào hỏi, số đếm, thời gian, gia đình, công việc, mua sắm…).
- ✅ **HSK2 (từ v1.7.0):** 4 chương, 12 bài, 151 từ mới HSK2, mỗi bài đủ 6 phần như HSK1; huy hiệu cấp độ L2.
- ✅ **HSK3 (từ v1.8.0):** 5 chương, 20 bài, 290 từ mới HSK3; huy hiệu cấp độ L3.
- ❌ Chưa làm HSK4 trở lên.

#### Feature 2: Bài học tương tác
**Story:** Là người học, tôi muốn mỗi bài ngắn (~5 phút) gồm học từ mới, câu mẫu và bài tập đa dạng, để nhớ lâu mà không chán.

**Done khi:**
- ✅ **Trang chi tiết bài (kiểu SuperChinese, từ v1.0.0):** bấm vào bài mở danh sách các phần, mỗi phần có % kết quả và dấu ✓ khi xong:
  - Bài HSK1: **Từ vựng 1**, **Từ vựng 2** (chia đôi từ của bài), **Ngữ pháp** (Thầy Bảo Bảo giải thích 1 điểm ngữ pháp + công thức + ví dụ + bài tập sắp câu), **Bài khóa** (hội thoại Minh – Lý Na/Vương theo chủ đề, nghe từng câu, bật/tắt pinyin & dịch, câu hỏi hiểu bài), **Bài kiểm tra** (tổng hợp cả bài), **Luyện nói** (làm cùng Feature 3).
  - Bài Pinyin: **Học âm & thanh điệu**, **Bài kiểm tra**.
  - Bài được tính hoàn thành (mở khóa bài sau) khi xong tất cả các phần trừ Luyện nói.
- ✅ Phần học: thẻ từ (chữ Hán, pinyin có dấu thanh, nghĩa tiếng Việt, câu ví dụ), bấm để nghe phát âm.
- ✅ Các dạng bài tập: nghe → chọn nghĩa; nhìn chữ → chọn pinyin/nghĩa; ghép cặp (chữ ↔ nghĩa); sắp xếp từ thành câu; chọn thanh điệu đúng (chương Pinyin).
- ✅ Thanh tiến độ trong bài, phản hồi đúng/sai ngay (màu + âm báo), hiện đáp án đúng khi sai.
- ✅ Câu sai được hỏi lại cuối bài.
- ✅ Màn hình kết quả: % đúng, số sao, số từ mới, nút học tiếp / ôn lại.
- ✅ Phát âm bằng giọng đọc có sẵn của máy (Web Speech API, `zh-CN`), tự chọn giọng tốt nhất, người dùng chọn lại được.
- ✅ Bảng phát âm chuẩn: thanh điệu, thanh mẫu, vận mẫu, cặp âm dễ nhầm, nghe âm mẫu + mẹo cho người Việt (v1.9.0).
- ✅ Mỗi bài mở đầu bằng video bài giảng hoạt hình (xem Feature 6).

#### Feature 3: Luyện nói chấm điểm (theo kiểu SuperChinese)
**Story:** Là người học, tôi muốn đọc từ/câu/hội thoại vào mic, được chấm điểm chi tiết từng chữ và thanh điệu, nghe lại giọng mình so với giọng mẫu, để sửa phát âm như khi học với SuperChinese.

**Done khi:**
- ✅ **Đọc to trong bài học:** nghe mẫu → bấm giữ/bấm mic → đọc → app nhận dạng (SpeechRecognition `zh-CN`) và chấm.
- ✅ **Chấm điểm từng chữ:** tổng điểm 0–100 + từng chữ Hán tô màu xanh (đúng) / vàng (gần đúng, sai thanh điệu) / đỏ (sai hoặc thiếu); bấm vào chữ để xem pinyin đúng và nghe lại.
- ✅ **Phân tích thanh điệu:** đo cao độ giọng (Web Audio, pitch detection) và vẽ đường thanh điệu của người học chồng lên đường mẫu 1-2-3-4; báo "thanh 3 chưa xuống đủ thấp", "thanh 4 chưa dứt khoát"… (mức gần đúng, dùng để luyện tập).
- ✅ **Ghi âm & nghe lại:** nghe lại giọng mình ngay sau khi đọc, xen kẽ với giọng mẫu để so sánh.
- ✅ **Nói theo (shadowing) câu:** câu mẫu được đọc → người học nói lại → chấm từng câu; có tốc độ chậm.
- ✅ **Nhập vai hội thoại:** đoạn hội thoại ngắn theo chủ đề bài (2 vai A/B); app đọc vai A, người học nói vai B, chấm từng lượt, cuối cùng nghe lại cả đoạn.
- ✅ **Tab "Luyện nói" riêng** trên thanh menu dưới: chọn luyện từ / câu / hội thoại từ các bài đã học, ưu tiên những từ đọc điểm thấp.
- ✅ **Lịch sử điểm nói:** điểm trung bình theo ngày, danh sách từ phát âm yếu (điểm < 60) để luyện lại.
- ✅ Bài đọc đạt điểm ≥ 60 mới tính qua (có nút "Bỏ qua lần này" nếu không tiện nói).
- ✅ Nếu trình duyệt không hỗ trợ mic/nhận dạng: ẩn bài nói và báo rõ cho người dùng.
- ❌ Không dùng dịch vụ chấm phát âm trả phí (như SpeechSuper, Azure Pronunciation) — điểm là ước lượng từ nhận dạng giọng nói + đo cao độ, không chính xác bằng app thương mại.
- ❌ Không lưu file ghi âm lâu dài (chỉ giữ bản ghi gần nhất trong phiên để nghe lại).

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

#### Feature 6: Nhân vật hoạt hình & video bài giảng (theo kiểu SuperChinese)
**Story:** Là người học, tôi muốn có thầy giáo hoạt hình giảng bài và các nhân vật đồng nghiệp xuất hiện xuyên suốt app, để học vui, dễ nhớ như xem phim hoạt hình.

**Dàn nhân vật (thiết kế riêng của ChineseEZ, vẽ SVG — không dùng nhân vật của SuperChinese):**
- **Thầy Bảo Bảo (宝宝老师)** — gấu trúc, thầy giáo dẫn bài, giảng bằng tiếng Việt, đọc mẫu tiếng Trung.
- **Minh** — kỹ sư người Việt mới vào công ty, đang học tiếng Trung (vai người học).
- **Lý Na (李娜)** — đồng nghiệp người Trung, thân thiện, hay hội thoại với Minh.
- **Vương (王经理)** — quản lý người Trung, xuất hiện trong hội thoại công việc.
- Mỗi nhân vật có các biểu cảm: bình thường, nói (khẩu hình), vui, khen, động viên, suy nghĩ, ngạc nhiên.

**Done khi:**
- ✅ **Video bài giảng hoạt hình** đầu mỗi bài (1–2 phút): Thầy Bảo Bảo giới thiệu từ mới, câu mẫu, điểm ngữ pháp; Minh & Lý Na diễn tình huống. Tạo bằng SVG + hoạt ảnh CSS/JS + giọng đọc máy (vi-VN cho lời giảng, zh-CN cho tiếng Trung) + phụ đề song ngữ (chữ Hán, pinyin, tiếng Việt).
- ✅ Trình phát video: phát/tạm dừng, tua lại từng cảnh, tốc độ 0.75×/1×, bật/tắt phụ đề, bỏ qua video; xem lại được từ trang bài học.
- ✅ Khẩu hình nhân vật chuyển động khớp tương đối với giọng đọc.
- ✅ **Nhập vai hội thoại** (Feature 3): nhân vật nói vai A có khẩu hình, Minh là vai người học.
- ✅ **Phản hồi bài tập:** nhân vật vui mừng khi đúng, động viên khi sai, khen khi đạt 3 sao.
- ✅ **Màn hình chính & kết quả:** Thầy Bảo Bảo chào theo buổi, nhắc số từ cần ôn; màn hình kết quả có nhân vật ăn mừng.
- ✅ Kịch bản video lưu dạng dữ liệu (cảnh, nhân vật, lời thoại, hành động) trong `data/`, để thêm bài mới không phải viết code.
- ❌ Không có video quay người thật, không dùng file MP4 (toàn bộ dựng trong trình duyệt, chạy offline).
- ❌ Không dùng nhân vật, hình ảnh, âm thanh của SuperChinese hay bên thứ ba có bản quyền.

---

### 🔵 SHOULD (nên có, không gấp)

#### Feature 7: Luyện viết chữ Hán
**Story:** Là người học, tôi muốn xem thứ tự nét và tập viết bằng ngón tay, để nhớ mặt chữ.

**Done khi:**
- ✅ Hoạt ảnh thứ tự nét cho từng chữ trong bài; chế độ tập viết có chấm đúng/sai nét.
- ❌ Không nhận dạng chữ viết tự do ngoài danh sách bài.
- Ghi chú: v1.4.0 không dùng thư viện Hanzi Writer — chỉ dùng dữ liệu nét (hanzi-writer-data / Make Me a Hanzi, Arphic Public License) và code tự viết; chờ Tung xác nhận đồng ý dùng dữ liệu này.

#### Feature 8: Điểm XP, chuỗi ngày, mục tiêu ngày
**Story:** Là người học, tôi muốn thấy XP, chuỗi ngày học liên tiếp và mục tiêu 15 phút/ngày, để có động lực học đều.

**Done khi:**
- ✅ Cộng XP theo bài/ôn tập; đếm chuỗi ngày (streak); vòng tiến độ mục tiêu ngày.
- ❌ Không có bảng xếp hạng với người khác.

#### Feature 9: Sổ từ vựng & tra cứu
**Story:** Là người học, tôi muốn xem lại tất cả từ đã học, tìm kiếm và đánh dấu từ khó, để tra nhanh khi cần trong công việc.

**Done khi:**
- ✅ Danh sách từ đã học, tìm theo chữ Hán / pinyin (không dấu cũng được) / nghĩa tiếng Việt; đánh dấu ⭐.
- ❌ Không tra từ ngoài dữ liệu của app.

---

### 🟠 NICE TO HAVE (sau này thêm)

- [ ] Chủ đề giao tiếp công việc / nhà máy — từ vựng & hội thoại: khuôn mẫu, bản vẽ, kiểm hàng, báo giá, họp…
- [x] HSK2 — đã làm ở v1.7.0.
- [x] HSK3 — đã làm ở v1.8.0.
- [ ] HSK4 — mở rộng lộ trình.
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
| Nhân vật & video | SVG + CSS animation + JS điều khiển cảnh, đồng bộ với SpeechSynthesis | Không cần file video, nhẹ, offline |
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

### Web Audio API + MediaRecorder — Ghi âm & đo thanh điệu
1. Cùng lúc nhận dạng, mở luồng micro (getUserMedia) để ghi âm (MediaRecorder) và đo cao độ theo thời gian (autocorrelation).
2. Chuẩn hóa đường cao độ theo giọng người dùng, chia theo số âm tiết, so dạng đường với mẫu thanh điệu 1-2-3-4 → điểm thanh điệu từng chữ.
3. Phát lại bản ghi để người học so sánh với giọng mẫu.
⚠️ Rủi ro: trên một số máy Android, nhận dạng giọng nói và ghi âm không dùng chung micro được. Phương án dự phòng: ghi âm + đo cao độ trước, rồi mới nhận dạng; hoặc tắt phần ghi âm trên máy đó và báo cho người dùng.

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
- Timeline: TBD — đề xuất MVP (Feature 1–6) trong khoảng 10–12 phiên làm việc (Feature 3 luyện nói ~2–3 phiên, Feature 6 nhân vật & video ~3 phiên).
- Team size: 1 người (Tung) + trợ lý AI.
- Tech constraints: Không build, không backend; thư viện ngoài chỉ thêm khi Tung đồng ý. Nhân vật vẽ bằng SVG, hoạt hình bằng CSS/JS.

**Assumptions (giả định):**
- Dùng chủ yếu trên Chrome Android, có giọng đọc Google TTS tiếng Trung.
- Nội dung bài học do trợ lý AI biên soạn từ danh sách từ HSK1 chuẩn; Tung sẽ kiểm tra lại.
- Một người dùng trên một máy; đổi máy thì dùng xuất/nhập file.

---

## Changelog

| Ngày | Thay đổi | Người cập nhật |
|---|---|---|
| 2026-12-06 | v1 — draft đầu tiên | Claude + Tung |
| 2026-12-06 | v1.1 — mở rộng Feature 3 Luyện nói theo kiểu SuperChinese (chấm từng chữ, thanh điệu, ghi âm, shadowing, nhập vai hội thoại, tab riêng, lịch sử điểm) | Claude + Tung |
| 2026-12-06 | v1.2 — thêm Feature 6 Nhân vật hoạt hình (Thầy Bảo Bảo gấu trúc, Minh, Lý Na, Vương) & video bài giảng hoạt hình dựng trong app; SHOULD đổi số thành 7–9 | Claude + Tung |
| 2026-12-06 | app v0.2.0 — khung app, lộ trình, trình phát bài học (một phần Feature 1, 2, 6) | Claude |
| 2026-12-06 | app v0.3.0 — đủ nội dung HSK1 (149 từ, 13 bài) — hoàn thành nội dung Feature 1 | Claude |
| 2026-12-06 | app v0.4.0 — Feature 4 Ôn tập thông minh hoàn thành | Claude |
| 2026-12-06 | app v0.5.0 — Feature 5 Sao lưu tiến độ hoàn thành | Claude |
| 2026-12-06 | v1.3 — giao diện kiểu SuperChinese: lộ trình nền phong cảnh tối, thanh trên (cấp độ, huy chương, chuỗi ngày), mục tiêu ngày 15 phút, trang chi tiết bài 6 phần (Từ vựng 1-2, Ngữ pháp, Bài khóa, Kiểm tra, Luyện nói) | Claude + Tung |
| 2026-12-06 | app v1.0.0 — giao diện kiểu SuperChinese + trang chi tiết bài 6 phần + ngữ pháp & bài khóa 13 bài | Claude |
| 2026-12-06 | app v1.1.0 — Feature 3 Luyện nói chấm điểm hoàn thành (đọc to, nói theo, nhập vai, tab Luyện nói, lịch sử điểm) | Claude |
| 2026-12-06 | app v1.2.0 — Feature 6 nhân vật có biểu cảm/khẩu hình + video bài giảng 18 bài + phản hồi bài tập | Claude |
| 2026-12-06 | app v1.3.0 — Feature 9 Sổ từ vựng & tra cứu | Claude |
| 2026-12-06 | app v1.4.0 — Feature 7 Luyện viết chữ Hán (không dùng thư viện Hanzi Writer; chỉ dùng dữ liệu nét hanzi-writer-data, Arphic Public License — Tung duyệt/loại bỏ) | Claude |
| 2026-12-06 | app v1.5.0 — PWA: manifest, service worker, offline, báo bản mới | Claude |
| 2026-12-06 | app v1.6.0 — Chế độ nhà phát triển: mở khóa tất cả bài để thử nghiệm | Claude |
| 2026-12-06 | app v1.7.0 — Lộ trình HSK2: 12 bài, 151 từ, ngữ pháp + bài khóa + video; dữ liệu nét 354 chữ | Claude + Tung |
| 2026-12-09 | app v1.8.0 — Lộ trình HSK3: 20 bài, 290 từ, ngữ pháp + bài khóa + video | Claude + Tung |
| 2026-12-10 | app v1.9.0 — Sửa giọng đọc (tách Việt/Trung, đọc âm mẫu pinyin chuẩn, chọn giọng) + Bảng phát âm chuẩn (thanh điệu, thanh mẫu, vận mẫu, cặp dễ nhầm) — Tung yêu cầu | Claude + Tung |
