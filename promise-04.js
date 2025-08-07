const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

delay(500).then(() => {
  console.log("Hello!");
});
