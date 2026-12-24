#!/bin/bash
# film.sh <work folder> [wide|tall|both] : the opening film anew, from this checkout, in one command. Needs PW=/path/that/has/node_modules/ (playwright), swiftc and python3 with Pillow; installs nothing.
# Pictures are made in pieces of about a minute, one browser at a time, begun only when fewer than ROOM (3) test browsers are open, FREE (60) % of the memory is free and the file HOLD does not exist. A
# piece holds about 5 GB, 3.6 of it for the card, and stops itself before memory gets short (watch() in rig.mjs). Stopped in the middle: start it again, it goes on where it was.
# RUN="command" is put in front of every browser. About 40 minutes and 5 GB for both; the pictures may go when the film is in. The new files are left in <work folder>/data: look at them (check.jpg, and handover.mjs on a build that has them), then copy them to data/.
set -u; I=$(cd "$(dirname "$0")" && pwd); R=$(cd "$I/../../.." && pwd); [ $# -ge 1 ] || { sed -n 2,4p "$0"; exit 1; }; mkdir -p "$1/data" "$1/bin"; O=$(cd "$1" && pwd); export SRC=$R LIMIT=${LIMIT:-115}
END=672; LAND=493; PIECE=${PIECE:-45}; SUB=${SUB:-16} # last picture; the one the page jumps to when the town is ready early (page.html, TAIL); pictures a piece; draws a picture
rev=$(git -C "$R" rev-parse HEAD:index.html HEAD:data HEAD:source/pipeline/intro/shots.mjs | tr "\n" " "); [ -e "$O/rev" ] && [ "$(cat "$O/rev")" != "$rev" ] && { echo "$O holds pictures of another state of the town: take a new folder"; exit 1; }; echo $rev > "$O/rev"
for t in encode; do [ "$O/bin/$t" -nt "$I/$t.swift" ] || swiftc -O "$I/$t.swift" -o "$O/bin/$t" 2>/dev/null || exit 1; done
open_(){ ps -axo command= | grep -E "ms-playwright/.*(chrome-headless-shell|Google Chrome for Testing) --" | grep -vE -- "--type=|grep" | grep -c .; }
pics(){ # shape size: every picture that is not there yet
 local d=$O/$1 a b i n miss tries=0 no; no=${TEAMS:-$([ $1 = tall ] && echo 424 || echo 434)} # the first picture after the stadium is left: from there on without the teams (render.mjs), so no piece crosses it
 mkdir -p $d; while :; do miss=""; for((i=0;i<=END;i++)); do [ -s $d/$(printf %04d $i).png ] || { miss=$i; break; }; done; [ -z "$miss" ] && return 0
  a=$miss; b=$((a+PIECE)); [ $b -gt $((END+1)) ] && b=$((END+1)); [ $a -lt $no ] && [ $b -gt $no ] && b=$no; while [ $(open_) -ge ${ROOM:-3} ] || [ $(memory_pressure -Q | grep -o "[0-9]*%" | tr -d %) -lt ${FREE:-60} ] || [ -n "${HOLD:-}" -a -e "${HOLD:-/none}" ]; do sleep 7; done
  ${RUN:-} node $I/render.mjs $1 A $2 60 $a $b $SUB $d 2>&1 | grep -E "^$1|ERR|TIMEOUT|STOPPED" | cut -c1-200; n=$(ls $d/*.png 2>/dev/null | wc -l | tr -d ' '); echo "$(date +%H:%M:%S) $1 $n of $((END+1))"
  # nothing new: stopped from outside, or broken. Ten times in a row is broken
  [ -s $d/$(printf %04d $a).png ] && tries=0 || { tries=$((tries+1)); [ $tries -ge 10 ] && { echo "no picture $a after ten tries"; return 1; }; sleep 15; }; done; }
film(){ # shape codec name height rate [share of the rate for the end, %; hevc gives a short piece more than asked]: the film; its end once more straight from the pictures, beginning with a whole one; both put together. The software encoder: slower, and its settings are those of the films so far
 local t=$O/$3 d=$O/end_$1 i; mkdir -p $d; for((i=LAND;i<=END;i++)); do ln -sf ../$1/$(printf %04d $i).png $d/; done
 nice "$O/bin/encode" $O/$1 60 $t.a.mp4 $2 $5 sw $4 && nice "$O/bin/encode" $d 60 $t.b.mp4 $2 $(($5*${6:-100}/100)) sw $4 && python3 "$I/keyframe.py" $t.a.mp4 $t.b.mp4 $LAND "$O/data/$3.mp4" && rm -f $t.a.mp4 $t.b.mp4; }
S=${2:-both}
if [ $S != tall ]; then pics wide 1920x1080 && film wide hevc intro-wide-hevc 1080 ${WH:-2420000} 85 && film wide h264 intro-wide 720 ${WA:-2470000} && python3 "$I/still.py" "$O/wide/0000.png" 1440 810 "$O/data/intro-wide.jpg" 118000 || exit 1; fi
if [ $S != wide ]; then pics tall 720x1560 && film tall hevc intro-tall-hevc 1560 ${TH:-1570000} 85 && film tall h264 intro-tall 1170 ${TA:-1410000} && python3 "$I/still.py" "$O/tall/0000.png" 600 1300 "$O/data/intro-tall.jpg" 118000 || exit 1; fi
ls -l "$O/data" "$R"/data/intro-* | awk '{print $5,$NF}'
