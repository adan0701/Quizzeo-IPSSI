<?php

require_once __DIR__ . '/../config/auth.php';

$user = requireRole($pdo, [Role::USER]);

$page = max(1, (int) ($_GET['page'] ?? 1));
$offset = ($page - 1) * 20;

$statement = $pdo->prepare(
    "SELECT quizzes.id, quizzes.title, quizzes.status, attempts.score,
     attempts.created_at AS answered_at
     FROM attempts
     JOIN quizzes ON attempts.quiz_id = quizzes.id
     WHERE attempts.user_id = :user_id
     ORDER BY attempts.id DESC
     LIMIT 20 OFFSET :offset"
);

$statement->execute([
    'user_id' => $user['id'],
    'offset' => $offset,
]);

respond(['quizzes' => $statement->fetchAll(), 'page' => $page]);