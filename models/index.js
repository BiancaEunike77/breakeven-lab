const { Sequelize, DataTypes } = require('sequelize');
const path = require('path');
const db = new Sequelize({ dialect: 'sqlite', storage: path.join(__dirname, '..', 'data.sqlite'), logging: false });
const angka = (min = 0) => ({ type: DataTypes.INTEGER, allowNull: false, validate: { isInt: true, min } });
const Skenario = db.define('Skenario', {
  nama: { type: DataTypes.STRING, allowNull: false, validate: { notEmpty: true } },
  jenis: { type: DataTypes.STRING, allowNull: false, validate: { isIn: [['kuliner', 'kerajinan', 'umum']] } },
  biayaTetap: angka(), biayaVariabel: angka(1), modal: angka(), hargaPasar: angka(1), permintaanDasar: angka(1),
  elastisitas: { type: DataTypes.FLOAT, allowNull: false, validate: { min: 0.1, max: 5 } }
});
const Simulasi = db.define('Simulasi', {
  pemain: { type: DataTypes.STRING, allowNull: false, validate: { notEmpty: true } },
  harga: angka(1), targetUnit: angka(1), targetLaba: angka(1), terjual: angka(),
  laba: { type: DataTypes.BIGINT, allowNull: false }, mos: DataTypes.FLOAT, skor: angka()
});
// Relasi one-to-many
Skenario.hasMany(Simulasi, { as: 'simulasi', foreignKey: { name: 'skenarioId', allowNull: false }, onDelete: 'CASCADE' });
Simulasi.belongsTo(Skenario, { as: 'skenario', foreignKey: 'skenarioId' });

async function siapkan() {
  await db.sync();
  if (await Skenario.count() === 0) await Skenario.bulkCreate([
    { nama: 'Ayam Geprek Kampus', jenis: 'kuliner', biayaTetap: 3000000, biayaVariabel: 8000, modal: 12000000, hargaPasar: 15000, permintaanDasar: 800, elastisitas: 1.8 },
    { nama: 'Gelang Rajut', jenis: 'kerajinan', biayaTetap: 1000000, biayaVariabel: 5000, modal: 4000000, hargaPasar: 15000, permintaanDasar: 250, elastisitas: 1.4 }
  ]);
}
module.exports = { db, Skenario, Simulasi, siapkan };
