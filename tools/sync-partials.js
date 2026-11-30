// Ubacuje partials/header.html i partials/footer.html u sve stranice.
// Pokretanje: node tools/sync-partials.js
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const pages = ['index.html', 'katalog.html', 'model.html', 'grada.html', 'reference.html', 'o-nama.html', 'kontakt.html'];
for (const page of pages) {
  const f = path.join(root, page);
  if (!fs.existsSync(f)) { console.warn('nema', page); continue; }
  let html = fs.readFileSync(f, 'utf8');
  for (const p of ['header', 'footer']) {
    const body = fs.readFileSync(path.join(root, 'partials', p + '.html'), 'utf8').trim();
    const re = new RegExp('<!-- @' + p + ' -->[\\s\\S]*?<!-- /@' + p + ' -->');
    if (!re.test(html)) { console.warn(`${page}: nema markera @${p}`); continue; }
    html = html.replace(re, () => `<!-- @${p} -->\n${body}\n<!-- /@${p} -->`);
  }
  fs.writeFileSync(f, html);
  console.log('✓', page);
}
