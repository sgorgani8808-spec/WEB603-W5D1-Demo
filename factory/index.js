const factory = require("./gadgetFactory");

const myLaptop = factory.createGadget("laptop", {
  ram: 8,
  ssd: 256,
  name: "Bab's MacBook Pro"
});

const myTablet = factory.createGadget("tablet", {
  ram: 4,
  hdd: 128,
  network: "4G",
  name: "Bab's iPad"
});

console.log(myLaptop);
console.log(myTablet);