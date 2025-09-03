const myLibrary = [];

function Book(title, author, pages, hasRead) {
  if (!new.target) {
    throw new Error(
      "This constructor should be called with the 'new' operator",
    );
  }
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.hasRead = hasRead;
  this.id = crypto.randomUUID();
}

function addBookToLibrary(title, author, pages, hasRead) {
  let book = new Book(title, author, pages, hasRead);
  myLibrary.push(book);
}

function displayLibrary() {
  const container = document.body.querySelector("div") || document.body;

  container.replaceChildren();

  myLibrary.forEach((book) => {
    let div = document.createElement("div");
    let title_p = document.createElement("p");
    let author_p = document.createElement("p");
    let pages_p = document.createElement("p");
    let hasRead_p = document.createElement("p");
    let id_p = document.createElement("p");

    title_p.className = "text-2xl font-bold";
    author_p.className = "text-lg font-semibold";
    div.className = "bg-stone-200 rounded-xl mx-2  px-10 py-4";
    pages_p.className = "text-purple-700 text-lg";
    hasRead_p.className = `${book.hasRead ? "text-green-700" : "text-red-700"} font-light text-sm`;

    title_p.textContent = book.title;
    author_p.textContent = "by " + book.author;
    pages_p.textContent = book.pages;
    hasRead_p.textContent = `${book.hasRead ? "You have read this book" : "This book has not been read"}`;
    id_p.textContent = book.id;

    div.appendChild(title_p);
    div.appendChild(author_p);
    div.appendChild(pages_p);
    div.appendChild(hasRead_p);
    div.appendChild(id_p);
    container.appendChild(div);
  });
}

function processForm() {
  const form = document.querySelector("form");
  const titleInput = document.getElementById("title");
  const authorInput = document.getElementById("author");
  const pagesInput = document.getElementById("number");
  const yesRadio = document.getElementById("yes");
  const noRadio = document.getElementById("no");

  if (validateInputs(titleInput, authorInput, pagesInput, yesRadio, noRadio)) {
    const title = titleInput.value.trim();
    const author = authorInput.value.trim();
    const pages = parseInt(pagesInput.value.trim());
    const radio = yesRadio.checked ? true : !noRadio.checked;

    addBookToLibrary(title, author, pages, radio);

    console.log(title, author, pages, radio);

    console.log(myLibrary);

    // form.reset();
  }
  displayLibrary();
}

function validateInputs(title, author, pages, yesRadio, noRadio) {
  let isValid = true;

  if (!title.value.trim()) {
    isValid = false;
  }

  if (!author.value.trim()) {
    isValid = false;
  }

  if (!pages.value.trim()) {
    isValid = false;
  }
  //
  // if (!yesRadio.checked || !noRadio.checked) {
  //   isValid = false;
  // }
  console.log(isValid);
  return isValid;
}

function handleContentLoad() {
  const submitButton = document.querySelector("#submit");
  submitButton.addEventListener("click", processForm);
}
//" addBookToLibrary("The Mandalorian", "Mc Mawunyo", 2, false);

// addBookToLibrary("The Mandalorian", "Mc Mawunyo", 7893, true);

// Wait for DOM to be ready before displaying
document.addEventListener("DOMContentLoaded", handleContentLoad);
