<?php

require_once __DIR__ . '/../../config/auth.php';

requirePost();

startSession();
session_unset();
session_destroy();

respond(['message' => 'Déconnexion réussie.']);
