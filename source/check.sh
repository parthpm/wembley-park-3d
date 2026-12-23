# builds the page and checks it; stops with an error if anything is wrong, so an old page is never taken for a new one
cd "$(dirname "$0")"; if grep -ln "^<<<<<<< \|^>>>>>>> " src/*; then echo "LEFT-OVER MERGE MARKS"; exit 1; fi
D=$(mktemp -d); trap 'rm -rf "$D"' EXIT; T="$D/page.mjs"; python3 build.py >/dev/null || { echo "BUILD FAILED"; exit 1; }; python3 - "$T" <<'P'
import sys
s=open('../index.html').read();i=s.index('<script type="module">')+22;open(sys.argv[1],'w').write(s[i:s.rindex('</script>')])
P
node --check "$T" && echo syntax ok || exit 1
