#!/usr/bin/env bash
# Build locally with Bun and sync the production bundle to the server.
# Usage: ./scripts/deploy_prod.sh [user@host] [port]
set -euo pipefail

REMOTE="${1:-root@mpalade.ro}"
PORT="${2:-31222}"
APP_DIR="/var/www/mpalade.ro/site"

command -v bun >/dev/null || { echo "bun is not installed — https://bun.sh"; exit 1; }

echo "==> Installing dependencies"
bun install --frozen-lockfile

echo "==> Linting"
bun run lint

echo "==> Building"
bun run build

echo "==> Staging .htaccess and robots.txt"
cp .htaccess dist/spa/
cp robots.txt dist/spa/

echo "==> Syncing to $REMOTE:$APP_DIR/dist/spa (port $PORT)"
rsync -az --delete -e "ssh -p $PORT" dist/spa/ "$REMOTE:$APP_DIR/dist/spa/"

echo "==> Fixing ownership and permissions (worker:www-data)"
ssh -p "$PORT" "$REMOTE" "chown -R worker:www-data $APP_DIR && chmod -R u+rwX,go+rX,go-w $APP_DIR"

echo "==> Done — https://mpalade.ro"
