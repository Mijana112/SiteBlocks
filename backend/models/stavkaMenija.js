const { DataTypes } = require('sequelize');
const baza = require('../config/baza');

const StavkaMenija = baza.define(
  'StavkaMenija',
  {
    naziv: { type: DataTypes.STRING, allowNull: false },
    // mesto stavke u meniju, počinje od 1
    redosled: { type: DataTypes.INTEGER, allowNull: false }
  },
  { tableName: 'stavke_menija' }
);

module.exports = StavkaMenija;
