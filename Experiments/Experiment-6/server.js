const express = require("express");
const fs = require("node:fs/promises");
const path = require("node:path");

const app = express();
const pagesDirectory = path.join(__dirname, "pages");

function servePage(fileName) {
    return async (req, res) => {
        try {
            const html = await fs.readFile(path.join(pagesDirectory, fileName), "utf8");
            res.type("html").send(html);
        } catch (error) {
            console.error(`Unable to read ${fileName}:`, error);
            res.status(500).send("Unable to load this page.");
        }
    };
}

app.get("/", servePage("home.html"));
app.get("/about", servePage("about.html"));
app.get("/contact", servePage("contact.html"));

if (require.main === module) {
    const port = Number(process.env.PORT) || 3000;
    app.listen(port, () => {
        console.log(`Server running at http://localhost:${port}`);
    });
}

module.exports = app;
