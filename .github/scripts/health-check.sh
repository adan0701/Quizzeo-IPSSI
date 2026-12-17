#!/usr/bin/env bash
set -euo pipefail

SITE=${1:?"usage: health-check.sh <url du site>"}

check() {
    local name=$1
    shift
    for _ in 1 2 3 4 5 6; do
        if "$@"; then
            echo "ok - $name"
            return 0
        fi
        sleep 5
    done
    echo "ECHEC - $name" >&2
    exit 1
}

serves_front() {
    curl -fsS "$SITE$1" | grep -q 'id="root"'
}

backend_answers() {
    curl -fsS "$SITE/api/users/register/captcha.php" | grep -q '"question"'
}

is_hidden() {
    [ "$(curl -sS -o /dev/null -w '%{http_code}' "$SITE$1")" = 404 ]
}

check "page d'accueil" serves_front /
check "route du front servie par index.html" serves_front /quiz/inconnu
check "back et base de donnees" backend_answers
check "schema.sql non accessible" is_hidden /api/config/schema.sql
check "config PHP non accessible" is_hidden /api/config/database.php
