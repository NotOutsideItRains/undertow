package main

import (
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"strings"
	"sync"
	"time"
	"unicode/utf8"
)

// Lyrics printer: for a thermal receipt printer (ESC/POS, like the Epson TM-T88). The song's title goes on top, each synced lyric line is
// printed as it is sung, and when the song ends or is skipped the strip is marked and cut.

const (
	endNear     = 8 * time.Second  // a song that stops this close to its end ended; otherwise it was skipped
	pauseGrace  = 30 * time.Second // paused for longer than this counts as skipped
	endGrace    = 3 * time.Second  // silence after the last seconds of a song: it ended
	stale       = 60 * time.Second // a player that said nothing for this long has gone
	oldLine     = 8 * time.Second  // lines sung longer ago than this (a seek, or lyrics that arrived late) aren't printed
	escInit     = "\x1b@\x1bt\x12" // reset, code page 852
	escCenter   = "\x1ba\x01"
	escLeft     = "\x1ba\x00"
	escBig      = "\x1d!\x11\x1bE\x01"
	escNormal   = "\x1d!\x00\x1bE\x00"
	escBold     = "\x1bE\x01"
	escFeed     = "\x1bd\x06"  // feed 6 lines
	escCut      = "\x1dVA\x00" // full cut (the printer feeds to the blade first)
	defaultCols = 42           // an 80 mm printer, font A
)

type LyricLine struct {
	StartMs    float64 `json:"startMs"`
	Text       string  `json:"text"`
	Background string  `json:"background"`
}

type Lyrics struct {
	Sync  string      `json:"sync"`
	Lines []LyricLine `json:"lines"`
}

type song struct {
	key      string
	durMs    float64
	pos      float64   // position at the last report
	posAt    time.Time // when that report arrived
	lastPlay time.Time // the last moment it was playing
	lyrics   *Lyrics
	loaded   bool
	printed  int // index of the last lyric line handled
	noted    bool
}

type Printer struct {
	mu       sync.Mutex
	open     func() (io.WriteCloser, error)
	w        io.WriteCloser
	cols     int
	fetch    func(Presence) (*Lyrics, error)
	async    bool
	logf     func(string, ...any)
	latest   *Presence
	latestAt time.Time
	cur      *song
	warned   bool // the printer couldn't be opened
	failed   bool // the last write failed
	stop     chan struct{}
}

func NewPrinter(device string, cols int, fetch func(Presence) (*Lyrics, error), logf func(string, ...any)) *Printer {
	if cols < 16 || cols > 80 {
		cols = defaultCols
	}
	return &Printer{
		open:  func() (io.WriteCloser, error) { return openDevice(device) },
		cols:  cols,
		fetch: fetch,
		async: true,
		logf:  logf,
		stop:  make(chan struct{}),
	}
}

// Run checks the song a few times a second until Close.
func (p *Printer) Run() {
	tk := time.NewTicker(250 * time.Millisecond)
	defer tk.Stop()
	for {
		select {
		case <-p.stop:
			return
		case now := <-tk.C:
			p.mu.Lock()
			at := p.latestAt
			p.mu.Unlock()
			p.stepAt(now, at)
		}
	}
}

// Close marks the song in progress as skipped and cuts, so the strip is never left uncut.
func (p *Printer) Close() {
	select {
	case <-p.stop:
		return
	default:
		close(p.stop)
	}
	p.mu.Lock()
	defer p.mu.Unlock()
	if p.cur != nil {
		p.finish("[SONG SKIPPED]")
	}
	if p.w != nil {
		p.w.Close()
		p.w = nil
	}
}

// Feed is told what the player is doing (from the tracker).
func (p *Printer) Feed(pr Presence) {
	p.mu.Lock()
	defer p.mu.Unlock()
	p.latest = &pr
	p.latestAt = time.Now()
}

func songKey(pr Presence) string {
	if digits.MatchString(pr.TidalID) {
		return "t" + pr.TidalID
	}
	return strings.ToLower(pr.Title + "\x00" + pr.Artist)
}

