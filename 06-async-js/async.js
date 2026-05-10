// Asynchronous JavaScript means:
// JavaScript can start a task now, continue doing other things, then come back later when that task finishes.

// Asynchronous JS
console.log('statement1')
console.log('statement2')
console.log('statement3')

setTimeout(() => {
  console.log("Runs last");
}, 0);

console.log('statement4')
console.log('statement5')
console.log('statement6')

for(let i = 0; i < 100; i++){
    console.log(`statement ${i}`);
}


// 2
console.log("Start");

setTimeout(() => {
  console.log("Delayed");
}, 2000);

console.log("End");