<?php

function requirePost() {
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        respondError('Méthode non autorisée.', 405);
    }
}

function isValidText($value) {
    return is_string($value) && mb_check_encoding($value, 'UTF-8') && !str_contains($value, "\0");
}

function getPostText($name) {
    $value = $_POST[$name] ?? '';
    if (!isValidText($value)) {
        respondError("Le texte contient des caractères invalides.", 400);
    }

    return is_string($value) ? $value : '';
}

function isValidEmail($email) {
    return strlen($email) <= 255 && filter_var($email, FILTER_VALIDATE_EMAIL) !== false;
}

function isValidName($name) {
    return preg_match('/^.{1,100}$/u', $name) === 1;
}

function isValidPassword($password) {
    return $password !== '' && strlen($password) <= 72 && !str_contains($password, "\0");
}

function getPage() {
    return min(max(1, (int) ($_GET['page'] ?? 1)), 100000);
}