// stepAt looks at the latest report (which arrived at reportAt) as of now.
func (p *Printer) stepAt(now, reportAt time.Time) {
	p.mu.Lock()
	defer p.mu.Unlock()
	pr := p.latest
	playing := pr != nil && pr.Playing && pr.Title != "" && now.Sub(reportAt) < stale
	if playing {
		key := songKey(*pr)
		if p.cur != nil && p.cur.key != key {
			// a new song: the old one ended if it was within seconds of its end when the news arrived
			p.finish(p.verdict(reportAt))
		}
		est := pr.PositionMs + float64(now.Sub(reportAt).Milliseconds())
		if p.cur == nil {
			p.start(*pr, now)
		}
		s := p.cur
		s.pos, s.posAt, s.lastPlay = pr.PositionMs, reportAt, now
		if pr.DurationMs > 0 {
			s.durMs = pr.DurationMs
		}
		p.printLines(est)
		return
	}
	s := p.cur
	if s == nil {
		return
	}
	silent := now.Sub(s.lastPlay)
	if p.nearEnd(s.lastPlay) {
		if silent > endGrace {
			p.finish("[END OF SONG]")
		}
	} else if silent > pauseGrace {
		p.finish("[SONG SKIPPED]")
	}
}

func (p *Printer) nearEnd(at time.Time) bool {
	s := p.cur
	if s == nil || s.durMs <= 0 {
		return false
	}
	est := s.pos + float64(at.Sub(s.posAt).Milliseconds())
	return s.durMs-est <= float64(endNear.Milliseconds())
}

func (p *Printer) verdict(at time.Time) string {
	if p.nearEnd(at) {
		return "[END OF SONG]"
	}
	return "[SONG SKIPPED]"
}

// start prints the song's name and artist and asks for its lyrics. p.mu is held on entry and on return.
func (p *Printer) start(pr Presence, now time.Time) {
	s := &song{key: songKey(pr), durMs: pr.DurationMs, pos: pr.PositionMs, posAt: now, lastPlay: now, printed: -1}
	p.cur = s
	var b strings.Builder
	b.WriteString(escInit + escCenter + escBig)
	for _, l := range wrap(clip(pr.Title, 120), p.cols/2) {
		b.Write(encode(l))
		b.WriteString("\n")
	}
	b.WriteString(escNormal)
	if a := clip(pr.Artist, 120); a != "" {
		for _, l := range wrap(a, p.cols) {
			b.Write(encode(l))
			b.WriteString("\n")
		}
	}
	b.WriteString(strings.Repeat("-", p.cols) + "\n" + escLeft)
	p.emit(b.String())
	get := func() {
		l, err := p.fetch(pr)
		p.mu.Lock()
		defer p.mu.Unlock()
		if p.logf != nil {
			switch {
			case err != nil:
				p.logf("Printer: couldn't get lyrics for %q (%v)", pr.Title, err)
			case l == nil:
				p.logf("Printer: the server found no lyrics for %q by %q", pr.Title, pr.Artist)
			default:
				p.logf("Printer: lyrics for %q: %s, %d lines", pr.Title, l.Sync, len(l.Lines))
			}
		}
		s.lyrics, s.loaded = l, true
	}
	if p.async {
		go get()
		return
	}
	p.mu.Unlock()
	get()
	p.mu.Lock()
}

func (p *Printer) printLines(est float64) {
	s := p.cur
	if s == nil || !s.loaded {
		return
	}
	if s.lyrics == nil || s.lyrics.Sync == "plain" || len(s.lyrics.Lines) == 0 {
		if !s.noted {
			s.noted = true
			msg := "(no lyrics found)"
			if s.lyrics != nil && s.lyrics.Sync == "plain" {
				msg = "(lyrics aren't timed for this song)"
			}
			p.emit(escCenter + msg + "\n" + escLeft)
		}
		return
	}
	idx := -1
	for i, l := range s.lyrics.Lines {
		if l.StartMs > est {
			break
		}
		idx = i
	}
	if idx <= s.printed {
		return
	}
	var b strings.Builder
	for i := s.printed + 1; i <= idx; i++ {
		l := s.lyrics.Lines[i]
		if l.StartMs < est-float64(oldLine.Milliseconds()) || strings.TrimSpace(l.Text) == "" {
			continue
		}
		for _, w := range wrap(clip(l.Text, 300), p.cols) {
			b.Write(encode(w))
			b.WriteString("\n")
		}
		if bg := clip(l.Background, 300); bg != "" {
			for _, w := range wrap("("+bg+")", p.cols-2) {
				b.WriteString("  ")
				b.Write(encode(w))
				b.WriteString("\n")
			}
		}
	}
	s.printed = idx
	p.emit(b.String())
}

func (p *Printer) finish(marker string) {
	p.cur = nil
	p.emit("\n" + escCenter + escBold + marker + "\n" + escNormal + escLeft + escFeed)
	if p.w != nil { // the cut goes in a write of its own, on a fresh handle
		p.w.Close()
		p.w = nil
	}
	p.emit(escCut)
}

