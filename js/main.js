(function () {
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.getElementById("nav-menu");

  function setMenu(open) {
    menu.classList.toggle("open", open);
    header.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  toggle.addEventListener("click", function () {
    setMenu(toggle.getAttribute("aria-expanded") !== "true");
  });

  menu.addEventListener("click", function (event) {
    if (event.target.closest("a")) setMenu(false);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      toggle.focus();
    }
  });

  window.matchMedia("(min-width: 1024px)").addEventListener("change", function (mq) {
    if (mq.matches) setMenu(false);
  });

  function onScroll() {
    header.classList.toggle("scrolled", window.scrollY > 10);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var billingSwitch = document.querySelector(".switch");
  var labelMonthly = document.getElementById("label-monthly");
  var labelYearly = document.getElementById("label-yearly");

  function setBilling(yearly) {
    var key = yearly ? "yearly" : "monthly";
    billingSwitch.setAttribute("aria-checked", String(yearly));
    labelMonthly.classList.toggle("is-active", !yearly);
    labelYearly.classList.toggle("is-active", yearly);
    document.querySelectorAll(".price").forEach(function (el) {
      el.textContent = el.dataset[key];
    });
    document.querySelectorAll(".billing-note").forEach(function (el) {
      el.textContent = el.dataset[key];
    });
  }

  billingSwitch.addEventListener("click", function () {
    setBilling(billingSwitch.getAttribute("aria-checked") !== "true");
  });
  labelMonthly.addEventListener("click", function () { setBilling(false); });
  labelYearly.addEventListener("click", function () { setBilling(true); });
  setBilling(false);

  var form = document.querySelector(".signup-form");
  var status = document.querySelector(".form-status");
  var submit = form.querySelector("button[type='submit']");

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    submit.disabled = true;
    submit.textContent = "Sending...";
    status.textContent = "";

    fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" }
    })
      .then(function (response) {
        if (response.ok) {
          status.textContent = "Thanks! Check your inbox to get started.";
          form.reset();
        } else {
          status.textContent = "Something went wrong. Please try again.";
        }
      })
      .catch(function () {
        status.textContent = "Something went wrong. Please try again.";
      })
      .finally(function () {
        submit.disabled = false;
        submit.textContent = "Start free trial";
      });
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
