const ideas = [
  "A travel microsite where every destination card reacts to local weather animations.",
  "A portfolio where projects are arranged as constellations in an interactive night sky.",
  "A coffee brand page with a roast intensity slider that morphs color, aroma notes, and sound.",
  "A study planner dashboard that gamifies focus sessions with evolving pixel pets.",
  "A music discovery site where genres blend in real time using animated liquid gradients.",
  "A digital garden homepage that blooms based on user clicks and session time."
];

const output = document.getElementById("ideaOutput");
const ideaBtn = document.getElementById("ideaBtn");
const themeToggle = document.getElementById("themeToggle");

ideaBtn.addEventListener("click", () => {
  const next = ideas[Math.floor(Math.random() * ideas.length)];
  output.textContent = next;
});

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");
});

const cards = document.querySelectorAll(".tilt");
window.addEventListener("mousemove", (e) => {
  const x = (e.clientX / window.innerWidth - 0.5) * 12;
  const y = (e.clientY / window.innerHeight - 0.5) * -12;

  cards.forEach((card) => {
    card.style.transform = `perspective(700px) rotateY(${x}deg) rotateX(${y}deg)`;
  });
});

const canvas = document.getElementById("bg-canvas");
const ctx = canvas.getContext("2d");
const particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function makeParticles() {
  particles.length = 0;
  const count = Math.max(40, Math.floor(window.innerWidth / 28));
  for (let i = 0; i < count; i += 1) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2.2 + 0.5,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45
    });
  }
}

function tick() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach((p) => {
    p.x += p.vx;
    p.y += p.vy;

    if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

    const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 8);
    glow.addColorStop(0, "rgba(140, 130, 255, 0.8)");
    glow.addColorStop(1, "rgba(46, 230, 200, 0)");

    ctx.beginPath();
    ctx.fillStyle = glow;
    ctx.arc(p.x, p.y, p.r * 8, 0, Math.PI * 2);
    ctx.fill();
  });

  requestAnimationFrame(tick);
}

resizeCanvas();
makeParticles();
tick();

window.addEventListener("resize", () => {
  resizeCanvas();
  makeParticles();
});
