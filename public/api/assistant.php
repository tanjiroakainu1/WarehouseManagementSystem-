<?php
/**
 * PrimeFlow AI proxy — keeps the API key server-side only.
 * Never expose provider details to the browser.
 */
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    header('Access-Control-Allow-Origin: *');
    header('Access-Control-Allow-Methods: POST, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type');
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
    exit;
}

function loadEnvFile(string $path): array
{
    $vars = [];
    if (!is_readable($path)) {
        return $vars;
    }
    foreach (file($path, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) as $line) {
        $line = trim($line);
        if ($line === '' || str_starts_with($line, '#')) {
            continue;
        }
        $pos = strpos($line, '=');
        if ($pos === false) {
            continue;
        }
        $key = trim(substr($line, 0, $pos));
        $value = trim(substr($line, $pos + 1));
        $vars[$key] = trim($value, "\"'");
    }
    return $vars;
}

$root = dirname(__DIR__, 2);
$env = loadEnvFile($root . '/.env');
$apiKey = $env['OPENROUTER_API_KEY'] ?? '';
$model = $env['OPENROUTER_MODEL'] ?? 'openrouter/free';

if ($apiKey === '') {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'Assistant is not configured. Contact your administrator.']);
    exit;
}

$raw = file_get_contents('php://input');
$payload = json_decode($raw ?: '[]', true);
if (!is_array($payload)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Invalid request body']);
    exit;
}

$messages = $payload['messages'] ?? null;
if (!is_array($messages) || count($messages) === 0) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Messages are required']);
    exit;
}

$system = $payload['system'] ?? '';
$outMessages = [];
if (is_string($system) && $system !== '') {
    $outMessages[] = ['role' => 'system', 'content' => $system];
}
foreach ($messages as $msg) {
    if (!is_array($msg)) {
        continue;
    }
    $role = $msg['role'] ?? '';
    $content = trim((string) ($msg['content'] ?? ''));
    if ($content === '' || !in_array($role, ['user', 'assistant'], true)) {
        continue;
    }
    $outMessages[] = ['role' => $role, 'content' => $content];
}

if (count($outMessages) === 0) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'No valid messages']);
    exit;
}

$body = json_encode([
    'model' => $model,
    'messages' => $outMessages,
    'temperature' => 0.7,
    'max_tokens' => 2048,
]);

$ch = curl_init('https://openrouter.ai/api/v1/chat/completions');
curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_HTTPHEADER => [
        'Content-Type: application/json',
        'Authorization: Bearer ' . $apiKey,
        'HTTP-Referer: https://primeflow-wms.local',
        'X-Title: PrimeFlow WMS Assistant',
    ],
    CURLOPT_POSTFIELDS => $body,
    CURLOPT_TIMEOUT => 60,
]);

$response = curl_exec($ch);
$status = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
$curlError = curl_error($ch);
curl_close($ch);

if ($response === false) {
    http_response_code(502);
    echo json_encode(['ok' => false, 'error' => 'Assistant is temporarily unavailable. Please try again.']);
    exit;
}

$data = json_decode($response, true);
if ($status >= 400 || !is_array($data)) {
    http_response_code(502);
    echo json_encode(['ok' => false, 'error' => 'Assistant could not respond right now. Please try again.']);
    exit;
}

$reply = trim((string) ($data['choices'][0]['message']['content'] ?? ''));
if ($reply === '') {
    http_response_code(502);
    echo json_encode(['ok' => false, 'error' => 'Empty response from assistant.']);
    exit;
}

echo json_encode(['ok' => true, 'reply' => $reply]);
