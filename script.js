
let password = "";

// Birthday password in DDMM format
const correctPassword = "0812";


// SCREEN NAVIGATION

function showScreen(screenId) {

    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    document.getElementById(screenId).classList.add("active");
}


// PASSWORD KEYPAD

function pressKey(number) {

    if (password.length < 4) {

        password += number;

        document.getElementById("display").textContent =
            password.padEnd(4, "_");
    }
}


function clearPassword() {

    password = "";

    document.getElementById("display").textContent = "____";

    document.getElementById("error").textContent = "";
}


function checkPassword() {

    if (password === correctPassword) {

        showScreen("balloons");

    } else {

        document.getElementById("error").textContent =
            "Oops! Wrong password. Try again, Thalaivare! 😂";

        clearPassword();
    }
}


// BALLOON POPPING EFFECT

let poppedCount = 0;

function popBalloon(balloon) {

    const card = balloon.parentElement;

    // Prevent multiple clicks
    if (card.classList.contains("popping") ||
        card.classList.contains("revealed")) {
        return;
    }

    card.classList.add("popping");

    // Create burst particles
    for (let i = 0; i < 30; i++) {

        const particle = document.createElement("span");

        particle.classList.add("burst-particle");

        // Random direction
        const angle = Math.random() * Math.PI * 2;

        const distance = 50 + Math.random() * 100;

        const x = Math.cos(angle) * distance;

        const y = Math.sin(angle) * distance;

        particle.style.setProperty("--x", x + "px");

        particle.style.setProperty("--y", y + "px");

        // Add particle to card
        card.appendChild(particle);

        // Remove particle after animation
        setTimeout(() => {
            particle.remove();
        }, 800);
    }

    // Pop balloon
    balloon.classList.add("popped");

    // Reveal message after balloon disappears
    setTimeout(() => {

        card.classList.add("revealed");

        card.classList.remove("popping");

    }, 450);

    // Count popped balloons
    poppedCount++;

    // Unlock final arrow after all four balloons
    if (poppedCount === 4) {

        document.getElementById("balloon-message").textContent =
            "All awards unlocked! One last surprise awaits! 🤍";

        document.getElementById("final-arrow").classList.remove("hidden");
    }
}

function launchConfetti() {

    const effects = document.getElementById("final-effects");

    for (let i = 0; i < 100; i++) {

        const confetti = document.createElement("span");

        confetti.classList.add("final-confetti");

        confetti.style.left = Math.random() * 100 + "%";

        confetti.style.animationDuration =
            (2 + Math.random() * 4) + "s";

        confetti.style.animationDelay =
            Math.random() * 1.5 + "s";

        effects.appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
        }, 7000);
    }
}

