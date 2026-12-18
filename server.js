// node server.js → http://localhost:8095  (trình duyệt không cho ES module chạy qua file://)
import http from "node:http"; import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
const root = path.dirname(fileURLToPath(import.meta.url)), port = Number(process.env.PORT || 8095);
const T = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".png": "image/png", ".glb": "model/gltf-binary", ".wasm": "application/wasm", ".mp4": "video/mp4", ".gif": "image/gif", ".jpg": "image/jpeg" };
http.createServer((q, r) => {
  let f = path.join(root, decodeURIComponent(new URL(q.url, "http://x").pathname));
  if (!f.startsWith(root)) { r.writeHead(403); return r.end(); }
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, "index.html");
  if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { "Content-Type": T[path.extname(f)] || "application/octet-stream", "Cache-Control": "no-cache" }); fs.createReadStream(f).pipe(r);
}).listen(port, () => console.log("Nhất Mộng Hoa Lục prototype: http://localhost:" + port));
