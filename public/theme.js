// Runs before first paint so the page never flashes the wrong theme.
(function () {
  var root = document.documentElement;
  var get = function (key) {
    try { return localStorage.getItem(key); } catch { return null; }
  };
  root.dataset.theme = get("portfolio-theme") === "light" ? "light" : "dark";
  var motion = get("portfolio-motion");
  if (motion !== "on" && motion !== "off") {
    motion = matchMedia("(prefers-reduced-motion: reduce)").matches ? "off" : "on";
  }
  root.dataset.motion = motion;
})();
