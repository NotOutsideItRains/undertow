#!/data/data/com.termux/files/usr/bin/sh
# Turns a phone running Termux into an Undertow Connect speaker: it plays by itself, and in a group with your other receivers (a Raspberry Pi, say)
# every member starts each song at the same moment. Run it inside Termux:
#
#   curl -fsSL https://YOUR-MONOCHROME-ADDRESS/__off/connect/termux.sh | sh -s -- --server https://YOUR-MONOCHROME-ADDRESS --name "Kitchen phone"
#
# Options:  --server ADDRESS   your Monochrome/Undertow address (needed the first time)
#           --name NAME        what the speaker is called in Monochrome
#           --root             also use root (su) to keep Android from putting Termux to sleep
set -eu

SERVER=""; NAME=""; ROOT=0
while [ $# -gt 0 ]; do
  case "$1" in
    --server) SERVER="${2:-}"; shift 2 ;;
    --name) NAME="${2:-}"; shift 2 ;;
    --root) ROOT=1; shift ;;
    *) echo "Unknown option: $1"; exit 2 ;;
  esac
done

if [ -z "${TERMUX_VERSION:-}" ] && ! echo "${PREFIX:-}" | grep -q com.termux; then
  echo "This script is for Termux on Android. On a Raspberry Pi or a PC follow the receiver README instead."; exit 1
fi
if [ -z "$SERVER" ] && [ ! -f "$HOME/.config/undertow-connect/device.json" ]; then
  echo "Say where your server is: --server https://YOUR-MONOCHROME-ADDRESS"; exit 2
fi

echo "== Installing python, mpv and pulseaudio (a few minutes the first time)"
pkg install -y python mpv pulseaudio curl

DIR="$HOME/undertow-connect"
mkdir -p "$DIR"
if [ -n "$SERVER" ]; then
  echo "== Downloading the receiver"
  curl -fsSL "$SERVER/__off/connect/agent.py" -o "$DIR/undertow-connect.py"
elif [ ! -f "$DIR/undertow-connect.py" ]; then
  echo "The receiver program is missing; run again with --server."; exit 1
fi

# The start script: keeps the phone awake, starts the sound server, then runs the receiver.
cat > "$DIR/start.sh" <<'STARTEOF'
#!/data/data/com.termux/files/usr/bin/sh
command -v termux-wake-lock >/dev/null 2>&1 && termux-wake-lock   # needs the Termux:API app; without it Android may stop Termux when the screen is off
pulseaudio --check 2>/dev/null || pulseaudio --start --exit-idle-time=-1 --daemonize 2>/dev/null || true
STARTEOF
if [ "$ROOT" = 1 ]; then
  cat >> "$DIR/start.sh" <<'STARTEOF'
# root: exempt Termux from Android's battery saving, so music does not stop after a while with the screen off
su -c 'dumpsys deviceidle whitelist +com.termux; cmd appops set com.termux RUN_IN_BACKGROUND allow' >/dev/null 2>&1 || echo "(root was not granted: allow Termux in your root manager)"
STARTEOF
fi
cat >> "$DIR/start.sh" <<STARTEOF
cd "$DIR" && exec python undertow-connect.py
STARTEOF
chmod +x "$DIR/start.sh"

# start at boot, if the Termux:Boot app is installed
if [ -d "$HOME/.termux/boot" ]; then
  printf '#!/data/data/com.termux/files/usr/bin/sh\nexec %s/start.sh\n' "$DIR" > "$HOME/.termux/boot/undertow-connect"
  chmod +x "$HOME/.termux/boot/undertow-connect"
  echo "== It will start by itself when the phone boots (Termux:Boot)"
fi

if [ ! -f "$HOME/.config/undertow-connect/device.json" ]; then
  echo "== Pairing with $SERVER. A code appears here: type it into Monochrome (the speaker button, 'Add a device')."
  pulseaudio --check 2>/dev/null || pulseaudio --start --exit-idle-time=-1 --daemonize 2>/dev/null || true
  cd "$DIR" && python undertow-connect.py --server "$SERVER" ${NAME:+--name "$NAME"}
else
  echo "== Paired already. Start it with: $DIR/start.sh"
fi
