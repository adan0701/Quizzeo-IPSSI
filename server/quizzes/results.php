<?php

require_once __DIR__ . '/../config/auth.php';
require_once __DIR__ . '/../config/quiz.php';

$user = requireRole($pdo, [Role::SCHOOL, Role::ENTERPRISE]);

if($_SERVER['REQUEST_METHOD'] === 'GET') {
    $quizId = (int) ($_GET['quiz_id'] ?? 0);
    $quiz = requireOwnedQuiz($pdo, $quizId, $user['id']);

    if ($quiz['status'] !== 'finished') {
        respondError('Les résultats sont disponibles quand le quiz est terminé.', 400);
    }

    $statement = $pdo->prepare(
            "SELECT users.first_name, users.last_name, attempts.score, attempts.created_at AS answered_at
        FROM attempts
        JOIN users ON users.id = attempts.user_id
        WHERE attempts.quiz_id = :quiz_id
        ORDER BY attempts.score DESC NULLS LAST, users.last_name, users.first_name"
    );

    $statement->execute([
        'quiz_id' => $quizId,
    ]);

    $participants = $statement->fetchAll();


    if ($user['role'] === Role::SCHOOL->value) {
        $statement = $pdo->prepare(
            "SELECT SUM(points) AS total_points
            FROM questions
            WHERE quiz_id = :quiz_id"
        );

        $statement->execute([
            'quiz_id' => $quizId
        ]);

        $totalPoints = (int) $statement->fetchColumn();

        respond(['title' => $quiz['title'], 'participants' => $participants, 'total_points' => $totalPoints]);
    }

    $statement = $pdo->prepare(
        "SELECT questions.id AS question_id, questions.label AS question_label, choices.id AS choice_id, 
        choices.label AS choice_label, COUNT(answers.choice_id) AS answers_count
        FROM choices
        JOIN questions ON questions.id = choices.question_id
        LEFT JOIN answers ON choices.id = answers.choice_id
        WHERE questions.quiz_id = :quiz_id
        GROUP BY questions.id, choices.id
        ORDER BY questions.id, choices.id"
    );

    $statement->execute([
        'quiz_id' => $quizId,
    ]);

    $choices = $statement->fetchAll();

    $participantsCount = count($participants);
    foreach ($choices as $index => $choice) {
        $percentage = 0;
        if ($participantsCount > 0) {
            $percentage = round(($choice['answers_count'] / $participantsCount) * 100, 2);
        }
        $choices[$index]['percentage'] = $percentage;
        
    }
    
    $statement = $pdo->prepare(
        "SELECT questions.id AS question_id, questions.label AS question_label, answers.free_text,
        users.first_name, users.last_name
        FROM answers
        JOIN questions ON questions.id = answers.question_id
        JOIN attempts ON attempts.id = answers.attempt_id
        JOIN users ON users.id = attempts.user_id
        WHERE questions.quiz_id = :quiz_id AND answers.free_text IS NOT NULL
        ORDER BY questions.id, answers.attempt_id"
    );

    $statement->execute([
        'quiz_id' => $quizId,
    ]);
    
    $freeTextAnswers = $statement->fetchAll();


    respond(['title' => $quiz['title'], 'participants' => $participants, 'choices' => $choices, 'free_answers' => $freeTextAnswers]);

}

respondError('Méthode non autorisée.', 405);