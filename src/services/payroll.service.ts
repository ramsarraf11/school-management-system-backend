import * as PayrollRepo from '../repositories/payroll.repository';

/**
 * Get payroll details for an employee.
 */
export const getPayrollDetails = async (employeeId: number) => {
  return await PayrollRepo.getPayrollsByEmployee(employeeId);
};

/**
 * Pay a payroll entry.
 */
export const payPayroll = async (
  id: number,
  paymentData: {
    paymentMode: string;
    note?: string;
    receiptFileUrl?: string;
  }
) => {
  return await PayrollRepo.updatePayrollPayment(id, {
    Status: 'PAID',
    PaymentMode: paymentData.paymentMode,
    Note: paymentData.note,
    ReceiptFileUrl: paymentData.receiptFileUrl,
  });
};

/**
 * Get payroll details by ID.
 */
export const getPayrollById = async (id: number) => {
  return await PayrollRepo.getPayrollById(id);
};

/**
 * Create a new payroll entry.
 */
export const createPayroll = async (payrollData: any) => {
  return await PayrollRepo.createPayroll(payrollData);
};

/**
 * Update a payroll entry by ID.
 */
export const updatePayroll = async (id: number, payrollData: any) => {
  return await PayrollRepo.updatePayroll(id, payrollData);
};

/**
 * Delete a payroll entry by ID.
 */
export const deletePayroll = async (id: number) => {
  return await PayrollRepo.deletePayroll(id);
};

export const getPayrollsByFiltersService = async (filters: {
  organizationId?: number;
  roleId?: number;
  month?: string;
}) => {
  return await PayrollRepo.getPayrollsByFilters(filters);
};