# Lyrics providers: handoff

How to get lyrics, contributor info and profile pictures from every provider Undertow uses, **from any programming language**, and what Undertow itself does with them.

- **Part A** is language-neutral: plain HTTP requests, the file formats, and the rules. Everything you need to write a client in Go, Rust, Swift, Kotlin, C#, PHP, Lua, shell, anything.
- **Part B** is what happens inside Undertow (which file does what, in what order).
- **Appendix** has a complete, tested reference client in Python (standard library only) and a short JavaScript example.

Every request and answer shape below was checked against the live services on 2026-12-10 (see "What was checked" at the end). These are third-party services with no promise of stability: expect to adjust.

---

# Part A. Grab lyrics from any language

## A1. What you need to know about the song

| input | needed by | notes |
| --- | --- | --- |
| title | all | the song's own title, without "(Remastered)" style extras if you can |
| artist | all | one name is enough; with several artists send the first or all comma-separated |
| duration, **seconds** | all (strongly) | whole seconds. It picks between versions and sets the end of the last line |
| album | optional everywhere | helps a little |
| ISRC | Unison | the 12-character recording code, e.g. `GBAHS1600463` |
| YouTube video id | Unison | 11 characters `[A-Za-z0-9_-]`. The most exact way to ask Unison |

Send all requests with a `User-Agent`. Follow redirects (one provider answers `307`). Use a timeout (Undertow uses 9 to 12 seconds).

## A2. The providers, as plain HTTP

All are `GET`. Strings must be URL-encoded. "Not found" is never an error to raise: treat any non-200, any `{ "error": ... }` and any empty text as "this provider has nothing".

### 1. Unison (`unison`): word, line or plain; has contributor info

Community database of synced lyrics. Two hosts, the same service: `https://unison.boidu.dev`, and if that is unreachable or answers 5xx, `https://unison.betterlyrics.org`. A 4xx is a real answer: do not retry on the other host.

| call | parameters | gives |
| --- | --- | --- |
| `GET /lyrics` | any of `v` (video id), `isrc`, `song`, `artist`, `album`, `duration` | the best entry **with** lyrics text |
| `GET /lyrics/search` | `song`, `artist`, `duration`; or just `q` (free text "song artist") | an array of entries **without** lyrics text (they do have `id`, `song`, `artist`, `album`, `duration`, `videoId`, `format`, `syncType`, `matchScore`, `score`, `submitter`) |
| `GET /lyrics/{id}` | the numeric `id` of an entry | one entry with lyrics text |

Envelope: success is `{ "success": true, "data": ... }`; failure is `{ "success": false, "error": "Lyrics not found", "code": "NOT_FOUND", "hint": "..." }` with a non-200 status.

An entry (values made up; field names are the real ones):

```json
{
  "id": 12345, "videoId": "AAAAAAAAAAA", "song": "Song title", "artist": "Artist", "album": "Album", "isrc": "XXXXXXXXXXXX",
  "lyrics": "<tt xmlns=\"http://www.w3.org/ns/ttml\" ...",
  "format": "ttml",            // ttml | lrc | plain
  "syncType": "richsync",      // richsync = word by word, linesync = line by line, otherwise plain
  "language": "en", "score": 1, "effectiveScore": 0, "voteCount": 1, "confidence": "low", "hidden": false,
  "matchedBy": "song_artist", "createdAt": 1795871618, "userVote": null,
  "submitter": {
    "keyId": "<64 hex characters>", "displayName": "ExampleUser", "reputation": 1, "tier": "elite",
    "level": 2, "levelProgress": 0.33, "badgeCount": 4,
    "topBadge": { "key": "prolific", "name": "Prolific", "tier": 2 },
    "featured": [ { "key": "prolific", "name": "Prolific", "tier": 2 } ],
    "avatarUrl": "https://cdn.discordapp.com/avatars/<id>/<hash>.png?size=128"
  }
}
```

(`isrc` is only on some entries. The comments are not JSON.)

**Recipe that works** (this is what Undertow does):

1. `GET /lyrics` with everything you know. Accept it only if the entry is the same song (section A3).
2. Otherwise `GET /lyrics/search` twice: first with `song`, `artist`, `duration`, then with `q`. (The structured search is strict about artist spelling, `q` is not.) Keep results that pass the same-song check, sort by `abs(entry.duration - yours)`, take the first.
3. `GET /lyrics/{id}` for the chosen one, because search results have no text. Check it again.
4. Accept only `format` in `ttml`, `lrc`, `plain`.

### 2. Better Lyrics (`blyrics`): word-by-word TTML

`GET https://lyrics-api.boidu.dev/getLyrics?s=SONG&a=ARTIST&d=SECONDS[&al=ALBUM]`
Answer: `{ "ttml": "<tt ...>" }` (JSON, the TTML is a string). No lyrics: non-200, or no `ttml` key.

### 3. Better Lyrics Portato (`portato`): word-by-word QRC (QQ Music)

`GET https://lyrics-api.boidu.dev/qq/getLyrics?s=SONG&a=ARTIST&d=SECONDS[&al=ALBUM]`
Answer: `{ "lyrics": "<?xml ...<QrcInfos>...", "provider": "qq" }`. Errors come as `{ "error": "..." }`. Format: QRC (A4.3).

### 4. Kugou / "Legato" (`legato`): line-by-line LRC

`GET https://lyrics-api.boidu.dev/kugou/getLyrics?s=SONG&a=ARTIST&d=SECONDS[&al=ALBUM]`
Answer: `{ "lyrics": "[00:12.30]...", "provider": "kugou" }`. Not found: HTTP 404 with `{ "error": "kugou: no songs found for: ...", "provider": "kugou" }`.

### 5. LRCLIB (`lrclib`, `lrclib-plain`): line-by-line LRC, and plain

