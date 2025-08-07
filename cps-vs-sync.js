const fs = require("fs");

const buffer = fs.readFileSync("./hof.js");

console.log(buffer.toString());
