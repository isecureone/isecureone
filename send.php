<?php
header('Content-Type: application/json; charset=UTF-8');

// ====== SETTINGS: change these ======
$to        = 'hr@isecureone.com';        // where all form submissions are sent
$fromEmail = 'no-reply@yourdomain.com';  // should be an address on your own domain
$siteName  = 'isecureone';
// ====================================

function respond($success, $message, $code = 200) {
    http_response_code($code);
    echo json_encode(['success' => $success, 'message' => $message]);
    exit;
}

// Only accept POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(false, 'Invalid request method.', 405);
}

// Read and clean inputs
$name    = trim(strip_tags($_POST['name'] ?? ''));
$email   = trim($_POST['email'] ?? '');
$message = trim(strip_tags($_POST['message'] ?? ''));

// Prevent email header injection (newlines in name/email)
$name  = str_replace(["\r", "\n"], ' ', $name);
$email = str_replace(["\r", "\n"], '', $email);

// Validate
if ($name === '' || $message === '') {
    respond(false, 'Please fill in your name and message.', 400);
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(false, 'Please enter a valid email address.', 400);
}
if (mb_strlen($message) > 5000) {
    respond(false, 'Your message is too long (max 5000 characters).', 400);
}
if (mb_strlen($name) > 100) {
    respond(false, 'Name is too long.', 400);
}

// Build the email
$subject = "New message from $name via $siteName website";
$body  = "You have a new contact form submission.\n\n";
$body .= "Name:    $name\n";
$body .= "Email:   $email\n";
$body .= "Sent at: " . date('Y-m-d H:i:s') . "\n";
$body .= "IP:      " . ($_SERVER['REMOTE_ADDR'] ?? 'unknown') . "\n\n";
$body .= "Message:\n$message\n";

$headers  = "From: $siteName <$fromEmail>\r\n";
$headers .= "Reply-To: $name <$email>\r\n";
$headers .= "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";
$encodedSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';

if (mail($to, $encodedSubject, $body, $headers)) {
    respond(true, 'Thanks! Your message has been sent. We will get back to you soon.');
} else {
    respond(false, 'Sorry, the message could not be sent right now. Please try again later.', 500);
}
