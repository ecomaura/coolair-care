/* CoolAir Care — v1.0.0 */
(function () {
  // ---- WhatsApp config: change the number here (country code + number, digits only) ----
  var WA_NUMBER = "919820145678";

  function waLink(msg) {
    return "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(msg);
  }

  // Any element with data-wa-msg becomes a WhatsApp link
  document.querySelectorAll("[data-wa-msg]").forEach(function (el) {
    el.setAttribute("href", waLink(el.getAttribute("data-wa-msg")));
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener");
  });

  // Forms with data-wa-form open WhatsApp with the details pre-filled
  document.querySelectorAll("form[data-wa-form]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.elements.name, phone = form.elements.phone, err = form.querySelector(".form-err");
      var ok = true;
      [name, phone].forEach(function (f) {
        var bad = !f.value.trim();
        f.classList.toggle("invalid", bad);
        if (bad) ok = false;
      });
      if (err) err.hidden = ok;
      if (!ok) return;
      var v = function (n) { return form.elements[n] ? form.elements[n].value.trim() : ""; };
      var lines = ["Hi CoolAir Care,", ""];
      lines.push("Name: " + v("name"));
      lines.push("Phone: " + v("phone"));
      if (v("service")) lines.push("Service: " + v("service"));
      if (v("brand")) lines.push("AC brand: " + v("brand"));
      if (v("area")) lines.push("Area: " + v("area"));
      if (v("issue")) lines.push("Details: " + v("issue"));
      window.open(waLink(lines.join("\n")), "_blank", "noopener");
    });
  });

  // Mobile menu
  var btn = document.querySelector(".menu-btn"), nav = document.getElementById("site-nav");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
      btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) { btn.click(); btn.focus(); }
    });
  }

  // Product filter (AC Sales page)
  var chips = document.querySelectorAll("[data-filter]");
  chips.forEach(function (c) {
    c.addEventListener("click", function () {
      chips.forEach(function (x) { x.classList.remove("is-on"); });
      c.classList.add("is-on");
      var f = c.getAttribute("data-filter");
      document.querySelectorAll("#product-grid .product").forEach(function (p) {
        p.hidden = !(f === "all" || p.getAttribute("data-type") === f);
      });
    });
  });

  // Year
  document.querySelectorAll("[data-year]").forEach(function (y) { y.textContent = new Date().getFullYear(); });
})();
