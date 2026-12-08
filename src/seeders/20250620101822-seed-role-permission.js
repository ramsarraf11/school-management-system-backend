'use strict';

module.exports = {
  up: async ({ context }) => {
    const { Role, Permission, RolePermission } = context.sequelize.models;

    if (!Role || !Permission || !RolePermission) {
      throw new Error('One or more required models are not defined.');
    }

    const rolePermissionMappings = {
      'System Admin': [
        'CREATE_ORGANIZATION',
        'VIEW_ORGANIZATION',
        'UPDATE_ORGANIZATION',
        'DELETE_ORGANIZATION',
        'CREATE_USER',
        'VIEW_USER',
        'UPDATE_USER',
        'DELETE_USER',
        'CREATE_EMPLOYEE',
        'VIEW_EMPLOYEE',
        'UPDATE_EMPLOYEE',
        'DELETE_EMPLOYEE',
        'SEARCH_EMPLOYEE',
        'CREATE_STUDENT',
        'VIEW_STUDENT',
        'UPDATE_STUDENT',
        'DELETE_STUDENT',
        'VIEW_PAYROLL',
        'COLLECT_PAYMENT',
        'VIEW_ADMISSION_REPORT',
        'CREATE_CLASS',
        'VIEW_CLASS',
        'UPDATE_CLASS',
        'DELETE_CLASS',
      ],
      'School Admin': [
        'CREATE_STUDENT',
        'VIEW_STUDENT',
        'UPDATE_STUDENT',
        'DELETE_STUDENT',
        'VIEW_ADMISSION_REPORT',
        'CREATE_CLASS',
        'VIEW_CLASS',
        'UPDATE_CLASS',
        'DELETE_CLASS',
      ],
      'Teacher': [
        'CREATE_STUDENT',
        'VIEW_STUDENT',
        'UPDATE_STUDENT',
        'SEARCH_EMPLOYEE',
        'VIEW_PAYROLL',
        'VIEW_CLASS',
      ],
    };

    for (const [roleName, permissionNames] of Object.entries(rolePermissionMappings)) {
      const role = await Role.findOne({ where: { RoleName: roleName } });
      if (!role) {
        console.warn(`Role "${roleName}" not found. Skipping.`);
        continue;
      }

      for (const permissionName of permissionNames) {
        const permission = await Permission.findOne({ where: { PermissionName: permissionName } });
        if (!permission) {
          console.warn(`Permission "${permissionName}" not found. Skipping.`);
          continue;
        }

        const exists = await RolePermission.findOne({
          where: { RoleId: role.Id, PermissionId: permission.Id },
        });

        if (!exists) {
          await RolePermission.create({
            RoleId: role.Id,
            PermissionId: permission.Id,
          });
          console.log(`Added ${permissionName} to ${roleName}`);
        }
      }
    }
  },

  down: async ({ context }) => {
    const { RolePermission } = context.sequelize.models;
    await RolePermission.destroy({ where: {}, truncate: true });
  },
};
