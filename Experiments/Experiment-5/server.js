const http = require("node:http");

let nextId = 3;
const items = [
    { id: 1, name: "Notebook" },
    { id: 2, name: "Pen" }
];

function sendJson(res, statusCode, data) {
    res.writeHead(statusCode, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify(data));
}

function readJson(req) {
    return new Promise((resolve, reject) => {
        let body = "";

        req.setEncoding("utf8");
        req.on("data", (chunk) => {
            body += chunk;
        });
        req.on("end", () => {
            try {
                resolve(JSON.parse(body));
            } catch {
                reject(new Error("Request body must be valid JSON"));
            }
        });
        req.on("error", reject);
    });
}

function createServer() {
    return http.createServer(async (req, res) => {
        const url = new URL(req.url, "http://localhost");
        const itemMatch = url.pathname.match(/^\/api\/items\/(\d+)$/);

        if (url.pathname === "/api/items" && req.method === "GET") {
            return sendJson(res, 200, items);
        }

        if (url.pathname === "/api/items" && req.method === "POST") {
            try {
                const body = await readJson(req);
                if (typeof body.name !== "string" || !body.name.trim()) {
                    return sendJson(res, 400, { error: "A non-empty name is required" });
                }

                const item = { id: nextId++, name: body.name.trim() };
                items.push(item);
                return sendJson(res, 201, item);
            } catch (error) {
                return sendJson(res, 400, { error: error.message });
            }
        }

        if (itemMatch) {
            const id = Number(itemMatch[1]);
            const index = items.findIndex((item) => item.id === id);

            if (req.method === "GET") {
                return index === -1
                    ? sendJson(res, 404, { error: "Item not found" })
                    : sendJson(res, 200, items[index]);
            }

            if (req.method === "PUT") {
                if (index === -1) {
                    return sendJson(res, 404, { error: "Item not found" });
                }

                try {
                    const body = await readJson(req);
                    if (typeof body.name !== "string" || !body.name.trim()) {
                        return sendJson(res, 400, { error: "A non-empty name is required" });
                    }

                    items[index].name = body.name.trim();
                    return sendJson(res, 200, items[index]);
                } catch (error) {
                    return sendJson(res, 400, { error: error.message });
                }
            }

            if (req.method === "DELETE") {
                if (index === -1) {
                    return sendJson(res, 404, { error: "Item not found" });
                }

                const [deletedItem] = items.splice(index, 1);
                return sendJson(res, 200, deletedItem);
            }
        }

        return sendJson(res, 404, { error: "Route not found" });
    });
}

if (require.main === module) {
    const port = Number(process.env.PORT) || 3000;
    createServer().listen(port, () => {
        console.log(`Server running at http://localhost:${port}`);
        console.log("Try the CRUD routes at http://localhost:${port}/api/items");
    });
}

module.exports = { createServer };
