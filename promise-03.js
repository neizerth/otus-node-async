const promise = new Promise((resolve) => {
  setTimeout(() => {
    resolve("Done!");
  }, 500);
});

promise.then((data) => {
  console.log({ data });
});
