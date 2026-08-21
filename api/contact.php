<?php

declare(strict_types=1);

use PHPMailer\PHPMailer\PHPMailer;

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$allowedDevelopmentOrigins = ['http://localhost:3000', 'http://127.0.0.1:3000'];
$serverHost = strtolower(explode(':', $_SERVER['HTTP_HOST'] ?? '')[0]);
$originHost = strtolower((string) parse_url($origin, PHP_URL_HOST));
if ($origin !== '' && (in_array($origin, $allowedDevelopmentOrigins, true) || ($serverHost !== '' && $originHost === $serverHost))) {
    header("Access-Control-Allow-Origin: {$origin}");
    header('Vary: Origin');
}
header('Access-Control-Allow-Headers: Content-Type, Accept');
header('Access-Control-Allow-Methods: POST, OPTIONS');

$respond = static function (int $status, array $payload): never {
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
};

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if ($method === 'OPTIONS') {
    http_response_code(204);
    exit;
}
if ($method !== 'POST') {
    $respond(405, ['success' => false, 'message' => 'Method not allowed.']);
}

$contentType = $_SERVER['CONTENT_TYPE'] ?? '';
if (str_contains(strtolower($contentType), 'application/json')) {
    $input = json_decode((string) file_get_contents('php://input'), true);
    if (!is_array($input)) {
        $respond(400, ['success' => false, 'message' => 'Invalid request body.']);
    }
} else {
    $input = $_POST;
}

if (trim((string) ($input['website'] ?? '')) !== '') {
    $respond(200, ['success' => true, 'message' => 'Message accepted.']);
}

$name = trim((string) ($input['name'] ?? ''));
$email = trim((string) ($input['email'] ?? ''));
$subject = trim((string) ($input['subject'] ?? ''));
$message = trim((string) ($input['message'] ?? ''));

if ($name === '' || strlen($name) > 100) {
    $respond(422, ['success' => false, 'message' => 'Please provide a valid name.']);
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($email) > 254) {
    $respond(422, ['success' => false, 'message' => 'Please provide a valid email address.']);
}
if ($subject === '' || strlen($subject) > 150) {
    $respond(422, ['success' => false, 'message' => 'Please provide a valid subject.']);
}
if (strlen($message) < 12 || strlen($message) > 5000) {
    $respond(422, ['success' => false, 'message' => 'The message must contain between 12 and 5,000 characters.']);
}

$rateFile = sys_get_temp_dir() . DIRECTORY_SEPARATOR . 'domingo-portfolio-' . hash('sha256', $_SERVER['REMOTE_ADDR'] ?? 'unknown') . '.rate';
if (is_file($rateFile) && time() - (int) filemtime($rateFile) < 15) {
    $respond(429, ['success' => false, 'message' => 'Please wait before sending another message.']);
}
@touch($rateFile);

$defaultConfigPath = dirname(__DIR__, 4) . DIRECTORY_SEPARATOR . 'private' . DIRECTORY_SEPARATOR . 'domingo-portfolio-smtp.php';
$configPath = getenv('PORTFOLIO_SMTP_CONFIG') ?: $defaultConfigPath;
if (!is_file($configPath)) {
    error_log('Portfolio SMTP configuration is missing.');
    $respond(500, ['success' => false, 'message' => 'Email delivery is not configured.']);
}
require $configPath;

if (!defined('SMTP_USERNAME') || !defined('SMTP_PASSWORD') || !defined('SMTP_FROM_EMAIL')) {
    error_log('Portfolio SMTP configuration is incomplete.');
    $respond(500, ['success' => false, 'message' => 'Email delivery is not configured.']);
}

$phpMailerRoot = dirname(__DIR__) . DIRECTORY_SEPARATOR . 'PHPMailer-master' . DIRECTORY_SEPARATOR . 'src';
require $phpMailerRoot . DIRECTORY_SEPARATOR . 'Exception.php';
require $phpMailerRoot . DIRECTORY_SEPARATOR . 'PHPMailer.php';
require $phpMailerRoot . DIRECTORY_SEPARATOR . 'SMTP.php';

$escape = static fn (string $value): string => htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');

try {
    $mail = new PHPMailer(true);
    $mail->isSMTP();
    $mail->Host = defined('SMTP_HOST') ? SMTP_HOST : 'smtp.gmail.com';
    $mail->SMTPAuth = true;
    $mail->Username = SMTP_USERNAME;
    $mail->Password = preg_replace('/\s+/', '', SMTP_PASSWORD);
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Port = defined('SMTP_PORT') ? SMTP_PORT : 587;
    $mail->Timeout = 15;
    $mail->CharSet = PHPMailer::CHARSET_UTF8;

    $mail->setFrom(SMTP_FROM_EMAIL, 'Domingo Ancog Portfolio');
    $mail->addAddress(SMTP_FROM_EMAIL, 'Domingo Ancog');
    $mail->addReplyTo($email, $name);
    $mail->Subject = 'Portfolio message: ' . $subject;
    $mail->isHTML(true);
    $mail->Body = '<h2>New portfolio message</h2>'
        . '<p><strong>Name:</strong> ' . $escape($name) . '</p>'
        . '<p><strong>Email:</strong> ' . $escape($email) . '</p>'
        . '<p><strong>Subject:</strong> ' . $escape($subject) . '</p>'
        . '<p><strong>Message:</strong></p><p>' . nl2br($escape($message)) . '</p>';
    $mail->AltBody = "New portfolio message\n\nName: {$name}\nEmail: {$email}\nSubject: {$subject}\n\n{$message}";
    $mail->send();

    $respond(200, ['success' => true, 'message' => 'Message sent successfully.']);
} catch (Throwable $error) {
    error_log('Portfolio SMTP delivery failed: ' . $error->getMessage());
    $respond(500, ['success' => false, 'message' => 'The message could not be delivered.']);
}
