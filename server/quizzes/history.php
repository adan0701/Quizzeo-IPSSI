<?php

require_once __DIR__ . '/../config/auth.php';

$user = requireRole($pdo, [Role::USER]);

$page = getPage();
$offset = ($page - 1) * 20;

$statement = $pdo->prepare(
    "SELECT quizzes.id, quizzes.title, quizzes.status, attempts.score,
     attempts.created_at AS answered_at,
     owners.first_name AS owner_first_name, owners.last_name AS owner_last_name,
     (SELECT SUM(questions.points) FROM questions WHERE questions.quiz_id = quizzes.id) AS total_points
     FROM attempts
     JOIN quizzes ON attempts.quiz_id = quizzes.id
     JOIN users AS owners ON quizzes.owner_id = owners.id
     WHERE attempts.user_id = :user_id
     ORDER BY attempts.id DESC
     LIMIT 20 OFFSET :offset"
);

$statement->execute([
    'user_id' => $user['id'],
    'offset' => $offset,
]);

respond(['quizzes' => $statement->fetchAll(), 'page' => $page]);