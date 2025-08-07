const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const waitForUserAction = new Promise((resolve) => {
  // ...
});
const declineSMSCode = delay(2000).then(() => {
  return "Помечаем код как просроченный";
});

Promise.race([waitForUserAction, declineSMSCode]).then(console.log);
