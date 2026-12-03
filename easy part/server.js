const http = require('http');
const fs = require('fs');
const url = require('url');

const myserver = http.createServer((req, res) => {

    const data = `${req.url} url ki mkb\n`;
    const myurl = url.parse(req.url);

    fs.appendFile("gg.txt", data, (err) => {

        if (err) {
            res.statusCode = 500;
            return res.end("File error");
        }

        switch (myurl.pathname) {

            case "/":
                if (req.method === "GET")
                    return res.end("Home page");
                break;

            case "/about":
                if (req.method === "GET")
                    return res.end("about");
                break;

            case "/signup":
                if (req.method === "GET")
                    return res.end("This is signup form");
                break;

            default:
                res.statusCode = 404;
                return res.end("Page not found");
        }

        res.end("Method not supported");
    });
});

myserver.listen(8000, () => {
    console.log("ss");
});