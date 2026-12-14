<?php

require_once __DIR__ . '/../../config/database.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    exit('Méthode non autorisée.');
}

$identifier = $_POST['email'] ?? $_POST['username'] ?? '';
$password = $_POST['password'] ?? '';

if (!is_string($identifier) || !is_string($password)) {
    http_response_code(400);
    exit('Les données fournies sont invalides.');
}

$identifier = trim($identifier);

if ($identifier === '' || $password === '') {
    http_response_code(400);
    exit('Les données fournies sont invalides.');
}

if (filter_var($identifier, FILTER_VALIDATE_EMAIL) !== false) {
    $statement = $pdo->prepare(
        'SELECT mail, username, password FROM users WHERE mail = :identifier LIMIT 1'
    );
} elseif (preg_match('/^[a-zA-Z0-9_]{3,20}$/', $identifier) === 1) {
    $statement = $pdo->prepare(
        'SELECT mail, username, password FROM users WHERE username = :identifier LIMIT 1'
    );
} else {
    http_response_code(401);
    exit('Identifiants invalides.');
}

$statement->execute(['identifier' => $identifier]);
$user = $statement->fetch();

if (!$user || !password_verify($password, $user['password'])) {
    http_response_code(401);
    exit('Identifiants invalides.');
}

session_start();
session_regenerate_id(true);
$_SESSION['user'] = [
    'mail' => $user['mail'],
    'username' => $user['username'],
];

echo 'Connexion réussie.';