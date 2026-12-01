# Content Control Center – Do Agency

Dashboard quản lý đăng bài đa kênh (Facebook, TikTok, Instagram, YouTube Shorts, Zalo OA, LinkedIn, Google Business, Website, Threads).

- `index.html`: dashboard 1 file, chạy trên GitHub Pages. Đăng nhập bằng mật khẩu; địa chỉ nguồn dữ liệu được mã hóa AES-GCM bằng chính mật khẩu đó.
- `apps-script/Code.gs`: Apps Script gắn vào Google Sheet dữ liệu (API có khóa, tự gom lịch).

**Repo public chỉ chứa dữ liệu mẫu (giả).** Không đưa tên khách thật hay số liệu thật lên đây.

## Command Center
- `command/`: trang tổng quan Do Agency. Dữ liệu mã hóa theo vai trò (`data-<vai trò>.enc.json`), mở bằng mật khẩu riêng. Payload thô không commit; cập nhật bằng `node command/encrypt.mjs <thư mục payload>`.
