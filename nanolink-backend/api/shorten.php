<?php
ini_set('display_errors', 1);
error_reporting(E_ALL);

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../vendor/autoload.php';

use Endroid\QrCode\Builder\Builder;
use Endroid\QrCode\Encoding\Encoding;
use Endroid\QrCode\ErrorCorrectionLevel;
use Endroid\QrCode\RoundBlockSizeMode;
use Endroid\QrCode\Writer\PngWriter;

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(["status" => "error", "message" => "Chỉ chấp nhận phương thức POST."]);
    exit;
}

$originalUrl = '';
$customAlias = null;
$expiresInDays = null;
$rawPassword = null;

// THUẬT TOÁN ĐỌC DỮ LIỆU
if (!empty($_POST['original_url'])) {
    $originalUrl = $_POST['original_url'];
    $customAlias = $_POST['custom_alias'] ?? null;
    $rawPassword = $_POST['password'] ?? null;
    $expiresInDays = $_POST['expires_in_days'] ?? null;
} else {
    $rawInput = file_get_contents('php://input');
    parse_str($rawInput, $parsed);
    if (is_array($parsed) && !empty($parsed['original_url'])) {
        $originalUrl = $parsed['original_url'];
        $customAlias = $parsed['custom_alias'] ?? null;
        $rawPassword = $parsed['password'] ?? null;
        $expiresInDays = $parsed['expires_in_days'] ?? null;
    }
}

$originalUrl = trim($originalUrl);
if ($customAlias) $customAlias = trim($customAlias);

// MÃ HÓA PASSWORD
$hashedPassword = null;
if (!empty($rawPassword)) {
    $hashedPassword = password_hash(trim($rawPassword), PASSWORD_DEFAULT);
}

if (empty($originalUrl) || !filter_var($originalUrl, FILTER_VALIDATE_URL)) {
    http_response_code(400);
    echo json_encode(["status" => "error", "message" => "URL gốc không hợp lệ."]);
    exit;
}

function generateShortCode($length = 6)
{
    $chars = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
    $str = '';
    for ($i = 0; $i < $length; $i++) $str .= $chars[rand(0, strlen($chars) - 1)];
    return $str;
}

try {
    $shortCode = null;
    if (!empty($customAlias)) {
        $stmt = $pdo->prepare("SELECT id FROM urls WHERE custom_alias = :alias LIMIT 1");
        $stmt->execute(['alias' => $customAlias]);
        if ($stmt->fetch()) {
            http_response_code(409);
            echo json_encode(["status" => "error", "message" => "Alias đã được sử dụng."]);
            exit;
        }
    } else {
        $isUnique = false;
        while (!$isUnique) {
            $shortCode = generateShortCode();
            $stmt = $pdo->prepare("SELECT id FROM urls WHERE short_code = :code LIMIT 1");
            $stmt->execute(['code' => $shortCode]);
            if (!$stmt->fetch()) {
                $isUnique = true;
            }
        }
    }

    $finalCode = $customAlias ? $customAlias : $shortCode;
    $protocol = isset($_SERVER['HTTPS']) && $_SERVER['HTTPS'] === 'on' ? "https" : "http";
    $shortUrl = $protocol . "://" . $_SERVER['HTTP_HOST'] . "/" . $finalCode;

    // TÍNH TOÁN THỜI GIAN HẾT HẠN
    $expiresAt = null;
    if (!empty($expiresInDays) && is_numeric($expiresInDays) && $expiresInDays > 0) {
        $expiresAt = date('Y-m-d H:i:s', strtotime("+$expiresInDays days"));
    }

    // TẠO QR CODE
    $qrCodeBase64 = null;
    try {
        $result = Builder::create()
            ->writer(new PngWriter())
            ->writerOptions([])
            ->data($shortUrl)
            ->encoding(new Encoding('UTF-8'))
            ->errorCorrectionLevel(ErrorCorrectionLevel::High)
            ->size(300)
            ->margin(10)
            ->roundBlockSizeMode(RoundBlockSizeMode::Margin)
            ->build();
        $qrCodeBase64 = $result->getDataUri();
    } catch (\Throwable $e) {
        // Fallback nếu không tạo được mã QR, ghi nhận lỗi
        $qrCodeBase64 = null;
        $qrError = $e->getMessage();
    }

    $insertStmt = $pdo->prepare("
        INSERT INTO urls (original_url, short_code, custom_alias, password, expires_at, qr_code_base64) 
        VALUES (:original_url, :short_code, :custom_alias, :password, :expires_at, :qr_code_base64)
    ");
    $insertStmt->execute([
        'original_url' => $originalUrl,
        'short_code'   => $shortCode,
        'custom_alias' => $customAlias,
        'password'     => $hashedPassword,
        'expires_at'   => $expiresAt,
        'qr_code_base64' => $qrCodeBase64
    ]);

    echo json_encode([
        "status" => "success",
        "message" => "Tạo link thành công!",
        "data" => [
            "short_url" => $shortUrl, 
            "code" => $finalCode,
            "expires_at" => $expiresAt,
            "qr_code" => $qrCodeBase64,
            "qr_error" => $qrError ?? null
        ]
    ]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(["status" => "error", "message" => "Lỗi DB: " . $e->getMessage()]);
}
