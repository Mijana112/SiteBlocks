module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('blokovi', {
      id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
      tip: { type: Sequelize.STRING, allowNull: false },
      sadrzaj: { type: Sequelize.STRING, allowNull: false },
      redosled: { type: Sequelize.INTEGER, allowNull: false },
      // kada se obriše stranica, brišu se i njeni blokovi
      stranicaId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'stranice', key: 'id' },
        onDelete: 'CASCADE'
      },
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false }
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('blokovi');
  }
};
