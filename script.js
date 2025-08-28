const dino = document.getElementById("dino");
const cactus = document.getElementById("cactus");

document.addEventListener("keydown", function(event) {
  if (event.code === "Space" || event.code === "ArrowUp") {
    jump();
  }
});

function jump() {
  if (dino.classList.contains("jump")) return; // prevent double jump

  dino.classList.add("jump");
  setTimeout(() => {
    dino.classList.remove("jump");
  }, 300); // duration matches CSS animation
}

// Removed initial forced jump here

setInterval(() => {
  const dinoBottom = parseInt(window.getComputedStyle(dino).getPropertyValue("bottom"));
  const cactusLeft = parseInt(window.getComputedStyle(cactus).getPropertyValue("left"));

  if (cactusLeft < 90 && cactusLeft > 50 && dinoBottom <= 20) {
    alert("Game Over!");
  }
}, 10);
