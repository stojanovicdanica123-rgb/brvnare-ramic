/* =========================================================================
   BRVNARE RAMIĆ (SZR Građa Ramić) — podaci kataloga (SR / DE)
   Modeli, cene, drvna građa, reference i česta pitanja. Sve izmene sadržaja rade se ovde.
   ========================================================================= */

/* Kontakt podaci — PLACEHOLDERI dok firma ne pošalje prave (vidi README) */
window.RM = {
  brand: 'Brvnare Ramić',
  legal: 'SZR Građa Ramić',
  phone: '+381 60 000 0000',           // placeholder
  phoneHref: '+381600000000',          // placeholder
  viber: '381600000000',               // placeholder (bez +)
  whatsapp: '381600000000',            // placeholder (bez +)
  email: 'info@brvnareramic.rs',       // placeholder
  instagram: 'brvnare.ramic',
  daibau: 'https://www.daibau.rs/izvodjac/grada_ramic',
  pib: '',                             // upisati PIB — prikazuje se u futeru tek kad se popuni
  mb: '',                              // upisati matični broj
  address: { sr: 'Tutin, Srbija', de: 'Tutin, Serbien' },
  hours: { sr: 'Pon–Sub, 7–17 h', de: 'Mo–Sa, 7–17 Uhr' }  // placeholder
};

/* Paketi izgradnje (isti za sve modele). Cene po modelu su u MODELS[].price istim redom. */
window.PACKS = [
  {
    id: 'roh',
    name: { sr: 'Roh-bau', de: 'Rohbau' },
    short: { sr: 'Konstrukcija i krov', de: 'Konstruktion und Dach' },
    items: {
      sr: ['Drvena A-konstrukcija (rogovi, grede, spojevi)', 'Zabatni zidovi od blokhaus obloge', 'Krovni lim — imitacija crepa', 'Opšivke i oluci', 'Montaža na pripremljenoj ploči'],
      de: ['Holz-A-Konstruktion (Sparren, Balken, Verbindungen)', 'Giebelwände aus Blockhausprofil', 'Dachblech in Ziegeloptik', 'Verblechungen und Dachrinnen', 'Montage auf vorbereiteter Bodenplatte']
    }
  },
  {
    id: 'faza3',
    name: { sr: 'Treća faza', de: 'Dritte Phase' },
    short: { sr: 'Zatvoren objekat', de: 'Geschlossenes Gebäude' },
    items: {
      sr: ['Sve iz Roh-bau paketa', 'Termoizolacija kamenom vunom', 'Parna brana i lamperija iznutra', 'Spoljna stolarija (drvo ili ALU)', 'Galerija i stepenice'],
      de: ['Alles aus dem Rohbau-Paket', 'Wärmedämmung mit Steinwolle', 'Dampfsperre und Innenverkleidung', 'Außenfenster und -türen (Holz oder Alu)', 'Galerie und Treppe']
    }
  },
  {
    id: 'kljuc',
    name: { sr: 'Ključ u ruke', de: 'Schlüsselfertig' },
    short: { sr: 'Spremno za useljenje', de: 'Bezugsfertig' },
    items: {
      sr: ['Sve iz Treće faze', 'Elektro i vodoinstalacije', 'Podovi, kupatilo, unutrašnja vrata', 'Zaštita drveta lazurom', 'Terasa / trem po izboru'],
      de: ['Alles aus der dritten Phase', 'Elektro- und Sanitärinstallation', 'Böden, Bad, Innentüren', 'Holzschutz mit Lasur', 'Terrasse / Vordach nach Wahl']
    }
  }
];

/* Šta NIJE u ceni — prikazuje se uz svaku cenu */
window.PRICE_NOTE = {
  sr: 'Okvirne cene, bez temelja, prevoza van Raškog okruga i priključaka. Tačnu cenu dobijate u ponudi.',
  de: 'Richtpreise, ohne Fundament, Transport außerhalb des Bezirks Raška und Anschlüsse. Den genauen Preis erhalten Sie im Angebot.'
};

/* A-frame modeli — mere i cene su OKVIRNE (placeholder dok firma ne potvrdi).
   price: [Roh-bau, Treća faza, Ključ u ruke] u evrima. Galerije: samo prave fotke firme, bez ponavljanja. */
