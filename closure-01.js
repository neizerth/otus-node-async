const createCounter = (start = 0) => {
  return () => start++;
};

let count = createCounter();

console.log(count());
console.log(count());
console.log(count());

count = null;
