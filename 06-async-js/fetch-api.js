fetch("https://jsonplaceholder.typicode.com/posts")
  .then((res) => res.json())
  .then((data) => {
    console.log("Posts:", data);
  })
  .catch((err) => console.log(err));