window.MODELS = [
  {
    id: 'a24', code: 'A-24', name: 'Ninaja',
    tagline: { sr: 'Kompaktna kućica za vikend i turistička naselja', de: 'Kompaktes Häuschen für Wochenende und Feriensiedlungen' },
    area: 24, ground: 18, loft: 6, w: 5.0, l: 6.0, h: 5.4, porch: 0,
    rooms: 1, baths: 1, guests: '2–3', price: [9900, 15900, 21900],
    use: { sr: 'Vikend, turizam', de: 'Wochenende, Tourismus' },
    img: 'aframe-par', gallery: ['aframe-par'],
    text: {
      sr: 'Najmanji model u katalogu. Prizemlje sa dnevnim boravkom, čajnom kuhinjom i kupatilom, a ispod slemena galerija za spavanje. Zbog male širine idealna je za nizove kućica u turističkim naseljima — više objekata staje na jednu parcelu.',
      de: 'Das kleinste Modell im Katalog. Im Erdgeschoss Wohnraum, Teeküche und Bad, unter dem First eine Schlafgalerie. Dank der geringen Breite ideal für Häuserreihen in Feriensiedlungen — mehrere Objekte passen auf ein Grundstück.'
    }
  },
  {
    id: 'a36', code: 'A-36', name: 'Žilindar', badge: { sr: 'Najtraženiji', de: 'Am gefragtesten' },
    tagline: { sr: 'Stakleni zabat, galerija i LED rasveta strehe', de: 'Glasgiebel, Galerie und LED-Traufbeleuchtung' },
    area: 36, ground: 26, loft: 10, w: 6.0, l: 7.0, h: 6.2, porch: 0,
    rooms: 1, baths: 1, guests: '2–4', price: [13900, 21500, 29900],
    use: { sr: 'Vikend, apartman', de: 'Wochenende, Ferienwohnung' },
    img: 'aframe-noc', gallery: ['aframe-noc', 'enterijer-dnevna'],
    text: {
      sr: 'Prednji zabat je skoro ceo od stakla, pa se boravak otvara ka pogledu, a strehu prati LED rasveta. Galerija nad boravkom služi kao spavaća soba, do nje se penje drvenim stepenicama.',
      de: 'Der vordere Giebel ist fast ganz verglast, der Wohnraum öffnet sich zur Aussicht, die Traufe begleitet eine LED-Beleuchtung. Die Galerie über dem Wohnraum dient als Schlafzimmer, erreichbar über eine Holztreppe.'
    }
  },
  {
    id: 'a48', code: 'A-48', name: 'Golija',
    tagline: { sr: 'A-frame sa tremom od brvana na kamenom zidu', de: 'A-Frame mit Rundholz-Veranda auf Natursteinmauer' },
    area: 48, ground: 34, loft: 14, w: 7.0, l: 7.5, h: 7.0, porch: 2.0,
    rooms: 2, baths: 1, guests: '4', price: [17900, 27900, 38500],
    use: { sr: 'Vikend, porodica', de: 'Wochenende, Familie' },
    img: 'aframe-vece', gallery: ['aframe-vece'],
    text: {
      sr: 'Ispred ulaza je trem sa ogradom od pravih brvana, podignut na zidu od lomljenog kamena — mesto za večernju kafu dok se pali svetlo u kući. U prizemlju su boravak, kuhinja, kupatilo i jedna soba, a na galeriji druga spavaća soba.',
      de: 'Vor dem Eingang eine Veranda mit Geländer aus echtem Rundholz auf einer Bruchsteinmauer — der Platz für den Abendkaffee, wenn im Haus das Licht angeht. Im Erdgeschoss Wohnraum, Küche, Bad und ein Zimmer, auf der Galerie ein zweites Schlafzimmer.'
    }
  },
  {
    id: 'a64', code: 'A-64', name: 'Hajla',
    tagline: { sr: 'Za planinu i zimu — debela izolacija, veliki trem', de: 'Für Berg und Winter — starke Dämmung, große Veranda' },
    area: 64, ground: 44, loft: 20, w: 8.0, l: 8.5, h: 7.6, porch: 2.4,
    rooms: 3, baths: 1, guests: '4–6', price: [23500, 36900, 49900],
    use: { sr: 'Planina, cela godina', de: 'Berge, ganzjährig' },
    img: 'aframe-sneg', gallery: ['aframe-sneg', 'aframe-trem', 'aframe-noc-trem'],
    text: {
      sr: 'Planinska verzija sa strmim krovom koji lako odbacuje sneg i pojačanom izolacijom za boravak tokom cele godine. Ulaz je zaštićen dubokim tremom na kamenom postolju. Fotografije prikazuju isti objekat leti, zimi i tokom završnih radova.',
      de: 'Bergversion mit steilem Dach, von dem Schnee leicht abrutscht, und verstärkter Dämmung für ganzjähriges Wohnen. Der Eingang ist durch eine tiefe Veranda auf Natursteinsockel geschützt. Die Fotos zeigen dasselbe Objekt im Sommer, im Winter und beim Ausbau.'
    }
  },
  {
    id: 'a82', code: 'A-82', name: 'Pešter', badge: { sr: 'Za stanovanje', de: 'Zum Wohnen' },
    tagline: { sr: 'Najveći model — stakleni zid, galerija, porodična kuća', de: 'Das größte Modell — Glaswand, Galerie, Familienhaus' },
    area: 82, ground: 56, loft: 26, w: 8.0, l: 10.5, h: 7.8, porch: 0,
    rooms: 3, baths: 2, guests: '6', price: [29900, 46500, 62900],
    use: { sr: 'Stalno stanovanje', de: 'Dauerhaftes Wohnen' },
    img: 'aframe-staklo', gallery: ['aframe-staklo', 'enterijer-prizemlje', 'enterijer-galerija-gradnja'],
    text: {
      sr: 'Produženi A-frame sa velikim staklenim zidom u prizemlju, dva kupatila i tri spavaće sobe. Galerija sa vidljivim drvenim rešetkama nosi spavaći deo, a prizemlje je jedan veliki prostor pun svetla. Na fotografijama je objekat pre nameštanja.',
      de: 'Verlängerter A-Frame mit großer Glaswand im Erdgeschoss, zwei Bädern und drei Schlafzimmern. Die Galerie mit sichtbarem Holzfachwerk trägt den Schlafbereich, das Erdgeschoss ist ein großer, heller Raum. Die Fotos zeigen das Objekt vor der Einrichtung.'
    }
  }
];

