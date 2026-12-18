module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('stranice', 'pocetna', {
      type: Sequelize.BOOLEAN,
      allowNull: false,
      defaultValue: false
    });
  },

  async down(queryInterface) {
    await queryInterface.removeColumn('stranice', 'pocetna');
  }
};
