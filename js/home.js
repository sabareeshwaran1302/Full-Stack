(function () {
  var input = document.getElementById("toc-search");
  var rows = Array.prototype.slice.call(document.querySelectorAll("#toc-body tr[data-experiment]"));
  var empty = document.getElementById("no-results");

  if (!input) return;

  function apply() {
    var query = input.value.trim().toLowerCase();
    var shown = 0;

    rows.forEach(function (row) {
      var match = query === "" || row.textContent.toLowerCase().indexOf(query) !== -1;
      row.hidden = !match;
      if (match) shown += 1;
    });

    if (empty) empty.hidden = shown !== 0;
  }

  input.addEventListener("input", apply);

  input.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      input.value = "";
      apply();
    }
  });
})();
