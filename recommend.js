
function ToggleMenu() {
    const nav = document.querySelector(".nav-links");
    nav.classList.toggle("show");
}


const bookData = {
    fiction: [
        "Pride and Prejudice by Jane Austen",
        "To Kill a Mockingbird by Harper Lee"
    ],
    fantasy: [
        "A Game of Thrones by George R.R. Martin",
        "Harry Potter and the Sorcerer's Stone by J.K. Rowling"
    ],
    "sci-fi": [
        "The Maze Runner by James Dashner",
        "The Hunger Games by Suzanne Collins"
    ]
};

const genreSelect = document.getElementById("genre");
const recommendBtn = document.getElementById("recommendBtn");
const recommendationDisplay = document.getElementById("recommendation");


function recommendBook() {
    const genre = genreSelect.value;
    const books = bookData[genre];


    const randomIndex = Math.floor(Math.random() * books.length);
    const book = books[randomIndex];

 
    recommendationDisplay.textContent = `We recommend: ${book}`;

  
    localStorage.setItem("readifyRecommendation", book);
}

recommendBtn.addEventListener("click", recommendBook);
