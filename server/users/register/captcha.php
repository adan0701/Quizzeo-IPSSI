<?php

require_once __DIR__ . '/../../config/auth.php';

$seed = getenv('CAPTCHA_SEED');

if (!$seed) {
    throw new Exception('CAPTCHA_SEED est manquant.');
}

$hash = hash_hmac('sha256', random_bytes(16), $seed);
$a = hexdec(substr($hash, 0, 8)) % 10 + 1;
$b = hexdec(substr($hash, 8, 8)) % 10 + 1;

startSession();
$_SESSION['captcha'] = (string) ($a + $b);

respond(['question' => "$a + $b"]);
