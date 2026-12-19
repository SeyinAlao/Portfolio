#!/usr/bin/env bash
# Turns the rendered 8 fps frames into the hero's 24 fps loop, its poster and the picture-light layers.
# Usage: scripts/hero-loop/encode.sh <frames-dir>
set -euo pipefail

frames="$1"
root="$(cd "$(dirname "$0")/../.." && pwd)"
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT

count=$(find "$frames" -maxdepth 1 -name 'frame-*.png' | wc -l)
for path in "$frames"/frame-*.png; do ln -s "$path" "$work/$(basename "$path")"; done
ln -s "$frames/frame-0000.png" "$work/frame-$(printf '%04d' "$count").png"
ln -s "$frames/frame-0001.png" "$work/frame-$(printf '%04d' $((count + 1))).png"

filter="minterpolate=fps=24:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1,trim=end_frame=$((count * 3)),setpts=PTS-STARTPTS"

ffmpeg -y -loglevel error -framerate 8 -i "$work/frame-%04d.png" -vf "$filter" \
	-c:v libvpx-vp9 -b:v 0 -crf 32 -row-mt 1 -deadline good -an "$root/static/hero/gallery-room.webm"
ffmpeg -y -loglevel error -framerate 8 -i "$work/frame-%04d.png" -vf "$filter" \
	-c:v libx264 -crf 23 -preset slow -pix_fmt yuv420p -movflags +faststart -an "$root/static/hero/gallery-room.mp4"
ffmpeg -y -loglevel error -i "$frames/frame-0000.png" -q:v 3 "$root/src/lib/assets/hero/gallery-room.jpg"
for light in "$frames"/light-*.png; do
	ffmpeg -y -loglevel error -i "$light" -c:v libwebp -quality 85 "$root/static/hero/$(basename "${light%.png}").webp"
done
