// const x = 10;
// const y = 20;

// console.log(x + y + 1);
// console.error(x + y + 2);
// console.warn(x + y + 3);


// import os from "os";

// console.log(os.platform());
// console.log(os.arch());


const http = require("http");

const server = http.createServer((req, res) => {
    if (req.url === "/") {
        res.write("Home Page");
        res.end();
    }
})