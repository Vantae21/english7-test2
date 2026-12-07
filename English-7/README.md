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
