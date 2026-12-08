#!/usr/bin/env bash
# usage: prepare_audio.sh <folder-video> [outDir=out]  -> outDir/mix.wav (voice + SFX sintetis, ducking) + frames.txt
set -euo pipefail
V="02-videos/$1"; O="${2:-out}"; mkdir -p "$O"; T="$(mktemp -d)"
[ -f "$V/voice.mp3" ] || { echo "ERROR: taruh voice.mp3 di $V/"; exit 1; }
ffmpeg -y -v error -i "$V/voice.mp3" -ar 48000 -ac 1 "$T/voice.wav"
python3 tools/voice/make_sfx.py "$T/sfx" >/dev/null
if [ -f "$V/sfx-events.json" ]; then python3 tools/mix_sfx.py "$T/voice.wav" "$V/sfx-events.json" "$O/mix.wav" "$T/sfx"; else cp "$T/voice.wav" "$O/mix.wav"; fi
