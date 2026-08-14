/* =========================================================
   SehatYUK — kontak.js
   Lightweight, dependency-free validation for the contact
   form (kontak.html) and the newsletter form (footer, all
   pages). Kept separate from produk.js / cart.js so each
   page only loads the script it actually needs.
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {
  wireContactForm();
  wireNewsletterForm();
});

function wireContactForm() {
  var form = document.getElementById("form-kontak");
  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var valid = true;

    valid = validateField("kontak-nama", function (v) { return v.trim().length >= 3; },
      "Nama minimal 3 karakter.") && valid;

    valid = validateField("kontak-email", function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); },
      "Masukkan alamat email yang valid.") && valid;

    valid = validateField("kontak-subjek", function (v) { return v !== ""; },
      "Pilih subjek pesan.") && valid;

    valid = validateField("kontak-pesan", function (v) { return v.trim().length >= 10; },
      "Pesan minimal 10 karakter.") && valid;

    var setuju = document.getElementById("kontak-setuju");
    var setujuFeedback = document.getElementById("feedback-kontak-setuju");
    if (setuju && !setuju.checked) {
      setujuFeedback.classList.add("show");
      valid = false;
    } else if (setujuFeedback) {
      setujuFeedback.classList.remove("show");
    }

    var alertBox = document.getElementById("kontak-alert");
    if (valid) {
      alertBox.className = "alert alert-success mt-3";
      alertBox.textContent = "Terima kasih! Pesan kamu sudah terkirim. Tim SehatYUK akan membalas dalam 1x24 jam.";
      alertBox.classList.remove("d-none");
      form.reset();
    } else {
      alertBox.className = "alert alert-danger mt-3";
      alertBox.textContent = "Ada isian yang belum sesuai. Cek kembali form di atas ya.";
      alertBox.classList.remove("d-none");
    }
  });
}

function validateField(id, isValid, pesanError) {
  var field = document.getElementById(id);
  var feedback = document.getElementById("feedback-" + id);
  if (!field) return true;

  if (isValid(field.value)) {
    field.classList.remove("is-invalid-sehat");
    if (feedback) feedback.classList.remove("show");
    return true;
  } else {
    field.classList.add("is-invalid-sehat");
    if (feedback) { feedback.textContent = pesanError; feedback.classList.add("show"); }
    return false;
  }
}

function wireNewsletterForm() {
  var form = document.getElementById("form-newsletter");
  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var input = document.getElementById("newsletter-email");
    var msg = document.getElementById("newsletter-msg");
    var okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value);

    if (okEmail) {
      msg.textContent = "Berlangganan berhasil! Cek inbox kamu untuk konfirmasi.";
      msg.className = "small mt-2 text-success";
      form.reset();
    } else {
      msg.textContent = "Masukkan email yang valid terlebih dahulu.";
      msg.className = "small mt-2 text-warning";
    }
  });
}
