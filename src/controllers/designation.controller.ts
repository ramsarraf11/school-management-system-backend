import { Request, Response } from 'express';
import {
  createDesignationService,
  getAllDesignationsService,
  getDesignationByIdService,
  updateDesignationService,
  deleteDesignationService,
} from '../services/designation.service';
import { ResponseHandler } from '../utils/response.handler';

/**
 * Create a new designation.
 */
export const createDesignation = async (req: Request, res: Response): Promise<void> => {
  try {
    const { designationName, description } = req.body;
    const organizationId = req.user.organizationId; // Extract organizationId from the authenticated user

    const designation = await createDesignationService({
      designationName,
      description,
      organizationId,
    });

    ResponseHandler.success(req, res, 'Designation created successfully', 201, designation);
  } catch (error) {
    console.error('Error creating designation:', error);
    ResponseHandler.failure(req, res, 'An error occurred while creating the designation', 500, error instanceof Error ? error : undefined);
  }
};

/**
 * Get all designations.
 */
export const getAllDesignations = async (req: Request, res: Response): Promise<void> => {
  try {
    const organizationId = req.user.organizationId; // Extract organizationId from the authenticated user

    const designations = await getAllDesignationsService(organizationId);
    ResponseHandler.success(req, res, 'Designations retrieved successfully', 200, designations);
  } catch (error) {
    console.error('Error fetching designations:', error);
    ResponseHandler.failure(req, res, 'An error occurred while fetching designations', 500, error instanceof Error ? error : undefined);
  }
};

/**
 * Get a designation by its ID.
 */
export const getDesignationById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const organizationId = req.user.organizationId; // Extract organizationId from the authenticated user

    const designation = await getDesignationByIdService(Number(id), organizationId);
    if (!designation) {
      ResponseHandler.failure(req, res, 'Designation not found', 404);
      return;
    }

    ResponseHandler.success(req, res, 'Designation retrieved successfully', 200, designation);
  } catch (error) {
    console.error('Error fetching designation:', error);
    ResponseHandler.failure(req, res, 'An error occurred while fetching the designation', 500, error instanceof Error ? error : undefined);
  }
};

/**
 * Update a designation by its ID.
 */
export const updateDesignation = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const organizationId = req.user.organizationId; // Extract organizationId from the authenticated user

    const updatedDesignation = await updateDesignationService(Number(id), req.body, organizationId);
    ResponseHandler.success(req, res, 'Designation updated successfully', 200, updatedDesignation);
  } catch (error) {
    console.error('Error updating designation:', error);
    ResponseHandler.failure(req, res, 'An error occurred while updating the designation', 500, error instanceof Error ? error : undefined);
  }
};

/**
 * Delete a designation by its ID.
 */
export const deleteDesignation = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const organizationId = req.user.organizationId; // Extract organizationId from the authenticated user

    await deleteDesignationService(Number(id), organizationId);
    ResponseHandler.success(req, res, 'Designation deleted successfully', 200);
  } catch (error) {
    console.error('Error deleting designation:', error);
    ResponseHandler.failure(req, res, 'An error occurred while deleting the designation', 500, error instanceof Error ? error : undefined);
  }
};