module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('stranice', {
      id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true, allowNull: false },
      naslov: { type: Sequelize.STRING, allowNull: false },
      sablon: { type: Sequelize.STRING, allowNull: false, defaultValue: 'klasican' },
      createdAt: { type: Sequelize.DATE, allowNull: false },
      updatedAt: { type: Sequelize.DATE, allowNull: false }
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('stranice');
  }
};
