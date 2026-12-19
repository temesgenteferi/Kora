// Serves the static export in out/ exactly as a static host would, for QA on the production build.
// Production CSS is split and ordered differently from `next dev`, so layout overrides must be checked here too.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(process.argv[2] ?? "out");
const port = Number(process.env.PORT ?? 3300);
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".json": "application/json",
  ".txt": "text/plain",
  ".xml": "application/xml",
  ".webp": "image/webp",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
};

http
  .createServer((req, res) => {
    let file = path.join(root, decodeURIComponent((req.url ?? "/").split("?")[0]));
    if (!file.startsWith(root)) return res.writeHead(403).end();
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) {
      const index = path.join(file, "index.html");
      file = fs.existsSync(index) ? index : file.replace(/[\\/]$/, "") + ".html";
    } else if (!fs.existsSync(file) && fs.existsSync(file + ".html")) file += ".html";
    if (!fs.existsSync(file)) {
      const notFound = path.join(root, "404.html");
      res.writeHead(404, { "content-type": types[".html"] });
      return fs.existsSync(notFound) ? fs.createReadStream(notFound).pipe(res) : res.end("Not found");
    }
    res.writeHead(200, { "content-type": types[path.extname(file)] ?? "application/octet-stream" });
    fs.createReadStream(file).pipe(res);
  })
  .listen(port, "127.0.0.1", () => console.log(`Production build on http://127.0.0.1:${port}`));