`GET https://lrclib.net/api/get?track_name=SONG&artist_name=ARTIST&duration=SECONDS[&album_name=ALBUM]`
Header (polite, they ask for it): `Lrclib-Client: YourApp (https://your.site)`.
Answer: `{ id, name, trackName, artistName, albumName, duration, instrumental, hasWordSync, plainLyrics, syncedLyrics, lyricsfile }`. Use `syncedLyrics` (LRC) if present, else `plainLyrics`. 404 means not found. (`hasWordSync` and `lyricsfile` exist but Undertow ignores them.)

### 6. lrc.red / Binimum (`binimum`): word or line TTML, two requests

1. `GET https://lyrics-api.binimum.org/?track=SONG&artist=ARTIST&duration=SECONDS[&album=ALBUM]`. It answers `307`; follow it. Answer: `{ "results": [ { "id", "isrc", "track_name", "artist_name", "album_name", "duration", "timing_type": "word" | "line", "lyricsUrl": "https://lrc.red/s/<isrc>.ttml" } ] }`.
2. `GET` the first result's `lyricsUrl`: the body **is** the TTML file (not JSON).

The results are not ranked against your song. Undertow takes `results[0]` without checking; you should run the same-song check on `track_name` / `artist_name`.

## A3. Choosing: the same song, and the best answer

