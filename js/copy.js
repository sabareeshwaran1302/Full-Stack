(function () {
  var pres = document.querySelectorAll("main pre");
  if (!pres.length) return;

  function fallbackCopy(text) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "absolute";
    area.style.left = "-9999px";
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand("copy");
    } catch (e) {}
    document.body.removeChild(area);
  }

  pres.forEach(function (pre) {
    var wrap = document.createElement("div");
    wrap.className = "code-block";

    var bar = document.createElement("div");
    bar.className = "code-bar";

    var title = document.createElement("span");
    title.className = "code-title";
    title.textContent = pre.getAttribute("data-title") || "terminal";

    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "copy-btn";
    btn.textContent = "Copy";
    btn.setAttribute("aria-label", "Copy code to clipboard");

    function done() {
      btn.textContent = "Copied";
      btn.classList.add("is-copied");
      setTimeout(function () {
        btn.textContent = "Copy";
        btn.classList.remove("is-copied");
      }, 1600);
    }

    btn.addEventListener("click", function () {
      var text = pre.innerText;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () {
          fallbackCopy(text);
          done();
        });
      } else {
        fallbackCopy(text);
        done();
      }
    });

    pre.parentNode.insertBefore(wrap, pre);
    bar.appendChild(title);
    bar.appendChild(btn);
    wrap.appendChild(bar);
    wrap.appendChild(pre);
  });
})();
