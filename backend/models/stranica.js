const { DataTypes } = require('sequelize');
const baza = require('../config/baza');

const Stranica = baza.define(
  'Stranica',
  {
    naslov: { type: DataTypes.STRING, allowNull: false },
    // naziv šablona po kome se stranica prikazuje: klasican ili magazin
    sablon: { type: DataTypes.STRING, allowNull: false, defaultValue: 'klasican' }
  },
  { tableName: 'stranice' }
);

module.exports = Stranica;
