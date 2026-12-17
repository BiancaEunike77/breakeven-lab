// OOP: class induk + inheritance + polymorphism
class Usaha {
  constructor(data) { Object.assign(this, data); }
  get biayaVariabelEfektif() { return this.biayaVariabel; }
  get catatan() { return 'Usaha umum: tidak ada biaya tambahan.'; }
  marginKontribusi(harga) { return harga - this.biayaVariabelEfektif; }
  // D = D0 x (harga / harga pasar)^(-elastisitas)
  permintaan(harga) { return Math.floor(this.permintaanDasar * Math.pow(harga / this.hargaPasar, -this.elastisitas)); }
}
class UsahaKuliner extends Usaha {
  get biayaVariabelEfektif() { return Math.round(this.biayaVariabel * 1.05); }
  get catatan() { return 'Kuliner: biaya variabel +5% karena bahan terbuang.'; }
}
class UsahaKerajinan extends Usaha {
  get biayaVariabelEfektif() { return Math.round(this.biayaVariabel * 1.02); }
  get catatan() { return 'Kerajinan: biaya variabel +2% karena produk cacat.'; }
}
const buatUsaha = (d) => new ({ kuliner: UsahaKuliner, kerajinan: UsahaKerajinan }[d.jenis] || Usaha)(d);
module.exports = { Usaha, UsahaKuliner, UsahaKerajinan, buatUsaha };
