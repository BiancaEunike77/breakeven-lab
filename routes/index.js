const router = require('express').Router();
const { Skenario, Simulasi } = require('../models');
const { buatUsaha } = require('../lib/Usaha');
const { CVP, movingAverage, growthRate } = require('../lib/CVP');
const laporan = require('../lib/laporan');

const wrap = (fn) => (req, res, next) => fn(req, res, next).catch(next);
const FIELDS = ['nama', 'jenis', 'biayaTetap', 'biayaVariabel', 'modal', 'hargaPasar', 'permintaanDasar', 'elastisitas'];
const ambil = (b) => Object.fromEntries(FIELDS.map(f => [f, b[f]]));
async function cari(model, id, opt) {
  const x = await model.findByPk(id, opt);
  if (!x) throw Object.assign(new Error('Data tidak ditemukan'), { status: 404 });
  return x;
}
const form = (res, s, action, error) => res.status(error ? 400 : 200).render('skenario-form', { s, action, error });

router.get('/', wrap(async (req, res) => {
  const [skenario, top, total] = await Promise.all([
    Skenario.findAll({ order: [['id', 'ASC']] }),
    Simulasi.findAll({ include: 'skenario', order: [['skor', 'DESC'], ['laba', 'DESC']], limit: 5 }),
    Simulasi.count()
  ]);
  res.render('home', { skenario, top, total });
}));
// CRUD Skenario
router.get('/skenario/baru', (req, res) => form(res, {}, '/skenario'));
router.post('/skenario', wrap(async (req, res) => {
  try { await Skenario.create(ambil(req.body)); res.redirect('/'); }
  catch (e) { form(res, req.body, '/skenario', e.message); }
}));
router.get('/skenario/:id/edit', wrap(async (req, res) => {
  const s = await cari(Skenario, req.params.id);
  form(res, s, `/skenario/${s.id}`);
}));
router.post('/skenario/:id', wrap(async (req, res) => {
  const s = await cari(Skenario, req.params.id);
  try { await s.update(ambil(req.body)); res.redirect('/'); }
  catch (e) { form(res, { ...req.body, id: s.id }, `/skenario/${s.id}`, e.message); }
}));
router.post('/skenario/:id/hapus', wrap(async (req, res) => {
  const s = await cari(Skenario, req.params.id);
  await Simulasi.destroy({ where: { skenarioId: s.id } });
  await Promise.all([s.destroy(), laporan.hapus(s.id)]);
  res.redirect('/');
}));
// Permainan
async function main(res, id, input = {}, error) {
  const s = await cari(Skenario, id);
  res.status(error ? 400 : 200).render('main', { s, u: buatUsaha(s.get()), input, error });
}
router.get('/main/:id', wrap((req, res) => main(res, req.params.id)));
router.post('/main/:id', wrap(async (req, res) => {
  const s = await cari(Skenario, req.params.id);
  const [harga, targetUnit, targetLaba] = ['harga', 'targetUnit', 'targetLaba'].map(k => Number(req.body[k]));
  const pemain = String(req.body.pemain || '').trim();
  if (!pemain || ![harga, targetUnit, targetLaba].every(n => Number.isInteger(n) && n > 0 && n <= 1e8))
    return main(res, s.id, req.body, 'Isi nama dan angka bulat positif (maksimal 100 juta).');
  const hasil = new CVP(buatUsaha(s.get())).simulasi(harga, targetUnit, targetLaba);
  const row = await Simulasi.create({ ...hasil, pemain, skenarioId: s.id });
  res.redirect(`/hasil/${row.id}`);
}));
router.get('/hasil/:id', wrap(async (req, res) => {
  const r = await cari(Simulasi, req.params.id, { include: 'skenario' });
  const u = buatUsaha(r.skenario.get()), cvp = new CVP(u);
  const riwayat = await Simulasi.findAll({ where: { skenarioId: r.skenarioId, pemain: r.pemain }, order: [['id', 'ASC']] });
  const laba = riwayat.map(x => x.laba);
  res.render('hasil', {
    r, u, riwayat, ma: movingAverage(laba), growth: growthRate(laba),
    bep: cvp.bep(r.harga), perlu: cvp.unitUntukLaba(r.harga, r.targetLaba),
    demand: u.permintaan(r.harga), maks: cvp.maksProduksi(),
    sens: cvp.sensitivitas(r.harga, r.terjual), opt: cvp.hargaOptimal()
  });
}));
router.post('/hasil/:id/hapus', wrap(async (req, res) => {
  await (await cari(Simulasi, req.params.id)).destroy();
  res.redirect('/');
}));
// Ekspor: query DB -> tulis file -> baca file
router.get('/skenario/:id/laporan', wrap(async (req, res) => {
  const s = await cari(Skenario, req.params.id);
  await laporan.tulis(s.id, await Simulasi.findAll({ where: { skenarioId: s.id } }));
  res.attachment(`laporan-${s.id}.csv`).send(await laporan.baca(s.id));
}));
module.exports = router;
