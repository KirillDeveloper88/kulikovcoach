#!/bin/sh
# Публикация сайта на GitHub Pages.
#   ./deploy.sh          — обновить и код в main, и сборку на сайте
#   ./deploy.sh --site   — обновить только сборку (если меняли тексты/стили)
set -e
cd "$(dirname "$0")"

REMOTE="$(git remote get-url origin)"
REPO="$(basename "$REMOTE" .git)"

echo "→ сборка для подпапки /$REPO/"
rm -rf dist
BASE_PATH="/$REPO/" npm run build
touch dist/.nojekyll

echo "→ публикация сборки в ветку gh-pages"
cd dist
rm -rf .git
git init -q -b gh-pages
git add -A
git -c user.name="$(git -C .. config user.name)" \
    -c user.email="$(git -C .. config user.email)" \
    commit -q -m "Deploy: сборка сайта"
git push --force origin gh-pages:gh-pages
cd ..

if [ "$1" != "--site" ]; then
  echo "→ публикация исходников в main"
  git push origin main
fi

echo
echo "Готово. Сайт: https://$(git remote get-url origin | sed -E 's#.*github.com[:/]([^/]+)/.*#\1#').github.io/$REPO/"
echo "Обновление занимает 1–2 минуты."
