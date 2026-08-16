<div align="center">
  <h1>🌸 NanoLink (SakuLink) - URL Shortener & Analytics</h1>
  <p>Hệ thống rút gọn liên kết, bảo mật bằng mật khẩu, tạo mã QR tự động và bảng điều khiển phân tích lưu lượng truy cập tốc độ cao.</p>
</div>

---

> ⚠️ **CẢNH BÁO NHẸ:** Đây là dự án cá nhân của một "dev mỏng manh". Hệ thống có thể ngưng hoạt động bất cứ lúc nào nếu cạn kinh phí duy trì server. Vui lòng cân nhắc kỹ, không nên sử dụng hệ thống này để lưu trữ các liên kết quá quan trọng hay phục vụ mục đích thương mại! 🐟🍚

## 📖 Giới thiệu
NanoLink là một dự án Fullstack xây dựng dựa trên mô hình Client-Server. Hệ thống cung cấp dịch vụ rút gọn URL tùy chỉnh, cho phép người dùng đặt "hạn sử dụng" cho liên kết, khóa liên kết bằng mật khẩu và tự động sinh mã QR. Đặc biệt, hệ thống đi kèm một trang Dashboard tích hợp biểu đồ trực quan để phân tích lượng click theo thiết bị và thời gian thực.

Dự án được thiết kế cấu trúc RESTful API bằng PHP chuẩn mực, dễ dàng mở rộng để tích hợp cho các nền tảng Mobile App (Android/Flutter) trong tương lai.

## ✨ Các tính năng nổi bật
- **✂️ Rút gọn liên kết siêu tốc:** Chuyển đổi URL dài thành các mã ngắn gọn (vd: `nanolink.com/aB3xY`).
- **🎯 Custom Alias:** Tùy chỉnh đuôi liên kết theo ý muốn (vd: `nanolink.com/my-portfolio`).
- **🔒 Bảo vệ bằng mật khẩu:** Chặn truy cập trái phép bằng form nhập mật khẩu trước khi redirect.
- **⏳ Hẹn giờ hủy diệt (TTL):** Cho phép thiết lập liên kết tự động hết hạn sau 1 ngày, 7 ngày hoặc 30 ngày.
- **📱 Sinh mã QR Tự động:** Backend tự động tạo mã QR Code (Base64) bằng thư viện Endroid cho mỗi liên kết mới.
- **📊 Bảng Điều Khiển (Dashboard):** Xem thống kê tổng số click, vẽ biểu đồ đường theo ngày (Recharts) và liệt kê lịch sử click bao gồm IP, thiết bị/hệ điều hành.

## 🛠️ Công nghệ sử dụng
### Frontend
- **ReactJS (Vite):** Xây dựng giao diện Single Page Application (SPA) siêu mượt.
- **Tailwind CSS:** Styling giao diện theo phong cách thiết kế Sakura (Màu hường phấn) tối giản và hiện đại.
- **Recharts:** Vẽ biểu đồ thống kê lưu lượng truy cập.
- **Axios:** Xử lý HTTP Request giao tiếp với API.

### Backend
- **PHP 8+ (Vanilla):** Xử lý API, định tuyến bằng `.htaccess` không dùng Framework để đạt tốc độ tối đa.
- **PDO (PHP Data Objects):** Giao tiếp với Database, ngăn chặn 100% tấn công SQL Injection.
- **MySQL:** Cơ sở dữ liệu lưu trữ cấu trúc URLs và Clicks.
- **Composer:** Quản lý gói thư viện (Sử dụng `endroid/qr-code` để sinh mã QR).

---

## 🚀 Hướng dẫn cài đặt và chạy Local (Dành cho Developer)

### 1. Cài đặt Cơ sở dữ liệu (MySQL)
Tạo database mới tên là `nanolink_db`. Chạy script SQL sau để khởi tạo bảng:
```sql
CREATE DATABASE IF NOT EXISTS nanolink_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE nanolink_db;

CREATE TABLE urls (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    original_url TEXT NOT NULL,
    short_code VARCHAR(15) COLLATE utf8mb4_bin DEFAULT NULL,
    custom_alias VARCHAR(50) DEFAULT NULL,
    password VARCHAR(255) DEFAULT NULL,
    qr_code_base64 MEDIUMTEXT DEFAULT NULL,
    expires_at DATETIME DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY idx_short_code (short_code),
    UNIQUE KEY idx_custom_alias (custom_alias)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE clicks (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    url_id BIGINT NOT NULL,
    ip_address VARCHAR(45) DEFAULT NULL,
    user_agent TEXT DEFAULT NULL,
    referer VARCHAR(255) DEFAULT NULL,
    clicked_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_clicks_url_id FOREIGN KEY (url_id) REFERENCES urls(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
```

### 2. Cài đặt Backend (PHP)
1. Di chuyển vào thư mục `nanolink-backend`.
2. Tạo file `.env` (bạn có thể copy từ `.env.example` nếu có) và cấu hình kết nối DB:
```ini
DB_HOST=localhost
DB_NAME=nanolink_db
DB_USER=root
DB_PASS=
```
3. Cài đặt thư viện QR Code thông qua Composer:
```bash
composer install
```
4. Sử dụng XAMPP, Laragon hoặc công cụ tương tự, trỏ tên miền ảo (ví dụ: `nanolink.local`) vào thư mục `nanolink-backend`. Đảm bảo Apache đã bật module `mod_rewrite` để file `.htaccess` hoạt động.

### 3. Cài đặt Frontend (React)
1. Di chuyển vào thư mục `nanolink-frontend`.
2. Tạo file `.env` và cấu hình Endpoint trỏ về Backend Local:
```ini
VITE_API_URL=http://nanolink.local
```
3. Cài đặt node modules và chạy Server Dev:
```bash
npm install
npm run dev
```

---

## ☁️ Hướng dẫn Triển khai (Deploy) lên Shared Hosting (cPanel / InfinityFree)
Do đặc thù các dịch vụ Free Hosting như InfinityFree thường có hệ thống Bot Protection, ngăn chặn việc gọi API khác tên miền (CORS), bạn cần gom chung Frontend và Backend vào cùng một nơi.

1. Vào thư mục `nanolink-frontend`, sửa file `.env` thành (hoặc xóa trắng) để Frontend tự động gọi API bằng đường dẫn tương đối (Relative Path):
```ini
VITE_API_URL=
```
2. Build code Frontend:
```bash
npm run build
```
3. Gom file: Tạo một thư mục trống, copy **toàn bộ nội dung** trong thư mục `nanolink-frontend/dist` và **toàn bộ nội dung** trong `nanolink-backend` vào chung một chỗ. Cấu trúc thư mục cuối cùng trông như sau:
```text
/
├── index.html       (Từ frontend/dist)
├── assets/          (Từ frontend/dist)
├── api/             (Từ backend)
├── config/          (Từ backend)
├── vendor/          (Từ backend)
└── .htaccess        (Từ backend)
```
4. Nén toàn bộ thư mục đó thành file `upload.zip`.
5. Upload file `.zip` vào thư mục `htdocs` (hoặc `public_html`) trên server của bạn và giải nén.
6. Mở file `config/database.php` trên host và cấu hình lại thông số MySQL tương ứng với tài khoản Hosting. 
*(Lưu ý: Bạn không nên up file `.env` lên host shared để tránh lộ bảo mật, hãy đổi biến thẳng trong file `database.php` trên host).*

---
<div align="center">
  <b>Được thiết kế và phát triển bằng cả tấm lòng 🌸</b>
</div>
