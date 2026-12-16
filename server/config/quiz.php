<?php

function requireOwnedQuiz(PDO $pdo, $quizId, $userId) {
    $statement = $pdo->prepare(
        'SELECT id, owner_id, status FROM quizzes WHERE id = :quiz_id'
    );
    $statement->execute([
        'quiz_id' => $quizId,
    ]);
    $quiz = $statement->fetch();

    if(!$quiz) {
        respondError('Quiz non trouvé ou non possédé par l\'utilisateur.', 404);
    } else if ($quiz['owner_id'] !== $userId) {
        respondError('Vous ne possedez pas ce quiz.', 403);
    }
    return $quiz;
}