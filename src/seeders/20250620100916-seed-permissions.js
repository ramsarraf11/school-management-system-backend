'use strict';

module.exports = {
  up: async ({ context }) => {
    const { Permission } = context.sequelize.models;
    if (!Permission) throw new Error('Permission model not found');

    const permissions = [
      { PermissionName: 'CREATE_ORGANIZATION' },
      { PermissionName: 'VIEW_ORGANIZATION' },
      { PermissionName: 'UPDATE_ORGANIZATION' },
      { PermissionName: 'DELETE_ORGANIZATION' },
      { PermissionName: 'CREATE_USER' },
      { PermissionName: 'VIEW_USER' },
      { PermissionName: 'UPDATE_USER' },
      { PermissionName: 'DELETE_USER' },
      { PermissionName: 'CREATE_EMPLOYEE' },
      { PermissionName: 'VIEW_EMPLOYEE' },
      { PermissionName: 'UPDATE_EMPLOYEE' },
      { PermissionName: 'DELETE_EMPLOYEE' },
      { PermissionName: 'SEARCH_EMPLOYEE' },
      { PermissionName: 'CREATE_STUDENT' },
      { PermissionName: 'VIEW_STUDENT' },
      { PermissionName: 'UPDATE_STUDENT' },
      { PermissionName: 'DELETE_STUDENT' },
      { PermissionName: 'VIEW_ADMISSION_REPORT' },
      { PermissionName: 'VIEW_PAYROLL' },
      { PermissionName: 'COLLECT_PAYMENT' },
      { PermissionName: 'CREATE_CLASS' },
      { PermissionName: 'VIEW_CLASS' },
      { PermissionName: 'UPDATE_CLASS' },
      { PermissionName: 'DELETE_CLASS' },
    ];

    for (const permission of permissions) {
      const exists = await Permission.findOne({
        where: { PermissionName: permission.PermissionName },
      });
      if (!exists) {
        await Permission.create(permission);
      }
    }
  },

  down: async ({ context }) => {
    const { Permission } = context.sequelize.models;
    await Permission.destroy({ where: {}, truncate: true });
  },
};
