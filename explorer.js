
function ToggleMenu() {
    const nav = document.querySelector(".nav-links");
    nav.classList.toggle("show");
}


const books = [
 { title: "1984", author: "George Orwell" },
 { title: "Of Mice and Men", author: "John Steinbeck" },
  { title: "The Name of the Wind", author: "Patrick Rothfuss" },
 { title: "The Lord of the Rings", author: "J.R.R Tolkien" },
 { title: "The Chronicles of Narnia", author: "C.S Lewis" },
 { title: "Eragon", author: "Christopher Paolini" },
 { title: "The Martian", author: "Andy Weir" },
 { title: "Little Women", author: "Louisa May Alcott" }
];


const searchInput = document.getElementById("SearchBook");
const submitButton = document.getElementById("submitButton");
const bookList = document.getElementById( "bookList");


function displayAllBooks() {
    bookList.innerHTML = "";
    books.forEach(book => {
        const p = document.createElement("p");
        p.textContent = `${book.title} - ${book.author}`;
        bookList.appendChild(p);
    });
}

displayAllBooks();

submitButton.addEventListener("click", () => {
    const query = searchInput.value.toLowerCase().trim();
    bookList.innerHTML = "";

    if (query === "") {
        bookList.style.display = "none";  // hide if no input
        return;
    }

    const results = books.filter(book =>
        book.title.toLowerCase().includes(query) ||
        book.author.toLowerCase().includes(query)
    );

    if (results.length === 0) {
        bookList.textContent = "No books found.";
        bookList.style.display = "block";  // show message
        return;
    }

    results.forEach(book => {
        const p = document.createElement("p");
        p.textContent = `${book.title} - ${book.author}`;
        bookList.appendChild(p);
    });

    bookList.style.display = "block";  // show the list
});