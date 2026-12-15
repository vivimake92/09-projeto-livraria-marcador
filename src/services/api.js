const apiURL = "https://api-livraria.coolify.fps92.dev";

async function getBooks() {
  const response = await fetch(`${apiURL}/books`);

  const data = await response.json();

  console.log(data);

  return;
}

// getBooks();

async function getBookById(id) {
  const response = await fetch(`${apiURL}/books/${id}`);

  const data = await response.json();

  console.log(data);

  return;
}

getBookById(199);
