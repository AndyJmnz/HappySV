const tree = document.getElementById("tree");
const trunk = document.getElementById("trunk");
const heartBtn = document.getElementById("heartBtn");
const letter = document.getElementById("letter");
const heartCta = document.getElementById("heartCta");
const music = document.getElementById("bgMusic");

const HEART_TOTAL = 160;
const HEART_INTERVAL = 70;
const HEART_COLORS = [
  "#ff0a54",
  "#ff477e",
  "#ff7096",
  "#ffa5ab",
  "#ffd6e0",
  "#ffe066"
];
const HEART_SIZES = [18, 20, 22, 24, 28];
const FOLIAGE_CENTER_X = 172;
const FOLIAGE_CENTER_Y = 90;
const FOLIAGE_SCALE = 7.2;
let heartsPlanted = 0;
let animationStarted = false;

heartBtn.addEventListener("click", () => {
  if (animationStarted) return;
  animationStarted = true;

  heartBtn.disabled = true;
  heartCta.classList.add("hide");
  tree.classList.add("grow");
  trunk.classList.add("grow");

  if (music) {
    music.currentTime = 0;
    music.play().catch(() => {
      console.warn("No se pudo reproducir la música automáticamente");
    });
  }

  setTimeout(() => {
    startFoliageAnimation();
  }, 1500);
});

function startFoliageAnimation() {
  const intervalId = setInterval(() => {
    addHeart();
    heartsPlanted++;

    if (heartsPlanted >= HEART_TOTAL) {
      clearInterval(intervalId);
      revealLetter();
    }
  }, HEART_INTERVAL);
}

function addHeart() {
  const heart = document.createElement("div");
  heart.className = "leaf";
  heart.textContent = "❤️";

  const t = Math.random() * Math.PI * 2;
  const radius = Math.random() * 0.9 + 0.2;
  const x = radius * (16 * Math.pow(Math.sin(t), 3));
  const y =
    radius *
    (13 * Math.cos(t) -
      5 * Math.cos(2 * t) -
      2 * Math.cos(3 * t) -
      Math.cos(4 * t));

  const xPos = FOLIAGE_CENTER_X + x * FOLIAGE_SCALE;
  const yPos = FOLIAGE_CENTER_Y - y * FOLIAGE_SCALE;

  heart.style.left = `${xPos}px`;
  heart.style.top = `${yPos}px`;
  heart.style.color = HEART_COLORS[Math.floor(Math.random() * HEART_COLORS.length)];
  heart.style.fontSize = `${HEART_SIZES[Math.floor(Math.random() * HEART_SIZES.length)]}px`;
  heart.style.setProperty("--leaf-rotate", `${Math.random() * 20 - 10}deg`);

  const sparkle = document.createElement("span");
  sparkle.className = "sparkle";
  heart.appendChild(sparkle);

  tree.appendChild(heart);
}

function revealLetter() {
  letter.classList.add("show");
}
