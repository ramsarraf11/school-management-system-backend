import { Request, Response } from 'express';
import * as PayrollService from '../services/payroll.service';
import { ResponseHandler } from '../utils/response.handler';

/**
 * Get the payroll list for an employee.
 */
export const getPayrollList = async (req: Request, res: Response): Promise<void> => {
  try {
    const employeeId = parseInt(req.params.employeeId);
    if (isNaN(employeeId)) {
      ResponseHandler.failure(req, res, 'Invalid employee ID', 400);
      return;
    }

    const payrolls = await PayrollService.getPayrollDetails(employeeId);
    ResponseHandler.success(req, res, 'Payroll list fetched successfully', 200, payrolls);
  } catch (error) {
    console.error('Error fetching payroll list:', error);
    ResponseHandler.failure(req, res, 'An error occurred while fetching the payroll list', 500, error instanceof Error ? error : undefined);
  }
};

/**
 * Pay a payroll entry.
 */
export const payPayroll = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      ResponseHandler.failure(req, res, 'Invalid payroll ID', 400);
      return;
    }

    const { paymentMode, note, receiptFileUrl } = req.body;
    const updated = await PayrollService.payPayroll(id, { paymentMode, note, receiptFileUrl });
    ResponseHandler.success(req, res, 'Payroll paid successfully', 200, updated);
  } catch (error) {
    console.error('Error paying payroll:', error);
    ResponseHandler.failure(req, res, 'An error occurred while paying the payroll', 500, error instanceof Error ? error : undefined);
  }
};

/**
 * Get payroll details by ID.
 */
export const getPayrollById = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      ResponseHandler.failure(req, res, 'Invalid payroll ID', 400);
      return;
    }

    const payroll = await PayrollService.getPayrollById(id);
    if (!payroll) {
      ResponseHandler.failure(req, res, 'Payroll not found', 404);
      return;
    }

    ResponseHandler.success(req, res, 'Payroll details fetched successfully', 200, payroll);
  } catch (error) {
    console.error('Error fetching payroll details:', error);
    ResponseHandler.failure(req, res, 'An error occurred while fetching payroll details', 500, error instanceof Error ? error : undefined);
  }
};

/**
 * Create a new payroll entry.
 */
export const createPayroll = async (req: Request, res: Response): Promise<void> => {
  try {
    const payrollData = req.body;
    const payroll = await PayrollService.createPayroll(payrollData);
    ResponseHandler.success(req, res, 'Payroll created successfully', 201, payroll);
  } catch (error) {
    console.error('Error creating payroll:', error);
    ResponseHandler.failure(req, res, 'An error occurred while creating the payroll', 500, error instanceof Error ? error : undefined);
  }
};

/**
 * Update a payroll entry by ID.
 */
export const updatePayroll = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      ResponseHandler.failure(req, res, 'Invalid payroll ID', 400);
      return;
    }

    const payrollData = req.body;
    const updatedPayroll = await PayrollService.updatePayroll(id, payrollData);
    ResponseHandler.success(req, res, 'Payroll updated successfully', 200, updatedPayroll);
  } catch (error) {
    console.error('Error updating payroll:', error);
    ResponseHandler.failure(req, res, 'An error occurred while updating the payroll', 500, error instanceof Error ? error : undefined);
  }
};

/**
 * Delete a payroll entry by ID.
 */
export const deletePayroll = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      ResponseHandler.failure(req, res, 'Invalid payroll ID', 400);
      return;
    }

    await PayrollService.deletePayroll(id);
    ResponseHandler.success(req, res, 'Payroll deleted successfully', 200);
  } catch (error) {
    console.error('Error deleting payroll:', error);
    ResponseHandler.failure(req, res, 'An error occurred while deleting the payroll', 500, error instanceof Error ? error : undefined);
  }
};

export const getPayrollsByFilters = async (req: Request, res: Response): Promise<void> => {
  try {
    const { roleId, month } = req.query;

    const payrolls = await PayrollService.getPayrollsByFiltersService({
      organizationId: req.user.organizationId,
      roleId: roleId ? Number(roleId) : undefined,
      month: month as string,
    });

    ResponseHandler.success(req, res, 'Payrolls retrieved successfully', 200, payrolls);
  } catch (error) {
    console.error('Error fetching payrolls:', error);
    ResponseHandler.failure(req, res, 'An error occurred while fetching payrolls', 500, error instanceof Error ? error : undefined);
  }
};