# Lyrics providers: handoff

Everything about where Undertow's lyrics come from, what each provider returns, how Unison's contributor info and profile pictures are fetched, and how to add or fix a provider. Written from the code in `server.mjs`, `lib/vendor/lyrics-providers.mjs`, `lib/publicapi.mjs` and `web/player.js`, and checked against the live services on 2026-12-10 (see "What was checked live").

## 1. The flow in one picture

```
player / API key / Discord bot
        |  GET /api/play/lyrics?title=&artist=&album=&duration=&isrc=&provider=
        v
server.mjs  lyricsList()               (one hour cache, key = artist|title|duration/5)
        |  asks ALL providers at once (Promise.allSettled, 12 s timeout each)
        |  drops empty answers, sorts: word-synced > line-synced > plain, ties by provider order
        v
list of { key, name, sync, payload }   -> the best one wins, or the one named in ?provider=
        |
        +-> web player   (/api/play/lyrics)       payload as is, plus options[] for the picker
        +-> public API   (/v1/tracks/{id}/lyrics) normalizeLyrics() in lib/publicapi.mjs -> lines[], words[], text
        +-> Discord bot  (discord-bot/lrc.py)     reads the public API shape, flattens words to lines
        +-> Connect receiver (connect/agent.py)   does not fetch lyrics itself (the `lyrics` TV setting exists, nothing renders it yet)
```

Key facts:

- **Provider order** (`LYRIC_PROVIDERS` in `server.mjs`): `blyrics`, `unison`, `portato`, `lrclib`, `legato`, `binimum`, `lrclib-plain`. The order only breaks ties between providers with the same sync level.
- **Sync rank** (`SYNC_RANK`): `word` 3, `line` 2, `plain` 1. A provider's level is `x.sync` if it sets one (Unison does), else `word` if any row has `parts`, else `line` if the rows have more than 3 distinct start times, else `plain`.
- **Cache**: `lyricCache` is in memory only, one hour, at most 500 entries, never persisted. Restart the server to clear it.
- **Rate limits** (per signed-in user, `playApi`): lyrics 60 per minute, profile pictures 300 per minute.
- **YouTube video id**: before asking, the server tries `video.known({ title, artist })`. If that has an 11-character id (not starting with `x`), it is passed to providers as `videoId`. Only Unison uses it.

## 2. What every provider is given and must return

Input (one object): `{ song, artist, album|null, duration (seconds), videoId?, isrc?, signal }`.

Output, either `null` (nothing found, or any failure) or one of:

```js
// rows (parsed) : the vendored providers return this
{ lyrics: [ { startTimeMs, durationMs, words, parts?: [ { startTimeMs, durationMs, words, isBackground? } ], agent?, isInstrumental? } ],
  source, sourceHref, songwriters?: string[], language? }
// raw text : Unison returns this, the browser or public API parses it
{ text, format: "ttml" | "lrc" | "plain", sync: "word" | "line" | "plain", source, sourceHref, submitter?: { name, avatar, level, badge } }
```

`parts` present means word-by-word (karaoke). `agent` is a singer label (duets). Anything thrown or non-OK should come back as `null`; `lyricsList` also swallows rejections.

## 3. The providers

| key | shown as | host and endpoint | request | answer | parsed as | sync |
| --- | --- | --- | --- | --- | --- | --- |
| `blyrics` | Better Lyrics | `https://lyrics-api.boidu.dev/getLyrics` | `s` song, `a` artist, `d` duration, `al` album | JSON `{ ttml, lang? }` | TTML | word (usually) |
| `unison` | Unison | `https://unison.boidu.dev` (fallback `https://unison.betterlyrics.org`) | see section 4 | JSON envelope with the entry | server passes the text through; TTML / LRC / plain | word, line or plain |
| `portato` | Better Lyrics Portato | `https://lyrics-api.boidu.dev/qq/getLyrics` | `s`, `a`, `d`, `al` | JSON `{ lyrics, provider: "qq" }` where `lyrics` is QQ's XML (`<QrcInfos>`, the timed text is in a `LyricContent="..."` attribute); errors come as `{ error }` | QRC-style timed lines, with `title`/`artist` passed so credit lines are dropped | word |
| `lrclib` | LRCLIB | `https://lrclib.net/api/get` | `track_name`, `artist_name`, `album_name`, `duration`; header `Lrclib-Client: Braccato (https://github.com/braccato)` | JSON, uses `syncedLyrics` | LRC | line |
| `legato` | Kugou | `https://lyrics-api.boidu.dev/kugou/getLyrics` | `s`, `a`, `d`, `al` | JSON `{ lyrics, provider: "kugou" }`; `404 { error }` when nothing found | LRC | line |
| `binimum` | lrc.red | `https://lyrics-api.binimum.org/` (answers `307`, `fetch` follows it) | `track`, `artist`, `duration` (rounded), `album` | JSON `{ results: [ { id, isrc, track_name, artist_name, album_name, duration, timing_type: "word"\|"line", lyricsUrl } ] }`, then a second `GET lyricsUrl` (a `https://lrc.red/s/<isrc>.ttml` file) | TTML | word or line |
| `lrclib-plain` | LRCLIB plain | same endpoint as `lrclib` | same | uses `plainLyrics` | plain text | plain |