/* Zajednički tehnički opis modela */
window.TECH = [
  [{ sr: 'Konstrukcija', de: 'Konstruktion' }, { sr: 'Rogovi od četinara (jela/smrča), sušeni', de: 'Sparren aus Nadelholz (Tanne/Fichte), getrocknet' }],
  [{ sr: 'Zabatni zidovi', de: 'Giebelwände' }, { sr: 'Blokhaus obloga 28 mm + izolacija + lamperija', de: 'Blockhausprofil 28 mm + Dämmung + Profilholz' }],
  [{ sr: 'Izolacija', de: 'Dämmung' }, { sr: 'Kamena vuna 15–20 cm', de: 'Steinwolle 15–20 cm' }],
  [{ sr: 'Krov', de: 'Dach' }, { sr: 'Čelični lim, imitacija crepa (crni / braon)', de: 'Stahlblech in Ziegeloptik (schwarz / braun)' }],
  [{ sr: 'Stolarija', de: 'Fenster & Türen' }, { sr: 'Drvo ili ALU, termo staklo', de: 'Holz oder Alu, Isolierglas' }],
  [{ sr: 'Rok izrade', de: 'Fertigungszeit' }, { sr: 'okvirno 30–60 dana', de: 'ca. 30–60 Tage' }],
  [{ sr: 'Montaža na placu', de: 'Montage vor Ort' }, { sr: 'okvirno 5–15 dana', de: 'ca. 5–15 Tage' }]
];

/* Priča "od drveta do doma" (početna) */
window.STORY = [
  { img: 'brvnara-konstrukcija', n: '01',
    t: { sr: 'Sve počinje drvetom', de: 'Alles beginnt mit Holz' },
    p: { sr: 'Građu režemo i sušimo sami, u našoj pilani u Tutinu. Zato znamo svaku gredu koja ulazi u vaš dom.', de: 'Das Holz sägen und trocknen wir selbst, in unserem Sägewerk in Tutin. Deshalb kennen wir jeden Balken, der in Ihr Zuhause kommt.' } },
  { img: 'brvnara-krov', n: '02',
    t: { sr: 'Gradimo ga sami', de: 'Wir bauen es selbst' },
    p: { sr: 'Na krovu nisu podizvođači — to smo mi. Ista ekipa koja reže drvo, montira kuću na vašem placu.', de: 'Auf dem Dach stehen keine Subunternehmer — das sind wir. Dasselbe Team, das das Holz sägt, montiert das Haus auf Ihrem Grundstück.' } },
  { img: 'enterijer-prizemlje', n: '03',
    t: { sr: 'Prostor pun svetla', de: 'Ein Raum voller Licht' },
    p: { sr: 'Veliki stakleni zidovi, visoki plafoni pod slemenom i miris borovine koji ostaje godinama.', de: 'Große Glaswände, hohe Decken unter dem First und ein Duft nach Kiefer, der jahrelang bleibt.' } },
  { img: 'enterijer-dnevna', n: '04',
    t: { sr: 'I onda — dom', de: 'Und dann — ein Zuhause' },
    p: { sr: 'Upalite svetlo, sednite na kauč, čujte kako drvo diše. Ovde počinje vaša porodična priča.', de: 'Licht an, aufs Sofa, hören, wie das Holz atmet. Hier beginnt Ihre Familiengeschichte.' } }
];

