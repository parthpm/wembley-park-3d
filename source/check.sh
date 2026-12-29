# builds the page and checks it; stops with an error if anything is wrong, so an old page is never taken for a new one
cd "$(dirname "$0")"; if grep -ln "^<<<<<<< \|^>>>>>>> " src/*; then echo "LEFT-OVER MERGE MARKS"; exit 1; fi
D=$(mktemp -d); trap 'rm -rf "$D"' EXIT; T="$D/page.mjs"; python3 build.py >/dev/null || { echo "BUILD FAILED"; exit 1; }; python3 - "$T" <<'P'
import sys
s=open('../index.html').read();i=s.index('<script type="module">')+22;open(sys.argv[1],'w').write(s[i:s.rindex('</script>')])
P
node --check "$T" && echo syntax ok || exit 1
node tests/shader_names.mjs && echo shader names ok || exit 1
# a merge can be clean and still use a name or an element that the other side took out: the page would stop while loading
node --expose-internals names.cjs src </dev/null && echo names ok || exit 1
# every file the page asks for is in data/
node files.cjs .. >/dev/null && echo files ok || exit 1
node pipeline/renderer.cjs --check && echo renderer ok || exit 1
