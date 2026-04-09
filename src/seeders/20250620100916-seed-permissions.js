'use strict';

module.exports = {
  up: async ({ context }) => {
    const { Permission } = context.sequelize.models;
    if (!Permission) throw new Error('Permission model not found');

    const permissions = [
      { permissionName: 'CREATE_ORGANIZATION' },
      { permissionName: 'VIEW_ORGANIZATION' },
      { permissionName: 'UPDATE_ORGANIZATION' },
      { permissionName: 'DELETE_ORGANIZATION' },
      { permissionName: 'CREATE_USER' },
      { permissionName: 'VIEW_USER' },
      { permissionName: 'UPDATE_USER' },
      { permissionName: 'DELETE_USER' },
      { permissionName: 'CREATE_EMPLOYEE' },
      { permissionName: 'VIEW_EMPLOYEE' },
      { permissionName: 'UPDATE_EMPLOYEE' },
      { permissionName: 'DELETE_EMPLOYEE' },
      { permissionName: 'SEARCH_EMPLOYEE' },
      { permissionName: 'CREATE_STUDENT' },
      { permissionName: 'VIEW_STUDENT' },
      { permissionName: 'UPDATE_STUDENT' },
      { permissionName: 'DELETE_STUDENT' },
      { permissionName: 'VIEW_ADMISSION_REPORT' },
      { permissionName: 'VIEW_PAYROLL' },
      { permissionName: 'COLLECT_PAYMENT' },
      { permissionName: 'CREATE_CLASS' },
      { permissionName: 'VIEW_CLASS' },
      { permissionName: 'UPDATE_CLASS' },
      { permissionName: 'DELETE_CLASS' },
    ];

    for (const permission of permissions) {
      const exists = await Permission.findOne({
        where: { permissionName: permission.permissionName },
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
