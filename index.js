function ToggleMenu(){
    const nav= document.getElementById("navLinks");
    nav.classList.toggle("show");
}

const quotes = [
    {
        text:  "To learn to read is to light a fire; every syllable spelled out is a spark.",
        author: "Victor Hugo"

    },

    {
        text: "Once you learn to read, you will be forever free. ",
        author: "Frederick Douglass"
    },
    {

        text: "That's the thing about book, they let you travel without moving your feet.",
        author: "Jhumpa Lahiri"
        
    },
    {
        text:"A reader lives a thousand lives before he dies.",
        author:"George R.R.Marrtin"
    }
];

let quoteIndex = 0;

function rotateQuotes() {
    const quoteText = document.getElementById("qoute-Text");
    const authorText = document.getElementById("author");

    quoteText.textContent = `"${quotes[quoteIndex].text}"`;
    authorText.textContent = `- ${quotes[quoteIndex].author}`;

    quoteIndex = (quoteIndex + 1) % quotes.length;
}

setInterval(rotateQuotes, 4000);

const authorsOfTheDay = [
    "Micheal Connelly -  Author of The Waiting Book.",
    "Kristin Hannah - Author of Winer Garden Book.",
    "George Orwell – Known for 1984 and Animal Farm.",
    "J.K. Rowling – Author of the Harry Potter series.",

];

function setAuthorOfTheDay() {
    const authorElement = document.getElementById("dailyauthor");
    const today = new Date().getDate();
    const index = today % authorsOfTheDay.length;

    authorElement.textContent = authorsOfTheDay[index];
}

setAuthorOfTheDay();

const subscribeButton = document.getElementById(" subscribeButton ");
const emailInput = document.getElementById(" emailInput ");
const message = document.getElementById(" message ");

subscribeButton.addEventListener("click", () => {
    const email = emailInput.value.trim();

    if (email === "") {
        message.textContent = "Please enter a valid email address.";
        message.style.color = "red";
        return;
    }

    localStorage.setItem("readifyNewsletterEmail",  email);
    message.textContent =  "Thank you for subscribing to Readify!!!";
    message.style.color = "Blue" ;
    emailInput.value = "";
});
