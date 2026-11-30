# Quy trình cập nhật KPI (2 ngày/lần)
1. Lark Messenger (Chrome đã đăng nhập): lấy danh sách nhóm "INT <khách>" có tin trong 14 ngày.
2. Google Sheets (Chrome, cùng origin docs.google.com): đọc file MKT của 7 khách qua gviz CSV, lấy đầu việc tháng hiện tại (trạng thái, ngày đăng, định dạng, PIC) và link kênh ở tab Brief / Thông tin kênh.
3. Trang công khai: TikTok (followers, likes, view video gần nhất), Facebook (người theo dõi).
4. Ghi kpi/data.json (chỉ ở máy, KHÔNG commit) đúng cấu trúc, cập nhật "cap_nhat", viết lại "de_xuat" dựa trên bằng chứng. Chạy `node kpi/encrypt.mjs` để tạo kpi/data.enc.json (mã hóa).
5. Commit + push kpi/data.enc.json lên main. Tuyệt đối không commit data.json. Không ghi giá trị hợp đồng, số điện thoại, thông tin cá nhân khách.
Khách: Ghép hàng 24/7, Viettel Tammi, GGB TAVI, GGB Neo Laser, Minh Thịnh Lợi, Tâm Thịnh Lợi, AEON Mall Huế.
