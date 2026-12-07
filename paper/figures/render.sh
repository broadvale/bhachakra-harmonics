#!/bin/bash
# render.sh <dir>: every SVG listed in <dir>/_list.txt to PNG with headless Chrome
d=$1
while read n w h || [ -n "$n" ]; do
  echo "<html><body style='margin:0;background:white'>$(cat $d/$n.svg)</body></html>" > $d/$n.html
  timeout 60 google-chrome --headless=new --no-sandbox --disable-gpu --hide-scrollbars --force-device-scale-factor=2 --window-size=$w,$h --screenshot=$d/$n.png file://$d/$n.html >/dev/null 2>&1
  rm -f $d/$n.html
done < $d/_list.txt
