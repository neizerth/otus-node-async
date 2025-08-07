function* randomValue() {
  while (true) {
    yield Math.random();
  }
}

const iterator = randomValue();

console.log(iterator.next());
console.log(iterator.next());
