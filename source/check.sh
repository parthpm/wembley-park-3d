cd "$(dirname "$0")"; D=$(mktemp -d); trap 'rm -rf "$D"' EXIT; T="$D/page.mjs"; python3 build.py >/dev/null; python3 - "$T" <<'P'
import sys
s=open('../index.html').read();i=s.index('<script type="module">')+22;open(sys.argv[1],'w').write(s[i:s.rindex('</script>')])
P
node --check "$T" && echo syntax ok || exit 1
