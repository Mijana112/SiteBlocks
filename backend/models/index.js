const baza = require('../config/baza');
const Korisnik = require('./korisnik');
const Stranica = require('./stranica');
const Blok = require('./blok');

// stranica je složena od blokova
Stranica.hasMany(Blok, { as: 'blokovi', foreignKey: 'stranicaId' });
Blok.belongsTo(Stranica, { as: 'stranica', foreignKey: 'stranicaId' });

module.exports = { baza, Korisnik, Stranica, Blok };
