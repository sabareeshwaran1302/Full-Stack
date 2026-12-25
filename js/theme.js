(function () {
  var root = document.documentElement;
  var KEY = "fs-theme";
  var button = document.querySelector("[data-theme-toggle]");

  if (button) {
    var label = button.querySelector(".theme-label");

    function render(theme) {
      button.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
      if (label) label.textContent = theme === "dark" ? "Light" : "Dark";
    }

    render(root.dataset.theme || "light");

    button.addEventListener("click", function () {
      var next = root.dataset.theme === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      try {
        localStorage.setItem(KEY, next);
      } catch (e) {}
      render(next);
    });
  }

  document.querySelectorAll("[data-print]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      window.print();
    });
  });
})();
