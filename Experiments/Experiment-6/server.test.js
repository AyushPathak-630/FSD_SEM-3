const assert = require("node:assert/strict");
const { after, before, test } = require("node:test");
const app = require("./server");

let server;
let baseUrl;

before(async () => {
    server = app.listen(0, "127.0.0.1");
    await new Promise((resolve) => server.once("listening", resolve));
    baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
    await new Promise((resolve, reject) => {
        server.close((error) => error ? reject(error) : resolve());
    });
});

test("each page route serves its own HTML file", async () => {
    for (const [route, heading] of [
        ["/", "<h1>Home</h1>"],
        ["/about", "<h1>About</h1>"],
        ["/contact", "<h1>Contact</h1>"]
    ]) {
        const response = await fetch(`${baseUrl}${route}`);
        assert.equal(response.status, 200);
        assert.match(response.headers.get("content-type"), /text\/html/);
        assert.ok((await response.text()).includes(heading));
    }
});

test("unknown routes return 404", async () => {
    const response = await fetch(`${baseUrl}/missing`);
    assert.equal(response.status, 404);
});