/* Česta pitanja */
window.FAQ = [
  { q: { sr: 'Koliko košta A-frame kuća?', de: 'Was kostet ein A-Frame-Haus?' },
    a: { sr: 'Okvirno od 9.900 € (A-24, Roh-bau) do 62.900 € (A-82, ključ u ruke). Cena zavisi od modela, paketa, stolarije i lokacije placa. Tačnu cenu dobijate u pisanoj ponudi, bez skrivenih stavki.', de: 'Richtwerte von 9.900 € (A-24, Rohbau) bis 62.900 € (A-82, schlüsselfertig). Der Preis hängt von Modell, Paket, Fenstern und Standort ab. Den genauen Preis erhalten Sie in einem schriftlichen Angebot ohne versteckte Posten.' } },
  { q: { sr: 'Šta nije uključeno u cenu?', de: 'Was ist nicht im Preis enthalten?' },
    a: { sr: 'Temelj (armirano-betonska ploča), prevoz van Raškog okruga i priključci na struju, vodu i kanalizaciju. Sve to može biti deo ponude ako želite.', de: 'Fundament (Stahlbetonplatte), Transport außerhalb des Bezirks Raška sowie Strom-, Wasser- und Kanalanschluss. Auf Wunsch kann alles Teil des Angebots sein.' } },
  { q: { sr: 'Ko radi temelj?', de: 'Wer macht das Fundament?' },
    a: { sr: 'Dobijate crtež temelja sa merama. Možete ga uraditi sa svojim majstorom ili ga organizujemo mi — dogovaramo u ponudi.', de: 'Sie erhalten eine Fundamentzeichnung mit Maßen. Sie können es mit Ihrem eigenen Bauunternehmer machen oder wir organisieren es — wird im Angebot vereinbart.' } },
  { q: { sr: 'Da li mi treba građevinska dozvola?', de: 'Brauche ich eine Baugenehmigung?' },
    a: { sr: 'Zavisi od opštine, površine i namene objekta. Dajemo crteže i tehnički opis potrebne za prijavu, a za samu dozvolu se obraća opštini u kojoj je plac.', de: 'Das hängt von Gemeinde, Fläche und Nutzung ab. Wir liefern Zeichnungen und technische Beschreibung für den Antrag; die Genehmigung selbst erteilt die Gemeinde, in der das Grundstück liegt.' } },
  { q: { sr: 'Koliko traje izgradnja?', de: 'Wie lange dauert der Bau?' },
    a: { sr: 'Izrada elemenata u radionici traje okvirno 30–60 dana, a montaža na placu 5–15 dana, zavisno od modela i paketa.', de: 'Die Fertigung in der Werkstatt dauert ca. 30–60 Tage, die Montage vor Ort 5–15 Tage, je nach Modell und Paket.' } },
  { q: { sr: 'Gradite li u inostranstvu?', de: 'Bauen Sie auch im Ausland?' },
    a: { sr: 'Da. Kuću dovozimo kamionom i montira je naša ekipa — u Srbiji i u inostranstvu. Trošak prevoza navodimo posebno u ponudi.', de: 'Ja. Wir liefern das Haus per Lkw, montiert wird es von unserem Team — in Serbien und im Ausland. Die Transportkosten stehen separat im Angebot.' } },
  { q: { sr: 'Mogu li da promenim model?', de: 'Kann ich ein Modell ändern?' },
    a: { sr: 'Naravno. Dužinu, raspored prostorija, stolariju, boju krova i trem prilagođavamo vašem placu i porodici. Gradimo i klasične brvnare po vašoj skici.', de: 'Natürlich. Länge, Raumaufteilung, Fenster, Dachfarbe und Veranda passen wir Ihrem Grundstück und Ihrer Familie an. Wir bauen auch klassische Blockhäuser nach Ihrer Skizze.' } }
];

