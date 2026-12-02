/* Starts everything. Loaded last. */
(function (S) {
  var gate = S.$("gate");

  // The opening screen: one tap starts the song (browsers need a tap before sound).
  S.$("open").addEventListener("click", function () {
    S.setMusic(true);
    gate.classList.add("gone");
    setTimeout(function () { gate.hidden = true; S.$("c").focus({ preventScroll: true }); }, 850);
  });

  function resize() { S.fitHeart(); S.fitFx(); }
  window.addEventListener("resize", resize);
  resize();
  requestAnimationFrame(S.drawHeart);
  requestAnimationFrame(S.tickFx);
})(window.Sorry);
