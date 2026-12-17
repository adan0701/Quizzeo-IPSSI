<?php

require_once __DIR__ . '/../../config/auth.php';

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $user = requireLogin($pdo);

    respond([
        'id' => $user['id'],
        'mail' => $user['mail'],
        'first_name' => $user['first_name'],
        'last_name' => $user['last_name'],
        'role' => $user['role'],
    ]);
}

requirePost();
$user = requireRole($pdo, [Role::USER, Role::SCHOOL, Role::ENTERPRISE]);

$email = strtolower(trim(getPostText('email')));
$firstName = trim(getPostText('first_name'));
$lastName = trim(getPostText('last_name'));
$newPassword = getPostText('new_password');
$currentPassword = getPostText('current_password');

if (!isValidEmail($email) || !isValidName($firstName) || !isValidName($lastName)) {
    respondError('Les données fournies sont invalides.', 400);
}

$emailChanged = $email !== $user['mail'];
$passwordChanged = $newPassword !== '';

if ($passwordChanged && !isValidPassword($newPassword)) {
    respondError('Le nouveau mot de passe est invalide.', 400);
}

if ($emailChanged || $passwordChanged) {
    if (!password_verify($currentPassword, $user['password'])) {
        respondError('Le mot de passe actuel est incorrect.', 400);
    }
}

$statement = $pdo->prepare('SELECT id FROM users WHERE mail = :email AND id <> :id');
$statement->execute(['email' => $email, 'id' => $user['id']]);

if ($statement->fetch()) {
    respondError('Cette adresse mail est déjà utilisée.', 409);
}

$passwordHash = $user['password'];
if ($passwordChanged) {
    $passwordHash = password_hash($newPassword, PASSWORD_DEFAULT);
}

$statement = $pdo->prepare(
    'UPDATE users
     SET mail = :email, first_name = :first_name, last_name = :last_name, password = :password
     WHERE id = :id'
);


try {
    $statement->execute([
        'email' => $email,
        'first_name' => $firstName,
        'last_name' => $lastName,
        'password' => $passwordHash,
        'id' => $user['id'],
    ]);
} catch (PDOException $e) {
    if ($e->getCode() === '23505') {
        respondError('Cette adresse mail est déjà utilisée.', 409);
    }
    throw $e;
}

$_SESSION['password_hash'] = $passwordHash;

respond(['message' => 'Profil mis à jour.']);
