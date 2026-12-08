import { Request, Response } from 'express';
import {
  createDepartmentService,
  getAllDepartmentsService,
  getDepartmentByIdService,
  updateDepartmentService,
  deleteDepartmentService,
} from '../services/department.service';
import { ResponseHandler } from '../utils/response.handler';

/**
 * Create a new department.
 */
export const createDepartment = async (req: Request, res: Response): Promise<void> => {
  try {
    const { departmentName, description } = req.body;
    const organizationId = req.user.organizationId; // Extract organizationId from the authenticated user

    const department = await createDepartmentService({
      departmentName,
      description,
      organizationId,
    });

    ResponseHandler.success(req, res, 'Department created successfully', 201, department);
  } catch (error) {
    console.error('Error creating department:', error);
    ResponseHandler.failure(req, res, 'An error occurred while creating the department', 500, error instanceof Error ? error : undefined);
  }
};

/**
 * Get all departments.
 */
export const getAllDepartments = async (req: Request, res: Response): Promise<void> => {
  try {
    const organizationId = req.user.organizationId; // Extract organizationId from the authenticated user

    const departments = await getAllDepartmentsService(organizationId);
    ResponseHandler.success(req, res, 'Departments retrieved successfully', 200, departments);
  } catch (error) {
    console.error('Error fetching departments:', error);
    ResponseHandler.failure(req, res, 'An error occurred while fetching departments', 500, error instanceof Error ? error : undefined);
  }
};

/**
 * Get a department by its ID.
 */
export const getDepartmentById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const organizationId = req.user.organizationId; // Extract organizationId from the authenticated user

    const department = await getDepartmentByIdService(Number(id), organizationId);
    if (!department) {
      ResponseHandler.failure(req, res, 'Department not found', 404);
      return;
    }

    ResponseHandler.success(req, res, 'Department retrieved successfully', 200, department);
  } catch (error) {
    console.error('Error fetching department:', error);
    ResponseHandler.failure(req, res, 'An error occurred while fetching the department', 500, error instanceof Error ? error : undefined);
  }
};

/**
 * Update a department by its ID.
 */
export const updateDepartment = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const organizationId = req.user.organizationId; // Extract organizationId from the authenticated user

    const updatedDepartment = await updateDepartmentService(Number(id), req.body, organizationId);
    ResponseHandler.success(req, res, 'Department updated successfully', 200, updatedDepartment);
  } catch (error) {
    console.error('Error updating department:', error);
    ResponseHandler.failure(req, res, 'An error occurred while updating the department', 500, error instanceof Error ? error : undefined);
  }
};

/**
 * Delete a department by its ID.
 */
export const deleteDepartment = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const organizationId = req.user.organizationId; // Extract organizationId from the authenticated user

    await deleteDepartmentService(Number(id), organizationId);
    ResponseHandler.success(req, res, 'Department deleted successfully', 200);
  } catch (error) {
    console.error('Error deleting department:', error);
    ResponseHandler.failure(req, res, 'An error occurred while deleting the department', 500, error instanceof Error ? error : undefined);
  }
};