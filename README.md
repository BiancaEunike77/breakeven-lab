# BreakEven Lab: Game Simulasi Penentuan Harga Jual dan Target Penjualan UMKM Menggunakan Analisis Cost-Volume-Profit (CVP)

**BreakEven Lab** merupakan game simulasi berbasis web yang mengajak pemain berperan sebagai pemilik usaha UMKM dalam mengelola kegiatan bisnisnya. Pemain diberikan skenario usaha dengan biaya tetap, biaya variabel, dan modal awal tertentu, lalu menentukan harga jual produk serta target penjualan untuk mencapai keuntungan yang diinginkan.

Melalui simulasi ini, pemain dapat mempelajari hubungan antara biaya, volume penjualan, dan keuntungan menggunakan metode **Cost-Volume-Profit (CVP)**. Sistem akan menampilkan perhitungan **Break Even Point (BEP)**, proyeksi keuntungan, serta perubahan hasil ketika pemain mengubah harga jual atau biaya produksi.

## Tujuan Proyek
Memberikan pemahaman mengenai dasar pengambilan keputusan bisnis dan membantu pemain memahami bagaimana strategi penetapan harga serta target penjualan memengaruhi keuntungan suatu usaha.

## Fitur Utama
- **Skenario Usaha UMKM:** Menyediakan kondisi awal berupa biaya tetap, biaya variabel, dan modal awal sebagai dasar simulasi.
- **Simulasi Penentuan Harga & Target Penjualan:** Pemain dapat mengatur harga jual produk dan target penjualan untuk mengevaluasi skenario bisnis.
- **Analisis Cost-Volume-Profit (CVP):** Menampilkan perhitungan Break Even Point (BEP) dan proyeksi keuntungan secara dinamis saat pemain mengubah harga jual atau biaya produksi.
- **Arsitektur Modular (OOP & Asinkron):** Memisahkan logika pemodelan usaha dan perhitungan CVP ke dalam modul OOP di folder `lib/`, serta menangani rute aplikasi secara asinkron di folder `routes/`.

## Cara Pakai

1. Klik **Mainkan** untuk memulai.
2. Pilih variabel/skenario usaha yang diinginkan, lalu klik **Mainkan**.
3. Di halaman simulasi, isi **Nama**, **Harga jual**, **Jumlah unit**, dan **Target keuntungan** pada layar yang sama.
4. Perhatikan informasi **Break Even Point (BEP)** yang sudah tampil sejak awal sebagai panduan—sistem menunjukkan kira-kira berapa unit yang perlu dijual dengan harga yang ditentukan agar mencapai BEP, sekaligus memantau proyeksi keuntungan sesuai input kamu.
   
## Teknologi yang Digunakan
- **Runtime:** Node.js
- **Template Engine:** EJS
- **ORM / Database Layer:** Sequelize
- **Bahasa Pemrograman:** JavaScript

## Struktur Folder
```text
Breakeven-Lab/
├── lib/          # Implementasi OOP dan algoritma perhitungan CVP (mis. Usaha.js, CVP.js)
├── models/       # Definisi model dan relasi data dengan Sequelize
├── routes/       # Penanganan rute dan proses asinkron
├── views/        # Template tampilan antarmuka berbasis EJS
├── public/       # Aset statis (CSS, JS sisi klien, gambar)
├── laporan/      # Dokumen laporan dan pendukung proyek
└── package.json  # Dependensi dan skrip proyek
