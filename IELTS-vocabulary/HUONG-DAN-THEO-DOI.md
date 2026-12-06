# Hướng dẫn bật tính năng theo dõi học sinh

Website trên GitHub Pages là trang tĩnh, không tự lưu được dữ liệu. Vì vậy kết quả của học sinh được gửi về **một Google Sheet của cô**, thông qua một đoạn mã Google Apps Script (miễn phí, chạy bằng tài khoản Google của cô). Chỉ cần làm 1 lần, khoảng 5 phút.

## Các bước

1. Vào <https://sheets.google.com>, tạo bảng tính mới, đặt tên ví dụ **IELTS Vocabulary – Kết quả**.
2. Chọn menu **Tiện ích mở rộng → Apps Script**.
3. Xoá hết code mẫu, dán **toàn bộ** nội dung file [`google-apps-script.js`](google-apps-script.js).
4. Sửa dòng `const TEACHER_KEY = 'doi-mat-khau-nay';` thành mật khẩu riêng của cô, rồi bấm 💾 **Lưu**.
   *(Mật khẩu chỉ nằm trong Apps Script của cô, không đưa lên GitHub.)*
5. Bấm **Triển khai → Triển khai mới**. Ở biểu tượng ⚙️ chọn loại **Ứng dụng web**:
   - *Thực thi dưới dạng*: **Tôi**
   - *Người có quyền truy cập*: **Bất kỳ ai**

   Bấm **Triển khai**, rồi **Cấp quyền truy cập** (chọn tài khoản → Nâng cao → Đi tới dự án → Cho phép).
6. Sao chép **URL ứng dụng web**, có dạng `https://script.google.com/macros/s/AKfy…/exec`.
7. Trên GitHub, mở file `IELTS-vocabulary/config.js`, bấm ✏️, dán URL vào giữa hai dấu ngoặc kép ở `SCRIPT_URL: ""` rồi bấm **Commit changes**.
8. Đợi 1–2 phút, sau đó mở **trang quản lý**: `…/IELTS-vocabulary/quan-ly-761e31.html` và đăng nhập bằng mật khẩu ở bước 4.

## Cô xem được gì

- **Đang truy cập**: ai đang online, đang làm phần nào, câu số mấy, dùng điện thoại hay máy tính.
- **Từng học sinh**: số lần làm bài, điểm cao nhất, điểm gần nhất, số từ đã ôn (/38), số nhóm từ đã ôn (/18), số câu đã làm, số lần truy cập, thời gian nộp gần nhất.
- **Lịch sử nộp bài**: thời gian nộp, phần, lần làm thứ mấy, số câu đúng, điểm, thời gian làm bài, nhóm từ làm sai.
- Nút **Xuất Excel (CSV)**. Dữ liệu gốc cũng nằm trong Google Sheet (các trang tính *Bài nộp*, *Ôn tập*, *Truy cập*, *Online*).

## Lưu ý

- Nếu sửa code Apps Script, phải chọn **Triển khai → Quản lý các lần triển khai → ✏️ → Phiên bản mới** thì thay đổi mới có hiệu lực (URL giữ nguyên).
- Học sinh được nhận diện theo **tên tự nhập**, nên hãy dặn các em nhập thống nhất, ví dụ `Nguyễn Minh Anh – 10A1`.
- Muốn xem trước giao diện trang quản lý với dữ liệu mẫu: mở `quan-ly-761e31.html?demo`.
