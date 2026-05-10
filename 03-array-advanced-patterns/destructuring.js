const user = {
  name: "Jen",
  age: 22,
  country: "Kenya"
};

// Object destructuring
const { name, age, country } = user;

console.log(name);
console.log(age);
console.log(country);

// Array destructuring
const colors = ["red", "blue", "green"];

const [first, second] = colors;

console.log(first);
console.log(second);