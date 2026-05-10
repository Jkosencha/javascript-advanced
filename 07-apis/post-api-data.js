async function createUser() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      name: "Jen",
      role: "Developer"
    })
  });

  const data = await res.json();
  console.log("Created:", data);
}

createUser();