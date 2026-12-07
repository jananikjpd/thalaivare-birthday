
let password = "";

// Change this to his actual birthday in DDMM format
const correctPassword = "0912";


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


// BALLOON POPPING

let poppedCount = 0;

function popBalloon(balloon) {

    const card = balloon.parentElement;

    // Prevent clicking the same balloon twice
    if (card.classList.contains("revealed")) {
        return;
    }

    // Pop only the selected balloon
    balloon.classList.add("popped");

    // Reveal its own message
    card.classList.add("revealed");

    poppedCount++;

    // Show final arrow after all four balloons
    if (poppedCount === 4) {

        document.getElementById("balloon-message").textContent =
            "All awards unlocked! One last surprise awaits! 🤍";

        document.getElementById("final-arrow").classList.remove("hidden");
    }
}
