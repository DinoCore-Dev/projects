/* ==========================================================================
   MPCI & CITE PVMO Portal — Interactive Navigation & Accessibility Script
   ========================================================================== */

(function () {
  "use strict";

  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.querySelector(".nav-menu");
  const dropdownItems = document.querySelectorAll(".nav-item.has-dropdown");

  // Mobile navigation drawer toggle
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      const isOpen = navMenu.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // Accessible click-to-toggle dropdowns (works seamlessly on touch & desktop)
  dropdownItems.forEach(function (item) {
    const btn = item.querySelector(".nav-dropdown-btn");
    if (!btn) return;

    btn.addEventListener("click", function (event) {
      event.preventDefault();
      event.stopPropagation();
      const willOpen = !item.classList.contains("open");

      dropdownItems.forEach(function (other) {
        if (other !== item) {
          other.classList.remove("open");
          const otherBtn = other.querySelector(".nav-dropdown-btn");
          if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
        }
      });

      item.classList.toggle("open", willOpen);
      btn.setAttribute("aria-expanded", String(willOpen));
    });
  });

  // Close open dropdowns when clicking outside or pressing Escape
  document.addEventListener("click", function (event) {
    if (!event.target.closest(".nav-item.has-dropdown")) {
      dropdownItems.forEach(function (item) {
        item.classList.remove("open");
        const btn = item.querySelector(".nav-dropdown-btn");
        if (btn) btn.setAttribute("aria-expanded", "false");
      });
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      dropdownItems.forEach(function (item) {
        item.classList.remove("open");
        const btn = item.querySelector(".nav-dropdown-btn");
        if (btn) btn.setAttribute("aria-expanded", "false");
      });
      if (navMenu && navMenu.classList.contains("is-open")) {
        navMenu.classList.remove("is-open");
        if (navToggle) navToggle.setAttribute("aria-expanded", "false");
      }
    }
  });

  // Subtle reveal animation on scroll (graceful fallback if unsupported)
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length > 0) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -20px 0px" }
    );
    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }
})();
