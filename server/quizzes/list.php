<?php

require_once __DIR__ . '/../config/auth.php';

$user = requireRole($pdo, [Role::SCHOOL, Role::ENTERPRISE]);

$page = max(1, (int) ($_GET['page'] ?? 1));
$offset = ($page - 1) * 20;

$statement = $pdo->prepare(
    "SELECT quizzes.id, quizzes.title, quizzes.status, quizzes.is_active,
     quizzes.link_token, quizzes.created_at, COUNT(attempts.id) AS attempts_count
     FROM quizzes
     LEFT JOIN attempts ON attempts.quiz_id = quizzes.id
     WHERE quizzes.owner_id = :owner_id
     GROUP BY quizzes.id
     ORDER BY quizzes.id DESC
     LIMIT 20 OFFSET :offset"
);

$statement->execute([
    'owner_id' => $user['id'],
    'offset' => $offset,
]);

respond(['quizzes' => $statement->fetchAll(), 'page' => $page]);