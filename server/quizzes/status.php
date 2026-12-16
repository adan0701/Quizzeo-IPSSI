<?php

require_once __DIR__ . '/../config/auth.php';
require_once __DIR__ . '/../config/quiz.php';

requirePost();

$user = requireRole($pdo, [Role::SCHOOL, Role::ENTERPRISE]);

$quizId = (int) getPostText('quiz_id');
$newStatus = getPostText('status');

$quiz = requireOwnedQuiz($pdo, $quizId, $user['id']);

$canLaunch = $quiz['status'] === 'draft' && $newStatus === 'launched';

$canFinish = $quiz['status'] === 'launched' && $newStatus === 'finished';

if (!$canLaunch && !$canFinish) {
    respondError('Ce changement de statut est impossible.', 400);
}

if ($canLaunch) {
    $statement = $pdo->prepare(
        'SELECT COUNT(*) 
        FROM questions 
        WHERE quiz_id = :quiz_id'
    );

    $statement->execute([
        'quiz_id' => $quizId,
    ]);

    $questionCount = (int) $statement->fetchColumn();
    if ($questionCount === 0) {
        respondError('Ajoutez au moins une question avant de lancer le quiz.', 400);
    }
}

$statement = $pdo->prepare(
    'UPDATE quizzes 
    SET status = :status  
    WHERE id = :id'
);

$statement->execute([
    'status' => $newStatus,
    'id' => $quizId,
]);

respond(['status' => $newStatus]);
