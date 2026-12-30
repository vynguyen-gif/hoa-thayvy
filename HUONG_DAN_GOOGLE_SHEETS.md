# Hướng dẫn nối Google Sheets riêng cho web Hóa THPT — Thầy Vỹ

Hệ thống **Hóa THPT — Thầy Vỹ** sử dụng Google Sheets hoàn toàn riêng biệt (không lẫn với dữ liệu môn Toán — Cô Mộng). Thầy chỉ cần làm đúng 4 bước trong 2 phút:

1. Mở [Google Trang tính](https://sheets.new) → đặt tên file mới là **`Hóa THPT - Thầy Vỹ`**.
2. Trên thanh menu chọn **Tiện ích mở rộng → Apps Script** → xóa sạch đoạn `function myFunction() {}` mặc định → dán toàn bộ nội dung file `google-apps-script.gs` vào rồi bấm **Lưu (Ctrl + S)**.
3. Bấm **Triển khai (Deploy) → Tùy chọn triển khai mới → Ứng dụng web (Web app)**:
   - **Thực thi dưới tên:** Tôi (Me)
   - **Ai có quyền truy cập:** **Bất kỳ ai (Anyone)**
   - Bấm **Triển khai**, cấp quyền tài khoản Google → copy đường link có đuôi **`/exec`**.
4. Gửi link `/exec` đó để cập nhật vào `shared-config.js` (hoặc dán tạm trong `admin.html → Tab 5: Kết nối Google Sheets` để thử ngay). Mật khẩu quản trị mặc định là `admin123` (đổi được ngay trong Tab 5).
