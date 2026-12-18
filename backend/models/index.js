const baza = require('../config/baza');
const Korisnik = require('./korisnik');
const Stranica = require('./stranica');
const Blok = require('./blok');
const Post = require('./post');
const StavkaMenija = require('./stavkaMenija');

// stranica je složena od blokova
Stranica.hasMany(Blok, { as: 'blokovi', foreignKey: 'stranicaId' });
Blok.belongsTo(Stranica, { as: 'stranica', foreignKey: 'stranicaId' });

// post se dodaje na jednu stranicu i ima jednog autora
Stranica.hasMany(Post, { as: 'postovi', foreignKey: 'stranicaId' });
Post.belongsTo(Stranica, { as: 'stranica', foreignKey: 'stranicaId' });
Korisnik.hasMany(Post, { as: 'postovi', foreignKey: 'autorId' });
Post.belongsTo(Korisnik, { as: 'autor', foreignKey: 'autorId' });

// stavka menija vodi na jednu stranicu
Stranica.hasMany(StavkaMenija, { as: 'stavkeMenija', foreignKey: 'stranicaId' });
StavkaMenija.belongsTo(Stranica, { as: 'stranica', foreignKey: 'stranicaId' });

module.exports = { baza, Korisnik, Stranica, Blok, Post, StavkaMenija };
