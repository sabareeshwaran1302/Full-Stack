(function () {
  var KEY = "fs-lab-progress";

  function load() {
    try {
      return JSON.parse(localStorage.getItem(KEY)) || {};
    } catch (e) {
      return {};
    }
  }

  function isDone(map, id) {
    return !!(map && map[String(id)]);
  }

  function pad(n) {
    return n < 10 ? "0" + n : String(n);
  }

  // Home page: summary cards and status column
  var rows = document.querySelectorAll("[data-experiment]");
  if (rows.length) {
    var map = load();
    var done = 0;

    rows.forEach(function (row) {
      var id = row.getAttribute("data-experiment");
      var complete = isDone(map, id);
      var cell = row.querySelector("[data-status]");

      if (complete) done += 1;
      row.classList.toggle("is-done", complete);

      if (cell) {
        cell.textContent = complete ? "Completed" : "To be verified";
        cell.className = "status " + (complete ? "status-done" : "status-pending");
      }
    });

    var totalEl = document.getElementById("stat-total");
    if (totalEl) {
      totalEl.textContent = pad(rows.length);
      document.getElementById("stat-done").textContent = pad(done);
      document.getElementById("stat-pending").textContent = pad(rows.length - done);
    }
  }

  // Experiment page: mark as completed toggle
  var toggle = document.querySelector("[data-complete]");
  if (toggle) {
    var id = document.body.getAttribute("data-experiment");

    function render() {
      var on = isDone(load(), id);
      toggle.setAttribute("aria-pressed", on ? "true" : "false");
      toggle.textContent = on ? "Completed ✓" : "Mark as completed";
    }

    render();

    toggle.addEventListener("click", function () {
      var map = load();
      if (isDone(map, id)) {
        delete map[String(id)];
      } else {
        map[String(id)] = true;
      }
      try {
        localStorage.setItem(KEY, JSON.stringify(map));
      } catch (e) {}
      render();
    });
  }
})();
