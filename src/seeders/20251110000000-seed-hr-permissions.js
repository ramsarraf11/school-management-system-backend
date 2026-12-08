'use strict';

const RESOURCES = ['TEACHER', 'DEPARTMENT', 'DESIGNATION', 'LEAVE', 'SHIFT'];
const ACTIONS = ['CREATE', 'VIEW', 'UPDATE', 'DELETE'];
const ADMIN_ROLES = ['System Admin', 'School Admin'];

module.exports = {
  up: async ({ context }) => {
    const { Role, Permission, RolePermission } = context.sequelize.models;
    if (!Role || !Permission || !RolePermission) {
      throw new Error('One or more required models are not defined.');
    }

    const permissionNames = RESOURCES.flatMap((resource) =>
      ACTIONS.map((action) => `${action}_${resource}`),
    );

    const permissions = [];
    for (const PermissionName of permissionNames) {
      const [permission] = await Permission.findOrCreate({ where: { PermissionName } });
      permissions.push(permission);
    }

    for (const RoleName of ADMIN_ROLES) {
      const role = await Role.findOne({ where: { RoleName } });
      if (!role) continue;
      for (const permission of permissions) {
        await RolePermission.findOrCreate({
          where: { RoleId: role.Id, PermissionId: permission.Id },
        });
      }
    }
  },

  down: async () => {},
};
