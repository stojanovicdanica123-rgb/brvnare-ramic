# Brvnare Ramić (SZR Građa Ramić) — katalog sajt (demo)

Statički sajt (HTML/CSS/JS), SR + DE. Stil: topli porodični (laneno krem, med, Fraunces + Figtree).

## Pokretanje
```
node serve.js 5222
```

## Struktura
- `index.html` — početna: hero foto-album (prave fotke firme), priča „od drveta do doma“, katalog sa cenama, paketi, porodica, građa, proces, reference, česta pitanja
- `katalog.html`, `model.html?id=a24|a36|a48|a64|a82`, `grada.html`, `reference.html`, `o-nama.html`, `kontakt.html`
- `js/data.js` — SVI podaci: kontakt (RM), CENE (MODELS[].price), paketi, priča, FAQ, građa, reference
- `js/app.js` — jezik, render, forme (Viber / WhatsApp / e-mail + kopiraj poruku), lightbox
- `partials/` — header/footer; posle izmene: `node tools/sync-partials.js`
- `tools/resize.js` — pravi `img/w` i `img/t` webp iz `img/daibau`, `img/firma`, `img/stock`

## Za zamenu pre objave
- Telefon, e-mail, radno vreme, PIB i matični broj u `js/data.js` (objekat `RM`; PIB/MB se prikazuju u futeru tek kad se upišu)
- Cene i mere modela su okvirne (izmišljene) — potvrditi sa firmom
- `noindex` meta u svim stranicama — ukloniti kad sajt postane zvaničan
- Fotografije kuća i enterijera su prave (firma); fotke drvne građe su sa Unsplash-a (besplatna licenca)
- Nove fotke firme su male rezolucije (650–1400 px) — veće verzije bi dodatno popravile oštrinu
