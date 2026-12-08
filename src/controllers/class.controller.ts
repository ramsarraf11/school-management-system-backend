import { Request, Response } from 'express';
import {
  createClassService,
  getClassesService,
  getClassByIdService,
  updateClassService,
  deleteClassService,
} from '../services/class.service';
import { ResponseHandler } from '../utils/response.handler';

/**
 * Create a new class.
 */
export const createClass = async (req: Request, res: Response): Promise<void> => {
  try {
    let userId = req.user.id;
    const classData = { ...req.body, userId };
    const data = await createClassService(classData);

    ResponseHandler.success(req, res, 'Class created successfully', 201, data);
  } catch (error) {
    console.error('Error creating class:', error);
    ResponseHandler.failure(req, res, 'An error occurred while creating the class', 500, error instanceof Error ? error : undefined);
  }
};

/**
 * Get all classes.
 */
export const getClasses = async (req: Request, res: Response): Promise<void> => {
  try {
    const organizationId = req.user.organizationId;
    const data = await getClassesService(organizationId ?? null);

    ResponseHandler.success(req, res, 'Classes retrieved successfully', 200, data);
  } catch (error) {
    console.error('Error fetching classes:', error);
    ResponseHandler.failure(req, res, 'An error occurred while fetching classes', 500, error instanceof Error ? error : undefined);
  }
};

/**
 * Get a class by its ID.
 */
export const getClassById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const data = await getClassByIdService(Number(id));
    if (!data) {
      ResponseHandler.failure(req, res, 'Class not found', 404);
      return;
    }

    ResponseHandler.success(req, res, 'Class retrieved successfully', 200, data);
  } catch (error) {
    console.error('Error fetching class:', error);
    ResponseHandler.failure(req, res, 'An error occurred while fetching the class', 500, error instanceof Error ? error : undefined);
  }
};

/**
 * Update a class by its ID.
 */
export const updateClass = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const data = await updateClassService(Number(id), req.body);
    ResponseHandler.success(req, res, 'Class updated successfully', 200, data);
  } catch (error) {
    console.error('Error updating class:', error);
    ResponseHandler.failure(req, res, 'An error occurred while updating the class', 500, error instanceof Error ? error : undefined);
  }
};


/**
 * Delete a class by its ID.
 */
export const deleteClass = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const success = await deleteClassService(Number(id));
    if (!success) {
      ResponseHandler.failure(req, res, 'Class not found', 404);
      return;
    }

    ResponseHandler.success(req, res, 'Class deleted successfully', 200);
  } catch (error) {
    console.error('Error deleting class:', error);
    ResponseHandler.failure(req, res, 'An error occurred while deleting the class', 500, error instanceof Error ? error : undefined);
  }
};