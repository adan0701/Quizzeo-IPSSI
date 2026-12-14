<?php

require_once __DIR__ . '/../../config/database.php';

function validateEmail($email) {
    return is_string($email) && filter_var($email, FILTER_VALIDATE_EMAIL) !== false;
}
function validateUsername($username) {
    return is_string($username) && preg_match('/^[a-zA-Z0-9_]{3,20}$/', $username) === 1;
}

$email = $_POST['email'] ?? '';
$username = $_POST['username'] ?? '';
$password = $_POST['password'] ?? '';

if (!is_string($email) || !is_string($username) || !is_string($password)) {
    http_response_code(400);
    exit('Les données fournies sont invalides.');
}

$email = trim($email);
$username = trim($username);

if (!validateEmail($email) || !validateUsername($username) || $password === '') {
    http_response_code(400);
    exit('Les données fournies sont invalides.');
}

$hashedPassword = password_hash($password, PASSWORD_DEFAULT);
$insertinto = $pdo->prepare(
    'INSERT INTO users (mail, username, password) VALUES (:email, :username, :password)'
);

$insertinto->execute([
    'email' => $email,
    'username' => $username,
    'password' => $hashedPassword,
]);