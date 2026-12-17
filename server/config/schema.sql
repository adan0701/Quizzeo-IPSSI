CREATE TABLE IF NOT EXISTS users (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    mail VARCHAR(255) NOT NULL UNIQUE,
    password TEXT NOT NULL,
    role VARCHAR(20) NOT NULL DEFAULT 'user',
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    is_active BOOLEAN NOT NULL DEFAULT true,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL
);

ALTER TABLE users ADD COLUMN IF NOT EXISTS last_seen_at TIMESTAMPTZ;

CREATE TABLE IF NOT EXISTS quizzes (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    owner_id BIGINT NOT NULL REFERENCES users (id),
    title VARCHAR(255) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'launched', 'finished')),
    is_active BOOLEAN NOT NULL DEFAULT true,
    link_token VARCHAR(64) NOT NULL UNIQUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS questions (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    quiz_id BIGINT NOT NULL REFERENCES quizzes (id) ON DELETE CASCADE,
    label TEXT NOT NULL,
    type VARCHAR(10) NOT NULL CHECK (type IN ('qcm', 'free')),
    points INTEGER CHECK (points > 0)
);

CREATE TABLE IF NOT EXISTS choices (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    question_id BIGINT NOT NULL REFERENCES questions (id) ON DELETE CASCADE,
    label TEXT NOT NULL,
    is_correct BOOLEAN NOT NULL DEFAULT false,
    UNIQUE (id, question_id)
);

CREATE TABLE IF NOT EXISTS attempts (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    quiz_id BIGINT NOT NULL REFERENCES quizzes (id),
    user_id BIGINT NOT NULL REFERENCES users (id),
    score INTEGER CHECK (score >= 0),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    UNIQUE (quiz_id, user_id)
);

CREATE TABLE IF NOT EXISTS answers (
    attempt_id BIGINT NOT NULL REFERENCES attempts (id) ON DELETE CASCADE,
    question_id BIGINT NOT NULL REFERENCES questions (id),
    choice_id BIGINT,
    free_text TEXT,
    PRIMARY KEY (attempt_id, question_id),
    FOREIGN KEY (choice_id, question_id) REFERENCES choices (id, question_id),
    CHECK (num_nonnulls(choice_id, free_text) = 1)
);

CREATE TABLE IF NOT EXISTS login_attempts (
    mail TEXT NOT NULL,
    ip_address VARCHAR(45) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX IF NOT EXISTS users_single_admin ON users (role) WHERE role = 'admin';

CREATE UNIQUE INDEX IF NOT EXISTS choices_one_correct ON choices (question_id) WHERE is_correct;

CREATE INDEX IF NOT EXISTS quizzes_owner_id ON quizzes (owner_id);
CREATE INDEX IF NOT EXISTS questions_quiz_id ON questions (quiz_id);
CREATE INDEX IF NOT EXISTS choices_question_id ON choices (question_id);
CREATE INDEX IF NOT EXISTS attempts_user_id ON attempts (user_id);
