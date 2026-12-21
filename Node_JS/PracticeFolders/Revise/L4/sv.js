const http = require("http");
const PORT = 2400;
const hostAddress = "127.0.0.1";

const myServer = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.write("I Love Code");
  res.end();
});

myServer.listen(PORT, hostAddress, () => {
  console.log(`the server is runing at http://${hostAddress}:${PORT}`);
});
