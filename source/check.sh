cd "$(dirname "$0")"; python3 build.py >/dev/null; python3 - <<'P'
s=open('../index.html').read();i=s.index('<script type="module">')+22;open('/tmp/wchk.mjs','w').write(s[i:s.rindex('</script>')])
P
node --check /tmp/wchk.mjs && echo syntax ok || exit 1
