/* =========================================================
   SehatYUK — produk.js
   Loads data/products.json (with an inline fallback so the
   catalog still works if the page is opened via file:// where
   fetch() of local JSON is blocked by the browser), then
   renders the product grid, the spec table, and wires up
   search / category filter / sort / add-to-cart.
   ========================================================= */

var PRODUCTS_FALLBACK = [
  { "id": "wp-gold-standard", "nama": "Gold Isolate Whey Protein", "kategori": "Whey Protein", "harga": 459000, "hargaCoret": 549000, "rating": 4.8, "terjual": 1240, "takaran": "30g / sajian", "isi": "900g (30 sajian)", "gambar": "https://placehold.co/500x500/1F8A5F/F7FAF5?text=Gold+Whey&font=raleway", "badge": "Terlaris", "deskripsi": "Whey protein isolate rendah laktosa dengan 24g protein per sajian.", "nutrisi": [{ "label": "Protein", "nilai": "24 g" }] },
  { "id": "vit-c-1000", "nama": "Vitamin C 1000 Effervescent", "kategori": "Vitamin", "harga": 65000, "hargaCoret": 78000, "rating": 4.7, "terjual": 3820, "takaran": "1 tablet / hari", "isi": "10 tablet effervescent", "gambar": "https://placehold.co/500x500/F4A300/16302A?text=Vitamin+C&font=raleway", "badge": "Promo", "deskripsi": "Vitamin C dosis tinggi plus zinc untuk daya tahan tubuh.", "nutrisi": [{ "label": "Vitamin C", "nilai": "1000 mg" }] }
];

document.addEventListener("DOMContentLoaded", function () {
  var grid = document.getElementById("produk-grid");
  var table = document.getElementById("produk-table-body");
  if (!grid && !table) return; // produk.js loaded on a page without a catalog

  loadProducts().then(function (products) {
    window.SEHAT_PRODUCTS = products;
    renderAll(products);
    wireControls(products);
    renderProductDetail(products); // no-op unless produk-detail.html
  });
});

function loadProducts() {
  return fetch("data/products.json")
    .then(function (res) {
      if (!res.ok) throw new Error("network");
      return res.json();
    })
    .catch(function () {
      console.warn("SehatYUK: memuat data cadangan (fetch JSON lokal diblokir oleh browser).");
      return PRODUCTS_FALLBACK;
    });
}

function renderAll(products) {
  renderGrid(products);
  renderTable(products);
}

function renderGrid(products) {
  var grid = document.getElementById("produk-grid");
  if (!grid) return;
  grid.innerHTML = "";

  if (!products.length) {
    grid.innerHTML = '<p class="text-muted col-12 text-center py-5">Produk tidak ditemukan.</p>';
    return;
  }

  products.forEach(function (p) {
    var col = document.createElement("div");
    col.className = "col-sm-6 col-lg-4 col-xl-3";
    col.innerHTML =
      '<div class="product-card reveal is-visible">' +
        '<div class="product-img-wrap">' +
          (p.badge ? '<span class="badge-product">' + p.badge + '</span>' : '') +
          '<a href="produk-detail.html?id=' + p.id + '"><img src="' + p.gambar + '" alt="Foto produk ' + p.nama + '" loading="lazy"></a>' +
        '</div>' +
        '<div class="card-body">' +
          '<div class="kategori-tag">' + p.kategori + '</div>' +
          '<h3 class="h6 mt-1 mb-2"><a href="produk-detail.html?id=' + p.id + '" class="text-reset text-decoration-none">' + p.nama + '</a></h3>' +
          '<div class="spec-chip"><b>' + p.takaran + '</b></div>' +
          '<div class="spec-chip">★ ' + p.rating + '</div>' +
          '<div class="mt-2 mb-3">' +
            '<span class="harga">' + formatRupiah(p.harga) + '</span>' +
            (p.hargaCoret ? '<span class="harga-coret">' + formatRupiah(p.hargaCoret) + '</span>' : '') +
          '</div>' +
          '<button class="btn btn-sehat-primary w-100 btn-tambah" data-id="' + p.id + '">+ Keranjang</button>' +
        '</div>' +
      '</div>';
    grid.appendChild(col);
  });

  grid.querySelectorAll(".btn-tambah").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var product = products.find(function (p) { return p.id === btn.dataset.id; });
      if (product) SehatCart.addItem(product);
    });
  });
}

