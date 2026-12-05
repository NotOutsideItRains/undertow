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

## 4b. The idle board: weather and more on the TV page

By default the TV page shows a clock when nothing is playing. Turn on the **Board** tab's switch (or pick "Show the board" under **TV**, "When nothing is playing") and it shows widgets instead. When music starts the cover takes over, and the board comes back when it stops. If you would rather never see the cover, turn on **Show the board even while music plays**: the board stays on screen all the time (add the "Recently played" widget if you still want to see what was playing).

- **Layout:** pick a preset (clock and weather, big clock, weather first, dashboard) and change it however you like: drag a widget to move it, drag its corner to resize it, click it to change its options, add or remove widgets. The screen is a grid of 12 by 8 cells.
- **Widgets:** clock (with date, seconds, 24-hour), text, weather, a 5-day forecast, news headlines, podcasts, a photo slideshow, sun and moon, Pi status, a countdown, Home Assistant tiles and recently played songs.
- **Weather from Open-Meteo** (free, no account): type your city, pick it from the list and answer "Is this the right place?". Only the coordinates are sent to Open-Meteo. Celsius or Fahrenheit.
- **Weather from Home Assistant:** give the address (like `http://homeassistant.local:8123`) and a long-lived access token (your Home Assistant profile, Security), press **Find my entities**, and pick a weather entity or a temperature sensor. The token is stored in `web.json` on the receiver (readable only by you) and is never sent to a page again.
- **News:** pick Google News (top stories, a topic, or a search, for your country and language), a newspaper from the short list, or paste any RSS or Atom address. Up to four sources per widget; the newest headlines from all of them are mixed, with the paper's name and how long ago.
- **Podcasts:** search by name (this asks Apple's podcast directory, which sees only your search words) or paste a feed address. It shows each show's artwork (only if the feed gives an `https` address) and its latest episode titles.
- **Photos:** a slideshow of the pictures in a folder on the receiver (JPEG, PNG, GIF, WebP, up to 15 MB each, three levels of folders deep). Press "Choose a folder": it lists your pictures folders, **USB sticks and cards** that are mounted (under `/media`, `/run/media` or `/mnt`), and phones the desktop has mounted, and you click your way to the folder. Choose how often it changes, fill or fit, and random order. The list is checked again every minute, so a stick plugged in later shows up. For a full-screen frame use the "Photo frame" preset (a photo widget with a small clock on top).
  - Folders can only be inside your home folder or the places where sticks and phones are mounted. The TV page is only ever given a widget's number and a file name from the list, never a path; links that lead outside the folder are ignored.
  - **Phones:** an Android phone set to "file transfer" shows up only if the Pi's desktop mounts it (a Pi with the desktop usually does, as a folder under `/run/user/<id>/gvfs`). An iPhone needs `ifuse` and a trust prompt on the phone, and you mount it yourself; point the slideshow at that folder. This part depends on your system, so a USB stick (or a folder your phone syncs into) is the reliable way.
- **Scenes:** the board can have up to six scenes that take turns on the TV page (each shown for the time you choose, from 5 seconds to 5 minutes, with a fade and small dots at the bottom), for example photos, then news, then weather. Presets and widgets apply to the scene you have selected. With one scene it simply stays.
- **Sun and moon:** sunrise, sunset, length of the day and the moon's phase for the place chosen under Weather. Worked out on the receiver, so no network. Times are in the receiver's own time zone (set it with `timedatectl` if they look off); the moon is the average cycle, right to about a day.
- **Pi status:** the computer's name and address, CPU temperature, load, memory, disk and uptime. Whatever the computer cannot tell is left out.
- **Countdown:** days until (or since) a date you pick, with your own label.
- **Home Assistant tiles:** up to six entities (a door, a light, a sensor) with their state. Uses the address and token you saved under Weather; "Load my entities" lists everything so you can pick. Updated every 30 seconds.
- **Recently played:** the last few songs this receiver played, newest first. They are kept in memory only, so they are gone after a restart.
- Not included: a calendar (recurring events need more than a simple feed) and air quality.
- Feeds are refreshed every 15 minutes, at most 8 sources on the whole board, and only while the board is on screen.
- The receiver does all the fetching (at most every 10 minutes, and only while the board is on screen with a weather widget); the TV page only talks to the receiver. Only the control key can change any of this, and only `http` and `https` addresses with small answers are fetched.

## 4c. Backgrounds: colors, wallpapers, dynamic colors

On the control page's **TV** tab you can change what is behind the text:

- **Background color** and **Accent color**: pick any color (Default puts the theme's color back).
- **Wallpapers**: *Add pictures* (JPEG, PNG or WebP). Big pictures are shrunk to about 1920 pixels wide in your browser first; the receiver keeps up to 24 (8 MB each) in `~/.config/undertow-connect/wallpapers`. Choose one for the idle screen (clock and board) and one for while a song plays; *Dim* darkens it so the text stays readable. While a song plays, the wallpaper replaces the blurred cover. Each board scene can also have its own picture or color (Board tab, under the scene's name), which wins over the TV tab's setting while that scene shows.
- **Dynamic colors**: like Material You. The receiver looks at the cover of the song (or the wallpaper, when nothing plays) and colors the background, the text and the accent to match, dark or light as chosen under *Colors*. It fades between songs. It replaces the background and accent colors while it is on, except in a scene that has its own color.

Safety: only the owner (the control page's key) can add or delete pictures; the TV page can only read them. The type is decided from the picture's first bytes (SVG is refused, it can carry scripts). For the dynamic colors, the receiver fetches the cover of the song that is playing (and nothing else) and serves it from its own address, so the TV page may read its pixels.

## 4c-2. Your own fonts

The **Fonts** card on the TV tab takes `.ttf`, `.otf`, `.woff2` and font collections (`.ttc`, `.otc`). Browsers cannot load a collection, so the receiver splits it: each font inside becomes its own entry (named from the font's own name table), and the signature table is dropped because it would no longer match. Up to 24 fonts are kept in `~/.config/undertow-connect/fonts` (24 MB per upload, up to 12 fonts out of one collection).

Pick one for the text and one for the clock (Default means the system font), and each board scene can have its own (Board tab). Until a font has loaded, the TV page keeps its normal font. A font that lacks a letter, such as Chinese characters, falls back to the system font for that letter.

Safety: only the owner can add or delete fonts; the TV page can only read them. The type is read from the file's first bytes (not its name), the table directory is checked to lie inside the file, and fonts are only ever handed to the browser's font loader. Only use fonts you are allowed to use: the file is a copy of the font.

## 4d. "The receiver was updated" notice

The pages remember which version of the page files they were loaded with. When the receiver is updated (it downloads fresh page files each time it starts), the control page shows a small toast with a *Refresh now* button, and the TV page shows one asking you to reload it. Toasts follow the look of [Sileo](https://github.com/hiaaryan/sileo) (a dark pill that springs in), written in plain CSS and JavaScript because Sileo itself needs React. Icons on the control page are [Kubai Icons](https://github.com/kubai087/kubai-icons) (layered, animated on hover), bundled into one local file (`ui/icons.js`, MIT).

## 5. Groups: several receivers playing together

In Monochrome's speaker menu choose **Make a group…**, name it and tick two or more of your devices (a Pi in the kitchen and one in the living room, say). A group is picked like a device, and every member plays the same song at the same moment.

How the timing works (the idea is the same as BitChord's "listen together": the state is an anchor, not "play now"):

- Each receiver measures its distance to your server: four quick exchanges at start, then one every 15 seconds. Each exchange notes when the server received and sent the message (NTP style), and the one with the **shortest round trip** among the last 12 wins. The receiver reports its round trip.
- A group command says "start at this second **at this server time**", about 2.5 seconds ahead (more if a member is far away: twice the longest round trip plus 1.5 s, at most 8 s). Every member **downloads the song first**, waits for its own clock to reach that time, and starts. A member that is late starts further into the song instead of behind.
- Pause tells everyone the exact second to stop on, and resume, seek and next use the same shared start time. A member that is offline is skipped, and the group never waits for it.
- Audio still comes only from your Undertow. The server fetches a song from TIDAL (or your Subsonic server) once and every member downloads that copy from it, in the original quality, with no conversion. No device ever talks to TIDAL.
- **Output delay:** on a receiver's control page (Speakers tab) a slider starts that output earlier. Bluetooth usually needs 100 to 300 ms; listen to two receivers side by side and adjust until the echo is gone. It is saved.
- What to expect: this puts receivers within a few tens of milliseconds of each other on a good network, which is right for different rooms. It is not sample-locked and there is no drift correction during a song (the next song, pause or seek starts everyone together again), so for speakers in the **same** room, keep them on one Pi with USB outputs (section 4). Measured only between two receivers on one computer (about 1 ms apart); across real networks and Bluetooth speakers it is untested.

## 6. DLNA / UPnP: play to it from foobar2000 and other players

Turn on **DLNA** and the receiver shows up on your network as a UPnP/DLNA speaker (a "MediaRenderer"), so players that can send music to such a speaker can play to it too:

```bash
python3 undertow-connect.py --dlna        # for this run; or use the switch on the control page's Device tab, which is remembered
```

It is **off by default**. The receiver keeps working as an Undertow device at the same time. A DLNA song and an Undertow song never play together: the newest one takes over.

- **foobar2000**: install the [foo_out_upnp](https://foobar2000.org/components/view/foo_out_upnp) component ("UPnP MediaRenderer Output"), then pick your receiver under *Preferences, Playback, Output*, or with the Output Switcher in the toolbar. foobar2000 serves the song itself and the receiver plays it from there, so the PC must stay on.
- **Others**: any player that can send music to a UPnP/DLNA speaker should list it by the receiver's name, for example BubbleUPnP or VLC (Playback, Renderer). For a player that wants an address instead of finding it by itself, use `http://<the Pi's address>:49152/dlna/desc.xml` (`--dlna-port` changes the port).
- What works: play, pause, seek, stop, volume and mute, the next song from the controller (it starts as soon as the first one ends, with a short gap, not gapless), and the title, artist and album shown on the control page and the TV page (the cover only if the player gives an `https` address). Songs play through your own `play` command in `commands.ini` like any other, in whatever format the player sends.
- **Quality is the sender's**: Undertow's own path plays the original file; with DLNA the player decides. foobar2000's output component sends what foobar2000 decoded, in a format your Pi can play (check the player's settings for the format).
- It uses UDP port 1900 (finding it) and TCP port 49152 (control): open them if the Pi has a firewall. Controllers need to be on the same network (the same subnet, for finding it).

**Safety.** DLNA has no passwords, so while it is on, any computer on your network can make the receiver play something. What the code does about that: it only listens to private addresses (your own network, never the internet); a controller can only give it an `http(s)` address to play (no files, no other schemes), which reaches your play command only in `UC_URL`, never pasted into a command line; a web page cannot drive it (a browser cannot send these requests without a header that this refuses to answer); events go only back to the computer that asked; and the Undertow server can never tell it to play a DLNA address (those commands are internal and dropped if the server sends them). Leave DLNA off if you do not trust the network, and use it only on a network you do.

Not done: playing from your Undertow account to *other people's* DLNA speakers (this is the receiver side only), a DLNA media server (the receiver does not share any files), and Sendspin. Tested with an independent UPnP client library and the unit tests (`connect/test_dlna.py`); not yet tried with foobar2000 or other real players, so a player may behave in a way the tests did not cover.

## 7. Started over SSH? Use tmux

If you start the receiver in an SSH window, it is killed when that window closes or the connection drops, and the speaker goes quiet. The receiver notices SSH (`SSH_CONNECTION`) and warns you, in the terminal and on the control page, unless it is already inside tmux, screen or a systemd service:

```bash
tmux new -s music
python3 undertow-connect.py
```

Leave with `Ctrl+b` then `d`; come back with `tmux attach -t music`. For starting at every boot, see the last section.

## 8. Run at boot

```bash
python3 undertow-connect.py --print-systemd
```

prints a systemd **user** service and the three commands to enable it (a user service because the sound and Bluetooth belong to your login; `loginctl enable-linger` starts it at boot).

## 9. A phone as a speaker (Termux)

A phone (or tablet) running [Termux](https://termux.dev) can be a receiver like any other: it plays on its own speaker, a Bluetooth speaker or a cable, and it can be in a **group** with your Raspberry Pi so they start every song at the same moment (Monochrome's speaker button, *Group*). It needs no root to play. In Termux:

```bash
curl -fsSL https://YOUR-MONOCHROME-ADDRESS/__off/connect/termux.sh | sh -s -- --server https://YOUR-MONOCHROME-ADDRESS --name "Kitchen phone"
```

It installs python, mpv and pulseaudio, downloads the receiver, writes `~/undertow-connect/start.sh` (keeps the phone awake, starts the sound server, runs the receiver) and pairs. Afterwards start it with `~/undertow-connect/start.sh`. If the *Termux:Boot* app is installed it also starts at boot, and with the *Termux:API* app the phone is kept awake.

- **Root** (`--root`) is optional: it only exempts Termux from Android's battery saving (`dumpsys deviceidle whitelist`, `appops RUN_IN_BACKGROUND`) so playback is not stopped with the screen off. Without root, turn off battery optimization for Termux in the phone's settings.
- **Sound**: mpv uses PulseAudio when it is running, else Android's own audio output (`--ao=opensles`). The Speakers tab lists the outputs PulseAudio knows about; Bluetooth pairing from the control page needs `bluetoothctl`, which Android does not have, so pair the speaker in the phone's Bluetooth settings.
- **Staying in step**: phones add their own output delay. In a group, play the same song on the phone and the Pi, then move the *output delay* slider on the Speakers tab until they line up. It is remembered.
- The control page's Device tab shows *Running in Termux*, and the TV page and control page of the phone work like the Pi's (open `http://PHONE-IP:8765`).

Not tested on a real phone yet: the script was run against stand-ins for Termux's commands, and the receiver's phone-specific code (detecting Termux, the `opensles` fallback) is covered by unit tests.

## Tests

```bash
python3 -m unittest discover -s connect -v
```
