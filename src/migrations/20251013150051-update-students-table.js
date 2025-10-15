"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // Remove old columns
    await queryInterface.removeColumn("students", "ecNumber");
    await queryInterface.removeColumn("students", "panNumber");
    await queryInterface.removeColumn("students", "class");
    await queryInterface.removeColumn("students", "guardianName");
    await queryInterface.removeColumn("students", "guardianPhone");
    await queryInterface.removeColumn("students", "guardianEmail");
    await queryInterface.removeColumn("students", "guardianOccupation");
    await queryInterface.removeColumn("students", "guardianEducation");
    await queryInterface.removeColumn("students", "annualIncome");
    await queryInterface.removeColumn("students", "belongsToEWS");

    // Add new columns / update existing
    await queryInterface.addColumn("students", "guardianId", {
      type: Sequelize.INTEGER,
      allowNull: true,
      references: {
        model: "guardians",
        key: "id",
      },
      onUpdate: "CASCADE",
      onDelete: "SET NULL",
    });

    // Update OrganizationId to add allowNull and onDelete
    await queryInterface.changeColumn("students", "organizationId", {
      type: Sequelize.INTEGER,
      allowNull: false,
      references: {
        model: "organizations",
        key: "id",
      },
      onUpdate: "CASCADE",
      onDelete: "CASCADE",
    });

    await queryInterface.changeColumn("students", "classId", {
      type: Sequelize.INTEGER,
      allowNull: false,
      references: { model: "classes", key: "id" },
      onUpdate: "CASCADE",
      onDelete: "CASCADE",
    });

    await queryInterface.changeColumn("students", "section", {
      type: Sequelize.STRING,
      allowNull: true,
    });

    await queryInterface.addColumn("students", "casteCategory", {
      type: Sequelize.STRING,
      allowNull: true,
    });

    await queryInterface.changeColumn("students", "height", {
      type: Sequelize.STRING,
      allowNull: true,
    });
    await queryInterface.changeColumn("students", "weight", {
      type: Sequelize.STRING,
      allowNull: true,
    });
    await queryInterface.changeColumn("students", "isSingleGirlChild", {
      type: Sequelize.BOOLEAN,
      allowNull: true,
    });
    await queryInterface.changeColumn("students", "isDivyang", {
      type: Sequelize.BOOLEAN,
      allowNull: true,
    });
    await queryInterface.changeColumn("students", "nameLastAttendedSchool", {
      type: Sequelize.STRING,
      allowNull: true,
    });
    await queryInterface.changeColumn("students", "classLastAttended", {
      type: Sequelize.STRING,
      allowNull: true,
    });
    await queryInterface.changeColumn("students", "transferCertificateNo", {
      type: Sequelize.STRING,
      allowNull: true,
    });
    await queryInterface.changeColumn("students", "transferCertificateIssueDate", {
      type: Sequelize.DATEONLY,
      allowNull: true,
    });
    await queryInterface.changeColumn("students", "profilePhotoUrl", {
      type: Sequelize.STRING,
      allowNull: true,
    });
    await queryInterface.changeColumn("students", "signatureUrl", {
      type: Sequelize.STRING,
      allowNull: true,
    });
    await queryInterface.changeColumn("students", "uploadFilesUrl", {
      type: Sequelize.STRING,
      allowNull: true,
    });
  },

  async down(queryInterface, Sequelize) {
    // Remove new columns
    await queryInterface.removeColumn("students", "guardianId");
    await queryInterface.removeColumn("students", "casteCategory");

    // Revert organizationId change
    await queryInterface.changeColumn("students", "organizationId", {
      type: Sequelize.INTEGER,
      allowNull: true,
      references: {
        model: "organizations",
        key: "id",
      },
      onUpdate: "CASCADE",
      onDelete: "SET NULL",
    });

    await queryInterface.changeColumn("students", "height", {
      type: Sequelize.STRING,
      allowNull: false,
    });

    await queryInterface.changeColumn("students", "weight", {
      type: Sequelize.STRING,
      allowNull: false,
    });

    await queryInterface.changeColumn("students", "isSingleGirlChild", {
      type: Sequelize.BOOLEAN,
      allowNull: false,
    });

    await queryInterface.changeColumn("students", "isDivyang", {
      type: Sequelize.BOOLEAN,
      allowNull: false,
    });

    await queryInterface.changeColumn("students", "nameLastAttendedSchool", {
      type: Sequelize.STRING,
      allowNull: false,
    });

    await queryInterface.changeColumn("students", "classLastAttended", {
      type: Sequelize.STRING,
      allowNull: false,
    });

    await queryInterface.changeColumn("students", "transferCertificateNo", {
      type: Sequelize.STRING,
      allowNull: false,
    });

    await queryInterface.changeColumn("students", "transferCertificateIssueDate", {
      type: Sequelize.DATEONLY,
      allowNull: false,
    });

    await queryInterface.changeColumn("students", "profilePhotoUrl", {
      type: Sequelize.STRING,
      allowNull: false,
    });

    await queryInterface.changeColumn("students", "signatureUrl", {
      type: Sequelize.STRING,
      allowNull: false,
    });

    await queryInterface.changeColumn("students", "uploadFilesUrl", {
      type: Sequelize.STRING,
      allowNull: false,
    });

    // Add back old removed columns
    await queryInterface.addColumn("students", "ecNumber", {
      type: Sequelize.STRING,
      allowNull: true,
    });
    await queryInterface.addColumn("students", "panNumber", {
      type: Sequelize.STRING,
      allowNull: true,
    });
    await queryInterface.addColumn("students", "class", {
      type: Sequelize.STRING,
      allowNull: true,
    });
    await queryInterface.addColumn("students", "guardianName", {
      type: Sequelize.STRING,
      allowNull: true,
    });
    await queryInterface.addColumn("students", "guardianPhone", {
      type: Sequelize.STRING,
      allowNull: true,
    });
    await queryInterface.addColumn("students", "guardianEmail", {
      type: Sequelize.STRING,
      allowNull: true,
    });
    await queryInterface.addColumn("students", "guardianOccupation", {
      type: Sequelize.STRING,
      allowNull: true,
    });
    await queryInterface.addColumn("students", "guardianEducation", {
      type: Sequelize.STRING,
      allowNull: true,
    });
    await queryInterface.addColumn("students", "annualIncome", {
      type: Sequelize.STRING,
      allowNull: true,
    });
    await queryInterface.addColumn("students", "belongsToEWS", {
      type: Sequelize.BOOLEAN,
      allowNull: true,
    });
  },
};