Details that are easy to miss:

- **The shown name and the `source` text differ.** `legato` is shown as "Kugou" in the picker but its payload says `source: "Better Lyrics Legato"`. `binimum` is shown as "lrc.red" and says `BiniLyrics`. `blyrics` says `boidu.dev`. The picker uses the first, the "synced on ..." line uses the second.
- **`binimum` takes `results[0]` without checking that it is the right song.** It is the only provider with no title/artist sanity check. Unison has one (`same()`, section 4); the others rely on the service.
- **The vendored file is minified.** `lib/vendor/lyrics-providers.mjs` is a bundle of the Braccato lyrics library (parsers for TTML, LRC and plain, plus the six provider factories). It exports `createBLyricsProvider`, `createLRCLibSyncedProvider`, `createLRCLibPlainProvider`, `createLegatoProvider`, `createPortatoProvider`, `createBinimumProvider`, and more. It also contains a Unison factory, but that one is **not exported**; `server.mjs` has its own `unisonProvider` because it needs search, the match check and the submitter, which the bundled one lacks.
- **`cacheAllowed`.** The vendored providers mark Unison and LRCLIB plain as `cacheAllowed: false`. `lyricsList` ignores the flag and keeps every answer in its one-hour memory cache. Decide whether that matters to you.
- **The Monochrome build asks Unison itself.** `web-mono/assets/am-lyrics-*.js` calls `https://unison.boidu.dev/lyrics?...` straight from the browser (by ISRC, or song and artist), ranks sources on its own (`lrc.red` first, then Apple, Bini, Unison, QQ, Musixmatch, LRCLIB, Genius), and builds a contributor link `https://unison.betterlyrics.org/curator/<keyId>` from `submitter.keyId`. That path does not go through Undertow's server at all.

## 4. Unison in detail

Unison is a community database of synced lyrics. Entries are contributed by people, so it can say who made each one.

**Hosts.** `https://unison.boidu.dev` first, `https://unison.betterlyrics.org` as the fallback (the same service). `unisonGet()` in `server.mjs` tries the second host only when the first is unreachable or answers `5xx`. A `4xx` answers `null` immediately. Timeout 9 seconds per host, `User-Agent: Undertow`. No key is needed (the bundled factory can send an `x-key-id` header; Undertow does not).

**Endpoints** (all `GET`, all JSON):

| call | parameters | answer |
| --- | --- | --- |
| `/lyrics` | any of `v` (YouTube video id), `isrc`, `song`, `artist`, `album`, `duration` (whole seconds) | the best entry, **with** the lyrics text |
| `/lyrics/search` | `song`, `artist`, `duration`, **or** `q` (free text) | an array of entries, **without** the lyrics text |
| `/lyrics/{id}` | the entry's numeric `id` | the entry with its lyrics text |

**Envelope.** Success is `{ "success": true, "data": ... }`. Failure is `{ "success": false, "error": "...", "code": "NOT_FOUND", "hint": "..." }` with a non-OK status. `unisonGet` returns `data` or `null`.

**An entry** (field names as returned today; values here are made up):

