/* =========================================================
   夜空星空：在 <canvas id="stars"> 上画随机星点与偶尔划过的流星
   - 不用外部图片 / 第三方库
   - 尊重 prefers-reduced-motion：只画静态星空，不闪烁、不放流星
   - 标签页在后台时 requestAnimationFrame 会自动暂停
   ========================================================= */

(function () {
  "use strict";

  var canvas = document.getElementById("stars");
  if (!canvas) return;
  var ctx = canvas.getContext && canvas.getContext("2d");
  if (!ctx) return;

  var reduceMotion = !!(window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  var width = 0;
  var height = 0;
  var dpr = 1;
  var stars = [];
  var shoot = null;
  var shootDelay = 0;
  var lastTime = 0;

  function rand(min, max) {
    return Math.random() * (max - min) + min;
  }

  function starColor(hue, alpha) {
    if (hue === "blue") return "rgba(170, 200, 255, " + alpha + ")";
    if (hue === "gold") return "rgba(255, 225, 170, " + alpha + ")";
    return "rgba(255, 255, 255, " + alpha + ")";
  }

  /* 按面积决定星数，手机上也不会太重 */
  function buildStars() {
    var count = Math.round((width * height) / 5200);
    count = Math.max(70, Math.min(220, count));
    stars = [];
    for (var i = 0; i < count; i++) {
      var big = Math.random() < 0.06;
      var hueRoll = Math.random();
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: big ? rand(1.1, 2.1) : rand(0.35, 1.15),
        base: big ? rand(0.55, 0.9) : rand(0.22, 0.72),
        phase: Math.random() * Math.PI * 2,
        speed: rand(0.35, 1.25),
        hue: hueRoll < 0.16 ? "blue" : (hueRoll < 0.28 ? "gold" : "white")
      });
    }
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = document.documentElement.clientWidth || window.innerWidth;
    height = document.documentElement.clientHeight || window.innerHeight;
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    buildStars();
    draw(0);
  }

  function draw(now) {
    ctx.clearRect(0, 0, width, height);
    var t = now / 1000;

    for (var i = 0; i < stars.length; i++) {
      var s = stars[i];
      var twinkle = reduceMotion ? 1 : 0.72 + 0.28 * Math.sin(t * s.speed + s.phase);
      var alpha = Math.max(0, Math.min(1, s.base * twinkle));

      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = starColor(s.hue, alpha);
      ctx.fill();

      /* 大一点的星星加一圈柔和光晕 */
      if (s.r > 1.35) {
        var g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 6);
        g.addColorStop(0, starColor(s.hue, alpha * 0.4));
        g.addColorStop(1, starColor(s.hue, 0));
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r * 6, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    if (shoot) drawShoot();
  }

  function drawShoot() {
    var tailX = shoot.x - shoot.vx * 0.16;
    var tailY = shoot.y - shoot.vy * 0.16;
    var g = ctx.createLinearGradient(shoot.x, shoot.y, tailX, tailY);
    g.addColorStop(0, "rgba(255, 255, 255, " + shoot.alpha + ")");
    g.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.strokeStyle = g;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(shoot.x, shoot.y);
    ctx.lineTo(tailX, tailY);
    ctx.stroke();
  }

  function spawnShoot() {
    var dir = Math.random() < 0.5 ? 1 : -1;
    var angle = rand(0.32, 0.62);
    var speed = rand(650, 950);
    shoot = {
      x: rand(width * 0.15, width * 0.85),
      y: rand(0, height * 0.3),
      vx: dir * Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 0,
      max: rand(0.7, 1.1),
      alpha: 0
    };
  }

  function update(now) {
    var dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 0;
    lastTime = now;

    if (shoot) {
      shoot.x += shoot.vx * dt;
      shoot.y += shoot.vy * dt;
      shoot.life += dt;
      if (shoot.life >= shoot.max) {
        shoot = null;
      } else {
        var fadeIn = Math.min(1, shoot.life / 0.2);
        var fadeOut = Math.min(1, (shoot.max - shoot.life) / 0.3);
        shoot.alpha = 0.85 * Math.min(fadeIn, fadeOut);
      }
    } else {
      shootDelay -= dt;
      if (shootDelay <= 0) {
        spawnShoot();
        shootDelay = rand(7, 16);
      }
    }

    draw(now);
    window.requestAnimationFrame(update);
  }

  window.addEventListener("resize", resize);

  resize();

  if (!reduceMotion) {
    shootDelay = rand(5, 11);
    window.requestAnimationFrame(update);
  }
})();
