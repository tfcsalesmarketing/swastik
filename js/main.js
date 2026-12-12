/* =========================================================
   WASTIK ENERGIES — main.js
   Vanilla JS: mobile nav, sticky header, reveal on scroll,
   smooth anchor scroll, contact form validation, back-to-top.
   ========================================================= */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var header = document.querySelector(".site-header");
    var nav = document.getElementById("primaryNav");
    var navToggle = document.querySelector(".nav-toggle");
    var toTop = document.querySelector(".to-top");

    /* ---------- Sticky header ---------- */
    function onScroll() {
      var y = window.pageYOffset || document.documentElement.scrollTop;
      if (header) header.classList.toggle("scrolled", y > 20);
      if (toTop) toTop.classList.toggle("show", y > 500);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    /* ---------- Mobile nav ---------- */
    if (navToggle && nav) {
      navToggle.addEventListener("click", function () {
        var open = nav.classList.toggle("open");
        navToggle.classList.toggle("open", open);
        navToggle.setAttribute("aria-expanded", open ? "true" : "false");
      });
      nav.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
          nav.classList.remove("open");
          navToggle.classList.remove("open");
          navToggle.setAttribute("aria-expanded", "false");
        });
      });
    }

    /* ---------- Back to top ---------- */
    if (toTop) {
      toTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    /* ---------- Smooth scroll for in-page anchors ---------- */
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener("click", function (e) {
        var id = this.getAttribute("href");
        if (!id || id === "#") return;
        var target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        var offset = header ? header.offsetHeight : 0;
        var top = target.getBoundingClientRect().top + window.pageYOffset - offset + 2;
        window.scrollTo({ top: top, behavior: "smooth" });
      });
    });

    /* ---------- Reveal on scroll ---------- */
    var revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window && revealEls.length) {
      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("in");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
      );
      revealEls.forEach(function (el) { io.observe(el); });
    } else {
      revealEls.forEach(function (el) { el.classList.add("in"); });
    }

    /* ---------- Contact form ---------- */
    var form = document.getElementById("enquiryForm");
    if (form) {
      var success = form.querySelector(".form-success");
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var valid = true;

        form.querySelectorAll("[required]").forEach(function (field) {
          var value = (field.value || "").trim();
          var ok = true;
          if (!value) ok = false;
          if (field.type === "email" && value) {
            ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
          }
          field.style.borderColor = ok ? "" : "#C92727";
          if (!ok) valid = false;
        });

        if (!valid) return;

        if (success) {
          success.classList.add("show");
          success.textContent = "Thank you! Your enquiry has been received. Our team will contact you shortly.";
        }
        form.reset();
        if (success) {
          success.classList.add("show");
          window.setTimeout(function () { success.classList.remove("show"); }, 6000);
        }
      });
    }

    /* ---------- Current year ---------- */
    document.querySelectorAll("[data-year]").forEach(function (el) {
      el.textContent = new Date().getFullYear();
    });
  });
})();
