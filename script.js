//your JS code here. If required.
const buttons = document.querySelectorAll(".btn");
let currentAudio = null;

buttons.forEach(button => {
    button.addEventListener("click", () => {

        // stop button
        if (button.classList.contains("stop")) {
            if (currentAudio) {
                currentAudio.pause();
                currentAudio.currentTime = 0;
            }
            return;
        }

        // stop previous sound
        if (currentAudio) {
            currentAudio.pause();
            currentAudio.currentTime = 0;
        }

        const soundName = button.getAttribute("data-sound");
        currentAudio = new Audio(`sounds/${soundName}.mp3`);
        currentAudio.play();
    });
});
