// SPREAD OPERATOR - EXPANDS VALUES
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];

const combined = [...arr1, ...arr2];
console.log("Combined:", combined);


// copying arrays
const original = [1, 2, 3];
const copy = [...original];
console.log(copy);

// object
const user = { name: "Jen", age: 22 };

const updatedUser = {
  ...user,
  country: "Kenya"
};

console.log(updatedUser);


// REST OPERATOR - COLLECTS VALUES INTO AN ARRAY
function sum(...numbers) {
  return numbers.reduce((total, num) => total + num, 0);
}

console.log("Sum:", sum(1, 2, 3, 4, 5));

// destructuring
const [first, ...rest] = [10, 20, 30, 40];

console.log(first); // 10
console.log(rest);  // [20, 30, 40]