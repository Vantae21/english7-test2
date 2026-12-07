# English 7 · Global Success – Ms. Kim Anh

Trang chính: `English-7/index.html` → bấm **Unit 5** để vào `unit5/`.

| File | Nội dung |
|---|---|
| `unit5/index.html` | Trang Unit 5: danh sách bài tập, trò chơi, bài nghe, đề test |
| `unit5/quiz.html?id=…` | Trang làm bài dùng chung (v1, g1–g4, w1, s1, s2, r1, r2, l1, t2, t3) |
| `unit5/games.html` | 7 trò chơi từ vựng |
| `unit5/data/vocab.js` | 50 từ vựng + danh sách danh từ đếm được / không đếm được |
| `unit5/data/sets-practice.js` | Bài luyện tập (từ vựng, ngữ pháp, viết, sắp xếp, đọc) + lý thuyết |
| `unit5/data/sets-tests.js` | Bài nghe (lời thoại) và 2 đề test 40 câu |
| `unit5/audio/`, `unit5/img/l1/` | Audio bài nghe (đã nén 64 kbps) và hình Part 1 |
| `assets/` | Giao diện chung, âm thanh, theo dõi học sinh (dùng chung Google Sheet với IELTS Vocabulary) |

Sửa câu hỏi: mở file trong `unit5/data/`. Mỗi câu `{ t:"mc", q, o:[…], a: số thứ tự đáp án (0 = A), e: giải thích }`;
`t:"fill"` gõ đáp án (a có thể là danh sách đáp án chấp nhận), `t:"order"` sắp xếp từ, `t:"sel"` chọn trong danh sách.

Kết quả bài làm và trò chơi hiện ở trang quản lý của cô (`IELTS-vocabulary/quan-ly-761e31.html`), chọn bài **English 7 · Unit 5: Food and drink**.

## Âm thanh
- `unit5/sfx/lose.mp3`: hiệu ứng "mất mạng" từ TiengDong.com (cô cung cấp).
- `unit5/sfx/jump.mp3` (tiếng nhảy) và `unit5/sfx/race-bgm.mp3` (nhạc đua xe): từ Pixabay, giấy phép Pixabay (dùng miễn phí). Các âm thanh khác được tạo bằng Web Audio trong `unit5/arcade-audio.js`.
- Không dùng nhạc/âm thanh gốc của các game thương mại (Mario, Bomberman, Pac-Man, Plants vs. Zombies, Sonic) vì có bản quyền.

## 🏰 Phòng chơi cả lớp – Cứu công chúa (`phong/`)
- Mở từ **Game Arcade** (`unit5/arcade.html`): ô “Cứu công chúa · Chơi cả lớp” ở đầu trang; link gửi học sinh `unit5/arcade.html?code=XXXX`; cô mở phòng bằng `unit5/arcade.html?co` (nút nhỏ cuối trang arcade, hoặc nút trên trang quản lý). Các trang trong `phong/` chạy lồng bên trong trang arcade.
- `phong/co.html` – trang của cô: nhập mã giáo viên → tạo phòng (tên, loại câu hỏi, 300/600/1000 m, 5–20 phút) → chiếu **mã 4 số** → 🚀 Bắt đầu / 🏁 Kết thúc / 🔄 Ván mới, xem đường đua trực tiếp, mời học sinh ra khỏi phòng.
- `phong/index.html?code=XXXX` – trang học sinh: nhập mã, họ tên – lớp, chọn màu nhân vật → chờ cô bắt đầu → chạy về lâu đài cứu công chúa.
  - ⚡ năng lượng: đi 0,5⚡/m, nhảy 2⚡; trả lời đúng +15⚡ (+2 mỗi câu đúng liên tiếp, tối đa +10).
  - 🍄 giẫm nấm +10⚡, đụng ngang −8⚡; 🦔 nhím / rơi hố −1❤️; hết ❤️ trả lời đúng 2 câu để hồi sinh.
  - 🎒 cửa hàng dùng 🪙 xu: pin, giày gió, lò xo, nam châm, khiên, thêm mạng.
  - Bạn cùng phòng hiện thành bóng mờ có tên. Kết quả gửi về trang quản lý như một lượt chơi game.
- Phòng lưu tạm 6 giờ trên Apps Script (CacheService), các hàm `room_*` trong `google-apps-script.js`.

