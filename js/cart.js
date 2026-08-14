/* =========================================================
   SehatYUK — cart.js
   Minimal shopping-cart backed by localStorage so the cart
   count/badge stays consistent across index.html, produk.html
   and produk-detail.html without a backend.
   ========================================================= */

var SehatCart = (function () {
  var STORAGE_KEY = "sehatyuk_cart";

  function getCart() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch (e) {
      return [];
    }
  }

  function saveCart(cart) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    updateBadge();
  }

  function addItem(product) {
    var cart = getCart();
    var existing = cart.find(function (item) { return item.id === product.id; });
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ id: product.id, nama: product.nama, harga: product.harga, qty: 1 });
    }
    saveCart(cart);
    showToast(product.nama + " ditambahkan ke keranjang");
  }

  function removeItem(id) {
    var cart = getCart().filter(function (item) { return item.id !== id; });
    saveCart(cart);
  }

  function totalItems() {
    return getCart().reduce(function (sum, item) { return sum + item.qty; }, 0);
  }

  function totalHarga() {
    return getCart().reduce(function (sum, item) { return sum + item.qty * item.harga; }, 0);
  }

  function updateBadge() {
    var badge = document.getElementById("cart-count");
    if (badge) badge.textContent = totalItems();
  }

  function showToast(pesan) {
    var toast = document.getElementById("mini-toast");
    if (!toast) return;
    toast.textContent = pesan;
    toast.classList.add("show");
    clearTimeout(toast._timeout);
    toast._timeout = setTimeout(function () { toast.classList.remove("show"); }, 2400);
  }

  document.addEventListener("DOMContentLoaded", updateBadge);

  return {
    getCart: getCart,
    addItem: addItem,
    removeItem: removeItem,
    totalItems: totalItems,
    totalHarga: totalHarga
  };
})();
