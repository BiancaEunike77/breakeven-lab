// CRUD file secara asynchronous
const fs = require('fs/promises');
const path = require('path');
const file = (id) => path.join(__dirname, '..', 'laporan', `skenario-${Number(id)}.csv`);
async function tulis(id, rows) {
  const aman = (t) => `"${t.replace(/^([=+\-@])/, "'$1").replace(/"/g, '""')}"`;
  const csv = ['pemain,harga,terjual,laba,skor', ...rows.map(r => [aman(r.pemain), r.harga, r.terjual, r.laba, r.skor].join(','))].join('\n');
  await fs.mkdir(path.dirname(file(id)), { recursive: true });
  await fs.writeFile(file(id), csv);
}
const baca = (id) => fs.readFile(file(id), 'utf8');
const hapus = (id) => fs.rm(file(id), { force: true });
module.exports = { tulis, baca, hapus };
