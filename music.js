/* The song (song.mp3) and the Music button. */
(function (S) {
  var bgm = S.$("bgm"), btn = S.$("music"), on = false, tried = false;

  S.setMusic = function (want) {
    tried = true;
    if (want) {
      var pr = bgm.play();
      if (pr && pr.catch) pr.catch(function () {});
    } else {
      bgm.pause();
    }
    on = want;
    btn.setAttribute("aria-pressed", want ? "true" : "false");
    btn.textContent = want ? "Music on" : "Play music";
  };

  // Starts the song the first time she touches the heart, unless she already chose.
  S.autoMusic = function () { if (!tried) S.setMusic(true); };

  btn.addEventListener("click", function () { S.setMusic(!on); });
})(window.Sorry);
