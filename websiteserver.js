const http = require('http');
const fs=require('fs');

const port = 3000;

const server = http.createServer((req, res) => {

    console.log("Requested URL:", req.url);

    res.setHeader('Content-Type', 'text/html');

    if (req.url === '/') {
        res.statusCode = 200;
       const data=fs.readfilesync('index.html')
       res.end(data.toString());
    }

    else if (req.url === '/hello') {
        res.statusCode = 200;
        res.end('<h1>HOME PAGE</h1><p>Welcome to my website</p>');

    } else if (req.url == '/about') {
        res.statusCode = 200;
       res.end('<h1>all about page</h1><p>this is about page</p>')
    } 
    else {
        //res.harry();
        res.statusCode = 404;
        res.end('<h1>404</h1><p>Page Not Found</p>');
    }
});

server.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});