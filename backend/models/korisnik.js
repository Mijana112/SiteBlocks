const { DataTypes } = require('sequelize');
const baza = require('../config/baza');

const Korisnik = baza.define(
  'Korisnik',
  {
    ime: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false, unique: true },
    lozinka: { type: DataTypes.STRING, allowNull: false },
    // admin, urednik ili korisnik
    uloga: { type: DataTypes.STRING, allowNull: false, defaultValue: 'korisnik' }
  },
  { tableName: 'korisnici' }
);

module.exports = Korisnik;
