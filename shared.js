/* Shared helpers. Loaded first. Every other script reads window.Sorry. */
window.Sorry = {
  reduce: !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches),
  colors: ["#4da3ff", "#8fc9ff", "#bfe0ff", "#2f80ed", "#6bb6ff"],
  $: function (id) { return document.getElementById(id); },

  // Traces a heart outline centered at (cx, cy); s is the size.
  heartPath: function (ctx, cx, cy, s) {
    ctx.beginPath();
    for (var i = 0; i <= 100; i++) {
      var t = (i / 100) * Math.PI * 2;
      var px = 16 * Math.pow(Math.sin(t), 3);
      var py = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
      if (i) ctx.lineTo(cx + px * s, cy + py * s); else ctx.moveTo(cx + px * s, cy + py * s);
    }
    ctx.closePath();
  }
};
