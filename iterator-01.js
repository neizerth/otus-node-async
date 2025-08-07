const iterator = {
  next() {
    return {
      value: 78,
      done: false,
    };
  },
};

console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
