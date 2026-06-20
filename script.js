/* jshint esversion: 6 */
'use strict';

// ===== STARFIELD =====
(function () {
  const canvas = document.getElementById('starfield');
  const ctx = canvas.getContext('2d');

  let stars = [];
  let W, H;

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
    generateStars();
  }

  function generateStars() {
    stars = [];
    const count = Math.floor((W * H) / 2200);
    for (let i = 0; i < count; i++) {
      stars.push({
        x:       Math.random() * W,
        y:       Math.random() * H * 0.75,
        r:       Math.random() * 1.6 + 0.2,
        base:    Math.random() * 0.7 + 0.2,
        speed:   Math.random() * 0.012 + 0.004,
        phase:   Math.random() * Math.PI * 2,
        color:   pickStarColor(),
      });
    }
  }

  function pickStarColor() {
    const palette = [
      'rgba(255,255,255,',
      'rgba(210,230,255,',
      'rgba(255,240,210,',
      'rgba(200,210,255,',
      'rgba(255,210,210,',
    ];
    return palette[Math.floor(Math.random() * palette.length)];
  }

  let tick = 0;

  function drawStars() {
    ctx.clearRect(0, 0, W, H);
    tick += 0.012;

    for (const s of stars) {
      const alpha = s.base + Math.sin(tick * s.speed * 60 + s.phase) * 0.25;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = s.color + Math.max(0, Math.min(1, alpha)) + ')';
      ctx.fill();

      // Occasional cross-flare for brighter stars
      if (s.r > 1.2 && alpha > 0.7) {
        ctx.globalAlpha = (alpha - 0.7) * 0.5;
        ctx.strokeStyle = s.color + '0.6)';
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.moveTo(s.x - s.r * 3, s.y);
        ctx.lineTo(s.x + s.r * 3, s.y);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(s.x, s.y - s.r * 3);
        ctx.lineTo(s.x, s.y + s.r * 3);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }
    }

    requestAnimationFrame(drawStars);
  }

  window.addEventListener('resize', resize);
  resize();
  drawStars();
})();

// ===== SHOOTING STARS =====
(function () {
  const container = document.getElementById('shooting-stars');

  function createShootingStar() {
    const el = document.createElement('div');
    el.className = 'shooting-star';

    const startX = Math.random() * window.innerWidth * 0.8;
    const startY = Math.random() * window.innerHeight * 0.45;
    const duration = 800 + Math.random() * 800;
    const delay = Math.random() * 200;

    el.style.left     = startX + 'px';
    el.style.top      = startY + 'px';
    el.style.animationDuration = duration + 'ms';
    el.style.animationDelay   = delay + 'ms';

    container.appendChild(el);

    setTimeout(() => {
      el.remove();
    }, duration + delay + 100);
  }

  // Fire first one quickly, then randomise interval
  setTimeout(createShootingStar, 800);
  setInterval(createShootingStar, 3400 + Math.random() * 2000);

  setInterval(() => {
    if (Math.random() < 0.35) createShootingStar();
  }, 1500);
})();

// ===== TYPEWRITER CURSOR ON TAGLINE (subtle blink) =====
(function () {
  const tagline = document.querySelector('.tagline');
  if (!tagline) return;

  let visible = true;
  setInterval(() => {
    visible = !visible;
    tagline.style.borderRight = visible
      ? '2px solid rgba(140,200,255,0.6)'
      : '2px solid transparent';
  }, 600);
})();

// ===== PARALLAX MOUSE MOVE =====
(function () {
  const moon      = document.querySelector('.moon');
  const nebula1   = document.querySelector('.nebula-1');
  const nebula2   = document.querySelector('.nebula-2');
  const satellite = document.querySelector('.satellite');

  let targetX = 0, targetY = 0;
  let currentX = 0, currentY = 0;

  window.addEventListener('mousemove', (e) => {
    targetX = (e.clientX / window.innerWidth  - 0.5) * 2;
    targetY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  function lerp(a, b, t) { return a + (b - a) * t; }

  function tick() {
    currentX = lerp(currentX, targetX, 0.04);
    currentY = lerp(currentY, targetY, 0.04);

    if (moon)      moon.style.transform      = `translate(${currentX * 12}px, ${currentY * 8}px)`;
    if (nebula1)   nebula1.style.transform   = `translate(${currentX * -18}px, ${currentY * -12}px) scale(1)`;
    if (nebula2)   nebula2.style.transform   = `translate(${currentX * 14}px,  ${currentY * 10}px) scale(1)`;
    if (satellite) {
      const baseX = parseFloat(satellite.dataset.baseX || 0);
      satellite.style.marginLeft = (currentX * 6) + 'px';
      satellite.style.marginTop  = (currentY * 4) + 'px';
    }

    requestAnimationFrame(tick);
  }

  tick();
})();

// ===== RANDOM STAR SPARKLE OVERLAY (SVG-based) =====
(function () {
  const sparkleSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10" width="10" height="10">
  <polygon points="5,0 6,4 10,5 6,6 5,10 4,6 0,5 4,4"
    fill="white" opacity="0.85"/>
</svg>`;

  function createSparkle() {
    const div = document.createElement('div');
    div.style.cssText = `
      position: fixed;
      pointer-events: none;
      z-index: 2;
      width: 10px;
      height: 10px;
      left: ${Math.random() * 95}vw;
      top: ${Math.random() * 65}vh;
      opacity: 0;
      transition: opacity 0.3s ease;
    `;
    div.innerHTML = sparkleSvg;
    document.body.appendChild(div);

    requestAnimationFrame(() => { div.style.opacity = 1; });

    setTimeout(() => {
      div.style.opacity = 0;
      setTimeout(() => div.remove(), 350);
    }, 400 + Math.random() * 300);
  }

  setInterval(createSparkle, 700);
})();

// ===== CONSOLE EASTER EGG =====
console.log('%c🌍 Hello World — from 408 km above Earth!', [
  'color: #40d080',
  'font-size: 16px',
  'font-weight: bold',
  'text-shadow: 0 0 10px #3a8fff',
  'padding: 6px 12px',
  'background: #020408',
  'border-radius: 4px',
].join(';'));

console.log('%c✨ Stars rendered on canvas | Parallax active | Signal: 82%',
  'color: #5aaeff; font-size: 11px;');
