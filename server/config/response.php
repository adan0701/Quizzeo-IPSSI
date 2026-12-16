<?php

function respond($data, $status = 200) {
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);
    exit;
}

function respondError($message, $status) {
    respond(['error' => $message], $status);
}

function handleUnexpectedError($error) {
    error_log((string) $error);
    respondError('Erreur interne du serveur.', 500);
}

set_exception_handler('handleUnexpectedError');
