const canvas = document.getElementById('snow');
const ctx = canvas.getContext('2d');
const toggle = document.getElementById('snowToggle');

let flakes = [];
let snowing = true;

function resizeCanvas() {
  const ratio = window.devicePixelRatio || 1;
  canvas.width = window.innerWidth * ratio;
  canvas.height = window.innerHeight * ratio;
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

  const count = Math.min(150, Math.floor(window.innerWidth / 7));
  flakes = Array.from({ length: count }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    r: Math.random() * 2.2 + 0.5,
    speed: Math.random() * 1.1 + 0.35,
    drift: (Math.random() - 0.5) * 0.55,
    opacity: Math.random() * 0.55 + 0.25
  }));
}

function animateSnow() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  if (snowing) {
    for (const flake of flakes) {
      ctx.beginPath();
      ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${flake.opacity})`;
      ctx.fill();
      flake.y += flake.speed;
      flake.x += flake.drift + Math.sin(flake.y / 45) * 0.18;
      if (flake.y > window.innerHeight + 5) {
        flake.y = -5;
        flake.x = Math.random() * window.innerWidth;
      }
      if (flake.x < -5) flake.x = window.innerWidth + 5;
      if (flake.x > window.innerWidth + 5) flake.x = -5;
    }
  }
  requestAnimationFrame(animateSnow);
}

toggle.addEventListener('click', () => {
  snowing = !snowing;
  toggle.setAttribute('aria-pressed', String(snowing));
  toggle.innerHTML = snowing
    ? '<span>❄</span> Pausar nieve'
    : '<span>❄</span> Activar nieve';
});

window.addEventListener('resize', resizeCanvas);
resizeCanvas();
animateSnow();
