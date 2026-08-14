/* =========================================================
   SehatYUK — main.js
   Shared behaviour loaded on every page: active nav link,
   scroll-reveal animation, back-to-top button, footer year.
   Depends on nothing; other scripts (cart.js, produk.js,
   kontak.js) load after this and extend the page further.
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {
  highlightActiveNav();
  initScrollReveal();
  initBackToTop();
  stampFooterYear();
});

/** Mark the nav-link matching the current page as .active */
function highlightActiveNav() {
  var current = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".navbar-sehat .nav-link").forEach(function (link) {
    var href = link.getAttribute("href");
    if (href === current) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    }
  });
}

/** Fade + slide in any .reveal element once it enters the viewport */
function initScrollReveal() {
  var targets = document.querySelectorAll(".reveal");
  if (!targets.length) return;

  if (!("IntersectionObserver" in window)) {
    targets.forEach(function (el) { el.classList.add("is-visible"); });
    return;
  }

  var observer = new IntersectionObserver(function (entries, obs) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  targets.forEach(function (el) { observer.observe(el); });
}

/** Show a floating button once the user scrolls down, scroll to top on click */
function initBackToTop() {
  var btn = document.getElementById("back-to-top");
  if (!btn) return;

  window.addEventListener("scroll", function () {
    btn.style.display = window.scrollY > 420 ? "flex" : "none";
  });

  btn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/** Keep the copyright year in the footer accurate automatically */
function stampFooterYear() {
  var el = document.getElementById("footer-year");
  if (el) el.textContent = new Date().getFullYear();
}

/** Small helper reused by cart.js / produk.js to format Rupiah */
function formatRupiah(angka) {
  return "Rp" + Number(angka).toLocaleString("id-ID");
}
