# Quy trình cập nhật KPI (2 ngày/lần)
Dữ liệu mã hóa bằng khóa công khai: ghi kpi/data.json (đã .gitignore, KHÔNG commit) rồi chạy `node kpi/encrypt.mjs` để tạo kpi/data.enc.json. Không cần mật khẩu khi cập nhật.
1. Lark: nhóm "INT <khách>" có tin trong 14 ngày = khách đang chăm sóc.
2. File MKT (Drive, đọc qua gviz CSV cùng origin docs.google.com): kế hoạch tháng, trạng thái, PIC.
3. Xác minh trên kênh:
   - Facebook: mở Page, móc XMLHttpRequest để bắt phản hồi có "creation_time", cuộn 16 lần, duyệt JSON tìm node có post_id + comet_sections -> creation_time, message.text, reaction_count.count, total_comment_count, share_count.
   - Page có trong Meta Business Suite (Minh Thịnh Lợi): Nội dung > Bài viết và thước phim (có lượt xem Reels).
   - TikTok: link /@handle/video/<id>, ngày = id >> 32 (giây Unix).
   - Website WordPress: /wp-json/wp/v2/posts và /pages (ngày bài, ngày sửa trang).
4. Đối chiếu tiêu đề + ngày với file MKT -> theo_ke_hoach; đánh giá bằng từ khóa ngắn (tăng trưởng, tương tác, nội dung, đề xuất).
Không đưa lên: giá trị hợp đồng, SĐT, email, thông tin cá nhân.
