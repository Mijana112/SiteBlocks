const { DataTypes } = require('sequelize');
const baza = require('../config/baza');

const Blok = baza.define(
  'Blok',
  {
    // naslov, tekst ili slika
    tip: { type: DataTypes.STRING, allowNull: false },
    // tekst naslova ili pasusa, a kod slike njena adresa
    sadrzaj: { type: DataTypes.STRING, allowNull: false },
    // mesto bloka na stranici, počinje od 1
    redosled: { type: DataTypes.INTEGER, allowNull: false }
  },
  { tableName: 'blokovi' }
);

module.exports = Blok;
