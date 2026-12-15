const http = require("http");

const PORT = 3100;

const server = http.createServer((request, response) => {
  const url = new URL(request.url, `http://${request.headers.host}`);

  response.setHeader("Content-Type", "text/html; charset=utf-8");

  if (url.pathname === "/") {
    response.statusCode = 200;
    response.end(`
      <h1>Home Page</h1>
      <p>Welcome to the basic Node.js HTTP server.</p>
      <a href="/about">Visit the About Page</a>
    `);
  } else if (url.pathname === "/about") {
    response.statusCode = 200;
    response.end(`
      <h1>About Page</h1>
      <p>This page is served using Node.js and the built-in http module.</p>
      <a href="/">Return to Home Page</a>
    `);
  } else {
    response.statusCode = 404;
    response.end(`
      <h1>Page Not Found</h1>
      <p>The URL you requested does not exist.</p>
      <a href="/">Return to Home Page</a>
    `);
  }
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});