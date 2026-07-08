(function () {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const mount = document.querySelector(".bg-streaks");
  if (!mount || mount.querySelector(".bg-canvas")) return;

  const canvas = document.createElement("canvas");
  canvas.className = "bg-canvas";
  canvas.setAttribute("aria-hidden", "true");
  mount.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  let width = 0;
  let height = 0;
  let dpr = 1;

  function rand(min, max) {
    return min + Math.random() * (max - min);
  }

  const streaks = Array.from({ length: 14 }, () => createStreak(true));
  const particles = Array.from({ length: 36 }, () => ({
    x: Math.random(),
    y: Math.random(),
    vx: rand(-0.00015, 0.00015),
    vy: rand(-0.00012, 0.00012),
    r: rand(0.6, 1.8),
    alpha: rand(0.08, 0.22),
  }));

  function createStreak(initial) {
    const horizontal = Math.random() > 0.35;
    const speed = horizontal ? rand(1.2, 3.2) : rand(0.8, 2.2);
    const length = rand(120, 340);
    const angle = horizontal
      ? rand(-8, 8) * (Math.PI / 180)
      : rand(75, 105) * (Math.PI / 180) * (Math.random() > 0.5 ? 1 : -1);

    const streak = {
      x: 0,
      y: 0,
      length,
      speed,
      angle,
      width: rand(1, 2.2),
      alpha: rand(0.06, 0.16),
      horizontal,
    };

    placeStreak(streak, initial);
    return streak;
  }

  function placeStreak(streak, initial) {
    if (streak.horizontal) {
      streak.y = rand(-height * 0.1, height * 1.1);
      streak.x = initial ? rand(-width, width) : -streak.length - rand(40, 220);
      streak.angle = rand(-6, 6) * (Math.PI / 180);
    } else {
      streak.x = rand(-width * 0.1, width * 1.1);
      streak.y = initial ? rand(-height, height) : -streak.length - rand(40, 220);
      streak.angle = (rand(82, 98) * Math.PI) / 180;
      if (Math.random() > 0.5) streak.angle = -streak.angle;
    }
  }

  function resetStreak(streak) {
    placeStreak(streak, false);
  }

  function offScreen(streak) {
    const cos = Math.cos(streak.angle);
    const sin = Math.sin(streak.angle);
    const ex = streak.x + cos * streak.length;
    const ey = streak.y + sin * streak.length;
    const pad = 120;
    const minX = Math.min(streak.x, ex);
    const maxX = Math.max(streak.x, ex);
    const minY = Math.min(streak.y, ey);
    const maxY = Math.max(streak.y, ey);
    return (
      maxX < -pad ||
      minX > width + pad ||
      maxY < -pad ||
      minY > height + pad
    );
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function drawStreak(streak) {
    const cos = Math.cos(streak.angle);
    const sin = Math.sin(streak.angle);
    const ex = streak.x + cos * streak.length;
    const ey = streak.y + sin * streak.length;

    const grad = ctx.createLinearGradient(streak.x, streak.y, ex, ey);
    grad.addColorStop(0, "rgba(139, 111, 191, 0)");
    grad.addColorStop(0.45, `rgba(167, 139, 219, ${streak.alpha * 0.5})`);
    grad.addColorStop(0.5, `rgba(196, 181, 253, ${streak.alpha})`);
    grad.addColorStop(0.55, `rgba(167, 139, 219, ${streak.alpha * 0.5})`);
    grad.addColorStop(1, "rgba(139, 111, 191, 0)");

    ctx.beginPath();
    ctx.moveTo(streak.x, streak.y);
    ctx.lineTo(ex, ey);
    ctx.strokeStyle = grad;
    ctx.lineWidth = streak.width;
    ctx.lineCap = "round";
    ctx.stroke();

    streak.x += cos * streak.speed;
    streak.y += sin * streak.speed;

    if (offScreen(streak)) resetStreak(streak);
  }

  function frame() {
    ctx.clearRect(0, 0, width, height);

    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < -0.05) p.x = 1.05;
      if (p.x > 1.05) p.x = -0.05;
      if (p.y < -0.05) p.y = 1.05;
      if (p.y > 1.05) p.y = -0.05;

      ctx.beginPath();
      ctx.arc(p.x * width, p.y * height, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(167, 139, 219, ${p.alpha})`;
      ctx.fill();
    }

    for (const streak of streaks) drawStreak(streak);

    requestAnimationFrame(frame);
  }

  resize();
  window.addEventListener("resize", resize);
  requestAnimationFrame(frame);
})();