**Same song** (Unison's search is fuzzy, so always check what came back). With `key(x)` = lowercase, delete anything in `()` or `[]`, replace every run of non-letter/non-digit characters (any language) with one space, trim:

```
sameSong(entry) =
     key(entry.title) is not empty
 and ( key(entry.title) contains key(yourTitle)  or  key(yourTitle) contains key(entry.title) )
 and ( yourArtist has no words  or  at least one word (longer than 1 character) of entry.artist is also a word of yourArtist )
```

**Best answer.** Ask every provider at the same time, drop empty answers, then order by how well it is timed: word-by-word (3) before line-by-line (2) before plain (1); among equals use a fixed provider order (Undertow: Better Lyrics, Unison, Portato, LRCLIB, Kugou, lrc.red, LRCLIB plain). How to tell the timing level:

- Unison: `syncType` `richsync` is word, `linesync` is line, `format` `plain` is plain.
- Parsed rows: word if any line has per-word timings; line if the lines have more than 3 different start times; else plain.
- LRCLIB plain and any plain text: plain.

## A4. The formats

Everything below ends up as the same model (A5). Times are always **milliseconds** in that model.

### A4.1 TTML (Better Lyrics, Unison `ttml`, lrc.red)

XML, Apple Music style. Real structure (words are made up):

```xml
<tt xmlns="http://www.w3.org/ns/ttml" xmlns:itunes="http://music.apple.com/lyric-ttml-internal"
    xmlns:ttm="http://www.w3.org/ns/ttml#metadata" itunes:timing="Word" xml:lang="en">
  <head><metadata>
    <ttm:agent type="person" xml:id="v1"><ttm:name type="full">Singer 1</ttm:name></ttm:agent>
    <iTunesMetadata xmlns="http://music.apple.com/lyric-ttml-internal" leadingSilence="0">
      <songwriters><songwriter>Writer One</songwriter><songwriter>Writer Two</songwriter></songwriters>
      <audio lyricOffset="1.115" role="spatial"/>
    </iTunesMetadata>
  </metadata></head>
  <body dur="3:21.570">
    <div begin="27.395" end="48.621" itunes:songPart="Verse">
      <p begin="27.395" end="28.960" itunes:key="L1" ttm:agent="v1"><span begin="27.395" end="27.549">I</span> <span begin="27.549" end="27.740">see</span> <span begin="27.740" end="28.960">you</span></p>
      <p begin="30.189" end="32.529" itunes:key="L2" ttm:agent="v1">La<span begin="30.5" end="31">la</span> <span ttm:role="x-bg"><span begin="31" end="31.6">(oh)</span></span></p>
    </div>
  </body>
</tt>
```

Rules:

- A **line** is a `<p>` with `begin` and `end`. Skip a `<p>` without a usable `begin`.
- A **word** is a `<span begin end>` inside it. Text *between* spans is usually one space; keep it when you rebuild the line text.
- `itunes:timing="Word"` on the root means word-by-word; `"Line"` means only `<p>` timings.
- A span (or its parent span) with `ttm:role="x-bg"` is a **background vocal**. Take it out of the main text and keep it as the line's `background` (strip surrounding brackets).
- `ttm:agent="v1"` on a `<p>` is the singer; the matching `<ttm:agent xml:id="v1" type="person">` in the head says who (`type="person"` or `"character"` are real singers, other types are groups). Useful for duets.
- Songwriters: every `<songwriter>` element.
- **Time values** (`begin`, `end`, `dur`): `27.395` (seconds), `1:02.5`, `1:02:03.5`, or with a suffix `27.395s`, `27395ms`, `2m`, `1h`. Multiply seconds by 1000 and round.
- Entities (`&amp;`, `&quot;`, `&apos;`, numeric) must be decoded; an XML parser does it for you.
- `<audio lyricOffset="1.115">` exists in real files. **None of Undertow's parsers apply it** (checked in the code: no occurrence). Check yourself whether your timings need shifting by it.

### A4.2 LRC (LRCLIB, Kugou, Unison `lrc`)

Plain text, one line per row:

```
[ar:Artist]
[ti:Song title]
[offset:0]
[00:27.39]First line of the song
[00:30.18]Second line
[01:05.00][02:10.50]A chorus with two stamps
[00:50.00]<00:50.00>Enhanced <00:50.40>LRC <00:50.90>has word stamps
```

- `[mm:ss.xx]`: minutes, seconds with a fraction (usually 2 digits, hundredths; also 3 digits). Several stamps in front of one text means the text repeats at each time.
- Rows like `[ar:...]`, `[ti:...]`, `[al:...]`, `[by:...]`, `[length:...]`, `[offset:...]` are metadata, not lyrics. Skip rows with no `[mm:ss]` stamp.
- Enhanced LRC adds `<mm:ss.xx>` stamps before words (word-by-word). Plain LRC has none. If you do not want words, delete them.
- `[offset:N]` shifts everything. The usual convention is milliseconds, and a positive value makes the lyrics earlier. **Undertow's bundled parser multiplies the number by 1000 as if it were seconds** (see `se.parse` in `lib/vendor/lyrics-providers.mjs`: `d = d * 1e3`, then subtracts), so check which one your source means. In the real LRCLIB answer checked there was no offset tag.
- A line's end is the next line's start. The last line's end is the song's duration.
- Rows whose text is empty are instrumental breaks.

### A4.3 QRC (Better Lyrics Portato, from QQ Music)

An XML wrapper around the real text, which lives in an attribute:

```xml
<?xml version="1.0" encoding="utf-8"?>
<QrcInfos>
<QrcHeadInfo SaveTime="201" Version="100"/>
<LyricInfo LyricCount="1">
<Lyric_1 LyricType="1" LyricContent="[ti:Song title]
[ar:Artist]
[al:]
[by:]
[offset:0]
[0,4690]Song title(0,521) (521,521)-(1042,521) (1563,521)Artist(2084,521)
[4690,3200]First(4690,500) (5190,100)line(5290,600) (5890,100)here(5990,700)
"/>
</LyricInfo>
</QrcInfos>
```

Rules:

- Take the `LyricContent` attribute value. A real XML parser decodes `&quot;` and the raw newlines for you. If you must use a regex: `LyricContent="([\s\S]*?)"\s*(?:/?>|[A-Za-z]+=)`, then replace `&quot;` with `"` and `&amp;` with `&`. (Detecting QRC: the text contains `<QrcInfos>` or `LyricContent=`, or lines like `[123,456]` together with `(12,34)`.)
- Inside: header rows `[ti:..] [ar:..] [al:..] [by:..] [offset:..]` are metadata.
- A **line** is `[startMs,durationMs]` then the text. Both numbers are **absolute milliseconds** from the start of the song.
- The text is a run of words, each followed by `(startMs,durationMs)`, also absolute: `word(start,dur)`. Spaces are separate little parts like ` (521,521)`.
- The first few lines are often a credit line, not lyrics (the song title and artist, or `作词 : name`). Undertow drops, in the first 5 lines, lines that contain the title and artist (or are very similar to "title artist"), lines that equal the artist, and lines where every word has the same duration. It also moves a `Name: text` prefix (a singer label such as `A:` or `合:`/`ALL:` for a group) into the `agent` field.
- Credit rows in Chinese/English (`作词`, `作曲`, `lyricist`, `composer`, "written by") carry songwriters, separated by `/`, `、`, `，` or `,`.

### A4.4 Plain text

Just lines. No timing. Blank lines separate verses. Undertow gives every line `startTimeMs: 0` and flags the whole result `plain`; a client should show it as scrolling text and not try to follow along.

## A5. One model to convert everything into

Undertow's public API uses this shape (and the Discord bot reads it), a good target for your own client:

```json
{
  "provider": "unison", "name": "Unison", "sync": "word",
  "source": "Unison", "sourceHref": "https://unison.boidu.dev/song/AAAAAAAAAAA",
  "songwriters": ["Writer One"],
  "submitter": { "name": "ExampleUser", "level": 2, "badge": "Prolific", "avatar": "https://cdn.discordapp.com/..." },
  "lines": [
    { "startMs": 27395, "durationMs": 1565, "text": "I see you", "background": "(oh)", "backgroundOnly": false,
      "words": [ { "startMs": 27395, "durationMs": 154, "text": "I", "background": false } ] }
  ],
  "text": "I see you\n(oh)\n..."
}
```

- `lines` is `null` for plain lyrics; `text` always has everything.
- **Background vocals**: a vocal marked as background is split off into `background`. A line that is *only* a background vocal keeps its text in brackets and has `backgroundOnly: true`. For text-only formats the rule is: a trailing or leading `(...)` group in a line is the background.
- A line's `durationMs`: its `end - begin` when known, else the gap to the next line.
- Gaps longer than **5 seconds** between lines (and before the first line, after the last) are turned into an *instrumental* row by the bundled parsers (`isInstrumental`, empty text). The public API drops those rows.
- Keep `sync` honest: `word`, `line` or `plain`.

## A6. Contributor info and profile pictures (Unison)

Only Unison says who made an entry. Read `data.submitter` (A2.1). What Undertow keeps:

| Unison field | kept as | rule |
| --- | --- | --- |
| `displayName` | `name` | cut to 40 characters. No name means no contributor at all |
| `avatarUrl` | `avatar` | only if the address passes the host check below, else null |
| `level` | `level` | rounded integer, only if numeric |
| `topBadge.name` | `badge` | cut to 40 characters |

Not passed on: `keyId`, `reputation`, `tier`, `badgeCount`, `featured`, `levelProgress`. (The `keyId` is the contributor's identity; Monochrome builds the page `https://unison.betterlyrics.org/curator/<keyId>` from it. Undertow does not link it.) The entry's own page is `https://unison.boidu.dev/song/<videoId>` when `videoId` is 11 characters.

### Fetching the picture safely

The avatar is an address you do not control, so treat it as hostile. Undertow's rules, in order:

1. **Allow-list the host.** The address must be `https:` and its host must **equal or end with `.` plus** one of: `googleusercontent.com`, `ggpht.com`, `ytimg.com`, `discordapp.com`, `discordapp.net`, `betterlyrics.org`. Never a bare `endsWith` (it would let `evildiscordapp.com` in). Unison's avatars come from `cdn.discordapp.com/avatars/<id>/<hash>.png?size=128`.
2. **No redirects.** Do the GET with redirects off, so an allowed host cannot bounce you to another one. A redirect or a non-200 means no picture.
3. **Timeout** 5 seconds. **Size cap** 2 MB while reading (stop at the cap).
4. **Decode it for real.** Run the bytes through an image decoder and re-encode a fresh file. Never store or serve the upstream bytes as they came. Anything that is not an image fails here and is thrown away. Undertow centre-crops to a square, scales to **96 x 96**, and writes **WebP quality 85**.
5. **Cache** by a hash of the address (Undertow: first 24 hex characters of SHA-256 of the full URL, keep the newest 500, serve with `Cache-Control: private, max-age=604800` and `X-Content-Type-Options: nosniff`).
6. **Fallback**: if there is no avatar or it fails to load, show a round badge with the first letter of the name.

Any decoder does step 4: `ffmpeg`, ImageMagick, libvips, Pillow, Go's `image`, Java `ImageIO`, SkiaSharp, and so on. The exact `ffmpeg` command Undertow runs:

```bash
ffmpeg -v error -nostdin -i pipe:0 -vf "crop='min(iw,ih)':'min(iw,ih)',scale=96:96" -frames:v 1 -c:v libwebp -quality 85 -f webp pipe:1
```

If you just want the picture and have an Undertow account, you can ask Undertow to do all of the above: `GET /api/play/pfp?u=<url-encoded avatar address>` (needs the signed-in web session cookie `sid`; answers `image/webp`; there is no API-key route for it).

## A7. Command-line cheat sheet

```bash
# Unison: look up, then read the contributor
curl -s "https://unison.boidu.dev/lyrics?song=Blinding%20Lights&artist=The%20Weeknd&duration=200" \
 | python3 -c 'import sys,json; d=json.load(sys.stdin)["data"]; s=d["submitter"]; print(d["format"], d["syncType"], s["displayName"], s["level"], s["topBadge"]["name"], s["avatarUrl"])'

# Unison: search (no lyrics text in the answer), then fetch one by id
curl -s "https://unison.boidu.dev/lyrics/search?q=blinding%20lights%20weeknd"
curl -s "https://unison.boidu.dev/lyrics/19301"

# Better Lyrics (TTML), Portato (QRC), Kugou (LRC)
curl -s "https://lyrics-api.boidu.dev/getLyrics?s=Blinding%20Lights&a=The%20Weeknd&d=200"
curl -s "https://lyrics-api.boidu.dev/qq/getLyrics?s=Blinding%20Lights&a=The%20Weeknd&d=200"
curl -s "https://lyrics-api.boidu.dev/kugou/getLyrics?s=Blinding%20Lights&a=The%20Weeknd&d=200"

# LRCLIB
curl -s -H "Lrclib-Client: YourApp (https://your.site)" "https://lrclib.net/api/get?track_name=Blinding%20Lights&artist_name=The%20Weeknd&duration=200"

# lrc.red: search (follow the redirect with -L), then the TTML file
curl -sL "https://lyrics-api.binimum.org/?track=Blinding%20Lights&artist=The%20Weeknd&duration=200"
curl -s  "https://lrc.red/s/USUG11904206.ttml"

# the contributor's picture, the way Undertow makes it (host check first!)
curl -s "AVATAR_URL" | ffmpeg -v error -nostdin -i pipe:0 -vf "crop='min(iw,ih)':'min(iw,ih)',scale=96:96" -frames:v 1 -c:v libwebp -quality 85 -f webp pipe:1 > pfp.webp
```

(The Unison id `19301` is the entry for that song at the time of writing; do not rely on ids staying the same.)

---

# Part B. What happens inside Undertow

## B1. The flow

```
web player / public API key / Discord bot
        |   GET /api/play/lyrics?title=&artist=&album=&duration=&isrc=&provider=      (web player, signed in)
        |   GET /v1/tracks/{id}/lyrics?provider=                                       (API key with "lyrics" on)
        v
server.mjs  lyricsList({ title, artist, album, duration, isrc })
        |  1. cache check: key = artist|title|duration/5 (normalised), one hour, 500 entries, memory only
        |  2. video.known({ title, artist }) -> an 11-character YouTube id, if it already knows one (ids starting with "x" are ignored)
        |  3. asks ALL providers at once (Promise.allSettled), each with a 12 second AbortSignal
        |  4. drops empty answers, tags each with its sync level, sorts word > line > plain, ties by LYRIC_PROVIDERS order
        v
list [ { key, name, sync, payload } ]  -> best one, or the one named in ?provider= if it has lyrics
        |
        +-> web player  : payload as it is (rows, or text + format), plus options[] for the picker
        +-> public API  : normalizeLyrics() in lib/publicapi.mjs -> the model in A5, cached 10 minutes per id and provider
        +-> Discord bot : reads the public API answer (discord-bot/lrc.py), flattens words to lines, builds "Submitted by NAME"
        +-> Connect receiver (connect/agent.py): does not fetch lyrics; the TV setting `lyrics` exists but nothing renders it yet
```

## B2. Code map

| what | where |
| --- | --- |
| provider list and order | `LYRIC_PROVIDERS` in `server.mjs` (key, shown name, function) |
| asking all, ranking, cache | `lyricsList()`, `SYNC_RANK`, `syncOf()`, `lyricCache` in `server.mjs` |
| Unison provider | `unisonGet()`, `unisonProvider()`, `UNISON_HOSTS` in `server.mjs` |
| the other six providers | `lib/vendor/lyrics-providers.mjs` (minified bundle of the Braccato lyrics library): `createBLyricsProvider`, `createPortatoProvider`, `createLRCLibSyncedProvider`, `createLRCLibPlainProvider`, `createLegatoProvider`, `createBinimumProvider` |
| parsers (TTML, LRC, QRC, plain) | same bundle, objects `ne` (TTML), `se` (LRC), `Gt`/`Je` (QRC), `Ze` (plain) |
| picture proxy | route `pfp` in `playApi()` in `server.mjs`, `pfpOk()`, `PFP_HOSTS`, `squareWebp()`, `PFP_DIR` |
| web player route | route `lyrics` in `playApi()` in `server.mjs` |
| public API shape | `normalizeLyrics()`, `fromTtml()`, `fromLrc()`, `splitBg()` and the `Lyrics` schema in `lib/publicapi.mjs` |
| the page | `web/player.js` (the "by" bar around line 432: picture, name, level, badge, "synced on Unison · word") |
| Monochrome build | `web-mono/assets/am-lyrics-*.js` (its own client-side lookup, see B6) |
| Discord bot | `discord-bot/lrc.py` (`to_lines`, `credits`), `discord-bot/bot.py` |

The output each provider function returns is either rows `{ lyrics: [...], source, sourceHref, songwriters }` (the six vendored ones) or text `{ text, format, sync, source, sourceHref, submitter }` (Unison). `lyricsList` stores either as the payload.

## B3. Unison inside Undertow

`unisonProvider({ song, artist, album, duration, videoId, isrc })` in `server.mjs` implements exactly the recipe in A2.1, with these specifics:

- `unisonGet(path, params)` goes through `UNISON_HOSTS` in order; a 5xx or a network error moves to the next host; a 4xx returns `null`; timeout 9 s; `User-Agent: Undertow`; returns `j.data` only when `j.success` is true.
- Empty params are not sent. `duration` is rounded to whole seconds.
- Same-song check = A3, using the server's `nameKey()` and `words()`.
- Syncing: `richsync` becomes `word`, `linesync` becomes `line`, a `plain` format becomes `plain`, else `line`.
- It returns the **raw text** (`text`, `format`), not parsed rows. Parsing happens in the browser (`web/player.js` picks a parser for the text with the bundled library's `detectParser`, then parses it with the song's duration) or in `normalizeLyrics()` for the public API.
- `submitter` is built as in A6 and `avatar` is kept only when `pfpOk()` says so.
- `sourceHref` is the entry's page `https://unison.boidu.dev/song/<videoId>`, not the API address. The web player only turns it into a link when it matches `^https://unison\.(boidu\.dev|betterlyrics\.org)/`.

## B4. Profile pictures inside Undertow

Route `GET /api/play/pfp?u=<address>` (web player, signed in, rate limit 300 per minute for images):

1. `pfpOk(u)` or HTTP 400.
2. File name `sha256(u)` first 24 hex characters + `.webp` in `PFP_DIR` (`./pfp-cache`; in Docker `/data/pfp-cache`, set by `docker-entrypoint.sh`). If it exists, serve it.
3. Else `fetch(u, { redirect: "manual", signal: 5 s })`; not OK gives 404.
4. Read at most 2 MB (404 "Picture too large" beyond).
5. `squareWebp()`: spawns `ffmpeg` (must be installed; the Docker image has it): centre crop, 96 x 96, WebP quality 85. A non-image makes ffmpeg fail and the answer is 404 "Not an image".
6. Write the file, keep the 500 newest files.
7. Reply 200 `image/webp`, `private, max-age=604800`, `nosniff`.

The page (`web/player.js`) shows `<img class="p-pfp" src="/api/play/pfp?u=...">`. If there is no avatar, or the image errors, it swaps in `span.p-pfp.p-pfp-none` with the name's first letter. The **public API does not proxy**: its `submitter.avatar` is the upstream address as Unison gave it (after the host check).

## B5. The public API and the bot

`GET /v1/tracks/{id}/lyrics[?provider=key]` (TIDAL id, or a Subsonic id like `sub:<server>:<song>`): needs an API key an admin gave the **lyrics** switch (bot keys have it), else 403. It looks up the song's title, artist, album, duration and ISRC, calls `lyricsList`, picks the best (or `provider`), and returns `normalizeLyrics(pick)` plus `options: [{ provider, name, sync }]`, cached 10 minutes. 404 when no provider has anything. The shape is in A5; the OpenAPI schema is `Lyrics` in `lib/publicapi.mjs`.

`normalizeLyrics()` has two paths: rows from a vendored provider (it splits background words by their `isBackground` flag, drops `isInstrumental` rows, builds `words[]` from `parts`), and text from Unison (`fromTtml()` and `fromLrc()` in the same file, simple regex-based parsers: TTML `<p begin end>` with `<span>` words and `ttm:role="x-bg"` background; LRC `[mm:ss.xx]` rows with the enhanced word stamps removed, so Unison LRC through the public API is **line** timing only).

The Discord bot only reads this shape. It flattens words to lines (a message cannot be edited every few milliseconds), treats lyrics as timed when there are at least 3 lines with at least 3 distinct start times, and prints "Submitted by NAME".

## B6. Things to know, and decisions open

- **Different display name and `source`**: Kugou's payload says `Better Lyrics Legato`, lrc.red's says `BiniLyrics`, Better Lyrics' says `boidu.dev`. The picker shows the first name, the "synced on ..." line the second.
- **lrc.red has no same-song check** (`results[0]` is used as is). The other providers rely on their service's matching, Unison has the check.
- **`cacheAllowed`**: the vendored providers flag Unison and LRCLIB plain as `false`. `lyricsList` ignores the flag and keeps every answer in its one-hour memory cache. Decide whether that matters to you.
- **The Monochrome build asks Unison directly** from the browser (`web-mono/assets/am-lyrics-*.js`: by ISRC, or song and artist), ranks its sources on its own (lrc.red, Apple, Bini, Unison, QQ, Musixmatch, LRCLIB, Genius) and links contributors to `https://unison.betterlyrics.org/curator/<keyId>`. That path does not go through the Undertow server.
- **The bundle also contains a Unison factory** that is not exported. `server.mjs` has its own because it needs search, the same-song check and the contributor.
- **Offsets**: no parser applies TTML `lyricOffset`; the vendored LRC parser reads `[offset:N]` as seconds (see A4.2).
- **Tests**: `discord-bot/test_logic.py` covers the credit text. There are no unit tests for the providers themselves (they need the network).

## B7. Adding or changing a provider

1. Write `async ({ song, artist, album, duration, videoId, isrc, signal }) => result | null` (rows or text, as in B2). Use `AbortSignal.any([signal, AbortSignal.timeout(n)])`. Return `null` on any non-OK answer.
2. Add `["key", "Shown name", fn]` to `LYRIC_PROVIDERS` in `server.mjs`. The position is the tie-break order; the key is what `?provider=` and the picker use, so do not rename existing keys.
3. Rows go in the row shape; text sets `text`, `format` (`ttml`, `lrc` or `plain`) and `sync`. `normalizeLyrics()` already handles both.
4. If it knows who contributed: return `submitter: { name, avatar, level, badge }` and add the avatar's host to `PFP_HOSTS`.
5. Add a same-song check.

---

# What was checked

On 2026-12-10, by calling each service and running the Appendix client against them:

- **Unison**: `/lyrics` (found; and not found with the error envelope), `/lyrics/search` (an empty result), the entry fields in A2.1. `/lyrics/{id}` and `/lyrics/search?q=` were also called by hand (both answered as documented).
- **Better Lyrics** TTML, **Portato** QRC (structure of the real answer), **Kugou** (a 404 for a song it did not have; a found answer was not seen, so the LRC shape is from the code and from LRCLIB's identical format), **lrc.red** (307, the `results` shape, the TTML file), **LRCLIB** (all fields).
- The Python client parsed real TTML (Better Lyrics, Unison, lrc.red), real QRC and real LRC without errors, and made a 96 x 96 WebP from a real avatar. The JavaScript example ran under Node 22.

Not checked: the parsers on every provider's every kind of song (duets, background vocals and the `x-bg` role were read from the code, not seen in a live answer), how the services rate-limit, `x-key-id` behaviour, Unison's other `syncType` values beyond `richsync`, and the Undertow picture proxy against a live avatar (read, not run). Addresses and shapes belong to third parties and can change without notice.

---

# Appendix: a complete reference client

## Python (3.9+, standard library; `ffmpeg` only for pictures)

```python
"""Reference client for the lyrics providers Undertow uses. Python 3.9+, standard library only (ffmpeg optional, for pictures)."""
import json, re, subprocess, urllib.error, urllib.parse, urllib.request
import xml.etree.ElementTree as ET

UA = {"User-Agent": "my-lyrics-client"}


def get(url, headers=None, timeout=9, limit=5_000_000):
    """GET, follow redirects, return (status, bytes). Never raises on 4xx/5xx."""
    req = urllib.request.Request(url, headers={**UA, **(headers or {})})
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            return r.status, r.read(limit)
    except urllib.error.HTTPError as e:
        return e.code, b""
    except OSError:
        return 0, b""


def get_json(url, headers=None):
    code, body = get(url, headers)
    try:
        return code, json.loads(body)
    except ValueError:
        return code, None


def url_with(base, **params):
    return base + "?" + urllib.parse.urlencode({k: v for k, v in params.items() if v not in (None, "")})

# ------------------------------------------------------------------ matching (Unison search is fuzzy, so check what you got)
def name_key(x):
    x = re.sub(r"\(.*?\)|\[.*?\]", "", (x or "").lower())
    return re.sub(r"[\W_]+", " ", x).strip()


def words(x):
    return [w for w in name_key(x).split() if len(w) > 1]


def same_song(entry, song, artist):
    t, aw = name_key(song), words(artist)
    e = name_key(entry.get("song"))
    return bool(e) and (t in e or e in t) and (not aw or any(w in aw for w in words(entry.get("artist"))))

# ------------------------------------------------------------------ the providers
def unison(song, artist, duration, album=None, video_id=None, isrc=None):
    """Unison: returns the entry dict (with 'lyrics' text, 'format', 'syncType', 'submitter') or None."""
    def call(path, **p):
        for host in ("https://unison.boidu.dev", "https://unison.betterlyrics.org"):  # same service; second is the fallback
            code, j = get_json(url_with(host + path, **p))
            if code == 0 or code >= 500:
                continue  # unreachable or broken: try the other host
            return j["data"] if code == 200 and j and j.get("success") else None
        return None
    dur = str(round(duration)) if duration else ""
    d = call("/lyrics", v=video_id, isrc=isrc, song=song, artist=artist, album=album, duration=dur)
    if d and d.get("lyrics") and same_song(d, song, artist):
        return d
    for q in ({"song": song, "artist": artist, "duration": dur}, {"q": f"{song} {artist}".strip()}):
        hits = [h for h in (call("/lyrics/search", **q) or []) if same_song(h, song, artist)]  # search results carry NO lyrics text
        hits.sort(key=lambda h: abs((h.get("duration") or 0) - (duration or 0)))
        if hits:
            d = call(f"/lyrics/{hits[0]['id']}")  # so fetch the chosen one by id
            if d and d.get("lyrics") and same_song(d, song, artist):
                return d
    return None


def lrclib(song, artist, duration, album=None):
    """LRCLIB: returns {'synced': LRC text or None, 'plain': text or None}."""
    code, j = get_json(url_with("https://lrclib.net/api/get", track_name=song, artist_name=artist, album_name=album, duration=round(duration)),
                       {"Lrclib-Client": "my-lyrics-client (https://example.com)"})
    return {"synced": (j or {}).get("syncedLyrics"), "plain": (j or {}).get("plainLyrics")} if code == 200 and j else None


def boidu(kind, song, artist, duration, album=None):
    """kind: '' (Better Lyrics, TTML in 'ttml'), 'qq' (Portato, QRC in 'lyrics'), 'kugou' (LRC in 'lyrics'). Returns the text or None."""
    code, j = get_json(url_with(f"https://lyrics-api.boidu.dev/{kind + '/' if kind else ''}getLyrics", s=song, a=artist, d=round(duration), al=album))
    return (j or {}).get("ttml" if not kind else "lyrics") if code == 200 and j and not j.get("error") else None


def lrc_red(song, artist, duration, album=None):
    """lrc.red (Binimum): search, then fetch the first hit's TTML file. Returns TTML text or None. Check the hit yourself: it is not always the right song."""
    code, j = get_json(url_with("https://lyrics-api.binimum.org/", track=song, artist=artist, duration=round(duration), album=album))  # answers 307; urllib follows it
    hit = ((j or {}).get("results") or [None])[0]
    if not hit or not hit.get("lyricsUrl"):
        return None
    code, body = get(hit["lyricsUrl"])
    return body.decode("utf-8", "replace") if code == 200 else None

# ------------------------------------------------------------------ formats -> one shape: [{start_ms, dur_ms, text, words:[{start_ms, dur_ms, text, bg}], agent}]
def ttml_time(v):
    """'27.395' (seconds), '1:02.5', '1:02:03.5', '27.395s', '27395ms'  ->  milliseconds"""
    v = (v or "").strip()
    m = re.fullmatch(r"(?:(\d+):)?(\d+):(\d+(?:\.\d+)?)", v)
    if m:
        return round(((int(m[1] or 0) * 60 + int(m[2])) * 60 + float(m[3])) * 1000)
    m = re.fullmatch(r"(\d+(?:\.\d+)?)(ms|s|m|h)?", v)
    if not m:
        return None
    return round(float(m[1]) * {"ms": 1, None: 1000, "s": 1000, "m": 60000, "h": 3600000}[m[2]])


def parse_ttml(text):
    TTM = "{http://www.w3.org/ns/ttml#metadata}"
    root = ET.fromstring(text)
    lines = []
    for p in root.iter("{http://www.w3.org/ns/ttml}p"):
        start, end = ttml_time(p.get("begin")), ttml_time(p.get("end"))
        if start is None:
            continue
        ws, plain = [], []
        def walk(node, bg):
            # text between spans is usually a single space; text inside a span is a word (or part of one)
            for child in node:
                is_bg = bg or child.get(TTM + "role") == "x-bg"
                b, e = ttml_time(child.get("begin")), ttml_time(child.get("end"))
                inner = "".join(child.itertext()) if len(child) == 0 else None
                if inner is not None and b is not None and inner.strip():
                    ws.append({"start_ms": b, "dur_ms": max(0, (e if e is not None else b) - b), "text": inner.strip(), "bg": is_bg})
                elif len(child):
                    walk(child, is_bg)
        walk(p, False)
        main = " ".join(w["text"] for w in ws if not w["bg"]) or "".join(p.itertext()).strip()
        bg = " ".join(w["text"] for w in ws if w["bg"])
        lines.append({"start_ms": start, "dur_ms": max(0, (end if end is not None else start) - start), "text": re.sub(r"\s+", " ", main).strip(),
                      "background": re.sub(r"\s+", " ", bg).strip(), "words": ws if len(ws) > 1 else [], "agent": p.get(TTM + "agent")})
    return [l for l in lines if l["text"] or l["background"]]


def parse_lrc(text, offset_in_ms=True):
    """[mm:ss.xx]line. A line can carry several stamps (a repeated chorus). Metadata tags ([ar:..], [ti:..], [offset:..]) are skipped."""
    out, offset = [], 0
    m = re.search(r"^\[offset:\s*([+-]?\d+)\]", text, re.M)
    if m:
        offset = int(m[1]) if offset_in_ms else int(m[1]) * 1000
    for raw in text.splitlines():
        stamps = list(re.finditer(r"\[(\d+):(\d+(?:\.\d+)?)\]", raw))
        if not stamps:
            continue
        line = re.sub(r"\[[^\]]*\]|<\d+:\d+(?:\.\d+)?>", "", raw).strip()  # enhanced LRC also has <mm:ss.xx> word stamps: dropped here
        for s in stamps:
            if line:
                out.append({"start_ms": round((int(s[1]) * 60 + float(s[2])) * 1000) - offset, "dur_ms": 0, "text": line, "background": "", "words": [], "agent": None})
    out.sort(key=lambda l: l["start_ms"])
    for a, b in zip(out, out[1:]):
        a["dur_ms"] = max(0, b["start_ms"] - a["start_ms"])
    return out


def parse_qrc(text):
    """QQ's QRC: XML around LyricContent="...". Inside, each line is  [startMs,durMs]word(startMs,durMs)word(startMs,durMs)...  (absolute milliseconds)."""
    try:
        node = next((n for n in ET.fromstring(text).iter() if n.get("LyricContent") is not None), None)
        body = node.get("LyricContent") if node is not None else text
    except ET.ParseError:
        m = re.search(r'LyricContent="([\s\S]*?)"\s*(?:/?>|[A-Za-z]+=)', text)
        body = m[1].replace("&quot;", '"').replace("&amp;", "&") if m else text
    out = []
    for raw in body.splitlines():
        m = re.match(r"\[(\d+),(\d+)\](.*)", raw.strip())
        if not m:
            continue  # [ti:..] [ar:..] [offset:..] header lines
        ws, last = [], 0
        for t in re.finditer(r"\((\d+),(\d+)\)", m[3]):
            ws.append({"start_ms": int(t[1]), "dur_ms": int(t[2]), "text": m[3][last:t.start()], "bg": False})
            last = t.end()
        line = "".join(w["text"] for w in ws).strip()
        if line:
            out.append({"start_ms": int(m[1]), "dur_ms": int(m[2]), "text": line, "background": "", "words": [w for w in ws if w["text"].strip()], "agent": None})
    return out


def parse_plain(text):
    return [{"start_ms": 0, "dur_ms": 0, "text": l.strip(), "background": "", "words": [], "agent": None} for l in text.replace("\r", "").split("\n")]

# ------------------------------------------------------------------ a contributor's picture (Unison's submitter.avatarUrl)
PFP_HOSTS = ("googleusercontent.com", "ggpht.com", "ytimg.com", "discordapp.com", "discordapp.net", "betterlyrics.org")


def pfp_ok(url):
    u = urllib.parse.urlsplit(url)
    return u.scheme == "https" and any(u.hostname == d or (u.hostname or "").endswith("." + d) for d in PFP_HOSTS)  # never a bare endswith


class _NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *a, **k):
        return None  # a link on an allowed host must not be able to send you somewhere else


def fetch_pfp(url, size=96, max_bytes=2_000_000):
    """The contributor's picture as a size x size WebP (centre-cropped), or None. Needs ffmpeg: it is the 'real decoder' that throws away anything that is not an image."""
    if not pfp_ok(url):
        return None
    try:
        with urllib.request.build_opener(_NoRedirect).open(urllib.request.Request(url, headers=UA), timeout=5) as r:
            data = r.read(max_bytes + 1)
    except OSError:
        return None  # includes the HTTPError a refused redirect raises
    if len(data) > max_bytes:
        return None
    p = subprocess.run(["ffmpeg", "-v", "error", "-nostdin", "-i", "pipe:0", "-vf", f"crop='min(iw,ih)':'min(iw,ih)',scale={size}:{size}",
                        "-frames:v", "1", "-c:v", "libwebp", "-quality", "85", "-f", "webp", "pipe:1"], input=data, capture_output=True, timeout=20)
    return p.stdout if p.returncode == 0 and len(p.stdout) > 100 else None


def contributor(entry):
    """What Undertow keeps from a Unison entry's submitter."""
    s = entry.get("submitter") or {}
    if not s.get("displayName"):
        return None
    return {"name": s["displayName"][:40], "avatar": s.get("avatarUrl") if pfp_ok(s.get("avatarUrl") or "") else None,
            "level": round(s["level"]) if isinstance(s.get("level"), (int, float)) else None, "badge": ((s.get("topBadge") or {}).get("name") or "")[:40] or None}
```

Use it like this:

```python
import lyrics_ref as L
d = L.unison("Blinding Lights", "The Weeknd", 200)           # the entry, or None
lines = L.parse_ttml(d["lyrics"]) if d["format"] == "ttml" else L.parse_lrc(d["lyrics"])
who = L.contributor(d)                                        # {name, avatar, level, badge} or None
webp = L.fetch_pfp(who["avatar"]) if who and who["avatar"] else None   # 96x96 WebP bytes, or None
```

## JavaScript (Node 18+)

Browsers usually cannot call these services directly (no CORS headers were seen); use a small server in between.

```js
// Node 18+ (or any browser that allows the request: these services may not send CORS headers, so a web page usually needs a small server in between)
const get = async (url, headers = {}) => { const r = await fetch(url, { headers, signal: AbortSignal.timeout(9000) }); return r.ok ? r.json() : null; };

// Unison: look the song up, get the entry (lyrics text + who made it)
const u = new URL("https://unison.boidu.dev/lyrics");
for (const [k, v] of Object.entries({ song: "Blinding Lights", artist: "The Weeknd", duration: 200 })) u.searchParams.set(k, v);
const unison = (await get(u))?.data;                       // { success, data } -> data, or null when not found
console.log(unison?.format, unison?.syncType, unison?.song, unison?.lyrics?.length);

// Who contributed it, and the picture address (check the host before you ever fetch it)
const s = unison?.submitter;
const PFP_HOSTS = ["googleusercontent.com", "ggpht.com", "ytimg.com", "discordapp.com", "discordapp.net", "betterlyrics.org"];
const pfpOk = (x) => { try { const h = new URL(x); return h.protocol === "https:" && PFP_HOSTS.some((d) => h.hostname === d || h.hostname.endsWith("." + d)); } catch { return false; } };
console.log(s?.displayName ? { name: s.displayName, level: s.level, badge: s.topBadge?.name, avatar: pfpOk(s.avatarUrl) ? "allowed host" : "refused" } : "no contributor");

// LRCLIB: plain GET, synced LRC in syncedLyrics
const l = new URL("https://lrclib.net/api/get");
for (const [k, v] of Object.entries({ track_name: "Blinding Lights", artist_name: "The Weeknd", duration: 200 })) l.searchParams.set(k, v);
const lrclib = await get(l, { "Lrclib-Client": "my-lyrics-client (https://example.com)" });
console.log(Object.keys(lrclib || {}).join(","), lrclib?.syncedLyrics?.split("\n")[0] ? "has synced" : "no synced");

// The avatar, no redirects, size-capped
const res = s?.avatarUrl && pfpOk(s.avatarUrl) ? await fetch(s.avatarUrl, { redirect: "manual", signal: AbortSignal.timeout(5000) }) : null;
console.log("pfp status", res?.status, res?.headers.get("content-type"), res && (await res.arrayBuffer()).byteLength < 2e6 ? "under 2 MB" : "");
```
