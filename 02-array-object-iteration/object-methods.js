const person = {
  firstName: 'Jane',
  age: 50,
  isWealthy: false
};

// Object.keys()
Object.keys(person).forEach(key => {
  console.log(key, person[key]);
});

// Object.values()
Object.values(person).forEach(value => {
  console.log(value);
});

//Object.entries()
Object.entries(person).forEach(([key, value]) => {
  console.log(key, value);
});