```json
{
  "id": 12345,
  "videoId": "AAAAAAAAAAA",
  "song": "Song title",
  "artist": "Artist",
  "album": "Album",
  "isrc": "XXXXXXXXXXXX",
  "lyrics": "<tt xmlns=\"http://www.w3.org/ns/ttml\" ...",
  "format": "ttml",
  "language": "en",
  "syncType": "richsync",
  "score": 1, "effectiveScore": 0, "voteCount": 1,
  "confidence": "low",
  "hidden": false,
  "matchedBy": "song_artist",
  "createdAt": 1795871618,
  "userVote": null,
  "submitter": {
    "keyId": "<64 hex characters>",
    "displayName": "ExampleUser",
    "reputation": 1, "tier": "elite",
    "level": 2, "levelProgress": 0.33,
    "badgeCount": 4,
    "topBadge": { "key": "prolific", "name": "Prolific", "tier": 2 },
    "featured": [ { "key": "prolific", "name": "Prolific", "tier": 2 } ],
    "avatarUrl": "https://cdn.discordapp.com/avatars/<id>/<hash>.png?size=128"
  }
}
```

`isrc` is only present on some entries. `format` is `ttml`, `lrc` or `plain`. `syncType` is `richsync` (word by word), `linesync`, or plain.

**What `unisonProvider` does** (`server.mjs`, search for `unisonProvider`):

1. `GET /lyrics` with `v`, `isrc`, `song`, `artist`, `album`, `duration`.
2. If that gives nothing, or the entry is not the same song (`same()`), search twice: first `{ song, artist, duration }`, then `{ q: "song artist" }` (the structured search is strict about artist spelling, the plain one is not). From each result list, keep entries that pass `same()`, sort by how close the `duration` is, take the first, then `GET /lyrics/{id}` for its text, and check `same()` again.
3. `same()` means: the entry's title contains ours or ours contains its (after `nameKey()` normalising), and at least one artist word (longer than 1 character) is shared.
4. Reject anything whose `format` is not `ttml`, `lrc` or `plain`.
5. Map `syncType`: `richsync` becomes `word`, `linesync` becomes `line`, `plain` format becomes `plain`, anything else `line`.
6. `sourceHref` is `https://unison.boidu.dev/song/<videoId>` when the entry has an 11-character `videoId`, else the site root. The player only shows it as a link when it matches `^https://unison.(boidu.dev|betterlyrics.org)/`.

The lyrics are returned as raw text (`text`, `format`). Parsing happens later: in the browser for the web player (`am-lyrics`), and in `normalizeLyrics()` (`lib/publicapi.mjs`, `fromTtml` / `fromLrc`) for the public API.

## 5. Contributor info and profile pictures (the "pfp" part)

### What is kept from Unison's `submitter`

| Unison field | Undertow field | Limits |
| --- | --- | --- |
| `displayName` | `submitter.name` | cut to 40 characters; no `submitter` object at all if there is no name |
| `avatarUrl` | `submitter.avatar` | kept only if it passes `pfpOk()` (below), else `null` |
| `level` | `submitter.level` | rounded to an integer, only if it is a number |
| `topBadge.name` | `submitter.badge` | cut to 40 characters |

Dropped on purpose: `keyId`, `reputation`, `tier`, `badgeCount`, `featured`, `levelProgress`. The public API (`Lyrics.submitter`) exposes `name`, `level`, `badge`, `avatar`; the Discord bot (`discord-bot/lrc.py`, `credits()`) turns it into "Submitted by NAME" text.

### Which picture addresses are allowed

`pfpOk(url)` in `server.mjs`: the address must be `https:` and its host must equal, or end with `"." +`, one of:

`googleusercontent.com`, `ggpht.com`, `ytimg.com`, `discordapp.com`, `discordapp.net`, `betterlyrics.org`

(Never a bare `endsWith`, so `evildiscordapp.com` does not pass.) Unison's avatars come from `cdn.discordapp.com`, usually `.../avatars/<id>/<hash>.png?size=128`.

### How a picture is fetched: `GET /api/play/pfp?u=<url-encoded avatar URL>`

This is the web player's image proxy (`playApi`, route `pfp`). It needs a signed-in session (same cookie as the player; no API key route exists for it).

1. Refuse with `400` unless `pfpOk(u)`.
2. The cache name is `sha256(url)` cut to 24 hex characters, stored as `${PFP_DIR}/<name>.webp`. `PFP_DIR` is `./pfp-cache` by default, and `/data/pfp-cache` in the Docker image (set by `docker-entrypoint.sh`).
3. On a miss: `fetch(url, { redirect: "manual", signal: 5 s })`. No redirects, so an allowed host cannot bounce the server elsewhere. Not OK gives `404`.
4. Read at most 2 MB (`404 "Picture too large"` beyond that).
5. Run it through `ffmpeg` (`squareWebp()`): centre-crop to a square, scale to 96 by 96, encode WebP at quality 85. This is a real decoder, so a non-image makes ffmpeg fail and the answer is `404 "Not an image"`. Nothing the upstream sent is ever stored as is.
6. Keep only the 500 newest files in `PFP_DIR`.
7. Reply `200 image/webp`, `Cache-Control: private, max-age=604800`, `X-Content-Type-Options: nosniff`.

