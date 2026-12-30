#!/bin/bash
# film: 2x ostrzejszy, delikatnie zmieszany z oryginałem; wersja szeroka i telefon
cd /tmp/claude-1000/s/797020997026/scratchpad/v2
SRC=/home/cymm/projects/sbmpp-claude/public/videos/Homepage-hero.mp4
A=/home/cymm/mocks/sbmpp-claude/ui-v2/assets
MIX="[1:v]scale=2560:672:flags=lanczos,format=gbrp[o];[0:v]format=gbrp[s];[s][o]blend=all_mode=normal:all_opacity=0.82[m]"
ffmpeg -v error -y -i film-2x.mkv -i $SRC -filter_complex "$MIX;[m]scale=2160:567:flags=lanczos,crop=2160:566,format=yuv420p[v]" -map "[v]" -an -c:v libx264 -preset slow -crf 25 -tune animation -movflags +faststart $A/film.mp4 &
ffmpeg -v error -y -i film-2x.mkv -i $SRC -filter_complex "$MIX;[m]crop=1140:672:706:0,scale=1080:636:flags=lanczos,format=yuv420p[v]" -map "[v]" -an -c:v libx264 -preset slow -crf 26 -tune animation -movflags +faststart $A/film-telefon.mp4 &
ffmpeg -v error -y -i film-2x.mkv -i $SRC -filter_complex "$MIX;[m]scale=2160:567:flags=lanczos,crop=2160:566,format=yuv420p10le[v]" -map "[v]" -an -c:v libsvtav1 -preset 5 -crf 36 -movflags +faststart $A/film.av1.mp4 &
ffmpeg -v error -y -i film-2x.mkv -i $SRC -filter_complex "$MIX;[m]crop=1140:672:706:0,scale=1080:636:flags=lanczos,format=yuv420p10le[v]" -map "[v]" -an -c:v libsvtav1 -preset 5 -crf 37 -movflags +faststart $A/film-telefon.av1.mp4 &
wait
ffmpeg -v error -y -i $A/film.mp4 -frames:v 1 -q:v 3 $A/film-start.jpg; ffmpeg -v error -y -sseof -0.1 -i $A/film.mp4 -frames:v 1 -q:v 3 $A/film-koniec.jpg
ffmpeg -v error -y -i $A/film-telefon.mp4 -frames:v 1 -q:v 3 $A/film-telefon-start.jpg; ffmpeg -v error -y -sseof -0.1 -i $A/film-telefon.mp4 -frames:v 1 -q:v 3 $A/film-telefon-koniec.jpg
ls -la $A | awk '{print $5,$9}'
