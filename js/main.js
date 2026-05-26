/* =========================================================================
   My NGO — Shared JavaScript
   Vanilla JS for all interactivity across the site.
   Each feature is guarded so it only runs if the relevant elements exist,
   so this single file can be safely included on every page.
   ========================================================================= */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    initMobileNav();
    initActiveLink();
    initBackToTop();
    initScrollReveal();
    initCounters();
    initStoryFilter();
    initDonationForm();
    initContactForm();
    initNewsletterForms();
    initLangToggle();
    initFooterYear();
  });

  /* -----------------------------------------------------------------------
     Mobile navigation (hamburger toggle)
     ----------------------------------------------------------------------- */
  function initMobileNav() {
    var toggle = document.querySelector(".nav-toggle");
    var menu = document.querySelector(".nav-menu");
    if (!toggle || !menu) return;

    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    // Close menu when a link is clicked (mobile)
    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        menu.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });

    // Close on Escape
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("open")) {
        menu.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }

  /* -----------------------------------------------------------------------
     Highlight the current page link in the navbar
     ----------------------------------------------------------------------- */
  function initActiveLink() {
    var path = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".nav-links a").forEach(function (link) {
      var href = link.getAttribute("href");
      if (href === path || (path === "" && href === "index.html")) {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
      }
    });
  }

  /* -----------------------------------------------------------------------
     Back-to-top button
     ----------------------------------------------------------------------- */
  function initBackToTop() {
    var btn = document.querySelector(".back-to-top");
    if (!btn) return;

    window.addEventListener("scroll", function () {
      btn.classList.toggle("show", window.scrollY > 500);
    });

    btn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* -----------------------------------------------------------------------
     Scroll reveal animation via IntersectionObserver
     ----------------------------------------------------------------------- */
  function initScrollReveal() {
    var els = document.querySelectorAll(".reveal");
    if (!els.length || !("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("visible"); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    els.forEach(function (el) { observer.observe(el); });
  }

  /* -----------------------------------------------------------------------
     Animated impact counters (count up when scrolled into view)
     ----------------------------------------------------------------------- */
  function initCounters() {
    var counters = document.querySelectorAll("[data-count]");
    if (!counters.length) return;

    function animate(el) {
      var target = parseFloat(el.getAttribute("data-count"));
      var suffix = el.getAttribute("data-suffix") || "";
      var duration = 1800;
      var start = 0;
      var startTime = null;

      function step(timestamp) {
        if (!startTime) startTime = timestamp;
        var progress = Math.min((timestamp - startTime) / duration, 1);
        // easeOutQuad
        var eased = 1 - (1 - progress) * (1 - progress);
        var value = Math.floor(eased * (target - start) + start);
        el.textContent = value.toLocaleString("en-US") + suffix;
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          el.textContent = target.toLocaleString("en-US") + suffix;
        }
      }
      requestAnimationFrame(step);
    }

    if (!("IntersectionObserver" in window)) {
      counters.forEach(animate);
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animate(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(function (c) { observer.observe(c); });
  }

  /* -----------------------------------------------------------------------
     Story / news category filtering
     ----------------------------------------------------------------------- */
  function initStoryFilter() {
    var buttons = document.querySelectorAll(".filter-btn");
    var items = document.querySelectorAll(".story-item");
    if (!buttons.length || !items.length) return;

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var filter = btn.getAttribute("data-filter");

        buttons.forEach(function (b) {
          b.classList.remove("active");
          b.setAttribute("aria-pressed", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-pressed", "true");

        items.forEach(function (item) {
          var category = item.getAttribute("data-category");
          var show = filter === "all" || category === filter;
          item.classList.toggle("hide", !show);
        });
      });
    });
  }

  /* -----------------------------------------------------------------------
     Validation helpers
     ----------------------------------------------------------------------- */
  function showError(field, show) {
    var group = field.closest(".form-group") || field.parentElement;
    var msg = group ? group.querySelector(".error-msg") : null;
    field.classList.toggle("invalid", show);
    if (msg) msg.classList.toggle("show", show);
    if (show) field.setAttribute("aria-invalid", "true");
    else field.removeAttribute("aria-invalid");
  }

  function isEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function validateField(field) {
    var value = (field.value || "").trim();
    var valid = true;

    if (field.hasAttribute("required") && value === "") {
      valid = false;
    } else if (field.type === "email" && value !== "" && !isEmail(value)) {
      valid = false;
    } else if (field.dataset.minlength && value.length < parseInt(field.dataset.minlength, 10)) {
      valid = false;
    }
    showError(field, !valid);
    return valid;
  }

  function validateForm(form) {
    var fields = form.querySelectorAll("input[required], textarea[required], select[required], input[type=email]");
    var valid = true;
    var firstInvalid = null;
    fields.forEach(function (field) {
      // skip hidden radio inputs
      if (field.type === "radio") return;
      if (!validateField(field)) {
        valid = false;
        if (!firstInvalid) firstInvalid = field;
      }
    });
    if (firstInvalid) firstInvalid.focus();
    return valid;
  }

  function attachLiveValidation(form) {
    form.querySelectorAll("input, textarea, select").forEach(function (field) {
      field.addEventListener("blur", function () {
        if (field.classList.contains("invalid")) validateField(field);
      });
      field.addEventListener("input", function () {
        if (field.classList.contains("invalid")) validateField(field);
      });
    });
  }

  /* -----------------------------------------------------------------------
     Donation form
     ----------------------------------------------------------------------- */
  function initDonationForm() {
    var form = document.getElementById("donate-form");
    if (!form) return;
    attachLiveValidation(form);

    // Custom amount clears preset selection
    var customAmount = form.querySelector("#custom-amount");
    var presets = form.querySelectorAll("input[name='amount']");
    if (customAmount) {
      customAmount.addEventListener("input", function () {
        if (customAmount.value) {
          presets.forEach(function (p) { p.checked = false; });
        }
      });
    }
    presets.forEach(function (p) {
      p.addEventListener("change", function () {
        if (customAmount) customAmount.value = "";
      });
    });

    var freqInputs = form.querySelectorAll("input[name='frequency']");
    function selectedFreq() {
      var found = "one-time";
      freqInputs.forEach(function (f) { if (f.checked) found = f.value; });
      return found;
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = validateForm(form);

      // Require an amount (preset or custom)
      var anyPreset = Array.prototype.some.call(presets, function (p) { return p.checked; });
      var hasCustom = customAmount && customAmount.value && parseInt(customAmount.value, 10) > 0;
      var amountWrap = document.getElementById("amount-error");
      if (!anyPreset && !hasCustom) {
        ok = false;
        if (amountWrap) amountWrap.classList.add("show");
      } else if (amountWrap) {
        amountWrap.classList.remove("show");
      }

      if (!ok) return;

      // Determine donation amount
      var amount = hasCustom ? parseInt(customAmount.value, 10) : null;
      if (!amount) {
        presets.forEach(function (p) { if (p.checked) amount = parseInt(p.value, 10); });
      }

      var success = document.getElementById("donate-success");
      if (success) {
        success.innerHTML =
          "🎉 <strong>Thank you for your generosity!</strong> Your " +
          (selectedFreq() === "monthly" ? "monthly" : "one-time") +
          " gift of <strong>" + amount.toLocaleString("en-US") +
          " FCFA</strong> will help children and communities across Cameroon. " +
          "(This is a demo — no payment was processed.)";
        success.classList.add("show");
        success.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      form.reset();
      presets.forEach(function (p) { p.checked = false; });
    });
  }

  /* -----------------------------------------------------------------------
     Contact form
     ----------------------------------------------------------------------- */
  function initContactForm() {
    var form = document.getElementById("contact-form");
    if (!form) return;
    attachLiveValidation(form);

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!validateForm(form)) return;

      var success = document.getElementById("contact-success");
      var name = (form.querySelector("#name") || {}).value || "";
      if (success) {
        success.innerHTML =
          "✅ <strong>Message sent!</strong> Thank you" +
          (name ? ", " + name.split(" ")[0] : "") +
          ". Our team will get back to you within 2 business days. " +
          "(This is a demo — no message was actually sent.)";
        success.classList.add("show");
        success.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      form.reset();
    });
  }

  /* -----------------------------------------------------------------------
     Newsletter forms (can appear in footer and on home page)
     ----------------------------------------------------------------------- */
  function initNewsletterForms() {
    document.querySelectorAll(".newsletter-form").forEach(function (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var input = form.querySelector("input[type='email']");
        if (!input) return;
        if (!isEmail((input.value || "").trim())) {
          input.classList.add("invalid");
          input.focus();
          return;
        }
        input.classList.remove("invalid");
        var feedback = form.parentElement.querySelector(".newsletter-feedback");
        if (feedback) {
          feedback.textContent = "Thank you for subscribing! 🎉";
          feedback.style.display = "block";
        } else {
          // fallback: replace form content
          form.innerHTML = "<p style='margin:0;font-weight:600;'>Thank you for subscribing! 🎉</p>";
        }
        form.reset();
      });
    });
  }

  /* -----------------------------------------------------------------------
     Language toggle (EN / FR) — demo only, toggles pressed state
     ----------------------------------------------------------------------- */
  function initLangToggle() {
    var buttons = document.querySelectorAll(".topbar-lang button");
    if (!buttons.length) return;
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        buttons.forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
        btn.setAttribute("aria-pressed", "true");
      });
    });
  }

  /* -----------------------------------------------------------------------
     Auto-update footer year
     ----------------------------------------------------------------------- */
  function initFooterYear() {
    document.querySelectorAll(".js-year").forEach(function (el) {
      el.textContent = new Date().getFullYear();
    });
  }
})();
