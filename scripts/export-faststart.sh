#!/usr/bin/env bash
set -euo pipefail

if [ "$#" -lt 2 ]; then
  echo "Usage: $0 <input.mp4> <output.mp4> [poster.jpg]"
  exit 1
fi

INPUT="$1"
OUTPUT="$2"
POSTER="${3:-}"

mkdir -p "$(dirname "$OUTPUT")"

# Web-ready H.264, yuv420p, TV color range (bt709), +faststart (moov atom at front)
ffmpeg -y -i "$INPUT"   -c:v libx264   -profile:v high   -level 4.0   -pix_fmt yuv420p   -color_range tv   -colorspace bt709   -color_primaries bt709   -color_trc bt709   -crf 24   -preset medium   -movflags +faststart   -an   "$OUTPUT"

if [ -n "$POSTER" ]; then
  mkdir -p "$(dirname "$POSTER")"
  ffmpeg -y -ss 1.5 -i "$OUTPUT" -frames:v 1 -update 1 -q:v 3 "$POSTER"
fi

echo "=== ffprobe verification ==="
ffprobe -v error -select_streams v:0   -show_entries stream=codec_name,pix_fmt,width,height,color_range,duration   -show_entries format=size   -of default=noprint_wrappers=1 "$OUTPUT"
