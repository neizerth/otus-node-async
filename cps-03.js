const fs = require("fs");

fs.readFile("./hof.js", (_, data) => {
  console.log(data.toString());
});
