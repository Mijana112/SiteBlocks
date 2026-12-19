const { Stranica, Blok } = require('../models');
const { jeTekst } = require('../utils/provere');

const TIPOVI = ['naslov', 'tekst', 'slika'];

// Uređivač šalje sve blokove stranice odjednom, onim redom kojim su složeni.
// Stari blokovi se brišu, a novi se upisuju sa rednim brojem.
async function sacuvajBlokove(req, res) {
  const stranica = await Stranica.findByPk(req.params.id);
  if (!stranica) {
    return res.status(404).json({ greska: 'Stranica ne postoji' });
  }

  const { blokovi } = req.body;

  if (!Array.isArray(blokovi)) {
    return res.status(400).json({ greska: 'Blokovi nisu poslati' });
  }

  for (const blok of blokovi) {
    if (!blok || !TIPOVI.includes(blok.tip)) {
      return res.status(400).json({ greska: 'Tip bloka mora biti naslov, tekst ili slika' });
    }

    if (!jeTekst(blok.sadrzaj, 5000)) {
      return res.status(400).json({ greska: 'Svaki blok mora imati sadržaj do 5000 znakova' });
    }
  }

  const novi = blokovi.map((blok, indeks) => ({
    tip: blok.tip,
    sadrzaj: blok.sadrzaj.trim(),
    redosled: indeks + 1,
    stranicaId: stranica.id
  }));

  await Blok.destroy({ where: { stranicaId: stranica.id } });
  const sacuvani = await Blok.bulkCreate(novi);

  res.json(sacuvani);
}

module.exports = { sacuvajBlokove };