/* Drvna građa */
window.LUMBER_CATS = [
  { id: 'sve', sr: 'Sve', de: 'Alle' },
  { id: 'rezana', sr: 'Rezana građa', de: 'Schnittholz' },
  { id: 'krov', sr: 'Za krov', de: 'Fürs Dach' },
  { id: 'ploce', sr: 'Ploče', de: 'Platten' },
  { id: 'obloge', sr: 'Obloge i brvna', de: 'Verkleidung & Rundholz' }
];

window.LUMBER = [
  {
    id: 'grede', cat: 'rezana', img: 'grada-stovariste', unit: 'm³',
    name: { sr: 'Grede', de: 'Balken' },
    text: { sr: 'Rezane grede od jele i smrče za krovne konstrukcije, nadstrešnice i drvene objekte. Režemo i po meri.', de: 'Gesägte Balken aus Tanne und Fichte für Dachkonstruktionen, Carports und Holzbauten. Zuschnitt auch nach Maß.' },
    dims: ['8×8', '10×10', '10×12', '12×12', '12×14', '14×14', '16×16', '10×20'],
    len: { sr: 'Dužine 3–6 m', de: 'Längen 3–6 m' }
  },
  {
    id: 'daske', cat: 'rezana', img: 'grada-suvara', unit: 'm³',
    name: { sr: 'Daske i talpe', de: 'Bretter und Bohlen' },
    text: { sr: 'Okrajčene i neokrajčene daske za oplatu, podove, ograde i stolariju. Talpe za terase i stepenice.', de: 'Besäumte und unbesäumte Bretter für Schalung, Böden, Zäune und Tischlerei. Bohlen für Terrassen und Treppen.' },
    dims: ['24 mm', '25 mm', '38 mm', '48 mm', '50 mm', '80 mm'],
    len: { sr: 'Dužine 3, 4 i 6 m', de: 'Längen 3, 4 und 6 m' }
  },
  {
    id: 'letve', cat: 'rezana', img: 'grada-regal', unit: 'kom',
    name: { sr: 'Letve i kutne letve', de: 'Latten und Eckleisten' },
    text: { sr: 'Krovne letve, kontraletve i kutne letve za završnu obradu uglova i spojeva obloge.', de: 'Dachlatten, Konterlatten und Eckleisten für den Abschluss von Ecken und Verkleidungsstößen.' },
    dims: ['3×5', '4×5', '4×6', '5×8', '4×4 kutna'],
    len: { sr: 'Dužine 4 m', de: 'Längen 4 m' }
  },
  {
    id: 'oplata', cat: 'krov', img: 'grada-paleta', unit: 'm²',
    name: { sr: 'Oplata za krov', de: 'Dachschalung' },
    text: { sr: 'Daske za podašćavanje krova ispod lima, šindre ili crepa. Moguća isporuka sa kontraletvama za ceo krov.', de: 'Bretter für die Dachschalung unter Blech, Schindeln oder Ziegeln. Lieferung mit Konterlatten für das ganze Dach möglich.' },
    dims: ['20 mm', '24 mm', 'pero-žleb 19 mm'],
    len: { sr: 'Dužine 4 m', de: 'Längen 4 m' }
  },
  {
    id: 'drvene-ploce', cat: 'ploce', img: 'grada-okorak', unit: 'kom',
    name: { sr: 'Drvene ploče', de: 'Holzplatten' },
    text: { sr: 'Masivne i lepljene drvene ploče za stolove, police, radne ploče i stepenike.', de: 'Massive und verleimte Holzplatten für Tische, Regale, Arbeitsplatten und Treppenstufen.' },
    dims: ['18 mm', '27 mm', '40 mm'],
    len: { sr: 'Format po dogovoru', de: 'Format nach Absprache' }
  },
  {
    id: 'iverica', cat: 'ploce', img: 'enterijer-galerija-gradnja', unit: 'kom',
    name: { sr: 'Ploče od iverice i OSB', de: 'Span- und OSB-Platten' },
    text: { sr: 'Iverica i OSB ploče za podove, zidove montažnih objekata i podlogu krova.', de: 'Span- und OSB-Platten für Böden, Wände von Fertigbauten und als Dachunterlage.' },
    dims: ['12 mm', '15 mm', '18 mm', '22 mm'],
    len: { sr: '250 × 125 cm', de: '250 × 125 cm' }
  },
  {
    id: 'blokhaus', cat: 'obloge', img: 'aframe-staklo', unit: 'm²',
    name: { sr: 'Blokhaus obloga', de: 'Blockhausprofil' },
    text: { sr: 'Profil koji imitira brvno — isti kojim oblažemo naše A-frame kuće. Za fasade, vikendice i enterijer.', de: 'Profil in Rundholzoptik — dasselbe, mit dem wir unsere A-Frame-Häuser verkleiden. Für Fassaden, Ferienhäuser und Innenräume.' },
    dims: ['19 mm', '28 mm', '34 mm'],
    len: { sr: 'Dužine 4 m', de: 'Längen 4 m' }
  },
  {
    id: 'brvna', cat: 'obloge', img: 'brvnara-konstrukcija', unit: 'm³',
    name: { sr: 'Brvna za brvnare', de: 'Rundholz für Blockhäuser' },
    text: { sr: 'Profilisana brvna za masivne brvnare, sa urezima za ugaone spojeve. Isporuka kao komplet za ceo objekat.', de: 'Profiliertes Rundholz für massive Blockhäuser, mit Ausklinkungen für Eckverbindungen. Lieferung als Bausatz fürs ganze Objekt.' },
    dims: ['Ø 14 cm', 'Ø 16 cm', 'Ø 18 cm', 'Ø 20 cm'],
    len: { sr: 'Po projektu', de: 'Nach Projekt' }
  }
];

