const { Sequelize } = require('sequelize');
const podesavanja = require('./config.json').development;

// Veza sa MySQL bazom. Ista podešavanja koristi i sequelize-cli za migracije.
const baza = new Sequelize(podesavanja.database, podesavanja.username, podesavanja.password, {
  host: podesavanja.host,
  dialect: podesavanja.dialect,
  logging: false
});

module.exports = baza;
