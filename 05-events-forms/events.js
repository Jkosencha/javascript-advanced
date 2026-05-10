
// 1
const button = document.querySelector("button");

button.addEventListener("click", () => {
  console.log("Button clicked!");
});


// 2
const button2 = document.getElementById("btn");   //select an element

button.addEventListener("click", () => {   //listen for an event
  console.log("Button clicked!");    // run callback function(asynchronous behavior)
});


// 3
const form = document.getElementById("loginForm");

form.addEventListener("submit", (event) => {

  // Prevent page refresh
  event.preventDefault();

  console.log("Form submitted");
});


// 4
list.addEventListener("click", (e) => {
  console.log(e.target);
});