#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
npm test
node --check dist/app.js
if [ -n "$(git status --porcelain)" ]; then
  echo 'Faça commit das alterações revisadas antes de publicar.' >&2
  exit 1
fi
git push origin main
git subtree push --prefix dist origin gh-pages
