// test("before"); не будет вызвано

const test = (msg) => {
  console.log(`invoke: ${msg}`);
};

test("after");
