
const http = require("http");
const url = require("url");

const PORT = process.env.PORT || 3000;

const manifest = {
  id: "com.egypt.nuvio.arabic",
  version: "1.0.0",
  name: "Arabic Streams",
  description: "Arabic movie and series sources",
  resources: ["stream"],
  types: ["movie", "series"],
  catalogs: [],
  idPrefixes: ["tt"],
  behaviorHints: {
    p2pNotSupported: true
  }
};

const server = http.createServer((req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "*");
  res.setHeader("Content-Type", "application/json; charset=utf-8");

  if (req.method === "OPTIONS") {
    res.writeHead(204);
    return res.end();
  }

  const path = url.parse(req.url).pathname;

  if (path === "/") {
    return res.end(JSON.stringify({ status: "Arabic Streams is running" }));
  }

  if (path === "/health") {
    return res.end(JSON.stringify({ status: "ok" }));
  }

  if (path === "/manifest.json") {
    return res.end(JSON.stringify(manifest));
  }

  if (path.startsWith("/stream/")) {
    return res.end(JSON.stringify({ streams: [] }));
  }

  res.writeHead(404);
  res.end(JSON.stringify({ error: "Not found" }));
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
