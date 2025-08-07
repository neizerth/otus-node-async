const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const p1 = delay(1000).then(() => 100);
const p2 = delay(500).then(() => 777);

Promise.all([p1, p2]).then(console.log);
