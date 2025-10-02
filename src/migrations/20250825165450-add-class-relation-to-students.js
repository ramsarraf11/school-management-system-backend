'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    // Add classId column
    await queryInterface.addColumn('students', 'classId', {
      type: Sequelize.INTEGER,
      references: {
        model: 'classes', // table name, not model name
        key: 'id',
      },
      onUpdate: 'CASCADE',
      onDelete: 'SET NULL',
    });

    // Add classFee column
    await queryInterface.addColumn('students', 'classFee', {
      type: Sequelize.FLOAT,
      allowNull: true,
    });
  },

  async down (queryInterface, Sequelize) {
    // Rollback
    await queryInterface.removeColumn('students', 'classId');
    await queryInterface.removeColumn('students', 'classFee');
  }
};
