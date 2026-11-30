// Pravi web verzije fotografija: img/w (max 1600px) i img/t (720px), webp.
// Pokretanje: node tools/resize.js
const sharp = require('C:/Users/zizic/Downloads/alumania-sajt/node_modules/sharp');
const path = require('path');
const root = path.join(__dirname, '..');
const map = {
  'daibau/454729.jpg': 'aframe-par', 'daibau/454732.jpg': 'aframe-noc', 'daibau/454738.jpg': 'aframe-trem',
  'daibau/454707.jpg': 'aframe-noc-trem', 'daibau/454713.jpg': 'aframe-sneg', 'daibau/454743.jpg': 'aframe-mala',
  'daibau/454745.jpg': 'aframe-crna', 'daibau/454709.jpg': 'brvnara-trem', 'daibau/454711.jpg': 'brvnara-zelena',
  'daibau/454723.jpg': 'brvnara-bor', 'daibau/454725.jpg': 'brvnare-niz',
  'stock/pallet.jpg': 'grada-paleta',
  'stock/pile.jpg': 'grada-suvara', 'stock/rough.jpg': 'grada-okorak', 'stock/shelf.jpg': 'grada-regal', 'stock/yard.jpg': 'grada-stovariste',
  'firma/aframe-vece.webp': 'aframe-vece', 'firma/aframe-staklo.webp': 'aframe-staklo', 'firma/enterijer-prizemlje.webp': 'enterijer-prizemlje',
  'firma/enterijer-galerija-gradnja.webp': 'enterijer-galerija-gradnja', 'firma/brvnara-krov.webp': 'brvnara-krov',
  'firma/brvnara-konstrukcija.webp': 'brvnara-konstrukcija', 'firma/enterijer-dnevna.webp': 'enterijer-dnevna'
};
(async () => {
  for (const [src, name] of Object.entries(map)) {
    const s = sharp(path.join(root, 'img', src)).rotate();
    await s.clone().resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 80 }).toFile(path.join(root, 'img/w', name + '.webp'));
    await s.clone().resize({ width: 720, withoutEnlargement: true }).webp({ quality: 74 }).toFile(path.join(root, 'img/t', name + '.webp'));
  }
  console.log('ok', Object.keys(map).length);
})();
