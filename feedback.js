
function ToggleMenu() {
    const nav = document.querySelector(".nav-links");
    nav.classList.toggle("show");
}

const feedbackForm = document.getElementById("feedbackform");


const confirmationMessage = document.createElement("p");
confirmationMessage.id = "confirmationMessage";
feedbackForm.appendChild(confirmationMessage);

feedbackForm.addEventListener("submit", function(event) {
    event.preventDefault(); 

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const messageBox = document.getElementById("messageBox").value.trim();

  
    if (name === "" || email === "" || messageBox === "") {
        confirmationMessage.textContent = "Please fill out all fields.";
        confirmationMessage.style.color = "red";
        return;
    }


    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        confirmationMessage.textContent = "Please enter a valid email address.";
        confirmationMessage.style.color = "red";
        return;
    }

  
    const feedback = { name, email, message: messageBox, date: new Date().toISOString() };
    localStorage.setItem("readifyFeedback", JSON.stringify(feedback));

    
    confirmationMessage.textContent = "Thank you for your feedback!!!";
    confirmationMessage.style.color = "green";

    
    feedbackForm.reset();
});

const faq = document.querySelector(".faq");

if (faq) {
    
    const questions = faq.querySelectorAll("p strong");

    questions.forEach(question => {
        question.style.userSelect = "none";
        question.addEventListener("click", () => {
          
            const answer = question.parentElement.nextElementSibling;
            if (answer && answer.classList.contains("answer")) {
                if (answer.style.display === "block") {
                    answer.style.display = "none";
                } else {
                    answer.style.display = "block";
                }
            }
        });
    });
}
