# Quy trình cập nhật KPI truyền thông (2 ngày/lần)

## Dữ liệu
- Ghi `kpi/data.json` (đã .gitignore, KHÔNG commit) rồi chạy `node kpi/encrypt.mjs` -> `kpi/data.enc.json`. Không cần mật khẩu khi cập nhật.
- Nếu không có data.json ở máy: không giải mã được bản cũ (cần mật khẩu) -> dựng lại toàn bộ từ nguồn theo các bước dưới, giữ đúng cấu trúc.
- Cấu trúc: `cap_nhat, ky, ky_tuan, nguon, clients[], posts[], khac[], de_xuat_tuan[], lich_su[]`.
  - clients[]: khach, dich_vu, bat_dau, giai_doan ("Khởi động" nếu bắt đầu < 30 ngày), nhan_su [[tên, vai trò]], kenh [[nền tảng, link, chỉ số, ghi chú]], followers {nền tảng: số}, kpi {ke_hoach, da_dang, dung_ke_hoach, cam_xuc, binh_luan, chia_se, tb_huu_co, thang_truoc{...}}, thang {"M/YYYY": [số bài, cảm xúc]}, website{...} (nếu có), diem_tuong_tac, checklist {5 tiêu chí: bool}, diem {tien_do, tuong_tac, chat_luong, de_xuat, tong}, muc, tang_truong[], tuong_tac[], noi_dung[], de_xuat[] (từ khóa ngắn).
  - posts[]: khach, nen_tang, ngay dd/mm/yyyy, tuan (T45..), tieu_de, cam_xuc, binh_luan, chia_se, luot_xem, hang_muc, theo_ke_hoach (true/false/null).
  - de_xuat_tuan[]: id, tuan, khach, viec, giao, han, trang_thai (Chờ Đức duyệt / Đã giao / Đã làm / Không làm), ket_qua.
  - lich_su[]: mỗi lần cập nhật thêm 1 dòng/khách {ky, khach, diem, followers, da_dang, cam_xuc}. KHÔNG xóa dòng cũ (dùng để tính tăng trưởng).

## Nguồn và cách lấy (chỉ đọc, không đăng/gửi/sửa gì)
1. Lark Messenger: nhóm "INT <khách>" có tin trong 14 ngày = khách đang chăm sóc; người gửi tin = nhân sự phụ trách; tin gần nhất cho biết tiến độ, lý do chậm (vd khách chưa duyệt).
2. File MKT (Drive, đọc qua `/spreadsheets/d/<id>/gviz/tq?tqx=out:csv&gid=<gid>` trong tab docs.google.com): kế hoạch tháng, trạng thái, PIC, link kênh.
3. Xác minh trên kênh:
   - Facebook: mở Page, móc XMLHttpRequest bắt phản hồi có "creation_time", cuộn 16 lần, duyệt JSON tìm node có post_id + comet_sections -> creation_time, message.text, reaction_count.count, total_comment_count, share_count. Người theo dõi: regex "người theo dõi".
   - Meta Business Suite (Page Đức có quyền, vd Minh Thịnh Lợi): Nội dung > Bài viết và thước phim.
   - TikTok: link /@handle/video/<id>, ngày = id >> 32 (giây Unix), lượt xem [data-e2e=video-views]. AEON Mall Huế: @aeonmall.hue (kênh của khách, chỉ tính video Do Agency làm).
   - Website WordPress: /wp-json/wp/v2/posts và /pages.
4. Đối chiếu tiêu đề + ngày với file MKT -> theo_ke_hoach, dung_ke_hoach.

## Chấm điểm (hiển thị ở mục "Cách chấm điểm" trên web)
- Tiến độ 40 = 40 × min(dung_ke_hoach / ke_hoach, 1); không có kế hoạch = 0.
- Tương tác 35: TB hữu cơ/bài so tháng trước: ≥+10% 35 · ±10% 25 · kênh hoạt động lại 20 · −10..−30% 15 · < −30% 8 · không dữ liệu 0.
- Chất lượng 15 = 15 × (số tiêu chí đạt / 5): đủ link kênh, ghi ngày đăng, ghi PIC, có video/Reels, không trễ lịch.
- Đề xuất 10 = 10 × tỷ lệ đề xuất tuần trước "Đã làm". Kỳ đầu null -> tong = tổng/90×100.
- Mức: Tốt ≥75 · Ổn 55–74 · Cần xử lý 35–54 · Báo động <35 · Khởi động (không chấm).

Không đưa lên: giá trị hợp đồng, SĐT, email, thông tin cá nhân khách.
