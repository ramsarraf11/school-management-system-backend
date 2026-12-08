'use strict';

module.exports = {
  up: async ({ context }) => {
    const { Role } = context.sequelize.models;
    if (!Role) {
      throw new Error('Role model is not defined. Ensure it is registered in Sequelize.');
    }

    await Role.bulkCreate([
      { RoleName: 'System Admin', Description: 'Manages the entire Ecosystem', CreatedAt: new Date(), UpdatedAt: new Date() },
      { RoleName: 'School Admin', Description: 'Manages the entire school system', CreatedAt: new Date(), UpdatedAt: new Date() },
      { RoleName: 'Teacher', Description: 'Manages classes and students', CreatedAt: new Date(), UpdatedAt: new Date() },
      { RoleName: 'Student', Description: 'Represents a student enrolled in the school', CreatedAt: new Date(), UpdatedAt: new Date() },
      { RoleName: 'Accounts', Description: 'Handles school finances and fees', CreatedAt: new Date(), UpdatedAt: new Date() },
      { RoleName: 'Transport', Description: 'Manages school transportation', CreatedAt: new Date(), UpdatedAt: new Date() },
      { RoleName: 'Librarian', Description: 'Manages the school library', CreatedAt: new Date(), UpdatedAt: new Date() },
      { RoleName: 'Employee', Description: 'They are school employees', CreatedAt: new Date(), UpdatedAt: new Date() },
      { RoleName: 'System Developer', Description: 'Responsible for system development and maintenance', CreatedAt: new Date(), UpdatedAt: new Date() },
    ]);
  },

  down: async ({ context }) => {
    const { Role } = context.sequelize.models;
    if (!Role) {
      throw new Error('Role model is not defined. Ensure it is registered in Sequelize.');
    }

    await Role.destroy({ where: {}, truncate: true });
  },
};