`ffmpeg` must be installed on the server (the Docker image has it).

### How the page uses it

`web/player.js` (around line 432): if the lyrics have a `submitter`, the "by" bar shows `<img class="p-pfp" src="/api/play/pfp?u=...">`, the name, "Level N · Badge", and "synced on Unison · word". If there is no avatar, or the image fails to load, it shows a round letter badge instead (`span.p-pfp.p-pfp-none` with the first letter of the name). Without a submitter it just says "Lyrics from SOURCE · sync".

### Grabbing these by hand (for debugging or a new client)

Look up an entry and print the contributor fields (needs `curl` and `python3`):

```bash
curl -s "https://unison.boidu.dev/lyrics?song=SONG&artist=ARTIST&duration=SECONDS" \
 | python3 -c 'import sys,json; d=json.load(sys.stdin); s=(d.get("data") or {}).get("submitter") or {}; print(s.get("displayName"), s.get("level"), (s.get("topBadge") or {}).get("name"), s.get("avatarUrl"))'
```

Make the same 96 by 96 WebP the server makes:

```bash
curl -s "AVATAR_URL" | ffmpeg -v error -nostdin -i pipe:0 -vf "crop='min(iw,ih)':'min(iw,ih)',scale=96:96" -frames:v 1 -c:v libwebp -quality 85 -f webp pipe:1 > pfp.webp
```

Through a running Undertow (signed in; the cookie is `sid`):

```bash
curl -s -b "sid=YOUR_SESSION" "https://YOUR-UNDERTOW/api/play/pfp?u=$(python3 -c 'import urllib.parse,sys; print(urllib.parse.quote(sys.argv[1], safe=""))' 'AVATAR_URL')" -o pfp.webp
```

If you are building another client: take `submitter.avatar` from the lyrics answer (the public API hands out the **upstream** address as is, it is not proxied), and either hotlink it, or proxy it with the same rules as above. Do not skip the host allowlist, the no-redirect rule or the size cap.

## 6. Adding or changing a provider

1. Write `async ({ song, artist, album, duration, videoId, isrc, signal }) => result | null` (see section 2). Use `signal: AbortSignal.any([signal, AbortSignal.timeout(n)])`. Return `null` on any non-OK answer.
2. Add `["key", "Shown name", yourProvider]` to `LYRIC_PROVIDERS` in `server.mjs`. Position = tie-break order. The key is what the picker and `?provider=` use, so do not rename existing keys.
3. If it returns rows, they must be in the `lyrics` row shape (section 2). If it returns text, set `text`, `format` (`ttml`, `lrc` or `plain`) and `sync`. `normalizeLyrics()` in `lib/publicapi.mjs` already handles both.
4. If it knows who contributed, return `submitter: { name, avatar, level, badge }` and add the avatar's host to `PFP_HOSTS`.
5. Add a sanity check that the answer is the right song (`binimum` lacks one).
6. Extra tests: `discord-bot/test_logic.py` covers the credit text; there is no unit test for the providers themselves (they need the network).

## 7. What was checked live (2026-12-10) and what was not

Checked by calling the services once each:

- Unison `/lyrics` (found and not found), `/lyrics/search` (empty result), envelope and entry fields as above.
- `lyrics-api.boidu.dev` `getLyrics` (`{ ttml }`), `qq/getLyrics` (`{ lyrics, provider }`, XML), `kugou/getLyrics` (`404 { error, provider }` for a song it did not have).
- `lyrics-api.binimum.org` (a `307` redirect, then `results[]` with `lyricsUrl` and `timing_type`).
- LRCLIB `api/get`.

Not checked: the parsers on real payloads of every provider, Unison `/lyrics/{id}`, `x-key-id` behaviour, how any of these services rate-limit, and the profile picture proxy against a live avatar (it was read, not run). Service addresses and answer shapes belong to third parties and can change without notice.
