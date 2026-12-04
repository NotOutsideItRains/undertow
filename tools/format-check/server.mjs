// Serves index.html (all network interfaces by default; HOST=127.0.0.1 for this PC only). Run: node server.mjs   (PORT=7788 by default)
import http from "node:http";
import fs from "node:fs";
const page = new URL("./index.html", import.meta.url), port = Number(process.env.PORT) || 7788, host = process.env.HOST || "0.0.0.0";
http.createServer((req, res) => {
  if (req.url.split("?")[0] !== "/") return void res.writeHead(404).end();
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" });
  res.end(fs.readFileSync(page));
}).listen(port, host, () => console.log(`Format check on ${host}:${port}`));
