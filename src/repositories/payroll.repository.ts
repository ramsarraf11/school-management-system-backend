import Employee from '../models/employee.model';
import Payroll from '../models/payroll.model';

/**
 * Create a new payroll entry.
 */
export const createPayroll = async (data: Partial<Payroll>) => {
  return await Payroll.create(data);
};

/**
 * Get all payrolls for a specific employee.
 */
export const getPayrollsByEmployee = async (employeeId: number) => {
  return await Payroll.findAll({ where: { employeeId }, order: [['month', 'ASC']] });
};

/**
 * Update payment details for a payroll entry.
 */
export const updatePayrollPayment = async (id: number, data: Partial<Payroll>) => {
  return await Payroll.update(data, { where: { id } });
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
export const updatePayroll = async (id: number, data: Partial<Payroll>) => {
  return await Payroll.update(data, { where: { id } });
};

/**
 * Delete a payroll entry by ID.
 */
export const deletePayroll = async (id: number) => {
  return await Payroll.destroy({ where: { id } });
};

export const getPayrollsByFilters = async (filters: {
  role?: string;
  year?: number;
  month?: string;
}): Promise<Payroll[]> => {
  const whereClause: any = {};

  if (filters.role) {
    whereClause.role = filters.role;
  }

  if (filters.year) {
    whereClause.year = filters.year;
  }

  if (filters.month) {
    whereClause.month = filters.month;
  }

  return await Payroll.findAll({
    where: whereClause,
    include: [{ model: Employee, attributes: ['name', 'mobileNumber', 'designation'] }],
    order: [['employeeId', 'ASC']],
  });
};