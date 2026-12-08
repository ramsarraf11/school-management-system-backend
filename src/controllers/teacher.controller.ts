import { Request, Response } from 'express';
import {
    createTeacherService,
    getAllTeachersService,
    getTeacherByIdService,
    updateTeacherService,
    deleteTeacherService,
} from '../services/teacher.services';
import { ResponseHandler } from '../utils/response.handler';
import { issueTeacherLogin } from '../services/login.provision';

/**
 * Create a new teacher.
 */
export const createTeacher = async (req: Request, res: Response): Promise<void> => {
    try {
        const { name, email, mobileNumber, subject } = req.body;
        const organizationId = req.user.organizationId;

        const teacher = await createTeacherService({ name, email, mobileNumber, subject, organizationId });
        const credentials = await issueTeacherLogin(teacher);
        ResponseHandler.success(req, res, 'Teacher created successfully', 201, { ...teacher.toJSON(), credentials });
    } catch (error) {
        console.error('Error creating teacher:', error);
        ResponseHandler.failure(req, res, 'An error occurred while creating the teacher', 500, error instanceof Error ? error : undefined);
    }
};

/**
 * Get all teachers.
 */
export const getAllTeachers = async (req: Request, res: Response): Promise<void> => {
    try {
        const organizationId = req.user.organizationId; // Extract organizationId from the authenticated user

        const teachers = await getAllTeachersService(organizationId);
        ResponseHandler.success(req, res, 'Teachers retrieved successfully', 200, teachers);
    } catch (error) {
        console.error('Error fetching teachers:', error);
        ResponseHandler.failure(req, res, 'An error occurred while fetching teachers', 500, error instanceof Error ? error : undefined);
    }
};

/**
 * Get a teacher by its ID.
 */
export const getTeacherById = async (req: Request, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const organizationId = req.user.organizationId; // Extract organizationId from the authenticated user

        const teacher = await getTeacherByIdService(Number(id), organizationId);
        if (!teacher) {
            ResponseHandler.failure(req, res, 'Teacher not found', 404);
            return;
        }

        ResponseHandler.success(req, res, 'Teacher retrieved successfully', 200, teacher);
    } catch (error) {
        console.error('Error fetching teacher:', error);
        ResponseHandler.failure(req, res, 'An error occurred while fetching the teacher', 500, error instanceof Error ? error : undefined);
    }
};

/**
 * Update a teacher by its ID.
 */
export const updateTeacher = async (req: Request, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const organizationId = req.user.organizationId; // Extract organizationId from the authenticated user

        const updatedTeacher = await updateTeacherService(Number(id), req.body, organizationId);
        ResponseHandler.success(req, res, 'Teacher updated successfully', 200, updatedTeacher);
    } catch (error) {
        console.error('Error updating teacher:', error);
        ResponseHandler.failure(req, res, 'An error occurred while updating the teacher', 500, error instanceof Error ? error : undefined);
    }
};

/**
 * Delete a teacher by its ID.
 */
export const deleteTeacher = async (req: Request, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const organizationId = req.user.organizationId; // Extract organizationId from the authenticated user

        await deleteTeacherService(Number(id), organizationId);
        ResponseHandler.success(req, res, 'Teacher deleted successfully', 200);
    } catch (error) {
        console.error('Error deleting teacher:', error);
        ResponseHandler.failure(req, res, 'An error occurred while deleting the teacher', 500, error instanceof Error ? error : undefined);
    }
};