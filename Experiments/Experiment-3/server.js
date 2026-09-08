const http = require("http");

const server = http.createServer((req, res) => {
    console.log(`${req.method} request received for ${req.url}`);

    // Status Code
    res.statusCode = 200;

    //Response header
    res.setHeader("Content-Type", "text/plain");

    //Response body
    res.end("Hello world");

});

server.listen(3000, () => {
    console.log("HTTP server running at http://localhost:3000");
});



