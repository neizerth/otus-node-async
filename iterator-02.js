const RandomData = {
  [Symbol.iterator]: () => {
    return {
      next() {
        return {
          value: Math.random(),
          done: false,
        };
      },
    };
  },
};

for (const item of RandomData) {
  console.log(item);
}
