
function ToggleMenu() {
    const nav = document.querySelector(".nav-links");
    nav.classList.toggle("show");
}


const sounds = {
    rain: new Audio("Assert/liecio-light-rain-109591.mp3"),
    night: new Audio("Assert/freesound_community-night-sea-63506.mp3"),
    fauntain: new Audio("Assert/freesound_community-wooden-fountain-58430.mp3")
};


let currentAudio = null;


function playSound(soundKey) {
    if (currentAudio) {
        currentAudio.pause();
        currentAudio.currentTime = 0;
    }
    currentAudio = sounds[soundKey];
    currentAudio.play();
}


function stopSound() {
    if (currentAudio) {
        currentAudio.pause();
        currentAudio.currentTime = 0;
        currentAudio = null;
    }
}


document.getElementById("rain").addEventListener("click", () => playSound("rain"));
document.getElementById("night").addEventListener("click", () => playSound("night"));
document.getElementById("fauntain").addEventListener("click", () => playSound("fauntain"));
document.getElementById("stopsound").addEventListener("click", stopSound);
