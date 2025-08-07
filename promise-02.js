Promise.reject(new Error("WTF?"))
  .then((value) => {
    console.log({ value });
  })
  .catch((err) => {
    console.log(err);
  });
