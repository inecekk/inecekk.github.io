/* 主页樱花雨：仅在首页运行，轻量 canvas 花瓣飘落 */
(function () {
  if (location.pathname !== "/" && location.pathname !== "/index.html") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var canvas = document.createElement("canvas");
  canvas.id = "sakura-canvas";
  canvas.style.cssText = "position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:999;";
  document.body.appendChild(canvas);
  var ctx = canvas.getContext("2d");
  var W, H, petals = [];
  var COUNT = 28;
  var COLORS = ["#ffb7c5", "#ffc9d6", "#ff9ebb", "#ffd6e0"];
  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  function makePetal(init) {
    return {
      x: Math.random() * W,
      y: init ? Math.random() * H : -20,
      size: 6 + Math.random() * 8,
      speedY: 0.6 + Math.random() * 1.2,
      sway: Math.random() * Math.PI * 2,
      swaySpeed: 0.005 + Math.random() * 0.015,
      swayAmp: 0.5 + Math.random() * 1.2,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.02,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      opacity: 0.6 + Math.random() * 0.4
    };
  }
  function init() {
    resize();
    petals = [];
    for (var i = 0; i < COUNT; i++) petals.push(makePetal(true));
  }
  function drawPetal(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.globalAlpha = p.opacity;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.ellipse(0, 0, p.size * 0.6, p.size, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  function tick() {
    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < petals.length; i++) {
      var p = petals[i];
      p.sway += p.swaySpeed;
      p.x += Math.sin(p.sway) * p.swayAmp;
      p.y += p.speedY;
      p.rot += p.rotSpeed;
      if (p.y > H + 20 || p.x < -30 || p.x > W + 30) petals[i] = makePetal(false);
      drawPetal(p);
    }
    requestAnimationFrame(tick);
  }
  window.addEventListener("resize", resize);
  document.addEventListener("visibilitychange", function () {
    if (!document.hidden) requestAnimationFrame(tick);
  });
  init();
  requestAnimationFrame(tick);
})();
