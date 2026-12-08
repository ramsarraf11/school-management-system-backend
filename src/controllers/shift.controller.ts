import { Request, Response } from 'express';
import {
  createShiftService,
  getAllShiftsService,
  getShiftByIdService,
  updateShiftService,
  deleteShiftService,
} from '../services/shift.service';
import { ResponseHandler } from '../utils/response.handler';

/**
 * Create a new shift.
 */
export const createShift = async (req: Request, res: Response): Promise<void> => {
  try {
    const { shiftName, startTime, endTime, description } = req.body;

    const shift = await createShiftService({ shiftName, startTime, endTime, description });
    ResponseHandler.success(req, res, 'Shift created successfully', 201, shift);
  } catch (error) {
    console.error('Error creating shift:', error);
    ResponseHandler.failure(req, res, 'An error occurred while creating the shift', 500, error instanceof Error ? error : undefined);
  }
};

/**
 * Get all shifts.
 */
export const getAllShifts = async (req: Request, res: Response): Promise<void> => {
  try {
    const shifts = await getAllShiftsService();
    ResponseHandler.success(req, res, 'Shifts retrieved successfully', 200, shifts);
  } catch (error) {
    console.error('Error fetching shifts:', error);
    ResponseHandler.failure(req, res, 'An error occurred while fetching shifts', 500, error instanceof Error ? error : undefined);
  }
};

/**
 * Get a shift by its ID.
 */
export const getShiftById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const shift = await getShiftByIdService(Number(id));
    if (!shift) {
      ResponseHandler.failure(req, res, 'Shift not found', 404);
      return;
    }

    ResponseHandler.success(req, res, 'Shift retrieved successfully', 200, shift);
  } catch (error) {
    console.error('Error fetching shift:', error);
    ResponseHandler.failure(req, res, 'An error occurred while fetching the shift', 500, error instanceof Error ? error : undefined);
  }
};

/**
 * Update a shift by its ID.
 */
export const updateShift = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { shiftName, startTime, endTime, description } = req.body;

    const updatedShift = await updateShiftService(Number(id), { shiftName, startTime, endTime, description });
    ResponseHandler.success(req, res, 'Shift updated successfully', 200, updatedShift);
  } catch (error) {
    console.error('Error updating shift:', error);
    ResponseHandler.failure(req, res, 'An error occurred while updating the shift', 500, error instanceof Error ? error : undefined);
  }
};

/**
 * Delete a shift by its ID.
 */
export const deleteShift = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    await deleteShiftService(Number(id));
    ResponseHandler.success(req, res, 'Shift deleted successfully', 200);
  } catch (error) {
    console.error('Error deleting shift:', error);
    ResponseHandler.failure(req, res, 'An error occurred while deleting the shift', 500, error instanceof Error ? error : undefined);
  }
};