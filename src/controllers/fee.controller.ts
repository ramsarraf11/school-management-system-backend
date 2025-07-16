import { Request, Response } from 'express';
import {
  createFeeTypeService,
  getAllFeeTypesService,
  assignFeesToStudentService,
  collectFeeService,
  getStudentFeeReportService
} from '../services/fee.service';
import { ResponseHandler } from '../utils/response.handler';

export const createFeeType = async (req: Request, res: Response): Promise<void> => {
  try {
    const feeType = await createFeeTypeService(req.body);
    ResponseHandler.success(req, res, 'Fee type created successfully', 201, feeType);
  } catch (error) {
    ResponseHandler.failure(req, res, 'Failed to create fee type', 500, error as Error);
  }
};

export const getAllFeeTypes = async (_req: Request, res: Response): Promise<void> => {
  try {
    const feeTypes = await getAllFeeTypesService();
    ResponseHandler.success(_req, res, 'Fee types retrieved successfully', 200, feeTypes);
  } catch (error) {
    ResponseHandler.failure(_req, res, 'Failed to retrieve fee types', 500, error as Error);
  }
};

export const assignFeesToStudent = async (req: Request, res: Response): Promise<void> => {
  try {
    const result = await assignFeesToStudentService(req.body);
    ResponseHandler.success(req, res, 'Fee assigned to student successfully', 201, result);
  } catch (error) {
    ResponseHandler.failure(req, res, 'Failed to assign fee to student', 500, error as Error);
  }
};

export const collectFee = async (req: Request, res: Response): Promise<void> => {
  try {
    const result = await collectFeeService(req.body);
    ResponseHandler.success(req, res, 'Fee collected successfully', 201, result);
  } catch (error) {
    ResponseHandler.failure(req, res, 'Failed to collect fee', 500, error as Error);
  }
};

export const getStudentFeeReport = async (req: Request, res: Response): Promise<void> => {
  try {
    const { studentId } = req.params;
    const report = await getStudentFeeReportService(Number(studentId));
    ResponseHandler.success(req, res, 'Fee report generated successfully', 200, report);
  } catch (error) {
    ResponseHandler.failure(req, res, 'Failed to generate fee report', 500, error as Error);
  }
};
