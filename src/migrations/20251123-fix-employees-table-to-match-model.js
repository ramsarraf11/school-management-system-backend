/**
 * This migration fixes the `employees` table in NeonDB so it matches the
 * finalized Sequelize Employee model EXACTLY.
 *
 * What this migration does:
 *
 * 1. Drops foreign key constraints temporarily (required before altering column types)
 * 2. Rebuilds ENUM types for:
 *      - employmentType  → Permanent | Contract | Temporary
 *      - status          → Active | On Leave | Resigned | Retired
 * 3. Converts text columns to integer:
 *      - roleId
 *      - departmentId
 *      - designationId
 * 4. Removes unwanted payroll-related columns:
 *      - ItDeclarationPerYear, netAmount, allowanceDA, allowanceHRA, deductionPTax (these have been moved to a different model)
 * 5. Removes duplicate column `is_active` (only keep `isActive`)
 * 6. Recreates foreign key constraints cleanly
 * 7. Ensures shiftId and organizationId are integers
 *
 * IMPORTANT:
 * - Everything is wrapped in a TRANSACTION.
 * - If ANY step fails → FULL rollback.
 */

"use strict";

module.exports = {
  up: async (queryInterface, Sequelize) => {
    const transaction = await queryInterface.sequelize.transaction();

    try {
      /* 1. DROP FOREIGN KEY CONSTRAINTS
       *Cannot change column types while FK constraints exist.
       */
      await queryInterface.sequelize.query(
        `ALTER TABLE "employees" DROP CONSTRAINT IF EXISTS "employees_roleId_fkey";`,
        { transaction }
      );

      await queryInterface.sequelize.query(
        `ALTER TABLE "employees" DROP CONSTRAINT IF EXISTS "employees_departmentId_fkey";`,
        { transaction }
      );

      await queryInterface.sequelize.query(
        `ALTER TABLE "employees" DROP CONSTRAINT IF EXISTS "employees_designationId_fkey";`,
        { transaction }
      );

      /* 2. REBUILD ENUM: employmentType
       * Sequelize auto-creates these types, but DB has old ones.
       * To rebuild an enum, the safe procedure is:
       *    A) convert column to TEXT
       *    B) drop enum type
       *    C) recreate enum
       *    D) cast text back to new enum
       */

      //Convert column to text temporarily
      await queryInterface.sequelize.query(
        `ALTER TABLE "employees"
            ALTER COLUMN "employmentType"
            TYPE text
            USING "employmentType"::text;`,
        { transaction }
      );

      //Drop old enum if it exists
      await queryInterface.sequelize.query(
        'DROP TYPE IF EXISTS "enum_employees_employmentType";',
        { transaction }
      );

      // Create new enum with correct values
      await queryInterface.sequelize.query(
        `CREATE TYPE "enum_employees_employmentType"
            AS ENUM('Permanent', 'Contract', 'Temporary');`,
        { transaction }
      );

      // Convert column back to enum
      await queryInterface.sequelize.query(
        `ALTER TABLE "employees"
            ALTER COLUMN "employmentType"
            TYPE "enum_employees_employmentType"
            USING "employmentType"::"enum_employees_employmentType";`,
        { transaction }
      );

      // --- same procedure for status ENUM ---
      await queryInterface.sequelize.query(
        `ALTER TABLE "employees" 
            ALTER COLUMN "status" 
            TYPE text 
            USING "status"::text;`,
        { transaction }
      );

      await queryInterface.sequelize.query(
        `ALTER TABLE "employees" ALTER COLUMN "status" DROP DEFAULT;`,
        { transaction }
      );

      await queryInterface.sequelize.query(
        `DROP TYPE IF EXISTS "enum_employees_status";`,
        { transaction }
      );

      await queryInterface.sequelize.query(
        `CREATE TYPE "enum_employees_status" 
            AS ENUM ('Active','On Leave','Resigned','Retired');`,
        { transaction }
      );

      await queryInterface.sequelize.query(
        `ALTER TABLE "employees" 
            ALTER COLUMN "status" 
            TYPE "enum_employees_status"
            USING "status"::"enum_employees_status";`,
        { transaction }
      );

      await queryInterface.sequelize.query(
        `ALTER TABLE "employees"
          ALTER COLUMN "status" SET DEFAULT 'Active';`,
        { transaction }
      );

      /* 3. CONVERT FK COLUMNS FROM TEXT → INTEGER*/
      await queryInterface.sequelize.query(
        `ALTER TABLE "employees"
          ALTER COLUMN "roleId"
          TYPE INTEGER
          USING "roleId"::integer;`,
        { transaction }
      );

      await queryInterface.sequelize.query(
        `ALTER TABLE "employees"
          ALTER COLUMN "departmentId"
          TYPE INTEGER
          USING "departmentId"::integer;`,
        { transaction }
      );

      await queryInterface.sequelize.query(
        `ALTER TABLE "employees"
          ALTER COLUMN "designationId"
          TYPE integer
          USING "designationId"::integer;`,
        { transaction }
      );

      /* 4. DROP UNWANTED PAYROLL COLUMNS
       * These columns were part of the old employee table design.
       * They are NOT in the current employee model design. So, they need to be removed
       */
      await queryInterface.sequelize.query(
        `ALTER TABLE "employees"
          DROP COLUMN IF EXISTS "ItDeclarationPerYear",
          DROP COLUMN IF EXISTS "netAmount",
          DROP COLUMN IF EXISTS "allowanceDA",
          DROP COLUMN IF EXISTS "allowanceHRA",
          DROP COLUMN IF EXISTS "deductionPTax";`,
        { transaction }
      );

      /* 5. DROP DUPLICATE is_active COLUMN
       * The model uses `isActive` (camelCase)
       * Database mistakenly has both:
       *     - isActive
       *     - is_active -> duplicate → remove
       */
      await queryInterface.sequelize.query(
        `ALTER TABLE "employees"
          DROP COLUMN IF EXISTS "is_active";`,
        { transaction }
      );

      /* 6. RECREATE FOREIGN KEYS - roleId, departmentId, designationId
       * If the referenced tables exist, constraints are added.
       * If not, the catch() ensures migration continues safely.
       */
      try {
        await queryInterface.sequelize.query(
          `ALTER TABLE "employees"
            ADD CONSTRAINT employees_roleId_fkey
            FOREIGN KEY ("roleId") REFERENCES "roles" ("id")
            ON DELETE RESTRICT ON UPDATE CASCADE;`,
          { transaction }
        );
      } catch (e) {
        console.warn("Skipping roleId FK (roles table may not exist).");
      }

      try {
        await queryInterface.sequelize.query(
          `ALTER TABLE "employees"
            ADD CONSTRAINT employees_departmentId_fkey
            FOREIGN KEY ("departmentId") REFERENCES "departments" ("id")
            ON DELETE RESTRICT ON UPDATE CASCADE;`,
          { transaction }
        );
      } catch (e) {
        console.warn(
          "Skipping departmentId FK (departments table may not exist)."
        );
      }

      try {
        await queryInterface.sequelize.query(
          `ALTER TABLE "employees"
            ADD CONSTRAINT employees_designationId_fkey
            FOREIGN KEY ("designationId") REFERENCES "designations" ("id")
            ON DELETE RESTRICT ON UPDATE CASCADE;`,
          { transaction }
        );
      } catch (e) {
        console.warn(
          "Skipping designationId FK (designations table may not exist)."
        );
      }

      /* 7. ENSURE shiftId & organizationId ARE INTEGERS
       * They appear correct but this is a safety step.
       * These conversions are wrapped in try/catch to be tolerant if already integers
       */
      try {
        await queryInterface.sequelize.query(
          `ALTER TABLE "employees"
            ALTER COLUMN "shiftId" TYPE integer`,
          { transaction }
        );
      } catch (e) {
        console.warn("shiftId conversion skipped or already integer");
      }

      try {
        await queryInterface.sequelize.query(
          `ALTER TABLE "employees"
            ALTER COLUMN "organizationId" TYPE integer`,
          { transaction }
        );
      } catch (e) {
        console.warn("organizationId conversion skipped or already integer");
      }

      // ALL CHANGES DONE - Commit Transaction
      await transaction.commit();
    } catch (error) {
      console.error("Migration failed:", error);
      await transaction.rollback();
      throw error;
    }
  },

  /* ------------------------------------------------------------
   * DOWN MIGRATION (best-effort rollback)
   * ------------------------------------------------------------
   * Reverts changes where possible.
   */
  down: async (queryInterface, Sequelize) => {
    const transaction = await queryInterface.sequelize.transaction();

    try {
      /* 1. DROP FOREIGN KEY CONSTRAINTS (if they exist)
       * These were added in the up migration.
       */
      await queryInterface.sequelize.query(
        `ALTER TABLE "employees" DROP CONSTRAINT IF EXISTS "employees_roleId_fkey";`,
        { transaction }
      );

      await queryInterface.sequelize.query(
        `ALTER TABLE "employees" DROP CONSTRAINT IF EXISTS "employees_departmentId_fkey";`,
        { transaction }
      );

      await queryInterface.sequelize.query(
        `ALTER TABLE "employees" DROP CONSTRAINT IF EXISTS "employees_designationId_fkey";`,
        { transaction }
      );

      /* 2. CONVERT FK COLUMNS BACK TO VARCHAR (best-effort)
       * This restores the old schema shape.
       */
      await queryInterface.sequelize
        .query(
          `ALTER TABLE "employees" ALTER COLUMN "roleId" 
          TYPE varchar USING "roleId"::varchar;`,
          { transaction }
        )
        .catch((err) => {
          console.warn("[DOWN] roleId revert skipped: ", err.message);
        });

      await queryInterface.sequelize
        .query(
          `ALTER TABLE "employees" ALTER COLUMN "departmentId" 
          TYPE varchar USING "departmentId"::varchar;`,
          { transaction }
        )
        .catch((err) => {
          console.warn("[DOWN] departmentId revert skipped: ", err.message);
        });

      await queryInterface.sequelize
        .query(
          `ALTER TABLE "employees" ALTER COLUMN "designationId" 
          TYPE varchar USING "designationId"::varchar;`,
          { transaction }
        )
        .catch((err) => {
          console.warn("[DOWN] designationId revert skipped: ", err.message);
        });

      /* 3. Restore old payroll columns (nullable, safe) */
      await queryInterface.sequelize.query(
        `ALTER TABLE "employees"
          ADD COLUMN IF NOT EXISTS "ItDeclarationPerYear" double precision,
          ADD COLUMN IF NOT EXISTS "netAmount" double precision,
          ADD COLUMN IF NOT EXISTS "allowanceDA" double precision,
          ADD COLUMN IF NOT EXISTS "allowanceHRA" double precision,
          ADD COLUMN IF NOT EXISTS "deductionPTax" double precision;`,
        { transaction }
      );

      /* 4. Restore is_active (snake_case) */
      await queryInterface.sequelize.query(
        `ALTER TABLE "employees" ADD COLUMN IF NOT EXISTS "is_active" boolean DEFAULT true;`,
        { transaction }
      );

      /* 5. Rebuild enums (best-effort, logged) */

      //status
      await queryInterface.sequelize
        .query(
          `ALTER TABLE "employees" ALTER COLUMN "status" TYPE text USING "status"::text;`,
          { transaction }
        )
        .catch((err) => {
          console.warn("[DOWN] status enum text cast skipped: ", err.message);
        });

      await queryInterface.sequelize.query(
        `DROP TYPE IF EXISTS "enum_employees_status";`,
        { transaction }
      );

      await queryInterface.sequelize.query(
        `CREATE TYPE "enum_employees_status" AS ENUM ('Active', 'On Leave', 'Resigned', 'Retired');`,
        { transaction }
      );

      await queryInterface.sequelize
        .query(
          `ALTER TABLE "employees" ALTER COLUMN "status"
          TYPE "enum_employees_status"
          USING status::"enum_employees_status";`,
          { transaction }
        )
        .catch((err) =>
          console.warn("[DOWN] status enum restore skipped:", err.message)
        );

      //employmentType
      await queryInterface.sequelize
        .query(
          `ALTER TABLE "employees" ALTER COLUMN "employmentType" TYPE text USING "employmentType"::text;`,
          { transaction }
        )
        .catch((err) => {
          console.warn(
            "[DOWN] employmentType enum text cast skipped: ",
            err.message
          );
        });

      await queryInterface.sequelize.query(
        `DROP TYPE IF EXISTS "enum_employees_employmentType";`,
        { transaction }
      );

      await queryInterface.sequelize.query(
        `CREATE TYPE "enum_employees_employmentType" AS ENUM ('Permanent','Contract','Temporary');`,
        { transaction }
      );

      await queryInterface.sequelize
        .query(
          `ALTER TABLE "employees" ALTER COLUMN "employmentType"
          TYPE "enum_employees_employmentType"
          USING "employmentType"::"enum_employees_employmentType";`,
          { transaction }
        )
        .catch((err) =>
          console.warn(
            "[DOWN] employmentType enum restore skipped:",
            err.message
          )
        );

      /* 6. Convert shiftId & organizationId back to varchar */
      await queryInterface.sequelize
        .query(
          `ALTER TABLE "employees" ALTER COLUMN "shiftId" TYPE varchar USING "shiftId"::varchar;`,
          { transaction }
        )
        .catch((err) =>
          console.warn("[DOWN] shiftId revert skipped:", err.message)
        );

      await queryInterface.sequelize
        .query(
          `ALTER TABLE "employees" ALTER COLUMN "organizationId" TYPE varchar USING "organizationId"::varchar;`,
          { transaction }
        )
        .catch((err) =>
          console.warn("[DOWN] organizationId revert skipped:", err.message)
        );

      await transaction.commit();
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  },
};
