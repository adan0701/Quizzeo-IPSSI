#!/usr/bin/env bash
set -euo pipefail

RELEASE=${1:?"usage: activate.sh <commit sha>"}
[[ $RELEASE =~ ^[0-9a-f]{40}$ ]] || { echo "Nom de version invalide : $RELEASE" >&2; exit 1; }

APP=/var/www/quizzeo
DIR="$APP/releases/$RELEASE"
KEEP=5

set -a
. /etc/quizzeo/quizzeo.env
set +a

PGPASSWORD="$DB_PASSWORD" psql -h "$DB_HOST" -p "$DB_PORT" -U "$DB_USER" -d "$DB_NAME" \
    -v ON_ERROR_STOP=1 -q -f "$DIR/server/config/schema.sql"

ln -sfn "$DIR" "$APP/current.next"
mv -Tf "$APP/current.next" "$APP/current"

sudo -n /usr/bin/systemctl reload "php$PHP_VERSION-fpm"

cd "$APP/releases"
OLD=$(ls -1t | grep -E '^[0-9a-f]{40}$' | grep -vx "$RELEASE" | tail -n +"$KEEP" || true)
if [ -n "$OLD" ]; then
    xargs rm -rf -- <<<"$OLD"
fi

echo "Version $RELEASE en ligne."
