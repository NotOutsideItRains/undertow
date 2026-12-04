package main

import (
	"bytes"
	"io"
	"strings"
	"sync"
	"testing"
	"time"
)

type sink struct {
	mu sync.Mutex
	b  bytes.Buffer
}

func (s *sink) Write(p []byte) (int, error) { s.mu.Lock(); defer s.mu.Unlock(); return s.b.Write(p) }
func (s *sink) Close() error                { return nil }
func (s *sink) String() string              { s.mu.Lock(); defer s.mu.Unlock(); return s.b.String() }

var lyr = &Lyrics{Sync: "line", Lines: []LyricLine{
	{StartMs: 1000, Text: "first line"},
	{StartMs: 4000, Text: "second line", Background: "ooh"},
	{StartMs: 8000, Text: "third line"},
	{StartMs: 12000, Text: "fourth line"},
}}

func newTest(l *Lyrics) (*Printer, *sink) {
	s := &sink{}
	p := NewPrinter("/dev/null", 42, func(Presence) (*Lyrics, error) { return l, nil }, func(string, ...any) {})
	p.open = func() (io.WriteCloser, error) { return s, nil }
	p.async = false
	return p, s
}

var t0 = time.Date(2026, 12, 4, 20, 0, 0, 0, time.UTC)

func feed(p *Printer, at time.Time, pr Presence) { p.latest, p.latestAt = &pr, at; p.stepAt(at, at) }

func song1(pos float64) Presence {
	return Presence{Title: "Test Song", Artist: "The Band", DurationMs: 20000, PositionMs: pos, Playing: true, TidalID: "111"}
}

func TestHeaderLinesAndSkip(t *testing.T) {
	p, s := newTest(lyr)
	feed(p, t0, song1(0))
	out := s.String()
	if !strings.Contains(out, "Test Song") || !strings.Contains(out, "The Band") {
		t.Fatalf("no header: %q", out)
	}
	if strings.Index(out, "Test Song") > strings.Index(out, "The Band") {
		t.Fatal("title should come before the artist")
	}
	// the lines come out as the song plays, once each
	for sec := 1; sec <= 9; sec++ {
		at := t0.Add(time.Duration(sec) * time.Second)
		feed(p, at, song1(float64(sec)*1000))
	}
	out = s.String()
	for _, want := range []string{"first line", "second line", "(ooh)", "third line"} {
		if strings.Count(out, want) != 1 {
			t.Fatalf("%q printed %d times: %q", want, strings.Count(out, want), out)
		}
	}
	if strings.Contains(out, "fourth line") {
		t.Fatal("fourth line is not sung yet")
	}
	// the next song starts at 9.5 s of a 20 s song: that is a skip, and the strip is cut
	feed(p, t0.Add(10*time.Second), Presence{Title: "Other", Artist: "X", DurationMs: 10000, PositionMs: 0, Playing: true, TidalID: "222"})
	out = s.String()
	if !strings.Contains(out, "[SONG SKIPPED]") || strings.Contains(out, "[END OF SONG]") {
		t.Fatalf("expected skipped: %q", out)
	}
	if strings.Index(out, "[SONG SKIPPED]") > strings.Index(out, "Other") || !strings.Contains(out[:strings.Index(out, "Other")], escCut) {
		t.Fatal("the old strip must be marked and cut before the new title")
	}
}

func TestEndOfSongWhenNextOneStartsNaturally(t *testing.T) {
	p, s := newTest(lyr)
	feed(p, t0, song1(0))
	feed(p, t0.Add(10*time.Second), song1(10000))
	// next report (a relay poll 10 s later) is a different song: the old one was at 20 s of 20 s
	feed(p, t0.Add(20*time.Second), Presence{Title: "Next", Artist: "X", DurationMs: 10000, PositionMs: 100, Playing: true, TidalID: "222"})
	out := s.String()
	if !strings.Contains(out, "[END OF SONG]") || strings.Contains(out, "[SONG SKIPPED]") {
		t.Fatalf("expected end of song: %q", out)
	}
}

