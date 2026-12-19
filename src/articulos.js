// Une los artículos de ./articulos/ (cada archivo exporta un objeto o un array) ordenados por fecha.
// Los artículos con stub: true ya están publicados en la web y no se regeneran (solo cuentan para el sitemap y «Sigue leyendo»).
const fs = require('fs');
const path = require('path');
const dir = path.join(__dirname, 'articulos');
const all = [];
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.js')).sort()) {
  const m = require(path.join(dir, f));
  all.push(...(Array.isArray(m) ? m : [m]));
}
module.exports = all
  .map((a, i) => ({ a, i }))
  .sort((x, y) => String(x.a.date).localeCompare(String(y.a.date)) || x.i - y.i)
  .map((x) => x.a);
