<?php

function requireOwnedQuiz(PDO $pdo, $quizId, $userId) {
    $statement = $pdo->prepare(
        'SELECT id, owner_id, title, status, is_active, link_token FROM quizzes WHERE id = :quiz_id'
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

function requireOpenQuiz($pdo, $token, $userId) {
    if (!isValidText($token)) {
        respondError('Quiz introuvable.', 404);
    }

    $statement = $pdo->prepare(
        'SELECT quizzes.id, quizzes.title, quizzes.status, quizzes.is_active, users.is_active AS owner_is_active
        FROM quizzes 
        JOIN users ON quizzes.owner_id = users.id
        WHERE link_token = :token'
    );
    $statement->execute([
        'token' => $token,
    ]);
    $quiz = $statement->fetch();

    if (!$quiz || $quiz['status'] === 'draft') {
        respondError('Quiz introuvable.', 404);
    }

    if(!$quiz['is_active'] || $quiz['status'] === 'finished' || !$quiz['owner_is_active']) {
        respondError('Ce quiz n\'est plus disponible.', 403);
    }

    $statement = $pdo->prepare(
        'SELECT id 
        FROM attempts 
        WHERE quiz_id = :quiz_id AND user_id = :user_id'
    );
    $statement->execute([
        'quiz_id' => $quiz['id'],
        'user_id' => $userId,
    ]);
    $attempt = $statement->fetch();

    if ($attempt) {
        respondError('Vous avez déjà répondu à ce quiz.', 409);
    }

    return $quiz;
}