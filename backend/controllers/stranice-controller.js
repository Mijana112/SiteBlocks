const { Stranica, Blok, Post, Korisnik } = require('../models');
const { jeTekst } = require('../utils/provere');

const SABLONI = ['klasican', 'magazin'];

// Uz stranicu se šalju njeni blokovi, poređani kako su složeni, i postovi, od najnovijeg.
const SA_SADRZAJEM = {
  include: [
    { model: Blok, as: 'blokovi', attributes: ['id', 'tip', 'sadrzaj', 'redosled'] },
    {
      model: Post,
      as: 'postovi',
      attributes: ['id', 'naslov', 'tekst', 'createdAt'],
      include: [{ model: Korisnik, as: 'autor', attributes: ['id', 'ime'] }]
    }
  ],
  order: [
    [{ model: Blok, as: 'blokovi' }, 'redosled', 'ASC'],
    [{ model: Post, as: 'postovi' }, 'id', 'DESC']
  ]
};

// Vraća poruku o grešci, ili null ako su podaci stranice ispravni.
function proveriStranicu(naslov, sablon) {
  if (!jeTekst(naslov, 255)) {
    return 'Naslov je obavezan i može imati najviše 255 znakova';
  }

  if (!SABLONI.includes(sablon)) {
    return 'Šablon mora biti klasican ili magazin';
  }

  return null;
}

async function sveStranice(req, res) {
  const stranice = await Stranica.findAll({ order: [['id', 'ASC']] });
  res.json(stranice);
}

async function jednaStranica(req, res) {
  const stranica = await Stranica.findByPk(req.params.id, SA_SADRZAJEM);
  if (!stranica) {
    return res.status(404).json({ greska: 'Stranica ne postoji' });
  }

  res.json(stranica);
}

async function dodajStranicu(req, res) {
  const { naslov, sablon } = req.body;

  const greska = proveriStranicu(naslov, sablon);
  if (greska) {
    return res.status(400).json({ greska });
  }

  const stranica = await Stranica.create({ naslov: naslov.trim(), sablon });
  res.status(201).json(stranica);
}

async function izmeniStranicu(req, res) {
  const stranica = await Stranica.findByPk(req.params.id);
  if (!stranica) {
    return res.status(404).json({ greska: 'Stranica ne postoji' });
  }

  const { naslov, sablon } = req.body;

  const greska = proveriStranicu(naslov, sablon);
  if (greska) {
    return res.status(400).json({ greska });
  }

  stranica.naslov = naslov.trim();
  stranica.sablon = sablon;
  await stranica.save();

  res.json(stranica);
}

async function obrisiStranicu(req, res) {
  const stranica = await Stranica.findByPk(req.params.id);
  if (!stranica) {
    return res.status(404).json({ greska: 'Stranica ne postoji' });
  }

  // baza zajedno sa stranicom briše njene blokove, postove i stavke menija
  await stranica.destroy();
  res.json({ poruka: 'Stranica je obrisana' });
}

module.exports = {
  sveStranice,
  jednaStranica,
  dodajStranicu,
  izmeniStranicu,
  obrisiStranicu
};
