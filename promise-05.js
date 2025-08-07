const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

delay(500)
  .then(() => {
    console.log("ok!");
    return delay(500);
  })
  .then(() => {
    console.log("next 2");
  });
