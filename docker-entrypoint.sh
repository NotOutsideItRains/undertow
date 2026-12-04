#!/bin/sh
# Points every file Undertow writes at /data, so the image stays read-only and one volume holds all state.
set -eu
D="${DATA_DIR:-/data}"
mkdir -p "$D" "$D/accounts" "$D/avatars" "$D/audio-cache" "$D/audio-tmp" "$D/video-cache" "$D/motion-cache" "$D/pfp-cache"

export DATA_FILE="${DATA_FILE:-$D/data.json}"
export ACTIVITY_FILE="${ACTIVITY_FILE:-$D/activity.json}"
export CHAT_FILE="${CHAT_FILE:-$D/chats.json}"
export SETUP_FILE="${SETUP_FILE:-$D/.setup-code}"
export VIDEO_SYNC_FILE="${VIDEO_SYNC_FILE:-$D/video-sync.json}"
export ACCOUNTS_DIR="${ACCOUNTS_DIR:-$D/accounts}"
export AVATARS_DIR="${AVATARS_DIR:-$D/avatars}"
export AUDIO_CACHE_DIR="${AUDIO_CACHE_DIR:-$D/audio-cache}"
export AUDIO_TMP_DIR="${AUDIO_TMP_DIR:-$D/audio-tmp}"
export VIDEO_CACHE_DIR="${VIDEO_CACHE_DIR:-$D/video-cache}"
export MOTION_CACHE_DIR="${MOTION_CACHE_DIR:-$D/motion-cache}"

# the profile picture cache has a fixed path inside the app folder: link it into the volume
[ -e /app/pfp-cache ] || ln -s "$D/pfp-cache" /app/pfp-cache 2>/dev/null || true

exec "$@"
