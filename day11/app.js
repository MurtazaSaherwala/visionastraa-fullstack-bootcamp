// console.log("This is running outside the browser!")

const fs = require("fs");
fs.writeFileSync("hello.txt", "Hello Students!");

console.log("File Created")