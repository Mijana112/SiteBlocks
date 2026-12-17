const { Stranica, Blok } = require('../models');

// Uz stranicu se šalju njeni blokovi, poređani kako su složeni.
const SA_SADRZAJEM = {
  include: [{ model: Blok, as: 'blokovi', attributes: ['id', 'tip', 'sadrzaj', 'redosled'] }],
  order: [[{ model: Blok, as: 'blokovi' }, 'redosled', 'ASC']]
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
