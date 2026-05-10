// 1
const user = {
  name: "Jen",
  age: 22,
  role: "Developer"
};

for (const key in user) {
  console.log(`${key}: ${user[key]}`);
}
// 2
const person = {
  firstName: 'Jane',
  age: 50,
  isWealthy: false
};

for (let key in person) {
  console.log(key);        // prints keys
  console.log(person[key]); // prints values
}