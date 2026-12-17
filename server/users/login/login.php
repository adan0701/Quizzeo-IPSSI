<?php

require_once __DIR__ . '/../../config/auth.php';

requirePost();

$email = strtolower(trim(getPostText('email')));
$password = getPostText('password');

if ($email === '' || $password === '') {
    respondError('Les données fournies sont invalides.', 400);
}

$statement = $pdo->prepare('SELECT * FROM users WHERE mail = :email');
$statement->execute(['email' => $email]);
$user = $statement->fetch();

if (!$user || !password_verify($password, $user['password'])) {
    respondError('Identifiants invalides.', 401);
}

if (!$user['is_active']) {
    respondError('Votre compte est désactivé.', 403);
}

startSession();
session_regenerate_id(true);
$_SESSION['user_id'] = $user['id'];

$statement = $pdo->prepare('UPDATE users SET last_seen_at = now() WHERE id = :id');
$statement->execute(['id' => $user['id']]);

respond(['id' => $user['id'], 'role' => $user['role']]);
