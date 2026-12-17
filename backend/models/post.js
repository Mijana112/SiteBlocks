const { DataTypes } = require('sequelize');
const baza = require('../config/baza');

const Post = baza.define(
  'Post',
  {
    naslov: { type: DataTypes.STRING, allowNull: false },
    tekst: { type: DataTypes.TEXT, allowNull: false }
  },
  { tableName: 'postovi' }
);

module.exports = Post;
