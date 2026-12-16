<?php

function requirePost() {
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        respondError('Méthode non autorisée.', 405);
    }
}

function getPostText($name) {
    $value = $_POST[$name] ?? '';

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
