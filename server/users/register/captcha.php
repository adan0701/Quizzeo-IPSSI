<?php

require_once __DIR__ . '/../../config/auth.php';

$a = random_int(1, 10);
$b = random_int(1, 10);

startSession();
$_SESSION['captcha'] = (string) ($a + $b);

respond(['question' => "$a + $b"]);
