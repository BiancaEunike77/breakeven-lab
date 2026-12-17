class CVP {
  constructor(usaha) { this.usaha = usaha; }
  laba(harga, unit) { return this.usaha.marginKontribusi(harga) * unit - this.usaha.biayaTetap; }
  bep(harga) {
    const mk = this.usaha.marginKontribusi(harga);
    if (mk <= 0) return { unit: null, rupiah: null };
    return { unit: Math.ceil(this.usaha.biayaTetap / mk), rupiah: Math.round(this.usaha.biayaTetap / (mk / harga)) };
  }
  unitUntukLaba(harga, target) {
    const mk = this.usaha.marginKontribusi(harga);
    return mk > 0 ? Math.ceil((this.usaha.biayaTetap + target) / mk) : null;
  }
  maksProduksi() {
    const u = this.usaha;
    return Math.max(0, Math.floor((u.modal - u.biayaTetap) / u.biayaVariabelEfektif));
  }
  // Optimasi: cari harga dengan laba tertinggi (50%-200% harga pasar)
  hargaOptimal() {
    let best = null;
    for (let i = 50; i <= 200; i++) {
      const harga = Math.round(this.usaha.hargaPasar * i / 100);
      const unit = Math.min(this.usaha.permintaan(harga), this.maksProduksi());
      const laba = this.laba(harga, unit);
      if (!best || laba > best.laba) best = { harga, unit, laba };
    }
    return best;
  }
  simulasi(harga, targetUnit, targetLaba) {
    const terjual = Math.min(targetUnit, this.usaha.permintaan(harga), this.maksProduksi());
    const laba = this.laba(harga, terjual);
    const bep = this.bep(harga);
    const mos = bep.unit !== null && terjual > 0 ? (terjual - bep.unit) / terjual * 100 : 0;
    // Skor: target laba 50, margin of safety 30, ketepatan target 20
    const skor = Math.round(Math.min(Math.max(laba / targetLaba, 0), 1) * 50 +
      Math.min(Math.max(mos / 30, 0), 1) * 30 + (terjual / targetUnit) * 20);
    return { harga, targetUnit, targetLaba, terjual, laba, skor, mos: Math.round(mos * 10) / 10 };
  }
  sensitivitas(harga, unit) {
    const vc = this.usaha.biayaVariabelEfektif, fc = this.usaha.biayaTetap;
    return [['Harga turun 10%', 0.9, 1], ['Harga naik 10%', 1.1, 1], ['Biaya variabel turun 10%', 1, 0.9], ['Biaya variabel naik 10%', 1, 1.1]]
      .map(([nama, h, b]) => {
        const q = Math.min(unit, this.usaha.permintaan(harga * h));
        return { nama, unit: q, laba: Math.round((harga * h - vc * b) * q - fc) };
      });
  }
}
// Aritmetika: moving average 3 data dan growth rate
const movingAverage = (a, n = 3) => a.map((_, i) => {
  const s = a.slice(Math.max(0, i - n + 1), i + 1);
  return Math.round(s.reduce((x, y) => x + y, 0) / s.length);
});
const growthRate = (a) => a.map((v, i) => i && a[i - 1] !== 0 ? Math.round((v - a[i - 1]) / Math.abs(a[i - 1]) * 1000) / 10 : null);
module.exports = { CVP, movingAverage, growthRate };
