<?php

require_once __DIR__ . '/../../config/auth.php';

requireRole($pdo, [Role::ADMIN]);

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $page = max(1, (int) ($_GET['page'] ?? 1));
    $offset = ($page - 1) * 20;

    $users = $pdo->query(
        "SELECT id, mail, first_name, last_name, role, is_active, created_at
         FROM users
         ORDER BY id
         LIMIT 20 OFFSET $offset"
    )->fetchAll();

    $quizzes = $pdo->query(
        "SELECT quizzes.id, quizzes.title, quizzes.status, quizzes.is_active, quizzes.created_at,
                quizzes.owner_id, users.first_name, users.last_name
         FROM quizzes
         JOIN users ON users.id = quizzes.owner_id
         ORDER BY quizzes.id
         LIMIT 20 OFFSET $offset"
    )->fetchAll();

    respond(['users' => $users, 'quizzes' => $quizzes, 'page' => $page]);
}

requirePost();

$type = getPostText('type');
$id = (int) getPostText('id');
$isActive = getPostText('is_active');

if ($id < 1 || !in_array($isActive, ['true', 'false'], true)) {
    respondError('Les données fournies sont invalides.', 400);
}

if ($type === 'user') {
    $sql = "UPDATE users SET is_active = :is_active WHERE id = :id AND role <> 'admin'";
    $notFoundMessage = 'Utilisateur introuvable ou non modifiable.';
} elseif ($type === 'quiz') {
    $sql = 'UPDATE quizzes SET is_active = :is_active WHERE id = :id';
    $notFoundMessage = 'Quiz introuvable.';
} else {
    respondError('Les données fournies sont invalides.', 400);
}

$statement = $pdo->prepare($sql);
$statement->execute(['is_active' => $isActive, 'id' => $id]);

if ($statement->rowCount() === 0) {
    respondError($notFoundMessage, 404);
}

respond(['message' => 'Modification enregistrée.']);