## 📚 Góc học tập & giao bài
- `hoc-tap.html` (học sinh): lịch hoạt động kiểu ô vuông 14 tuần, 🔥 streak (7 ngày liên tiếp được 1 🧊 đóng băng, giữ tối đa 2), mục **Được giao** (Tất cả / Hôm nay / Quá hạn / Cần làm / Đã xong) với cột Bài · Giáo viên · Trạng thái · Điểm, lời nhắn của cô, biểu đồ điểm và kỹ năng cần cải thiện. Thử với `?demo`.
- `quan-ly-e7.html` (cô): 📌 Giao bài (chọn bài, hạn nộp, lớp, lời dặn; xem bao nhiêu em đã làm, ai chưa nộp; xoá), 📈 Tiến bộ của lớp (biểu đồ đường điểm TB theo ngày, kỹ năng của lớp, danh sách cần chú ý), bảng học sinh thêm cột Bài được giao / Xu hướng / Streak, chi tiết từng em có biểu đồ, kỹ năng cần cải thiện, lịch học và ô **nhận xét** (gợi ý sẵn câu).
- `assets/progress.js`: hàm dùng chung. Máy chủ: trang tính `Giao bài`, `Nhận xét`; `?action=e7assign`, `assign_add`, `assign_del`, `note_set` (Apps Script phiên bản 9).

## 🌳 Khu vườn tự trang trí (`garden.html`, `assets/garden2.js`)
- Vẽ bằng canvas, tự vẽ toàn bộ (không dùng hình/nhân vật của game nào). Xu 🪙 = điểm vườn (từ bài làm & trò chơi) + thưởng nhiệm vụ − xu đã tiêu.
- ✏️ Trang trí: cửa hàng 6 nhóm (cây, hoa, bụi, trang trí, lối đi & ao, con vật) ~35 món, mở dần theo cấp; dọn rác (cỏ dại, đá, gốc cây…); chọn đồ để lật / di chuyển / bán (lấy lại ½ giá).
- 6 vùng đất mở rộng theo cấp: Sân trước (cấp 1) · Vườn hoa phía đông (cấp 3) · Bờ ao (cấp 5) · Vườn cây ăn quả (cấp 7) · Vườn Nhật Bản (cấp 9) · Đồi oải hương (cấp 11).
- Nhiệm vụ làm vườn có thưởng xu; 👀 Thăm vườn của bạn từ bảng xếp hạng. Xem thử: `garden.html?demo`.
- Lưu trên máy (localStorage) + máy chủ (trang tính `Vườn`, `?action=garden_get`, POST `type: "garden"`; Apps Script phiên bản 10).

## 🚀 Bài tập nâng cao (`nang-cao/`)
- `nang-cao/data/u1.js … u12.js`: mỗi Unit 2 bộ (Từ vựng & ngữ pháp · Đọc & viết), ~28 câu/Unit, trình độ A2+ → B1, có lý thuyết và giải thích. `nang-cao/quiz.html?u=N&id=ncNa` dùng chung bộ máy làm bài với Unit 5 (thứ tự đáp án được trộn cố định).

## 🏫 Unit 6 (`unit6/`) · 📒 Ôn tập HK I (`on-tap/`) · 🚀 Nâng cao mở rộng
- `unit6/`: 8 bài (từ vựng, phát âm /tʃ/–/dʒ/ & trọng âm, giới từ, word form, đọc, viết, nghe 5 phần dùng audio & lời thoại của cô, đề kiểm tra 35 câu) + danh sách 28 từ vựng (chạm để nghe).
- `on-tap/`: tóm tắt kiến thức Units 1–6 + 2 đề ôn cuối kì I (10 phần theo cấu trúc đề cương).
- `nang-cao/data/extra1.js, extra2.js`: thêm bộ 3 (từ vựng chuyên sâu kiểu Destination) và bộ 4 (nghe kiểu Cambridge A2 Key / B1 Preliminary, đọc bằng giọng máy – Web Speech API) cho cả 12 Unit.

## 📚 Bài học theo Unit (`bai-hoc/?u=N`, Units 1–4 & 7–12)
- Mỗi Unit: 3 bài luyện tập cơ bản (Phát âm & từ vựng · Ngữ pháp · Đọc & viết) + 4 bộ nâng cao, lý thuyết trọng tâm, họ từ (word families), danh sách từ vựng có phát âm.
- Units 1–4 bám khung "Ngữ pháp – từ vựng cơ bản và nâng cao tập 1"; Units 7–12 bám khung "Ngữ pháp Tiếng Anh 7 nâng cao"; trang Ôn tập HK I bổ sung đầy đủ bảng ngữ pháp theo đề cương. Câu hỏi biên soạn mới (không chép nguyên văn sách).
