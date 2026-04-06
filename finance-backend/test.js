const http = require("http");

const server = http.createServer((req, res) => {
  console.log("Request received");
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Hello World");
});

server.listen(5000, "0.0.0.0", () => {
  console.log("Server running on port 5000");
});
