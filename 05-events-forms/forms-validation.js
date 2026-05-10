const form = document.querySelector("form");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const input = document.querySelector("input").value;

  if (!input) {
    console.log("Field cannot be empty");
    return;
  }

  console.log("Form submitted:", input);
});