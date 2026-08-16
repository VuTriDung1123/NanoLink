<?php
ini_set('display_errors', 1);
error_reporting(E_ALL);

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, OPTIONS');

require_once __DIR__ . '/../config/database.php';

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

try {
    // Lấy link xếp theo mới nhất lên đầu
    $stmt = $pdo->query("SELECT id, original_url, short_code, custom_alias, created_at, password FROM urls ORDER BY created_at DESC");
    $links = $stmt->fetchAll();

    $protocol = isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] === 'on' ? "https" : "http";
    $host = $_SERVER['HTTP_HOST'];

    // Gọt lại dữ liệu cho đẹp trước khi gửi
    $result = array_map(function ($link) use ($protocol, $host) {
        $code = $link['custom_alias'] ? $link['custom_alias'] : $link['short_code'];
        $link['short_url'] = $protocol . "://" . $host . "/" . $code;
        $link['has_password'] = !empty($link['password']);
        unset($link['password']); // KHÔNG BAO GIỜ GỬI PASS HASH LÊN MẠNG
        return $link;
    }, $links);

    echo json_encode(["status" => "success", "data" => $result]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(["status" => "error", "message" => "Lỗi Database: " . $e->getMessage()]);
}
