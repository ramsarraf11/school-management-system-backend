'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    // Example: change FK types from STRING → INTEGER
    // await queryInterface.sequelize.query(`
    //   ALTER TABLE "employees"
    //   ALTER COLUMN "roleId" TYPE INTEGER USING "roleId"::integer;
    // `);

    // await queryInterface.sequelize.query(`
    //   ALTER TABLE "employees"
    //   ALTER COLUMN "departmentId" TYPE INTEGER USING "departmentId"::integer;
    // `);

    // await queryInterface.sequelize.query(`
    //   ALTER TABLE "employees"
    //   ALTER COLUMN "designationId" TYPE INTEGER USING "designationId"::integer;
    // `);

    // Make employeeNumber unique
    await queryInterface.changeColumn('employees', 'employeeNumber', {
      type: Sequelize.STRING,
      allowNull: false,
      unique: true,
    });

    // Rename is_active → isActive
    await queryInterface.renameColumn('employees', 'is_active', 'isActive');

    //  Add status ENUM column
    await queryInterface.addColumn('employees', 'status', {
      type: Sequelize.ENUM('Active', 'On Leave', 'Resigned', 'Retired'),
      allowNull: false,
      defaultValue: 'Active',
    });

    // 5️⃣ Remove old payroll-related columns
    const oldPayrollColumns = [
      'ItDeclarationPerYear',
      'netAmount',
      'allowanceDA',
      'allowanceHRA',
      'deductionPTax',
    ];

    for (const col of oldPayrollColumns) {
      const exists = await queryInterface.describeTable('employees').then(table => table[col]);
      if (exists) {
        await queryInterface.removeColumn('employees', col);
      }
    }
  },

  async down (queryInterface, Sequelize) {
    // revert changes if needed
    await queryInterface.changeColumn('employees', 'roleId', {
      type: Sequelize.STRING,
      allowNull: false,
    });

    await queryInterface.changeColumn('employees', 'departmentId', {
      type: Sequelize.STRING,
      allowNull: false,
    });

    await queryInterface.changeColumn('employees', 'designationId', {
      type: Sequelize.STRING,
      allowNull: false,
    });

    await queryInterface.changeColumn('employees', 'employeeNumber', {
      type: Sequelize.STRING,
      allowNull: false,
      unique: false,
    });

    await queryInterface.renameColumn('employees', 'isActive', 'is_active');

    // Remove status column
    await queryInterface.removeColumn('employees', 'status');

    // restore old payroll columns (optional, can be null)
    await queryInterface.addColumn('employees', 'ItDeclarationPerYear', { type: Sequelize.FLOAT, allowNull: true });
    await queryInterface.addColumn('employees', 'netAmount', { type: Sequelize.FLOAT, allowNull: false });
    await queryInterface.addColumn('employees', 'allowanceDA', { type: Sequelize.FLOAT, allowNull: true });
    await queryInterface.addColumn('employees', 'allowanceHRA', { type: Sequelize.FLOAT, allowNull: true });
    await queryInterface.addColumn('employees', 'deductionPTax', { type: Sequelize.FLOAT, allowNull: true });
  }
};
