<?php

require_once __DIR__ . '/../config/auth.php';
require_once __DIR__ . '/../config/quiz.php';

$user = requireRole($pdo, [Role::SCHOOL, Role::ENTERPRISE]);

if($_SERVER['REQUEST_METHOD'] === 'GET') {

    $quizId = (int) ($_GET['quiz_id'] ?? 0);
    $quiz = requireOwnedQuiz($pdo, $quizId, $user['id']);

    $statement = $pdo->prepare(
        'SELECT id, label, type, points 
        FROM questions 
        WHERE quiz_id = :quiz_id 
        ORDER BY id ASC'
    );

    $statement->execute([
        'quiz_id' => $quizId,
    ]);

    $questions = $statement->fetchAll();

    $statement = $pdo->prepare(
        'SELECT choices.id, choices.question_id, choices.label, choices.is_correct 
        FROM choices 
        JOIN questions ON questions.id = choices.question_id
        WHERE questions.quiz_id = :quiz_id
        ORDER BY choices.id'
    );

    $statement->execute([
        'quiz_id' => $quizId,
    ]);

    $choices = $statement->fetchAll();

    $choicesByQuestion = [];

    foreach ($choices as $choice) {
        $choicesByQuestion[$choice['question_id']][] = $choice;
    }

    foreach ($questions as $index => $question) {
        $questions[$index]['choices'] = $choicesByQuestion[$question['id']] ?? [];
    }

    respond([
        'title' => $quiz['title'],
        'status' => $quiz['status'],
        'is_active' => $quiz['is_active'],
        'link_token' => $quiz['link_token'],
        'questions' => $questions,
    ]);

}

requirePost();

$quizId = (int) getPostText('quiz_id');
$label = trim(getPostText('label'));
$type = getPostText('type');

$points = null;
$choices = [];
$correctChoice = null;


$quiz = requireOwnedQuiz($pdo, $quizId, $user['id']);

if ($quiz['status'] !== 'draft') {
    respondError('Vous ne pouvez pas ajouter de questions à un quiz qui n\'est pas en statut brouillon.', 400);
}

$isShool = $user['role'] === Role::SCHOOL->value;


if ($label === "" || mb_strlen($label) > 255) {
    respondError('Le libellé est invalide.', 400);
}

if (!in_array($type, ['qcm', 'free'], true)) {
    respondError('Le type de question est invalide.', 400);
}

if ($isShool && $type !== 'qcm') {
    respondError('Les écoles ne peuvent créer que des questions de type QCM.', 400);
}

if ($isShool) {
    $points = (int) getPostText('points');
    if ($points < 1 || $points > 100) {
        respondError('Le nombre de points doit être compris entre 1 et 100.', 400);
    }
}

if($type === 'qcm') {
    $choices = $_POST['choices'] ?? [];
    if (!is_array($choices) || count($choices) < 2 || count($choices) > 10) {
        respondError('Le nombre de choix doit être compris entre 2 et 10.', 400);
    }
    $choices = array_values($choices);
    foreach ($choices as $index => $choice) {
        if (!isValidText($choice) || trim($choice) === "" || mb_strlen($choice) > 255) {
            respondError('Le choix ' . ($index + 1) . ' est invalide.', 400);
        }
    }
}

if ($isShool) {
    $correctChoice = getPostText('correct_choice');
    if (!ctype_digit($correctChoice)) {
        respondError('Le choix correct est invalide.', 400);
    }
    $correctChoice = (int) $correctChoice;

    if (!isset($choices[$correctChoice])) {
        respondError('Le choix correct est invalide.', 400);
    }
}

$pdo->beginTransaction();

$statement = $pdo->prepare(
    'INSERT INTO questions (quiz_id, label, type, points)
     VALUES (:quiz_id, :label, :type, :points)
     RETURNING id'
);

$statement->execute([
    'quiz_id' => $quizId,
    'label' => $label,
    'type' => $type,
    'points' => $points,
]);
$questionId = $statement->fetchColumn();

$statement = $pdo->prepare(
    'INSERT INTO choices (question_id, label, is_correct)
     VALUES (:question_id, :label, :is_correct)'
);

foreach ($choices as $index => $choice) {
    $statement->execute([
        'question_id' => $questionId,
        'label' => trim($choice),
        'is_correct' => $index === $correctChoice ? 'true' : 'false',
    ]);
}

$pdo->commit();

respond(['id' => $questionId], 201);