func TestStopNearEndAndPauseGrace(t *testing.T) {
	p, s := newTest(lyr)
	feed(p, t0, song1(0))
	feed(p, t0.Add(17*time.Second), song1(17000)) // 3 s from the end
	feed(p, t0.Add(18*time.Second), Presence{})   // the player stops
	p.stepAt(t0.Add(19*time.Second), t0.Add(18*time.Second))
	if strings.Contains(s.String(), "[END OF SONG]") {
		t.Fatal("too early: wait out the grace time")
	}
	p.stepAt(t0.Add(22*time.Second), t0.Add(18*time.Second))
	if !strings.Contains(s.String(), "[END OF SONG]") || !strings.Contains(s.String(), escCut) {
		t.Fatalf("expected end and cut: %q", s.String())
	}

	// mid-song pause: no marker for a short pause, a skip for a long one
	p, s = newTest(lyr)
	feed(p, t0, song1(0))
	feed(p, t0.Add(5*time.Second), song1(5000))
	feed(p, t0.Add(6*time.Second), Presence{})
	p.stepAt(t0.Add(20*time.Second), t0.Add(6*time.Second))
	if strings.Contains(s.String(), "[SONG") {
		t.Fatal("a short pause is not the end")
	}
	feed(p, t0.Add(25*time.Second), song1(5500)) // resumed: same song, no new header
	if strings.Count(s.String(), "Test Song") != 1 {
		t.Fatal("resuming must not print the title again")
	}
	feed(p, t0.Add(26*time.Second), Presence{})
	p.stepAt(t0.Add(70*time.Second), t0.Add(26*time.Second))
	if !strings.Contains(s.String(), "[SONG SKIPPED]") {
		t.Fatalf("a long pause counts as skipped: %q", s.String())
	}
}

func TestSeekDoesNotDumpOldLines(t *testing.T) {
	p, s := newTest(lyr)
	feed(p, t0, song1(0))
	feed(p, t0.Add(1*time.Second), song1(14000)) // jumped to 14 s: only the fourth line is recent
	out := s.String()
	if !strings.Contains(out, "fourth line") || strings.Contains(out, "first line") || strings.Contains(out, "second line") {
		t.Fatalf("a seek should print only what is current: %q", out)
	}
}

func TestNoLyricsAndPlain(t *testing.T) {
	p, s := newTest(nil)
	feed(p, t0, song1(0))
	feed(p, t0.Add(time.Second), song1(1000))
	if strings.Count(s.String(), "(no lyrics found)") != 1 {
		t.Fatalf("expected one note: %q", s.String())
	}
	p, s = newTest(&Lyrics{Sync: "plain"})
	feed(p, t0, song1(0))
	if !strings.Contains(s.String(), "aren't timed") {
		t.Fatalf("expected plain note: %q", s.String())
	}
}

func TestCloseCutsSongInProgress(t *testing.T) {
	p, s := newTest(lyr)
	feed(p, t0, song1(0))
	p.Close()
	if !strings.HasSuffix(s.String(), escCut) || !strings.Contains(s.String(), "[SONG SKIPPED]") {
		t.Fatalf("closing must mark and cut: %q", s.String())
	}
}

func TestEncodeRomanian(t *testing.T) {
	got := encode("ăâîșțĂÎȘȚ é “q”…")
	if len(got) != 18 { // every letter is one byte; the dots expand to three
		t.Fatalf("unexpected length %d: % x", len(got), got)
	}
	if got[0] != 0xC7 { // ă in code page 852
		t.Fatalf("ă should be 0xC7, got 0x%02X", got[0])
	}
	if string(encode("naïve ñ ß")) == "" || bytes.ContainsRune(encode("ñ"), '?') {
		t.Fatal("letters the page lacks should fold to plain ones")
	}
}

func TestWrap(t *testing.T) {
	for _, l := range wrap("a very long line of lyrics that goes on and on and on without end supercalifragilisticexpialidocious", 20) {
		if len([]rune(l)) > 20 {
			t.Fatalf("line too long: %q", l)
		}
	}
}

func TestPrinterJoke(t *testing.T) {
	for in, want := range map[string]string{
		"Rio · Lossless":    "Rio · Lossless Printer",
		"Rio · Dolby Atmos": "Rio · Dolby Atmos Printer",
		"Rio":               "Rio · Printer",
		"":                  "Printer",
	} {
		if got := withPrinter(in); got != want {
			t.Fatalf("%q -> %q, want %q", in, got, want)
		}
	}
	p, _ := newTest(lyr)
	if !p.Working() {
		t.Fatal("a printer that has not failed is working")
	}
	p.open = func() (io.WriteCloser, error) { return nil, io.ErrClosedPipe }
	feed(p, t0, song1(0))
	if p.Working() {
		t.Fatal("a printer that can't be opened is not working")
	}
	text := func(tr *Tracker) any {
		return tr.card(Presence{Title: "x", Album: "Rio · Lossless"})["assets"].(map[string]any)["large_text"]
	}
	if got := text(&Tracker{printing: p.Working}); got != "Rio · Lossless" {
		t.Fatalf("a broken printer adds no joke: %v", got)
	}
	if got := text(&Tracker{printing: func() bool { return true }}); got != "Rio · Lossless Printer" {
		t.Fatalf("a working printer adds the joke: %v", got)
	}
	if got := text(&Tracker{}); got != "Rio · Lossless" {
		t.Fatalf("no printer, no joke: %v", got)
	}
}
