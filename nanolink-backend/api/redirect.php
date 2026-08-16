<?php
// Bật hiển thị lỗi để dễ debug trong quá trình phát triển (Local)
ini_set('display_errors', 1);
error_reporting(E_ALL);

// Require file cấu hình kết nối Database bằng PDO
require_once __DIR__ . '/../config/database.php';

// Lấy mã code từ URL (do file .htaccess truyền vào qua tham số ?code=)
$code = isset($_GET['code']) ? trim($_GET['code']) : '';

// Nếu không có mã code, dừng chương trình
if (empty($code)) {
    header("HTTP/1.0 400 Bad Request");
    exit("<h1>400 Bad Request</h1><p>Mã liên kết không hợp lệ.</p>");
}

try {
    // 1. Tìm kiếm link trong database (Sửa :code thành :code1 và :code2)
    $stmt = $pdo->prepare("SELECT id, original_url, expires_at, password FROM urls WHERE short_code = :code1 OR custom_alias = :code2 LIMIT 1");
    $stmt->execute([
        'code1' => $code,
        'code2' => $code
    ]);
    $urlData = $stmt->fetch();

    // 2. Kiểm tra sự tồn tại của liên kết
    if (!$urlData) {
        header("HTTP/1.0 404 Not Found");
        exit("<h1>404 Not Found</h1><p>Liên kết này không tồn tại trên hệ thống NanoLink.</p>");
    }

    // 3. Kiểm tra hạn sử dụng (nếu cột expires_at không rỗng)
    if (!empty($urlData['expires_at'])) {
        $expiresAt = strtotime($urlData['expires_at']);
        $now = time();
        if ($now > $expiresAt) {
            header("HTTP/1.0 410 Gone");
            exit("<h1>410 Gone</h1><p>Liên kết này đã hết hạn sử dụng.</p>");
        }
    }

    // 4. Ghi nhận dữ liệu thống kê (Tracking)
    $ipAddress = $_SERVER['REMOTE_ADDR'] ?? null;
    $userAgent = $_SERVER['HTTP_USER_AGENT'] ?? null;
    $referer   = $_SERVER['HTTP_REFERER'] ?? null;

    $insertStmt = $pdo->prepare("INSERT INTO clicks (url_id, ip_address, user_agent, referer) VALUES (:url_id, :ip_address, :user_agent, :referer)");
    $insertStmt->execute([
        'url_id'     => $urlData['id'],
        'ip_address' => $ipAddress,
        'user_agent' => $userAgent,
        'referer'    => $referer
    ]);


    // =========================================================
    // XỬ LÝ MẬT KHẨU (PHP GÁNH LOGIC)
    // =========================================================
    if (!empty($urlData['password'])) {
        $errorMsg = '';

        // Nếu người dùng đã submit form mật khẩu
        if ($_SERVER['REQUEST_METHOD'] === 'POST') {
            $inputPass = $_POST['secret_pass'] ?? '';
            // Xác thực mật khẩu
            if (password_verify($inputPass, $urlData['password'])) {
                // Đúng Pass -> Cho phép đi tiếp xuống dưới (không hiển thị form nữa)
            } else {
                $errorMsg = 'Mật khẩu không chính xác, vui lòng thử lại!';
            }
        }

        // Nếu mới truy cập lần đầu (GET) hoặc nhập sai pass (POST) -> PHP xuất giao diện form
        if ($_SERVER['REQUEST_METHOD'] !== 'POST' || !empty($errorMsg)) {
            // Giao diện HTML chuẩn chỉnh, căn giữa màn hình
            echo '<!DOCTYPE html>
            <html lang="vi">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Liên kết được bảo vệ - NanoLink</title>
                <style>
                    body { font-family: system-ui, -apple-system, sans-serif; background-color: #fdf2f8; display: flex; justify-content: center; align-items: center; height: 100vh; margin: 0; }
                    .card { background: white; padding: 2.5rem; border-radius: 1.5rem; box-shadow: 0 10px 25px -5px rgba(236, 72, 153, 0.1); text-align: center; border: 1px solid #fce7f3; max-width: 400px; width: 90%; }
                    h2 { color: #db2777; margin-top: 0; font-size: 1.5rem; }
                    p { color: #4b5563; font-size: 0.95rem; line-height: 1.5; }
                    input { width: 100%; padding: 12px 16px; margin: 15px 0; border: 2px solid #fbcfe8; border-radius: 12px; outline: none; box-sizing: border-box; font-size: 1rem; transition: border-color 0.2s; }
                    input:focus { border-color: #ec4899; }
                    button { background: linear-gradient(to right, #ec4899, #f43f5e); color: white; border: none; padding: 12px 20px; font-size: 1rem; border-radius: 12px; cursor: pointer; width: 100%; font-weight: bold; box-shadow: 0 4px 12px rgba(236, 72, 153, 0.3); transition: opacity 0.2s; }
                    button:hover { opacity: 0.9; }
                    .err { color: #e11d48; background: #fff1f2; padding: 10px; border-radius: 8px; font-size: 0.85rem; margin-bottom: 15px; font-weight: 500; border: 1px solid #fecdd3; }
                </style>
            </head>
            <body>
                <div class="card">
                    <h2>🌸 Nội dung bí mật!</h2>
                    <p>Liên kết này đã được bảo vệ bằng mật khẩu. Vui lòng nhập mã để tiếp tục.</p>
                    ' . ($errorMsg ? '<div class="err">' . $errorMsg . '</div>' : '') . '
                    <form method="POST">
                        <input type="password" name="secret_pass" placeholder="Nhập mật khẩu..." required autofocus>
                        <button type="submit">Mở Khóa Ngay</button>
                    </form>
                </div>
            </body>
            </html>';
            exit; // Dừng chương trình để người dùng nhập pass
        }
    }

    // 5. Thực hiện chuyển hướng (Redirect)
    // Chúng ta sử dụng mã 302 (Found) thay vì 301 (Moved Permanently).
    // Mã 302 giúp tránh việc trình duyệt tự động cache (lưu trữ) luồng chuyển hướng quá mạnh, 
    // đảm bảo những lần click sau hệ thống vẫn bắt được request để tăng biến đếm thống kê.
    header("Location: " . $urlData['original_url'], true, 302);
    exit;
} catch (PDOException $e) {
    // Bắt lỗi liên quan đến Database
    header("HTTP/1.0 500 Internal Server Error");
    exit("<h1>500 Error</h1><p>Lỗi hệ thống: " . $e->getMessage() . "</p>");
}
