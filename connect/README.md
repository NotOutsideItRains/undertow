# Undertow Connect on a Raspberry Pi (or any Linux box)

Turns a Pi with a Bluetooth (or wired) speaker into a device you can pick in Monochrome, with a web page to control it and a page for a TV that shows what is playing. (This used to be called Monochrome Connect: your old pairing and commands are copied over the first time you run it.)

## 1. Get the receiver

```bash
sudo apt install mpv python3        # mpv is best; ffplay also works
curl -fsSL https://YOUR-MONOCHROME-ADDRESS/__off/connect/agent.py -o undertow-connect.py
```

## 2. Pair it

```bash
python3 undertow-connect.py --server https://YOUR-MONOCHROME-ADDRESS --name "Living room"
```

It prints a code like `ABCD-EFGH` (valid 10 minutes). In Monochrome click the speaker button, choose **Add a device** and type it. The receiver prints which account paired it; if that is not you, remove the device in Monochrome and run `--unpair`.

After that just run `python3 undertow-connect.py`. It keeps its token in `~/.config/undertow-connect/device.json`.

## 3. Your commands

`~/.config/undertow-connect/commands.ini` (created on first run, re-read for every song):

```ini
[commands]
play   = mpv --no-video --no-terminal --really-quiet --start="$UC_POS" --volume="$UC_VOL" "$UC_URL"
volume = wpctl set-volume @DEFAULT_AUDIO_SINK@ "$UC_VOL%"
before = bluetoothctl connect AA:BB:CC:DD:EE:FF
after  = bluetoothctl disconnect AA:BB:CC:DD:EE:FF
```

- `play` plays one song and exits when it ends (the receiver restarts it for pause and seek). Empty = mpv, else ffplay.
- `before` runs before the first song after about 5 quiet minutes, `after` when playback stops or goes quiet: wake or release the Bluetooth speaker.
- The server never sends a command. It only says which song and which second; those reach your commands as `UC_URL`, `UC_POS`, `UC_DUR`, `UC_VOL`, `UC_TITLE`. Also `UC_SONG`, `UC_ARTIST`, `UC_ALBUM`. The old `MC_` names still work. Always keep them in double quotes.

Bluetooth: you can pair and connect the speaker from the web page (next section), or by hand with `bluetoothctl` (`scan on`, `pair`, `trust`, `connect`).

## 4. The web page (control + TV)

When it runs, the receiver also serves a small web page, built with [appoxy/material](https://github.com/appoxy/material). It prints two addresses:

```
Control page:  http://192.168.1.50:8765/?key=...
TV page:       http://192.168.1.50:8765/tv?key=...
```

(Print them again any time with `python3 undertow-connect.py --web-address`.)

- **Control page**: now playing with play/pause, next, stop, seek and volume. **Speakers** tab: turn Bluetooth on, scan, pair, connect, disconnect and forget speakers, and choose which speaker or speakers the receiver plays on (see the next paragraph). **TV** tab: how the TV page looks. **Device** tab: info and how to keep it running.
- **Several speakers on one Pi**: every USB sound card or speaker and every connected Bluetooth speaker is listed with a switch. Turn on one to play there (and switch between them any time), or turn on several to play on all of them at once. Several at once uses a PulseAudio/PipeWire combined output, and your choice is restored when the receiver restarts. **Same room: use USB** (or USB plus the headphone jack): the delay is tiny, so the speakers stay together. **Bluetooth adds roughly 100 to 300 ms, different for each speaker**, so several Bluetooth speakers (or Bluetooth mixed with USB) in the same room will echo; the page warns about that. In different rooms the delay does not matter, so Bluetooth is fine. This is not sample-locked sync like Sendspin: it is the sound server's own combining.
- **TV page**: open it in the browser of a smart TV (or a spare screen). It shows the cover, title, artist and a progress bar, with a blurred-cover background, clock, layouts and an accent color you set on the control page. It cannot control anything.
- The two addresses carry two different secret keys (saved in `~/.config/undertow-connect/web.json`, readable only by you). The control key is also kept in a cookie; the TV key can only read what is playing.
- It listens on your whole network so a phone or TV can open it. It is plain HTTP, so anyone on the same network who can see the traffic could read the key: use it on a network you trust. `--web-host 127.0.0.1` keeps it to this computer (use an SSH tunnel then), `--web-port` changes the port, `--no-web` turns it off.
- It can control playback, Bluetooth, the sound output and the TV look. It cannot change `commands.ini` or run anything you did not write there. Pages from other websites cannot drive it (header, origin and host checks), and wrong keys are slowed down.
- The page files come from your Undertow (`/__off/connect/ui/`), are cached next to the pairing, and a `ui` folder next to the script (a clone of this repository) is used first. If the receiver has not been able to download them yet, the page says so.

## 5. Groups: several receivers playing together

In Monochrome's speaker menu choose **Make a group…**, name it and tick two or more of your devices (a Pi in the kitchen and one in the living room, say). A group is picked like a device, and every member plays the same song at the same moment.

How the timing works (the idea is the same as BitChord's "listen together": the state is an anchor, not "play now"):

- Each receiver measures its distance to your server: four quick exchanges at start, then one every 15 seconds. Each exchange notes when the server received and sent the message (NTP style), and the one with the **shortest round trip** among the last 12 wins. The receiver reports its round trip.
- A group command says "start at this second **at this server time**", about 2.5 seconds ahead (more if a member is far away: twice the longest round trip plus 1.5 s, at most 8 s). Every member **downloads the song first**, waits for its own clock to reach that time, and starts. A member that is late starts further into the song instead of behind.
- Pause tells everyone the exact second to stop on, and resume, seek and next use the same shared start time. A member that is offline is skipped, and the group never waits for it.
- Audio still comes only from your Undertow. The server fetches a song from TIDAL (or your Subsonic server) once and every member downloads that copy from it, in the original quality, with no conversion. No device ever talks to TIDAL.
- **Output delay:** on a receiver's control page (Speakers tab) a slider starts that output earlier. Bluetooth usually needs 100 to 300 ms; listen to two receivers side by side and adjust until the echo is gone. It is saved.
- What to expect: this puts receivers within a few tens of milliseconds of each other on a good network, which is right for different rooms. It is not sample-locked and there is no drift correction during a song (the next song, pause or seek starts everyone together again), so for speakers in the **same** room, keep them on one Pi with USB outputs (section 4). Measured only between two receivers on one computer (about 1 ms apart); across real networks and Bluetooth speakers it is untested.

## 6. Started over SSH? Use tmux

If you start the receiver in an SSH window, it is killed when that window closes or the connection drops, and the speaker goes quiet. The receiver notices SSH (`SSH_CONNECTION`) and warns you, in the terminal and on the control page, unless it is already inside tmux, screen or a systemd service:

```bash
tmux new -s music
python3 undertow-connect.py
```

Leave with `Ctrl+b` then `d`; come back with `tmux attach -t music`. For starting at every boot, see the last section.

## 7. Run at boot

```bash
python3 undertow-connect.py --print-systemd
```

prints a systemd **user** service and the three commands to enable it (a user service because the sound and Bluetooth belong to your login; `loginctl enable-linger` starts it at boot).

## Tests

```bash
python3 -m unittest discover -s connect -v
```
