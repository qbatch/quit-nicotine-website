#!/bin/sh
# Turns full-size simulator captures in assets-source/app-screenshots/ into the
# web copies (AVIF with JPEG fallback, two widths). Needs macOS "sips".
set -eu
cd "$(dirname "$0")/.."
SRC=assets-source/app-screenshots
OUT=public/images/app-screenshots
mkdir -p "$OUT"
for file in "$SRC"/*.png; do
  name=$(basename "$file" .png)
  for width in 480 900; do
    sips --resampleWidth "$width" -s format jpeg -s formatOptions 82 "$file" --out "$OUT/$name-$width.jpg" >/dev/null
    sips --resampleWidth "$width" -s format avif -s formatOptions 70 "$file" --out "$OUT/$name-$width.avif" >/dev/null
  done
done
echo "Wrote $(ls "$OUT" | wc -l | tr -d ' ') files to $OUT"
