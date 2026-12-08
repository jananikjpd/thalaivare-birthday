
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


// BALLOON POPPING WITH BURST EFFECT

let poppedCount = 0;

function popBalloon(balloon) {

    const card = balloon.parentElement;

    // Prevent clicking the same balloon twice
    if (card.classList.contains("revealed")) {
        return;
    }

    // Create burst particles
    for (let i = 0; i < 18; i++) {

        const particle = document.createElement("span");

        particle.classList.add("burst-particle");

        // Random particle direction
        const angle = Math.random() * Math.PI * 2;

        const distance = 40 + Math.random() * 70;

        const x = Math.cos(angle) * distance;

        const y = Math.sin(angle) * distance;

        particle.style.setProperty("--x", `${x}px`);

        particle.style.setProperty("--y", `${y}px`);

        // Add particle to balloon card
        card.appendChild(particle);

        // Remove particle after animation
        setTimeout(() => {
            particle.remove();
        }, 700);
    }

    // Balloon popping animation
    balloon.classList.add("popped");

    // Reveal message after balloon pops
    setTimeout(() => {

        card.classList.add("revealed");

    }, 250);

    // Count popped balloons
    poppedCount++;

    // Show final arrow after all four balloons
    if (poppedCount === 4) {

        document.getElementById("balloon-message").textContent =
            "All awards unlocked! One last surprise awaits! 🤍";

        document.getElementById("final-arrow").classList.remove("hidden");
    }
}