function renderTable(products) {
  var body = document.getElementById("produk-table-body");
  if (!body) return;
  body.innerHTML = products.map(function (p) {
    return "<tr>" +
      "<td>" + p.nama + "</td>" +
      "<td>" + p.kategori + "</td>" +
      "<td>" + p.isi + "</td>" +
      "<td>" + p.takaran + "</td>" +
      "<td>★ " + p.rating + " (" + p.terjual + " terjual)</td>" +
      "<td class='text-end fw-bold'>" + formatRupiah(p.harga) + "</td>" +
    "</tr>";
  }).join("");
}

function wireControls(products) {
  var search = document.getElementById("filter-search");
  var kategori = document.getElementById("filter-kategori");
  var sort = document.getElementById("filter-sort");
  var toggleBtns = document.querySelectorAll("[data-view-toggle]");

  function applyFilters() {
    var q = (search && search.value || "").toLowerCase().trim();
    var kat = kategori && kategori.value;
    var result = products.filter(function (p) {
      var matchQ = p.nama.toLowerCase().indexOf(q) !== -1;
      var matchK = !kat || kat === "Semua" || p.kategori === kat;
      return matchQ && matchK;
    });

    var sortVal = sort && sort.value;
    if (sortVal === "harga-asc") result.sort(function (a, b) { return a.harga - b.harga; });
    if (sortVal === "harga-desc") result.sort(function (a, b) { return b.harga - a.harga; });
    if (sortVal === "rating") result.sort(function (a, b) { return b.rating - a.rating; });

    renderAll(result);
    wireControlsButtons(); // re-bind add-to-cart buttons after re-render
  }

  [search, kategori, sort].forEach(function (el) {
    if (el) el.addEventListener("input", applyFilters);
  });

  toggleBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      toggleBtns.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      var view = btn.dataset.viewToggle;
      document.getElementById("view-grid").classList.toggle("d-none", view !== "grid");
      document.getElementById("view-table").classList.toggle("d-none", view !== "table");
    });
  });

  function wireControlsButtons() {
    document.querySelectorAll(".btn-tambah").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var product = products.find(function (p) { return p.id === btn.dataset.id; });
        if (product) SehatCart.addItem(product);
      });
    });
  }
}

/** Populates produk-detail.html if a #detail-root element exists on the page */
function renderProductDetail(products) {
  var root = document.getElementById("detail-root");
  if (!root) return;

  var params = new URLSearchParams(window.location.search);
  var id = params.get("id") || products[0].id;
  var p = products.find(function (item) { return item.id === id; }) || products[0];

  document.title = p.nama + " — SehatYUK";
  document.getElementById("detail-gambar").src = p.gambar;
  document.getElementById("detail-gambar").alt = "Foto produk " + p.nama;
  document.getElementById("detail-nama").textContent = p.nama;
  document.getElementById("detail-kategori").textContent = p.kategori;
  document.getElementById("detail-rating").textContent = "★ " + p.rating + " · " + p.terjual + " terjual";
  document.getElementById("detail-harga").textContent = formatRupiah(p.harga);
  document.getElementById("detail-deskripsi").textContent = p.deskripsi;
  document.getElementById("detail-isi").textContent = p.isi;
  document.getElementById("detail-takaran").textContent = p.takaran;

  var hargaCoretEl = document.getElementById("detail-harga-coret");
  if (p.hargaCoret) { hargaCoretEl.textContent = formatRupiah(p.hargaCoret); } else { hargaCoretEl.style.display = "none"; }

  var nutrisiBody = document.getElementById("detail-nutrisi-body");
  nutrisiBody.innerHTML = p.nutrisi.map(function (n) {
    return "<tr><td>" + n.label + "</td><td class='text-end fw-bold'>" + n.nilai + "</td></tr>";
  }).join("");

  document.getElementById("detail-tambah").addEventListener("click", function () {
    SehatCart.addItem(p);
  });
}
