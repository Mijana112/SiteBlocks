const { Stranica, Blok, Post, Korisnik } = require('../models');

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

module.exports = { sveStranice, jednaStranica };