// emit sends bytes to the printer; if it can't be reached it says so once and tries again on the next write.
func (p *Printer) emit(s string) {
	if s == "" {
		return
	}
	if p.w == nil {
		w, err := p.open()
		if err != nil {
			if !p.warned && p.logf != nil {
				p.warned = true
				p.logf("Printer: can't open the printer (%v). Is it on, and are you in the lp group?", err)
			}
			return
		}
		p.w, p.warned = w, false
	}
	if _, err := io.WriteString(p.w, s); err != nil {
		p.w.Close()
		p.w = nil
		p.failed = true
		if p.logf != nil {
			p.logf("Printer: write failed (%v)", err)
		}
		return
	}
	p.failed = false
}

// Working says whether the printer is on and has not failed lately (for the joke on the Discord card).
func (p *Printer) Working() bool {
	p.mu.Lock()
	defer p.mu.Unlock()
	return !p.warned && !p.failed
}

// withPrinter adds the joke to the quality, which the players put after the album: "Album · Lossless" becomes "Album · Lossless Printer".
func withPrinter(album string) string {
	if strings.Contains(album, " · ") {
		return album + " Printer"
	}
	if album == "" {
		return "Printer"
	}
	return album + " · Printer"
}

// Test prints a few lines and cuts.
func (p *Printer) Test() error {
	p.mu.Lock()
	defer p.mu.Unlock()
	w, err := p.open()
	if err != nil {
		return err
	}
	p.w = w
	defer func() {
		if p.w != nil {
			p.w.Close()
			p.w = nil
		}
	}()
	p.emit(escInit + escCenter + escBig + "Undertow\n" + escNormal + "lyrics printer test\n" + strings.Repeat("-", p.cols) + "\n" + escLeft)
	p.emit(string(encode("Romanian letters: ă â î ș ț Ă Â Î Ș Ț")) + "\n")
	p.finish("[TEST]")
	return nil
}

// encode turns text into the printer's code page.
func encode(s string) []byte {
	out := make([]byte, 0, len(s))
	for _, r := range s {
		if a, ok := cp852Alias[r]; ok {
			r = a
		}
		switch {
		case r == '\t':
			out = append(out, ' ')
		case r < 0x20 || r == 0x7f:
		case r < 0x80:
			out = append(out, byte(r))
		default:
			if b, ok := cp852[r]; ok {
				out = append(out, b)
			} else if f, ok := cp852Fold[r]; ok {
				out = append(out, f...)
			} else {
				out = append(out, '?')
			}
		}
	}
	return out
}

// wrap breaks text into lines of at most n characters, at spaces when it can.
func wrap(s string, n int) []string {
	if n < 4 {
		n = 4
	}
	var lines []string
	line := ""
	for _, w := range strings.Fields(s) {
		for utf8.RuneCountInString(w) > n {
			r := []rune(w)
			if line != "" {
				lines = append(lines, line)
				line = ""
			}
			lines = append(lines, string(r[:n]))
			w = string(r[n:])
		}
		switch {
		case line == "":
			line = w
		case utf8.RuneCountInString(line)+1+utf8.RuneCountInString(w) <= n:
			line += " " + w
		default:
			lines = append(lines, line)
			line = w
		}
	}
	if line != "" {
		lines = append(lines, line)
	}
	return lines
}

// fetchLyrics asks the Undertow server for the song's lyrics with the same key the relay uses.
func fetchLyrics(server, key string) func(Presence) (*Lyrics, error) {
	client := &http.Client{Timeout: 20 * time.Second}
	return func(pr Presence) (*Lyrics, error) {
		q := url.Values{"title": {pr.Title}, "artist": {pr.Artist}, "album": {pr.Album}, "duration": {fmt.Sprint(int(pr.DurationMs / 1000))}, "id": {pr.TidalID}}
		req, _ := http.NewRequest(http.MethodGet, server+"/api/rpc/lyrics?"+q.Encode(), nil)
		req.Header.Set("Authorization", "Bearer "+key)
		req.Header.Set("User-Agent", "undertow-rpc/"+version)
		resp, err := client.Do(req)
		if err != nil {
			return nil, err
		}
		defer resp.Body.Close()
		if resp.StatusCode == 404 {
			return nil, nil
		}
		if resp.StatusCode != 200 {
			return nil, &statusErr{resp.StatusCode}
		}
		var l Lyrics
		if err := json.NewDecoder(io.LimitReader(resp.Body, 2<<20)).Decode(&l); err != nil {
			return nil, err
		}
		return &l, nil
	}
}
