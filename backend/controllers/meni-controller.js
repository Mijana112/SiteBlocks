const { StavkaMenija, Stranica } = require('../models');
const { jeTekst } = require('../utils/provere');

// Meni vide svi posetioci. Stavke stižu onim redom kojim se prikazuju.
async function ceoMeni(req, res) {
  const stavke = await StavkaMenija.findAll({
    attributes: ['id', 'naziv', 'redosled', 'stranicaId'],
    include: [{ model: Stranica, as: 'stranica', attributes: ['id', 'naslov', 'pocetna'] }],
    order: [['redosled', 'ASC']]
  });

  res.json(stavke);
}

async function dodajStavku(req, res) {
  const { naziv, stranicaId } = req.body;

  if (!jeTekst(naziv, 255)) {
    return res.status(400).json({ greska: 'Naziv je obavezan i može imati najviše 255 znakova' });
  }

  if (!Number.isInteger(Number(stranicaId))) {
    return res.status(400).json({ greska: 'Stranica nije izabrana' });
  }

  const stranica = await Stranica.findByPk(Number(stranicaId));
  if (!stranica) {
    return res.status(404).json({ greska: 'Izabrana stranica ne postoji' });
  }

  // nova stavka ide na kraj menija
  const poslednja = await StavkaMenija.max('redosled');

  const stavka = await StavkaMenija.create({
    naziv: naziv.trim(),
    redosled: (poslednja || 0) + 1,
    stranicaId: stranica.id
  });

  res.status(201).json(stavka);
}

async function obrisiStavku(req, res) {
  const stavka = await StavkaMenija.findByPk(req.params.id);
  if (!stavka) {
    return res.status(404).json({ greska: 'Stavka menija ne postoji' });
  }

  await stavka.destroy();
  res.json({ poruka: 'Stavka je uklonjena iz menija' });
}

module.exports = { ceoMeni, dodajStavku, obrisiStavku };
