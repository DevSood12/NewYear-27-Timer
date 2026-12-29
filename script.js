const target = new Date("2027-01-01T00:00:00");
const title = document.getElementById("title");
const days = document.getElementById("days");
const hours = document.getElementById("hours");
const minutes = document.getElementById("minutes");
const seconds = document.getElementById("seconds");

const pad = (n) => String(n).padStart(2, "0");

const canvas = document.getElementById("sky");
const ctx = canvas.getContext("2d");
let particles = [];

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);
window.addEventListener("load", resize);
window.addEventListener("orientationchange", resize);

function firework(x, y) {
  const hue = Math.random() * 360;
  for (let i = 0; i < 80; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 5 + 2;
    particles.push({
      x,
      y,
      hue,
      life: 1,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
    });
  }
}

function animate() {
  ctx.fillStyle = "rgba(5, 6, 20, 0.2)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  particles.forEach((p) => {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.05;
    p.life -= 0.012;
    ctx.fillStyle = `hsla(${p.hue}, 100%, 60%, ${Math.max(0, p.life)})`;
    ctx.fillRect(p.x, p.y, 3, 3);
  });

  particles = particles.filter((p) => p.life > 0);
  requestAnimationFrame(animate);
}
animate();

window.addEventListener("pointerdown", (e) => {
  firework(e.clientX, e.clientY);
});

function tick() {
  const diff = target - new Date();
  if (diff <= 0) {
    title.textContent = "Happy New Year 2027! 🥳🎉";
    days.textContent = "0";
    hours.textContent = "00";
    minutes.textContent = "00";
    seconds.textContent = "00";
    clearInterval(timer);
    setInterval(() => {
      firework(
        Math.random() * window.innerWidth,
        Math.random() * window.innerHeight * 0.6
      );
    }, 600);
    return;
  }

  const s = Math.floor(diff / 1000);
  days.textContent = Math.floor(s / 86400);
  hours.textContent = pad(Math.floor((s % 86400) / 3600));
  minutes.textContent = pad(Math.floor((s % 3600) / 60));
  seconds.textContent = pad(s % 60);
}

const timer = setInterval(tick, 1000);
tick();