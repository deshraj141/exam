const http = require("http");

http.createServer((req, res) => {
  res.end("Hello from CI/CD with Docker Swarm!");
}).listen(3000);