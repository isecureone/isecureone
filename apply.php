<?php
ini_set('display_errors', '0');
header('Content-Type: application/json; charset=UTF-8');

function respond($success, $message, $statusCode = 200)
{
    http_response_code($statusCode);
    echo json_encode(['success' => $success, 'message' => $message]);
    exit;
}

function postText($key)
{
    return isset($_POST[$key]) && is_string($_POST[$key]) ? trim($_POST[$key]) : '';
}

function textLength($value)
{
    return function_exists('mb_strlen') ? mb_strlen($value, 'UTF-8') : strlen($value);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(false, 'Invalid request method.', 405);
}

$name = str_replace(["\r", "\n"], ' ', postText('name'));
$email = trim(str_replace(["\r", "\n"], '', postText('email')));
$phone = str_replace(["\r", "\n"], ' ', postText('phone'));
$location = str_replace(["\r", "\n"], ' ', postText('location'));
$position = postText('position');
$experience = postText('experience');
$linkedin = trim(postText('linkedin'));
$coverLetter = postText('cover_letter');

$positions = [
    'Senior IAM Architect',
    'IAM Security Architect',
    'PAM / CyberArk Architect',
    'Identity Governance Architect',
    'Enterprise Security Architect'
];
$experienceOptions = ['0–2 years', '3–5 years', '6–10 years', 'More than 10 years'];

if ($name === '' || textLength($name) > 100
    || $email === '' || strlen($email) > 254 || !filter_var($email, FILTER_VALIDATE_EMAIL)
    || $phone === '' || textLength($phone) > 30
    || $location === '' || textLength($location) > 100
    || !in_array($position, $positions, true)
    || !in_array($experience, $experienceOptions, true)
    || textLength($coverLetter) > 5000
    || postText('consent') !== 'yes') {
    respond(false, 'Please check the required application details and consent.', 400);
}

if ($linkedin !== '') {
    $linkedinParts = parse_url($linkedin);
    if (!filter_var($linkedin, FILTER_VALIDATE_URL)
        || !is_array($linkedinParts)
        || !isset($linkedinParts['scheme'])
        || strtolower($linkedinParts['scheme']) !== 'https') {
        respond(false, 'Please enter a valid HTTPS LinkedIn profile URL.', 400);
    }
}

if (!isset($_FILES['resume']) || !is_array($_FILES['resume'])) {
    respond(false, 'Please attach your resume.', 400);
}

$resume = $_FILES['resume'];
if (!isset($resume['error'], $resume['size'], $resume['tmp_name'], $resume['name'])
    || !is_int($resume['error'])
    || !is_int($resume['size'])
    || !is_string($resume['tmp_name'])
    || !is_string($resume['name'])
    || $resume['error'] !== UPLOAD_ERR_OK) {
    respond(false, 'The resume upload failed. Please try again with a PDF, DOC, or DOCX file up to 5 MB.', 400);
}

$maxResumeSize = 5 * 1024 * 1024;
if ($resume['size'] < 1 || $resume['size'] > $maxResumeSize || !is_uploaded_file($resume['tmp_name'])) {
    respond(false, 'The resume must be a non-empty PDF, DOC, or DOCX file up to 5 MB.', 400);
}

$extension = strtolower(pathinfo($resume['name'], PATHINFO_EXTENSION));
$allowedMimeTypes = [
    'pdf' => ['application/pdf'],
    'doc' => ['application/msword', 'application/x-ole-storage'],
    'docx' => [
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'application/zip'
    ]
];
if (!isset($allowedMimeTypes[$extension])) {
    respond(false, 'Please upload a PDF, DOC, or DOCX resume.', 400);
}
if (!function_exists('finfo_open')) {
    respond(false, 'Resume validation is unavailable. Please try again later.', 503);
}

$fileInfo = finfo_open(FILEINFO_MIME_TYPE);
if ($fileInfo === false) {
    respond(false, 'Resume validation is unavailable. Please try again later.', 503);
}
$mimeType = finfo_file($fileInfo, $resume['tmp_name']);
finfo_close($fileInfo);
if (!is_string($mimeType) || !in_array($mimeType, $allowedMimeTypes[$extension], true)) {
    respond(false, 'The resume file type could not be verified. Please upload a PDF, DOC, or DOCX file.', 400);
}

$attachment = file_get_contents($resume['tmp_name']);
if ($attachment === false) {
    respond(false, 'The resume could not be read. Please upload it again.', 400);
}

if (!function_exists('mail')) {
    respond(false, 'Email delivery is not configured on this server. Please try again later.', 503);
}

$originalName = basename(str_replace('\\', '/', $resume['name']));
$safeFilename = preg_replace('/[^A-Za-z0-9._-]/', '_', $originalName);
if (!is_string($safeFilename) || $safeFilename === '' || $safeFilename[0] === '.') {
    $safeFilename = 'resume.' . $extension;
}
$safeFilename = substr($safeFilename, 0, 120);
$boundary = '=_iSecureOne_' . bin2hex(random_bytes(16));
$recipient = 'hr@isecureone.com';
$sender = 'no-reply@isecureone.com';
$subject = 'Career application - ' . $position;

$message = "A new career application was submitted.\n\n";
$message .= "Name: $name\n";
$message .= "Email: $email\n";
$message .= "Phone: $phone\n";
$message .= "Location: $location\n";
$message .= "Position: $position\n";
$message .= "Relevant experience: $experience\n";
$message .= 'LinkedIn: ' . ($linkedin !== '' ? $linkedin : 'Not provided') . "\n\n";
$message .= "Cover letter:\n" . ($coverLetter !== '' ? $coverLetter : 'Not provided') . "\n";

$headers = "From: iSecureOne Careers <$sender>\r\n";
$headers .= "Reply-To: $email\r\n";
$headers .= "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: multipart/mixed; boundary=\"$boundary\"\r\n";

$body = "--$boundary\r\n";
$body .= "Content-Type: text/plain; charset=UTF-8\r\n";
$body .= "Content-Transfer-Encoding: 8bit\r\n\r\n";
$body .= $message . "\r\n";
$body .= "--$boundary\r\n";
$body .= "Content-Type: $mimeType; name=\"$safeFilename\"\r\n";
$body .= "Content-Transfer-Encoding: base64\r\n";
$body .= "Content-Disposition: attachment; filename=\"$safeFilename\"\r\n\r\n";
$body .= chunk_split(base64_encode($attachment)) . "\r\n";
$body .= "--$boundary--\r\n";

$encodedSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';
if (mail($recipient, $encodedSubject, $body, $headers)) {
    respond(true, 'Your application has been sent to HR.');
}

respond(false, 'Your application could not be sent. Please try again later.', 500);
