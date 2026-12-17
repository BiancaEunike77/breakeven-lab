# BreakEven Lab
Jalankan: `npm install` lalu `npm start`, buka http://localhost:3000 (Node 18+).

| Komponen | Letak |
|---|---|
| A. OOP, inheritance, polymorphism | lib/Usaha.js, lib/CVP.js |
| B. Algoritma: CVP/BEP, optimasi harga, skor, moving average, growth rate | lib/CVP.js |
| C. Async: query Sequelize, CRUD file (tulis, baca, hapus CSV) | routes/index.js, lib/laporan.js |
| D. EJS: home, form, hasil, layout.ejs | views/ |
| E. Sequelize: Skenario 1-n Simulasi, CRUD Skenario | models/index.js |

Rumus: BEP = biaya tetap / (harga - biaya variabel). Model permintaan dan bobot skor adalah asumsi permainan.
