const express = require('express');
const layouts = require('express-ejs-layouts');
const path = require('path');
const { siapkan } = require('./models');
const app = express();
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.set('layout', 'layout');
app.locals.rp = (n) => n === null ? '-' : (n < 0 ? '-' : '') + 'Rp' + Math.abs(n).toLocaleString('id-ID');
app.use(layouts, express.urlencoded({ extended: false }), express.static(path.join(__dirname, 'public')));
app.use(require('./routes'));
app.use((err, req, res, next) => res.status(err.status || 500).render('error', { pesan: err.message }));
siapkan().then(() => app.listen(3000, () => console.log('BreakEven Lab: http://localhost:3000')))
  .catch((e) => { console.error(e); process.exit(1); });
