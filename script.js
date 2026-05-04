const canvas = document.getElementById("galaxy");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let stars = [];
const numStars = 2000;

// Create stars
for (let i = 0; i < numStars; i++) {
  let radius = Math.random() * canvas.width / 2;
  let angle = Math.random() * Math.PI * 2;

  stars.push({
    radius: radius,
    angle: angle,
    speed: Math.random() * 0.002,
    size: Math.random() * 2,
    color: `hsl(${Math.random() * 360}, 100%, 80%)`
  });
}

function drawGalaxy() {
  ctx.fillStyle = "rgba(0, 0, 0, 0.2)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.save();
  ctx.translate(canvas.width / 2, canvas.height / 2);

  stars.forEach(star => {
    let x = star.radius * Math.cos(star.angle);
    let y = star.radius * Math.sin(star.angle);

    ctx.beginPath();
    ctx.arc(x, y, star.size, 0, Math.PI * 2);
    ctx.fillStyle = star.color;
    ctx.shadowBlur = 10;
    ctx.shadowColor = star.color;
    ctx.fill();

    star.angle += star.speed;
  });

  ctx.restore();

  requestAnimationFrame(drawGalaxy);
}

drawGalaxy();

// Resize handling
window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});