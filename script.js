
let heartCount = 0;
const totalHearts = 25;

function tapHeart() {
  if (heartCount >= totalHearts) return;

  heartCount++;

  document.getElementById("counter").textContent =
    String(heartCount).padStart(2, "0") + " / 25";

  document.getElementById("progressFill").style.width =
    (heartCount / totalHearts * 100) + "%";

  if (heartCount === totalHearts) {
    setTimeout(() => {
      goToPage(2);
      celebrate();
    }, 600);
  }
}

function goToPage(number) {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });

  const selected = document.getElementById("page" + number);
  selected.classList.add("active");

  if (number === 5) {
    celebrate();
  }

  window.scrollTo(0, 0);
}

function revealLetter() {
  document.getElementById("envelope").classList.add("open");

  document.getElementById("secretMessage")
    .classList.add("show");

  document.getElementById("revealButton")
    .textContent = "Your Letter Is Open 💗";
}

function createPetals() {
  const container = document.getElementById("petals");
  const symbols = ["🌸", "✨", "💗", "✦"];

  for (let i = 0; i < 30; i++) {
    const petal = document.createElement("span");

    petal.className = "petal";
    petal.textContent =
      symbols[Math.floor(Math.random() * symbols.length)];

    petal.style.left = Math.random() * 100 + "vw";
    petal.style.animationDuration =
      (6 + Math.random() * 9) + "s";

    petal.style.animationDelay =
      (Math.random() * 10) + "s";

    petal.style.fontSize =
      (12 + Math.random() * 14) + "px";

    container.appendChild(petal);
  }
}

function celebrate() {
  const container = document.getElementById("petals");

  for (let i = 0; i < 35; i++) {
    const sparkle = document.createElement("span");

    sparkle.className = "petal";
    sparkle.textContent = ["✨", "💗", "🌸", "⭐"][
      Math.floor(Math.random() * 4)
    ];

    sparkle.style.left = Math.random() * 100 + "vw";
    sparkle.style.animationDuration =
      (3 + Math.random() * 4) + "s";
    sparkle.style.fontSize = "22px";

    container.appendChild(sparkle);

    setTimeout(() => sparkle.remove(), 7000);
  }
}

createPetals();
