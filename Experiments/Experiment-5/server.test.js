const assert = require("node:assert/strict");
const http = require("node:http");
const { after, before, test } = require("node:test");
const { createServer } = require("./server");

const server = createServer();
let baseUrl;

before(async () => {
    await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
    baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
    await new Promise((resolve, reject) => {
        server.close((error) => error ? reject(error) : resolve());
    });
});

function request(path, method, body) {
    return new Promise((resolve, reject) => {
        const url = new URL(path, baseUrl);
        const req = http.request(url, {
            method,
            headers: body ? { "Content-Type": "application/json" } : {}
        }, (res) => {
            let responseBody = "";
            res.setEncoding("utf8");
            res.on("data", (chunk) => {
                responseBody += chunk;
            });
            res.on("end", () => {
                resolve({ status: res.statusCode, body: JSON.parse(responseBody) });
            });
        });

        req.on("error", reject);
        if (body) {
            req.write(JSON.stringify(body));
        }
        req.end();
    });
}

test("GET, POST, PUT, and DELETE manage items", async () => {
    const initial = await request("/api/items", "GET");
    assert.equal(initial.status, 200);
    assert.equal(initial.body.length, 2);

    const created = await request("/api/items", "POST", { name: "Pencil" });
    assert.equal(created.status, 201);
    assert.equal(created.body.name, "Pencil");

    const updated = await request(`/api/items/${created.body.id}`, "PUT", { name: "Eraser" });
    assert.equal(updated.status, 200);
    assert.equal(updated.body.name, "Eraser");

    const deleted = await request(`/api/items/${created.body.id}`, "DELETE");
    assert.equal(deleted.status, 200);
    assert.equal(deleted.body.name, "Eraser");
});

test("invalid item data and missing items return errors", async () => {
    const invalid = await request("/api/items", "POST", { name: " " });
    assert.equal(invalid.status, 400);

    const missing = await request("/api/items/99999", "GET");
    assert.equal(missing.status, 404);
});
