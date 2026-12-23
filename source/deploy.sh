#!/bin/bash
# Publishes only the playable files to the gh-pages branch, which GitHub Pages serves.
# The commit is made in this repository on top of what was published last, so only files that changed are sent (whole site: about 40 MB).
# DRY=1 makes the commit and says how much would be sent, without sending.
set -e
cd "$(dirname "$0")/.."
bash source/check.sh
export GIT_SSH_COMMAND="ssh -o ServerAliveInterval=15 -o ServerAliveCountMax=4"
D=$(mktemp -d); trap 'rm -rf "$D"' EXIT; mkdir "$D/site"
# PRINTS=1 lays out the page whose files carry a print of their content and are kept by the visitor (site.py); without it the page goes out as it lies here
if [ -n "$PRINTS" ]; then python3 source/site.py "$D/site"; else mkdir -p "$D/site/docs"; cp index.html credits.html docs/hero.jpg "$D/site"; cp -R data "$D/site/data"; cp docs/hero.jpg docs/start.webp "$D/site/docs"; fi; touch "$D/site/.nojekyll"
git fetch -q origin +gh-pages:refs/remotes/origin/gh-pages
[ -z "$PRINTS" ] || python3 source/stay.py "$D/site"
G=$(git rev-parse --absolute-git-dir)
T=$(cd "$D/site"; export GIT_DIR=$G GIT_WORK_TREE=$D/site GIT_INDEX_FILE=$D/index; git add -A -f . && git write-tree)
C=$(git commit-tree "$T" -p refs/remotes/origin/gh-pages -m "Publish site")
echo "To send: $(git diff-tree -r --no-renames refs/remotes/origin/gh-pages "$C" | awk '$5!="D"{print $4}' | git cat-file --batch-check='%(objectsize:disk)' | awk '{s+=$1}END{printf "%.1f MB",s/1e6}')"
[ -n "$DRY" ] && { echo "Not sent (DRY)"; exit; }
git push -q origin "$C:refs/heads/gh-pages"
echo "Published: https://parthpm.github.io/wembley-park-3d/"
