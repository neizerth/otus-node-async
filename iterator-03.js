const collection = [100, 200, 300];

const data = {
  [Symbol.iterator]: collection[Symbol.iterator],
  0: "Hello",
  1: "World",
  length: 2,
};

for (const item of data) {
  console.log(item);
}
