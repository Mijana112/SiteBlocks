// Pasus teksta može da bude duži od 255 znakova, pa kolona prelazi sa tipa STRING na TEXT.
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.changeColumn('blokovi', 'sadrzaj', {
      type: Sequelize.TEXT,
      allowNull: false
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.changeColumn('blokovi', 'sadrzaj', {
      type: Sequelize.STRING,
      allowNull: false
    });
  }
};
