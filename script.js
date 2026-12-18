
const envelope = document.getElementById("envelope");
const celebration = document.getElementById("celebration");
const clickText = document.getElementById("clickText");

let isOpened = false;

// Open the birthday envelope
envelope.addEventListener("click", function () {

    if (isOpened) return;

    isOpened = true;

    envelope.classList.add("open");

    clickText.innerHTML = "💗 A special message just for you!";

    // Show birthday celebration
    setTimeout(() => {

        celebration.classList.add("show");

        clickText.style.display = "none";

        celebration.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

        celebrateAgain();

    }, 1800);

});

// Floating hearts
function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("heart");

    const hearts = ["💗", "💕", "💖", "💝", "✨", "🌸"];

    heart.innerHTML = hearts[
        Math.floor(Math.random() * hearts.length)
    ];

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.animationDuration =
        (Math.random() * 3 + 4) + "s";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 7000);
}

setInterval(createHeart, 500);

// Birthday confetti
function celebrateAgain() {

    const colors = [
        "#ff69b4",
        "#ffd700",
        "#a78bfa",
        "#ff8c69",
        "#ffffff"
    ];

    for (let i = 0; i < 100; i++) {

        const confetti = document.createElement("div");

        confetti.style.position = "fixed";
        confetti.style.width = "9px";
        confetti.style.height = "12px";
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.top = "-20px";
        confetti.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        confetti.style.zIndex = "100";
        confetti.style.pointerEvents = "none";

        document.body.appendChild(confetti);

        const duration = Math.random() * 3 + 2;

        const animation = confetti.animate([
            { transform: "translateY(0) rotate(0deg)", opacity: 1 },
            {
                transform: `translateY(110vh) rotate(${Math.random() * 900}deg)`,
                opacity: 0.5
            }
        ], {
            duration: duration * 1000,
            easing: "ease-out"
        });

        animation.onfinish = () => confetti.remove();
    }
}
