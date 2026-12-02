/* The story: name from the link, the apology lines, the slider, the thank-you. */
(function (S) {
  var hint = S.$("hint"), lines = S.$("lines"), ask = S.$("ask"), done = S.$("done"),
      slide = S.$("slide"), forgiven = false;

  // Open the page with #her-name to show her name.
  try {
    var raw = decodeURIComponent((location.hash || "").slice(1)).replace(/-/g, " ").trim();
    if (raw) {
      var name = raw.replace(/\b\w/g, function (m) { return m.toUpperCase(); });
      S.$("to").textContent = "For " + name;
      S.$("title").textContent = "I'm sorry, " + name + ".";
    }
  } catch (e) {}

  // Called by heart.js when the heart is full.
  S.reveal = function () {
    var r = S.$("c").getBoundingClientRect();
    S.burst(r.left + r.width / 2, r.top + r.height / 2, S.reduce ? 16 : 70, 260, false);
    hint.hidden = true;
    lines.hidden = false;
    var items = lines.querySelectorAll("li");
    items.forEach(function (li, i) { setTimeout(function () { li.classList.add("show"); }, 500 + i * 1100); });
    setTimeout(function () { ask.hidden = false; }, 500 + items.length * 1100);
  };

  function paint() { slide.style.setProperty("--v", slide.value + "%"); }
  function snapBack() { if (!forgiven) { slide.value = 0; paint(); } }
  slide.addEventListener("input", function () {
    paint();
    if (+slide.value >= 98) { slide.value = 100; paint(); slide.disabled = true; forgive(); }
  });
  slide.addEventListener("change", snapBack);
  slide.addEventListener("pointerup", snapBack);

  function forgive() {
    if (forgiven) return;
    forgiven = true;
    ask.hidden = true; lines.hidden = true;
    S.$("title").textContent = "Thank you.";
    done.hidden = false;
    S.burst(window.innerWidth / 2, window.innerHeight * 0.9, S.reduce ? 20 : 120, 520, true);

    var start = Date.now(), timer = S.$("timer");
    setInterval(function () {
      var s = Math.floor((Date.now() - start) / 1000), m = Math.floor(s / 60);
      timer.textContent = String(m).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
    }, 1000);

    // tap anywhere for more hearts
    document.addEventListener("pointerdown", function (e) {
      if (e.target.closest && e.target.closest("button")) return;
      S.burst(e.clientX, e.clientY, 8, 140, true);
    });
  }
})(window.Sorry);
