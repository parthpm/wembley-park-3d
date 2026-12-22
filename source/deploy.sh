#!/bin/bash
# Publishes only the playable files to the gh-pages branch, which GitHub Pages serves.
set -e
cd "$(dirname "$0")/.."
bash source/check.sh
D=$(mktemp -d); trap 'rm -rf "$D"' EXIT
cp index.html credits.html docs/hero.jpg "$D"; cp -R data "$D/data"; mkdir "$D/docs"; cp docs/hero.jpg docs/start.webp "$D/docs"; touch "$D/.nojekyll"
R=$(git remote get-url origin); cd "$D"
git init -q -b gh-pages; git add -A; git commit -q -m "Publish site"; git push -q -f "$R" gh-pages
echo "Published: https://parthpm.github.io/wembley-park-3d/"
