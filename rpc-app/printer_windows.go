//go:build windows

package main

import (
	"io"
	"os"
)

func openDevice(path string) (io.WriteCloser, error) {
	return os.OpenFile(path, os.O_WRONLY, 0)
}
