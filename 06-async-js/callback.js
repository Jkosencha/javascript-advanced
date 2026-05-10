// function passed into another function to run later
setTimeout(() => {
  console.log("Hello");
}, 1000);


// Nested callbacks become messy:

// setTimeout(() => {
//   setTimeout(() => {
//     setTimeout(() => {
//       console.log("Too nested");
//     }, 1000);
//   }, 1000);
// }, 1000);