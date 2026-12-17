module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('postovi', {
      id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
      naslov: { type: Sequelize.STRING, allowNull: false },
      tekst: { type: Sequelize.TEXT, allowNull: false },
      // kada se obriše stranica, brišu se i postovi koji su na njoj
      stranicaId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'stranice', key: 'id' },
        onDelete: 'CASCADE'
      },
      autorId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'korisnici', key: 'id' }
      },
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false }
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('postovi');
  }
};
