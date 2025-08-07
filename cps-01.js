const showMessageCPS = (message, onReady = (f) => f) => {
  console.log("msg:", message);
  onReady(true);
};

showMessageCPS("Hello world", () => {
  console.log("Данные получены");
});
