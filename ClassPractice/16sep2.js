// using node.js built in http module, create an http server that runs on port 3000 and returns 
// a json response for every request containing id: 1 and name: "Laptop"
// const http = require('http');

// const server = http.createServer((req, res) => {
// 	res.writeHead(200, { 'Content-Type': 'application/json' });
// 	res.end(JSON.stringify({ id: 1, name: 'Laptop' }));
// });

// server.listen(3000, () => {
// 	console.log('Server running on port 3000');
// });

import http from "http";

const server = http.createServer((req, res) => {
    res.writeHead(200, {
        
    })
})