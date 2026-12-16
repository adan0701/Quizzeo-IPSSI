<?php

require_once __DIR__ . '/../config/auth.php';

requirePost();
$user = requireRole($pdo, [Role::SCHOOL, Role::ENTERPRISE]);

$title = trim(getPostText('title'));

if ($title === "" || mb_strlen($title) > 255) {
    respondError('Le titre est invalide.', 400);
}

$tokenLink = bin2hex(random_bytes(16));

$statement = $pdo->prepare(
    'INSERT INTO quizzes (title, owner_id, link_token)
     VALUES (:title, :owner_id, :link_token)
     RETURNING id'
);

$statement->execute([
    'owner_id' => $user['id'],
    'title' => $title,
    'link_token' => $tokenLink,
]);

$quizId = $statement->fetchColumn();

respond(['id' => $quizId], 201);