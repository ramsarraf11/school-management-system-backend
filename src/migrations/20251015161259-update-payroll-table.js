'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    // 1️ Add new columns if they don't exist
    const tableDescription = await queryInterface.describeTable('payrolls');

    if (!tableDescription['allowanceDA']) {
      await queryInterface.addColumn('payrolls', 'allowanceDA', {
        type: Sequelize.FLOAT,
        allowNull: true,
      });
    }

    if (!tableDescription['allowanceHRA']) {
      await queryInterface.addColumn('payrolls', 'allowanceHRA', {
        type: Sequelize.FLOAT,
        allowNull: true,
      });
    }

    if (!tableDescription['otherAllowances']) {
      await queryInterface.addColumn('payrolls', 'otherAllowances', {
        type: Sequelize.FLOAT,
        allowNull: true,
      });
    }

    if (!tableDescription['deductionPTax']) {
      await queryInterface.addColumn('payrolls', 'deductionPTax', {
        type: Sequelize.FLOAT,
        allowNull: true,
      });
    }

    if (!tableDescription['paymentDate']) {
      await queryInterface.addColumn('payrolls', 'paymentDate', {
        type: Sequelize.DATEONLY,
        allowNull: true,
      });
    }

    //  Update status ENUM to include 'PROCESSING'
    // PostgreSQL: add new value to ENUM type
    await queryInterface.sequelize.query(`
      DO $$
      BEGIN
        IF NOT EXISTS (SELECT 1 FROM pg_type t
          JOIN pg_enum e ON t.oid = e.enumtypid
          WHERE t.typname = 'enum_payrolls_status' AND e.enumlabel = 'PROCESSING') THEN
          ALTER TYPE "enum_payrolls_status" ADD VALUE 'PROCESSING';
        END IF;
      END$$;
    `);
  },

  async down (queryInterface, Sequelize) {
    //  Remove added columns
    const tableDescription = await queryInterface.describeTable('payrolls');

    if (tableDescription['allowanceDA']) {
      await queryInterface.removeColumn('payrolls', 'allowanceDA');
    }

    if (tableDescription['allowanceHRA']) {
      await queryInterface.removeColumn('payrolls', 'allowanceHRA');
    }

    if (tableDescription['otherAllowances']) {
      await queryInterface.removeColumn('payrolls', 'otherAllowances');
    }

    if (tableDescription['deductionPTax']) {
      await queryInterface.removeColumn('payrolls', 'deductionPTax');
    }

    if (tableDescription['paymentDate']) {
      await queryInterface.removeColumn('payrolls', 'paymentDate');
    }

    //  Downgrade ENUM by creating a temp type (PostgreSQL doesn't allow removing values directly)
    await queryInterface.sequelize.query(`
      -- create new enum type without PROCESSING
      CREATE TYPE "enum_payrolls_status_new" AS ENUM ('DUE', 'PAID');

      -- alter column to new type
      ALTER TABLE "payrolls" 
      ALTER COLUMN "status" TYPE "enum_payrolls_status_new" 
      USING "status"::text::"enum_payrolls_status_new";

      -- drop old enum type
      DROP TYPE "enum_payrolls_status";

      -- rename new enum type
      ALTER TYPE "enum_payrolls_status_new" RENAME TO "enum_payrolls_status";
    `);
  }
};
