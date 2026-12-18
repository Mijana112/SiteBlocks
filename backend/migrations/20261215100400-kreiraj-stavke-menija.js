module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('stavke_menija', {
      id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
      naziv: { type: Sequelize.STRING, allowNull: false },
      redosled: { type: Sequelize.INTEGER, allowNull: false },
      // kada se obriše stranica, brišu se i stavke menija koje vode na nju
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
    await queryInterface.dropTable('stavke_menija');
  }
};
