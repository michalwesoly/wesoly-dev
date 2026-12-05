// Picks light or dark before the page paints, so there is no flash of the wrong theme.
// Loaded as a normal file (not inline) to keep the Content-Security-Policy strict.
// Order: the visitor's saved choice, otherwise the system setting.
(function () {
  var KEY = "theme";
  var root = document.documentElement;
  var media = window.matchMedia("(prefers-color-scheme: dark)");

  function saved() {
    try {
      var value = localStorage.getItem(KEY);
      return value === "light" || value === "dark" ? value : null;
    } catch (e) {
      return null;
    }
  }

  function apply(theme) {
    root.setAttribute("data-theme", theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#151412" : "#F6F3EC");
  }

  apply(saved() || (media.matches ? "dark" : "light"));

  // Follow system changes live, but only while the visitor has not picked a theme.
  media.addEventListener("change", function (event) {
    if (!saved()) apply(event.matches ? "dark" : "light");
  });
})();
