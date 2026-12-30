# Hệ thống Kiểm tra Trực tuyến Hóa học THPT (Khối 10 • 11 • 12) — Thầy Vỹ

- **Cổng Học sinh:** `index.html` (đăng nhập bằng Họ tên không dấu + Lớp, khóa cứng 1 thiết bị, tự động mở đúng Khối 10 / 11 / 12)
- **Cổng Quản trị Giáo viên:** `admin.html` (cấu hình độc lập từng khối, mở/khóa/xóa đề, quản lý học sinh, bảng điểm & phân tích câu hay sai, đồng bộ Google Sheets trực tuyến)
- **Trình làm bài Hóa học:** `exam.html` (hỗ trợ MathJax + `mhchem` `\ce{...}`, đồ thị JSXGraph `diagrams.js`, cấu trúc 4 phần • 22 câu • 10,0 điểm)
- **Công cụ hỗ trợ nổi (bật/tắt theo từng khối):**
  - Máy tính **Casio fx-580VN X** (`casio580.html`)
  - **Bảng Tuần Hoàn + Thế điện cực chuẩn E° + Bảng Tính Tan** tương tác (`bang-tuan-hoan.html`)
- **Giám sát phòng thi chặt chẽ:** `exam-proctor.js` (chống chuyển tab, chống lớp phủ AI Gemini / cửa sổ nổi / chia đôi màn hình, làm mờ đề tức thì, ẩn Gợi ý & Kiểm tra mặc định, ẩn đáp án đến khi thầy công bố)
