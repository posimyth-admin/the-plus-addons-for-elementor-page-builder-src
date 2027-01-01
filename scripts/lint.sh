#!/usr/bin/env bash
# PHP 8.3 lint for this repo, self-contained -- run from anywhere:
#   bash scripts/lint.sh
#
# Exists because agentic's earlier commits cited a verification harness
# (scripts/verify-tpae.sh) that lives on the originating machine's outer
# workstation directory, not in this repo -- so "PASS" wasn't reproducible
# by anyone who didn't have that exact local layout. This script has no
# assumptions beyond "docker is running" and "you're inside this repo."
#
# PHP 8.3 to match production; the host running this may have a different
# (or no) PHP installed, and linting against a random version would be a
# check that looks green without meaning anything.
set -uo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
PHPIMG=php:8.3-cli

if ! docker info >/dev/null 2>&1; then
  echo "BLOCKED: docker daemon is not running -- this check could not run at all."
  echo "Not a pass. Start docker and re-run."
  exit 2
fi

docker image inspect "$PHPIMG" >/dev/null 2>&1 || docker pull -q "$PHPIMG" >/dev/null

echo "Linting $ROOT against $PHPIMG ..."
OUT="$(docker run --rm -v "$ROOT:/src:ro" -w /src "$PHPIMG" \
  sh -c 'find . -name "*.php" -not -path "./.git/*" -not -path "*/vendor/*" \
           -not -path "*/node_modules/*" -print0 | xargs -0 -P4 -n1 php -l' 2>&1)"

BAD="$(echo "$OUT" | grep -v '^No syntax errors' | grep -v '^$')"

if [ -n "$BAD" ]; then
  echo "$BAD"
  echo
  echo "== FAIL =="
  exit 1
fi

echo "== PASS =="
exit 0
