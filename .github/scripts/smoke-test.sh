#!/usr/bin/env bash
set -euo pipefail

API=${1:?"usage: smoke-test.sh <url du back>"}
TMP=$(mktemp -d)
trap 'rm -rf "$TMP"' EXIT
RUN="$(date +%s)$RANDOM"
PASSWORD=$(openssl rand -hex 12)

call() {
    local jar=$1 expected=$2 path=$3
    shift 3
    local status
    status=$(curl -sS -o "$TMP/body" -w '%{http_code}' -b "$TMP/$jar.jar" -c "$TMP/$jar.jar" "$@" "$API$path")
    if [ "$status" != "$expected" ]; then
        echo "ECHEC $path : attendu $expected, recu $status" >&2
        cat "$TMP/body" >&2
        echo >&2
        exit 1
    fi
    cat "$TMP/body"
}

expect() {
    if [ "$2" != "$3" ]; then
        echo "ECHEC $1 : attendu '$3', recu '$2'" >&2
        exit 1
    fi
    echo "ok - $1"
}

signup() {
    local jar=$1 role=$2 question answer
    question=$(call "$jar" 200 /users/register/captcha.php | jq -r .question)
    [[ $question =~ ^[0-9]+\ \+\ [0-9]+$ ]] || { echo "ECHEC captcha : '$question'" >&2; exit 1; }
    answer=$(( ${question% + *} + ${question#* + } ))
    call "$jar" 400 /users/register/register.php --data-urlencode "email=$jar-$RUN@smoke.test" \
        -d first_name=Smoke -d last_name=Test --data-urlencode "password=$PASSWORD" -d "role=$role" -d captcha=0 >/dev/null
    question=$(call "$jar" 200 /users/register/captcha.php | jq -r .question)
    answer=$(( ${question% + *} + ${question#* + } ))
    call "$jar" 201 /users/register/register.php --data-urlencode "email=$jar-$RUN@smoke.test" \
        -d first_name=Smoke -d last_name=Test --data-urlencode "password=$PASSWORD" -d "role=$role" -d "captcha=$answer" >/dev/null
    call "$jar" 401 /users/login/login.php --data-urlencode "email=$jar-$RUN@smoke.test" -d password=mauvais >/dev/null
    call "$jar" 200 /users/login/login.php --data-urlencode "email=$jar-$RUN@smoke.test" --data-urlencode "password=$PASSWORD" >/dev/null
    expect "inscription et connexion $role" "$(call "$jar" 200 /users/profile/profile.php | jq -r .role)" "$role"
}

call anonymous 401 /users/profile/profile.php >/dev/null
echo "ok - profil refuse sans connexion"

signup school school
signup player user

call player 403 /quizzes/create.php -d title=Interdit >/dev/null
echo "ok - un utilisateur ne peut pas creer de quiz"

QUIZ_ID=$(call school 201 /quizzes/create.php -d title=Smoke | jq -r .id)
call school 201 /quizzes/questions.php -d "quiz_id=$QUIZ_ID" -d label=Question -d type=qcm -d points=2 \
    -d 'choices[]=Bonne' -d 'choices[]=Mauvaise' -d correct_choice=0 >/dev/null
call school 200 /quizzes/status.php -d "quiz_id=$QUIZ_ID" -d status=launched >/dev/null
TOKEN=$(call school 200 '/quizzes/list.php?page=1' | jq -r --arg id "$QUIZ_ID" '.quizzes[] | select((.id | tostring) == $id) | .link_token')
expect "quiz cree et lance" "${#TOKEN}" 32

PLAY=$(call player 200 "/quizzes/play.php?token=$TOKEN")
QUESTION_ID=$(jq -r '.questions[0].id' <<<"$PLAY")
CHOICE_ID=$(jq -r '.questions[0].choices[] | select(.label == "Bonne") | .id' <<<"$PLAY")
SCORE=$(call player 201 /quizzes/play.php -d "token=$TOKEN" -d "answers[$QUESTION_ID]=$CHOICE_ID" | jq -r .score)
expect "score apres reponse" "$SCORE" 2
call player 409 "/quizzes/play.php?token=$TOKEN" >/dev/null
echo "ok - impossible de repondre deux fois"

call school 200 /quizzes/status.php -d "quiz_id=$QUIZ_ID" -d status=finished >/dev/null
RESULTS=$(call school 200 "/quizzes/results.php?quiz_id=$QUIZ_ID")
expect "resultats du quiz" "$(jq -c '[(.participants | length), .total_points]' <<<"$RESULTS")" "[1,2]"
expect "historique du joueur" "$(call player 200 '/quizzes/history.php?page=1' | jq -r '.quizzes[0].score')" 2

call player 200 /users/logout/logout.php -X POST >/dev/null
call player 401 /users/profile/profile.php >/dev/null
echo "ok - deconnexion"

echo "Tous les tests sont passes."
