const sumCPS = (a, b, onReady = (f) => f) => {
  if (b === 0) {
    onReady(new Error("На ноль делить нельзя"), null);
    return;
  }
  const data = a + b;
  onReady(null, data);
};

sumCPS(4, 0, (err, data) => {
  console.log({
    data,
    err,
  });
});
