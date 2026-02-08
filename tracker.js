
function ToggleMenu() {
    const nav = document.querySelector(".nav-links");
    nav.classList.toggle("show");
}


const form = document.getElementById ("ProgressFrom");
const totalPagesInput = document.getElementById("totalpages");
const pagesReadInput = document.getElementById("pagesRead");
const speedInput = document.getElementById("speed");
const resultDiv = document.getElementById("result");

window.addEventListener("DOMContentLoaded", () => {
    const savedData = JSON.parse(localStorage.getItem ("readingProgress"));
    if (savedData) {
      totalPagesInput.value = savedData.totalPages;
       pagesReadInput.value = savedData.pagesRead;
       speedInput.value = savedData.speed;
        displayResult(savedData);
    }
});


form.addEventListener("submit", function(e) {
    e.preventDefault();

     const totalPages = Number(totalPagesInput.value);
     const pagesRead = Number(pagesReadInput.value);
      const speed = Number(speedInput.value);

    if (totalPages <= 0 || pagesRead < 0 || speed <= 0 || pagesRead > totalPages) {
        resultDiv.textContent = "Please enter valid numbers!. Pages read cannot exceed total pages.";
        resultDiv.style.color = "red";
        return;
    }

     const percentageCompleted = ((pagesRead / totalPages) * 100).toFixed(1);
     const pagesRemaining = totalPages - pagesRead;
     const estimatedDays = Math.ceil(pagesRemaining / speed);

    displayResult({ percentageCompleted, estimatedDays });

    
    localStorage.setItem("readingProgress", JSON.stringify({
        totalPages,
        pagesRead,
        speed,
        percentageCompleted,
        estimatedDays
    }));
});


function displayResult(data) {
    resultDiv.style.color = "black";
    resultDiv.innerHTML = `
        <p> Reading Completed: <strong>${data.percentageCompleted}%</strong>  </p>
        <p> Estimated Days to Finish: <strong>${data.estimatedDays}</strong>  </p>
    `;
}
