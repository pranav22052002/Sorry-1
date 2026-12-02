/* Floating hearts in the background, plus bursts and confetti. Exposes Sorry.burst(). */
(function (S) {
  var fx = S.$("fx"), f = fx.getContext("2d"), FW = 0, FH = 0, parts = [];
  var lastFx = performance.now(), amb = 0;

  S.fitFx = function () {
    var d = Math.min(window.devicePixelRatio || 1, 2);
    FW = window.innerWidth; FH = window.innerHeight;
    fx.width = Math.round(FW * d); fx.height = Math.round(FH * d);
    f.setTransform(d, 0, 0, d, 0, 0);
  };

  function pick() { return S.colors[(Math.random() * S.colors.length) | 0]; }

  function ambient() {
    if (S.reduce) return;
    parts.push({ x: Math.random() * FW, y: FH + 20, vx: (Math.random() - 0.5) * 14, vy: -(18 + Math.random() * 26), g: 0,
      s: 0.25 + Math.random() * 0.35, a: 0.28, life: 0, max: 14, col: pick(), fade: true });
  }

  // n hearts from (ox, oy). up = fountain upward, otherwise all directions.
  S.burst = function (ox, oy, n, power, up) {
    for (var i = 0; i < n; i++) {
      var ang = up ? -Math.PI / 2 + (Math.random() - 0.5) * 1.6 : Math.random() * Math.PI * 2;
      var sp = power * (0.4 + Math.random() * 0.8);
      parts.push({ x: ox, y: oy, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, g: 220,
        s: 0.3 + Math.random() * 0.5, a: 1, life: 0, max: 2.2 + Math.random() * 1.2, col: pick() });
    }
  };

  S.tickFx = function (now) {
    var dt = Math.min((now - lastFx) / 1000, 0.05); lastFx = now;
    amb += dt; if (amb > 0.7) { amb = 0; ambient(); }
    f.clearRect(0, 0, FW, FH);
    for (var i = parts.length - 1; i >= 0; i--) {
      var q = parts[i];
      q.life += dt; q.vy += q.g * dt; q.x += q.vx * dt; q.y += q.vy * dt;
      var k = q.life / q.max;
      if (k >= 1 || q.y < -30 || q.y > FH + 60) { parts.splice(i, 1); continue; }
      f.globalAlpha = q.fade ? q.a * Math.sin(Math.PI * k) : q.a * (1 - k);
      f.fillStyle = q.col;
      S.heartPath(f, q.x, q.y, q.s * 6);
      f.fill();
    }
    f.globalAlpha = 1;
    requestAnimationFrame(S.tickFx);
  };
})(window.Sorry);
