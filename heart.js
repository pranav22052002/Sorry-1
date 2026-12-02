/* The big heart: hold it and it fills up. When full it calls Sorry.reveal() (story.js). */
(function (S) {
  var c = S.$("c"), x = c.getContext("2d"), W = 300, H = 280;
  var holding = false, p = 0, locked = false, last = performance.now();

  S.fitHeart = function () {
    var d = Math.min(window.devicePixelRatio || 1, 2), r = c.getBoundingClientRect();
    W = r.width; H = r.height;
    c.width = Math.round(W * d); c.height = Math.round(H * d);
    x.setTransform(d, 0, 0, d, 0, 0);
  };

  S.drawHeart = function (now) {
    var dt = Math.min((now - last) / 1000, 0.05); last = now;
    if (!locked) {
      p += holding ? dt / 2.2 : -dt / 1.2;
      p = Math.max(0, Math.min(1, p));
      if (p >= 1) { locked = true; S.reveal(); }
    }
    var beat = locked ? 1.04 : 1 + (S.reduce ? 0 : (0.03 + 0.05 * p) * Math.sin((now / 1000) * (3 + 5 * p)));
    var s = Math.min(W / 38, H / 36) * beat;
    var cx = W / 2, cy = H / 2 - 2.5 * s;
    x.clearRect(0, 0, W, H);

    // soft fill, then the rising colour inside the heart
    x.save();
    S.heartPath(x, cx, cy, s);
    x.fillStyle = "rgba(77,163,255,0.12)";
    x.fill();
    x.clip();
    var top = cy - 12 * s, bottom = cy + 17 * s, level = bottom - (locked ? 1 : p) * (bottom - top);
    var g = x.createLinearGradient(0, top, 0, bottom);
    g.addColorStop(0, "#7cc0ff"); g.addColorStop(1, "#0b3d91");
    x.fillStyle = g;
    x.fillRect(0, level, W, bottom - level + 2);
    x.restore();

    // glowing outline
    x.save();
    x.shadowColor = "rgba(77,163,255," + (0.35 + 0.5 * p) + ")";
    x.shadowBlur = 14 + 22 * p;
    S.heartPath(x, cx, cy, s);
    x.lineWidth = 2.5; x.strokeStyle = "#8fc9ff"; x.stroke();
    x.restore();

    requestAnimationFrame(S.drawHeart);
  };

  function press(e) {
    S.autoMusic();
    if (!locked) holding = true;
    if (e && e.type === "pointerdown") e.preventDefault();
  }
  function release() { holding = false; }
  c.addEventListener("pointerdown", press);
  window.addEventListener("pointerup", release);
  window.addEventListener("pointercancel", release);
  c.addEventListener("contextmenu", function (e) { e.preventDefault(); });
  c.addEventListener("keydown", function (e) { if (e.key === " " || e.key === "Enter") { e.preventDefault(); holding = true; } });
  c.addEventListener("keyup", function (e) { if (e.key === " " || e.key === "Enter") holding = false; });
})(window.Sorry);
