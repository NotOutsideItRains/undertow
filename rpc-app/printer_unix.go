//go:build !windows

package main

import (
	"io"
	"syscall"
)

// A printer's device file is opened the plain, blocking way (Go's own os.OpenFile makes it non-blocking, and the Linux usblp driver can drop a
// write that is still on its way when the file is closed). Fsync makes the driver wait until the printer has taken the bytes.
type rawFile struct{ fd int }

func openDevice(path string) (io.WriteCloser, error) {
	fd, err := syscall.Open(path, syscall.O_WRONLY|syscall.O_CLOEXEC, 0)
	if err != nil {
		return nil, &pathError{path, err}
	}
	return &rawFile{fd}, nil
}

func (r *rawFile) Write(b []byte) (int, error) {
	n := 0
	for n < len(b) {
		m, err := syscall.Write(r.fd, b[n:])
		if err == syscall.EINTR {
			continue
		}
		if err != nil {
			return n, err
		}
		n += m
	}
	syscall.Fsync(r.fd) // not every device supports it; the bytes are written either way
	return n, nil
}

func (r *rawFile) Close() error { return syscall.Close(r.fd) }

type pathError struct {
	path string
	err  error
}

func (e *pathError) Error() string { return "open " + e.path + ": " + e.err.Error() }
