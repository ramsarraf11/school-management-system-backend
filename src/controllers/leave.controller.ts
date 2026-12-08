import { Request, Response } from 'express';
import {
  createLeaveService,
  getAllLeavesService,
  getLeaveByIdService,
  updateLeaveService,
  deleteLeaveService,
} from '../services/leave.service';
import { ResponseHandler } from '../utils/response.handler';

/**
 * Create a new leave.
 */
export const createLeave = async (req: Request, res: Response): Promise<void> => {
  try {
    const { leaveType, startDate, endDate, reason, employeeId } = req.body;

    const leave = await createLeaveService({ leaveType, startDate, endDate, reason, employeeId });
    ResponseHandler.success(req, res, 'Leave created successfully', 201, leave);
  } catch (error) {
    console.error('Error creating leave:', error);
    ResponseHandler.failure(req, res, 'An error occurred while creating the leave', 500, error instanceof Error ? error : undefined);
  }
};

/**
 * Get all leaves.
 */
export const getAllLeaves = async (req: Request, res: Response): Promise<void> => {
  try {
    const leaves = await getAllLeavesService(req.user.organizationId);
    ResponseHandler.success(req, res, 'Leaves retrieved successfully', 200, leaves);
  } catch (error) {
    console.error('Error fetching leaves:', error);
    ResponseHandler.failure(req, res, 'An error occurred while fetching leaves', 500, error instanceof Error ? error : undefined);
  }
};

/**
 * Get a leave by its ID.
 */
export const getLeaveById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const leave = await getLeaveByIdService(Number(id), req.user.organizationId);
    if (!leave) {
      ResponseHandler.failure(req, res, 'Leave not found', 404);
      return;
    }

    ResponseHandler.success(req, res, 'Leave retrieved successfully', 200, leave);
  } catch (error) {
    console.error('Error fetching leave:', error);
    ResponseHandler.failure(req, res, 'An error occurred while fetching the leave', 500, error instanceof Error ? error : undefined);
  }
};

/**
 * Update a leave by its ID.
 */
export const updateLeave = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { leaveType, startDate, endDate, reason, status } = req.body;

    const updatedLeave = await updateLeaveService(Number(id), { leaveType, startDate, endDate, reason, status }, null);
    ResponseHandler.success(req, res, 'Leave updated successfully', 200, updatedLeave);
  } catch (error) {
    console.error('Error updating leave:', error);
    ResponseHandler.failure(req, res, 'An error occurred while updating the leave', 500, error instanceof Error ? error : undefined);
  }
};

/**
 * Delete a leave by its ID.
 */
export const deleteLeave = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    // find the orgId as well
    const orgId = req.params;
    await deleteLeaveService(Number(id), orgId);

    ResponseHandler.success(req, res, 'Leave deleted successfully', 200);
  } catch (error) {
    console.error('Error deleting leave:', error);
    ResponseHandler.failure(req, res, 'An error occurred while deleting the leave', 500, error instanceof Error ? error : undefined);
  }
};