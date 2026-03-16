// Particle canvas
(function () {
  const canvas = document.getElementById('particles');
  const ctx    = canvas.getContext('2d');
  const COLORS = ['#7c3aed', '#06b6d4', '#ec4899', '#10b981'];
  let W, H, pts = [];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function rand(min, max) { return Math.random() * (max - min) + min; }

  function spawn() {
    return {
      x:  rand(0, W),
      y:  rand(0, H),
      r:  rand(1, 3),
      vx: rand(-0.3, 0.3),
      vy: rand(-0.4, -0.1),
      alpha: rand(0.3, 0.9),
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      life: 0,
      maxLife: rand(120, 300),
    };
  }

  function init() {
    resize();
    pts = Array.from({ length: 120 }, spawn);
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    pts.forEach((p, i) => {
      p.x += p.vx;
      p.y += p.vy;
      p.life++;

      const progress = p.life / p.maxLife;
      const a = p.alpha * (1 - progress);

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color + Math.floor(a * 255).toString(16).padStart(2, '0');
      ctx.fill();

      if (p.life >= p.maxLife || p.y < -10) pts[i] = spawn();
    });
    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', resize);
  init();
  draw();
})();

// Button pulse effect
function pulse(btn) {
  btn.classList.remove('pulsing');
  void btn.offsetWidth; // reflow
  btn.classList.add('pulsing');
}
