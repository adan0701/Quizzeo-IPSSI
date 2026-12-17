<?php

require_once __DIR__ . '/response.php';
require_once __DIR__ . '/request.php';
require_once __DIR__ . '/database.php';
require_once __DIR__ . '/roles.php';

function startSession() {
    if (session_status() === PHP_SESSION_NONE) {
        session_start(['cookie_httponly' => true, 'cookie_samesite' => 'Lax']);
    }
}

function requireLogin(PDO $pdo) {

    if (!isset($_COOKIE[session_name()])) {
        respondError('Connexion requise.', 401);
    }

    startSession();

    if (!isset($_SESSION['user_id'])) {
        respondError('Connexion requise.', 401);
    }

    $statement = $pdo->prepare('SELECT * FROM users WHERE id = :id');
    $statement->execute(['id' => $_SESSION['user_id']]);
    $user = $statement->fetch();

    if (!$user) {
        unset($_SESSION['user_id']);
        respondError('Connexion requise.', 401);
    }

    if (($_SESSION['password_hash'] ?? '') !== $user['password']) {
        unset($_SESSION['user_id']);
        respondError('Connexion requise.', 401);
    }

    if (!$user['is_active']) {
        unset($_SESSION['user_id']);
        respondError('Votre compte est désactivé.', 401);
    }

    return $user;
}

function requireRole(PDO $pdo, array $allowedRoles) {
    $user = requireLogin($pdo);
    $role = Role::tryFrom($user['role']);

    if (!in_array($role, $allowedRoles, true)) {
        respondError('Accès refusé.', 403);
    }

    return $user;
}
