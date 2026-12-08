#!/usr/bin/env bash
# usage: assemble.sh <nama> <chunksDir> <mix.wav> <outDir>
# Sambung chunk-*.mp4 (urut index) lalu tempel audio.
# PERBAIKAN 30 Nov 2026 (Nadia run #9 kehilangan 7 frame): JANGAN pakai
# concat demuxer + "-shortest". Tiap chunk MP4 durasi container-nya 0,056 dtk
# lebih panjang dari isi frame-nya, jadi timeline video hasil concat demuxer
# mundur ~0,17 dtk dan "-shortest" memotong 7 frame terakhir (video jadi 2193,
# harusnya 2200). Gabung pakai concat filter (re-encode, timestamp bersih,
# terverifikasi lokal: 2200 frame, 73,333 dtk, tanpa lompatan) dan mux TANPA
# -shortest (audio cuma 0,007 dtk lebih pendek dari video, tidak terdengar).
set -euo pipefail
N="$1"; D="$2"; MIX="$3"; O="$4"; mkdir -p "$O"
mapfile -t CH < <(ls "$D"/chunk-*.mp4 | sort -V)
EXP=$(python3 -c "import json,glob; print(sum(json.load(open(f))['frames'] for f in glob.glob('$D/chunk-*.json')))")
IN=""; F=""; n=0
for f in "${CH[@]}"; do IN="$IN -i $f"; F="$F[$n:v]"; n=$((n+1)); done
# shellcheck disable=SC2086
ffmpeg -y -v error $IN -filter_complex "${F}concat=n=$n:v=1:a=0[v]" -map "[v]" -c:v libx264 -crf 18 -pix_fmt yuv420p "$O/_joined.mp4"
GOT=$(ffprobe -v error -count_frames -select_streams v:0 -show_entries stream=nb_read_frames -of default=nw=1:nk=1 "$O/_joined.mp4")
if [ "$GOT" != "$EXP" ]; then echo "ERROR: frame $GOT != $EXP, berhenti"; exit 1; fi
ffmpeg -y -v error -i "$O/_joined.mp4" -i "$MIX" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k "$O/$N.mp4"
rm -f "$O/_joined.mp4"; cp "$MIX" "$O/$N-mix.wav"; echo "SELESAI: $O/$N.mp4 ($EXP frame)"
