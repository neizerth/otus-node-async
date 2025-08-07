const frozen = Object.freeze({
  name: "Vladimir",
});

frozen.name = "Oleg";

console.log(frozen);