/* Reference — prave fotografije firme */
window.REFS = [
  { img: 'aframe-vece', type: 'aframe', cap: { sr: 'A-frame sa tremom od brvana, veče', de: 'A-Frame mit Rundholz-Veranda am Abend' } },
  { img: 'enterijer-dnevna', type: 'enterijer', cap: { sr: 'Dnevna soba pod galerijom', de: 'Wohnzimmer unter der Galerie' } },
  { img: 'aframe-noc', type: 'aframe', cap: { sr: 'Stakleni zabat i LED streha', de: 'Glasgiebel und LED-Traufe' } },
  { img: 'brvnara-krov', type: 'brvnara', cap: { sr: 'Naša ekipa na krovu brvnare', de: 'Unser Team auf dem Blockhausdach' } },
  { img: 'aframe-staklo', type: 'aframe', cap: { sr: 'A-frame sa staklenim zidom', de: 'A-Frame mit Glaswand' } },
  { img: 'enterijer-prizemlje', type: 'enterijer', cap: { sr: 'Prizemlje pre nameštanja', de: 'Erdgeschoss vor der Einrichtung' } },
  { img: 'aframe-sneg', type: 'aframe', cap: { sr: 'A-frame na planini, prvi sneg', de: 'A-Frame in den Bergen, erster Schnee' } },
  { img: 'brvnara-konstrukcija', type: 'brvnara', cap: { sr: 'Brvnara sa potkrovljem u izgradnji', de: 'Blockhaus mit Dachgeschoss im Bau' } },
  { img: 'aframe-par', type: 'aframe', cap: { sr: 'Dve A-frame kuće za izdavanje', de: 'Zwei A-Frame-Häuser zur Vermietung' } },
  { img: 'enterijer-galerija-gradnja', type: 'enterijer', cap: { sr: 'Galerija sa drvenim rešetkama', de: 'Galerie mit Holzfachwerk' } },
  { img: 'brvnara-bor', type: 'brvnara', cap: { sr: 'Brvnara sa galerijom, u borovima', de: 'Blockhaus mit Galerie, unter Kiefern' } },
  { img: 'aframe-trem', type: 'aframe', cap: { sr: 'A-frame sa tremom od polubrvana', de: 'A-Frame mit Veranda aus Halbrundholz' } },
  { img: 'brvnare-niz', type: 'brvnara', cap: { sr: 'Niz brvnara na kamenom temelju', de: 'Blockhausreihe auf Natursteinfundament' } },
  { img: 'aframe-noc-trem', type: 'enterijer', cap: { sr: 'Završni radovi, pogled kroz trem', de: 'Ausbau, Blick durch die Veranda' } },
  { img: 'brvnara-trem', type: 'brvnara', cap: { sr: 'Prizemna brvnara sa tremom', de: 'Ebenerdiges Blockhaus mit Veranda' } },
  { img: 'brvnara-zelena', type: 'brvnara', cap: { sr: 'Brvnara sa zelenim krovom', de: 'Blockhaus mit grünem Dach' } }
];

/* Fotografije koje nisu firme (Unsplash) — koriste se samo kod drvne građe */
window.STOCK = ['grada-paleta', 'grada-suvara', 'grada-okorak', 'grada-regal', 'grada-stovariste'];
