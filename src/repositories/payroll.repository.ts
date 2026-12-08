import Employee from '../models/employee.model';
import Payroll from '../models/payroll.model';
import { toPascalKeys } from '../utils/case.util';

/**
 * Create a new payroll entry.
 */
export const createPayroll = async (data: any) => {
  return await Payroll.create(toPascalKeys(data));
};

/**
 * Get all payrolls for a specific employee.
 */
export const getPayrollsByEmployee = async (employeeId: number) => {
  return await Payroll.findAll({ where: { EmployeeId: employeeId }, order: [['Month', 'ASC']] });
};

/**
 * Update payment details for a payroll entry.
 */
export const updatePayrollPayment = async (id: number, data: Partial<Payroll>) => {
  return await Payroll.update(data, { where: { Id: id } });
};

/**
 * Get payroll details by ID.
 */
export const getPayrollById = async (id: number) => {
  return await Payroll.findByPk(id);
};

/**
 * Update a payroll entry by ID.
 */
export const updatePayroll = async (id: number, data: any) => {
  return await Payroll.update(toPascalKeys(data), { where: { Id: id } });
};

/**
 * Delete a payroll entry by ID.
 */
export const deletePayroll = async (id: number) => {
  return await Payroll.destroy({ where: { Id: id } });
};

export const getPayrollsByFilters = async (filters: {
  organizationId?: number;
  roleId?: number;
  month?: string;
}): Promise<Payroll[]> => {
  const whereClause: any = {};
  if (filters.month) {
    whereClause.Month = filters.month;
  }

  const employeeWhere: any = {};
  if (filters.organizationId) employeeWhere.OrganizationId = filters.organizationId;
  if (filters.roleId) employeeWhere.RoleId = filters.roleId;

  return await Payroll.findAll({
    where: whereClause,
    include: [{
      model: Employee,
      where: employeeWhere,
      attributes: ['EmployeeNumber', 'FirstName', 'LastName', 'ContactNumber', 'RoleId', 'DepartmentId', 'DesignationId'],
    }],
    order: [['EmployeeId', 'ASC']],
  });
};