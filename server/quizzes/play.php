<?php

require_once __DIR__ . '/../config/auth.php';
require_once __DIR__ . '/../config/quiz.php';

$user = requireRole($pdo, [Role::USER]);

if ($_SERVER['REQUEST_METHOD'] === 'GET') {

    $token = $_GET['token'] ?? '';

    $quiz = requireOpenQuiz($pdo, $token, $user['id']);

    
    $statement = $pdo->prepare(
        'SELECT id, label, type, points 
        FROM questions 
        WHERE quiz_id = :quiz_id 
        ORDER BY id ASC'
    );

    $statement->execute([
        'quiz_id' => $quiz['id'],
    ]);

    $questions = $statement->fetchAll();


    $statement = $pdo->prepare(
        'SELECT choices.id, choices.question_id, choices.label 
        FROM choices 
        JOIN questions ON questions.id = choices.question_id
        WHERE questions.quiz_id = :quiz_id
        ORDER BY choices.id'
    );

    $statement->execute([
        'quiz_id' => $quiz['id'],
    ]);

    $choices = $statement->fetchAll();

    $choicesByQuestion = [];

    foreach ($choices as $choice) {
        $choicesByQuestion[$choice['question_id']][] = $choice;
    }

    foreach ($questions as $index => $question) {
        $questions[$index]['choices'] = $choicesByQuestion[$question['id']] ?? [];
    }

    respond(['title' => $quiz['title'], 'questions' => $questions]);

}

requirePost();

$token = getPostText('token');

$quiz = requireOpenQuiz($pdo, $token, $user['id']);

$answers = $_POST['answers'] ?? [];

if (!is_array($answers)) {
    respondError('Les réponses sont invalides.', 400);
}

$statement = $pdo->prepare(
    'SELECT id, label, type, points 
    FROM questions 
    WHERE quiz_id = :quiz_id 
    ORDER BY id ASC'
);

$statement->execute([
    'quiz_id' => $quiz['id'],
]);

$questions = $statement->fetchAll();


$score = null;
$rows = [];

$choiceStatement = $pdo->prepare(
    'SELECT is_correct
    FROM choices 
    WHERE id = :id AND question_id = :question_id'
);

foreach ($questions as $question) {
    $answer = $answers[$question['id']] ?? '';

    if (!isValidText($answer) || trim($answer) === '' ) {
        respondError('Toutes les questions doivent être répondues.', 400);
    }

    $choiceId = null;
    $freeText = null;

    if($question['type'] === 'free') {
        $freeText = trim($answer);
        if (mb_strlen($freeText) > 2000) {
            respondError('La réponse à la question "' . $question['label'] . '" est trop longue.', 400);
        }
    } else if ($question['type'] === 'qcm') {
        if (!ctype_digit($answer)) {
            respondError('La réponse à la question "' . $question['label'] . '" est invalide.', 400);
        }
        $choiceId = (int) $answer;
        $choiceStatement->execute([
            'id' => $choiceId,
            'question_id' => $question['id'],
        ]);
        $choice = $choiceStatement->fetch();

        if (!$choice) {
            respondError('Le choix n\'existe pas, ou vient d\'une autre question', 400);
        }

        if ($question['points'] !== null) {
            
            if ($score === null) {
                $score = 0;
            }
            if ($choice['is_correct']) {
                $score += $question['points'];
            }
        }
    }
    $rows[] = [
    'question_id' => $question['id'],
    'choice_id' => $choiceId,
    'free_text' => $freeText,
    ];
}

$pdo->beginTransaction();

$statement = $pdo->prepare(
    'INSERT INTO attempts (quiz_id, user_id, score) 
    VALUES (:quiz_id, :user_id, :score) 
    RETURNING id'
);

$statement->execute([
    'quiz_id' => $quiz['id'],
    'user_id' => $user['id'],
    'score' => $score,
]);

$attemptId = $statement->fetchColumn();


$statement = $pdo->prepare(
    'INSERT INTO answers (attempt_id, question_id, choice_id, free_text) 
    VALUES (:attempt_id, :question_id, :choice_id, :free_text)'
);

foreach ($rows as $row) {
    $statement->execute([
        'attempt_id' => $attemptId,
        'question_id' => $row['question_id'],
        'choice_id' => $row['choice_id'],
        'free_text' => $row['free_text'],
    ]);
}

$pdo->commit();

respond(['score' => $score], 201);





