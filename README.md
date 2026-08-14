# SehatYUK — Website Suplemen Kesehatan

Website multi-halaman bertema kesehatan (vitamin, whey protein, suplemen) dibangun dengan
HTML + Bootstrap 5 + CSS + JavaScript murni (tanpa framework/backend).

## Struktur Folder

```
SehatYUK/
├── index.html            Beranda: hero, fitur, produk favorit, tabel perbandingan,
│                          video, audio, testimoni, form newsletter
├── produk.html            Katalog produk: pencarian, filter kategori, urutkan,
│                          tampilan grid & tabel (data dimuat lewat JS)
├── produk-detail.html     Detail 1 produk (dinamis lewat query string ?id=...)
├── tentang.html            Tentang kami: misi, linimasa (ordered list), tabel tim
├── kontak.html             Form kontak dengan validasi, FAQ accordion, peta
├── css/
│   ├── style.css          Token warna/tipografi & tata letak dasar (dipakai semua halaman)
│   └── components.css     Navbar, tombol, kartu produk, tabel, form, dsb.
├── js/
│   ├── main.js            Perilaku bersama: nav aktif, animasi scroll, tombol ke atas
│   ├── cart.js             Keranjang belanja (localStorage) + notifikasi toast
│   ├── produk.js            Memuat data produk, render grid/tabel, filter/urutkan,
│   │                        render halaman detail produk
│   └── kontak.js            Validasi form kontak & form newsletter
└── data/
    └── products.json       Sumber data produk (dipakai oleh produk.js)
```

Setiap "tools" (CSS, JS per fungsi, data) dipisah ke file/folder sendiri agar rapi,
namun tetap terintegrasi: semua halaman memuat `css/style.css` + `css/components.css`,
dan skrip JS saling melengkapi lewat objek global `SehatCart` serta event `DOMContentLoaded`.

## Cara Menjalankan

Karena `produk.js` memuat data lewat `fetch('data/products.json')`, sebagian browser
memblokir fetch file lokal saat dibuka langsung dari `file://`. Dua cara menjalankan:

1. **Buka langsung** — cukup dobel klik `index.html`. Jika fetch JSON diblokir,
   `produk.js` otomatis memakai data cadangan bawaan sehingga katalog tetap tampil.
2. **Disarankan: jalankan server lokal sederhana** dari folder `SehatYUK/`:
   ```bash
   python3 -m http.server 8000
   ```
   lalu buka `http://localhost:8000/index.html` di browser.

## Fitur yang Terpenuhi

- Konten: paragraph, heading, image, text formatting (bold/italic/mark), link,
  table, list (ordered & unordered), form, video, audio, CSS, JavaScript.
- Template Bootstrap 5 (grid, navbar, accordion, breadcrumb, komponen form).
- JavaScript: keranjang belanja, filter & pencarian produk real-time,
  validasi form, animasi scroll, dan rendering halaman detail dinamis.
