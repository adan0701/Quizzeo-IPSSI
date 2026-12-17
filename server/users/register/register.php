<?php

require_once __DIR__ . '/../../config/auth.php';

requirePost();

$email = strtolower(trim(getPostText('email')));
$firstName = trim(getPostText('first_name'));
$lastName = trim(getPostText('last_name'));
$password = getPostText('password');
$role = getPostText('role');
$captcha = trim(getPostText('captcha'));

if (!isValidEmail($email) || !isValidName($firstName) || !isValidName($lastName) || !isValidPassword($password)) {
    respondError('Les données fournies sont invalides.', 400);
}

if (!in_array($role, ['user', 'school', 'enterprise'], true)) {
    respondError('Le rôle choisi est invalide.', 400);
}

startSession();
$expectedCaptcha = $_SESSION['captcha'] ?? '';
unset($_SESSION['captcha']);

if ($captcha === '' || $captcha !== $expectedCaptcha) {
    respondError('Le captcha est incorrect.', 400);
}

$statement = $pdo->prepare('SELECT id FROM users WHERE mail = :email');
$statement->execute(['email' => $email]);

if ($statement->fetch()) {
    respondError('Cette adresse mail est déjà utilisée.', 409);
}

$statement = $pdo->prepare(
    'INSERT INTO users (mail, first_name, last_name, password, role)
     VALUES (:email, :first_name, :last_name, :password, :role)'
);

try {
    $statement->execute([
        'email' => $email,
        'first_name' => $firstName,
        'last_name' => $lastName,
        'password' => password_hash($password, PASSWORD_DEFAULT),
        'role' => $role,
    ]);
} catch (PDOException $e) {
    if ($e->getCode() === '23505') {
        respondError('Cette adresse mail est déjà utilisée.', 409);
    }
    throw $e;
}

respond(['message' => 'Compte créé.'], 201);
