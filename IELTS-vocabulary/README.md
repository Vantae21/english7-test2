# IELTS Vocabulary – Ms. Kim Anh

Bài tập từ vựng IELTS làm trực tuyến: đồng hồ đếm ngược, chấm điểm tự động, âm thanh, giao diện Tiếng Việt / English.

| Đường dẫn | Nội dung |
|---|---|
| `confusing-words-1/` | Confusing words & false friends 1 — bài làm (`index.html`) + trò chơi (`games.html`) |
| `changes/` | Changes 1 & 2 — từ vựng mô tả xu hướng (Writing Task 1), có biểu đồ SVG vẽ trong `data.js` |
| `confusing-words-2/` | Confusing words & false friends 2 (20 nhóm từ) — bài làm + trò chơi + luyện 4 kỹ năng (`skills.html`) |
| `quan-ly-761e31.html` | Trang quản lý cho giáo viên (cần bật theo dõi – xem `HUONG-DAN-THEO-DOI.md`) |
| `sounds/` | Hiệu ứng âm thanh |
| `config.js` | Dán URL Google Apps Script để bật theo dõi |

Sửa / thêm câu hỏi: `data.js` trong thư mục từng bài (`b` = câu trong sách, `e` = câu luyện thêm; mỗi câu `["câu có ___", "đáp án", (tùy chọn) ["lựa chọn"...]]`).

Mỗi `data.js` có thêm danh sách từ `WORDS_…` (từ, từ loại, nghĩa Việt, nghĩa Anh) dùng cho trò chơi. Thêm bài mới: sao chép một thư mục bài, sửa `data.js`, thêm thẻ vào `index.html` và một dòng `<script src=".../data.js">` trong trang quản lý.

Trang `skills.html` (Nghe – Nói – Đọc – Viết) đọc dữ liệu `SKILLS_…` trong `data.js` (bài đọc, câu hỏi nói, câu sửa lỗi, đề viết). Bài nào có `skills` trong `window.LESSON` sẽ tự hiện nút vào trang này.
