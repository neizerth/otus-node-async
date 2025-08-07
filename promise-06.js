const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

delay(500)
  .then(() => {
    console.log("resolved 1");
    return Promise.reject("WTF?!");
  })
  .catch((err) => {
    console.log("error handled", err);
    return "Now all is OK";
  })
  .then((value) => {
    console.log(value, "resolved 2");
  });
