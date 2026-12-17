<?php

require_once __DIR__ . '/../../config/auth.php';

requirePost();

$email = strtolower(trim(getPostText('email')));
$password = getPostText('password');

if ($email === '' || $password === '') {
    respondError('Les données fournies sont invalides.', 400);
}

$ip = $_SERVER['REMOTE_ADDR'];

$statement = $pdo->prepare(
    "SELECT COUNT(*) 
    FROM login_attempts 
    WHERE mail = :email AND ip_address = :ip AND created_at > (NOW() - INTERVAL '15 minutes')"
    );

$statement->execute([
    'email' => $email,
    'ip' => $ip
    ]);

$loginAttempts = $statement->fetchColumn();

if ($loginAttempts >= 5) {
    respondError('Trop de tentatives de connexion. Veuillez réessayer plus tard.', 429);
}

$statement = $pdo->prepare('SELECT * FROM users WHERE mail = :email');
$statement->execute(['email' => $email]);
$user = $statement->fetch();

if (!$user || !password_verify($password, $user['password'])) {
    $pdo->exec("DELETE FROM login_attempts WHERE created_at < NOW() - INTERVAL '15 minutes'");

    $statement = $pdo->prepare(
        'INSERT INTO login_attempts (mail, ip_address)
        VALUES (:email, :ip)'
    );

    $statement->execute([
        'email' => $email,
        'ip' => $ip,
    ]);

    respondError('Identifiants invalides.', 401);
}

if (!$user['is_active']) {
    respondError('Votre compte est désactivé.', 403);
}

$statement = $pdo->prepare(
    'DELETE FROM login_attempts
    WHERE mail = :email AND ip_address = :ip'
);

$statement->execute([
    'email' => $email,
    'ip' => $ip,
]);

startSession();
session_regenerate_id(true);
$_SESSION['user_id'] = $user['id'];
$_SESSION['password_hash'] = $user['password'];

$statement = $pdo->prepare('UPDATE users SET last_seen_at = now() WHERE id = :id');
$statement->execute(['id' => $user['id']]);

respond(['id' => $user['id'], 'role' => $user['role']]);
