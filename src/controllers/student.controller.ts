import { Request, Response } from 'express';
import {
  createStudentService,
  getAllStudentsService,
  getStudentByIdService,
  updateStudentService,
  deleteStudentService,
  getAdmissionReportService
} from '../services/student.service';
import { ResponseHandler } from '../utils/response.handler';

/**
 * Create a new student.
 */
export const createStudent = async (req: Request, res: Response): Promise<void> => {
  try {
    const { ecNumber, admissionNumber, udiseNumber, aadharNumber, panNumber, firstName, lastName, dateOfBirth, email, mobileNumber, class: studentClass, section, rollNumber, gender, religion } = req.body;
    const organizationId = req.user.organizationId; // Extract organizationId from the authenticated user

    const student = await createStudentService({
      ecNumber,
      admissionNumber,
      udiseNumber,
      aadharNumber,
      panNumber,
      firstName,
      lastName,
      dateOfBirth,
      email,
      mobileNumber,
      class: studentClass,
      section,
      rollNumber,
      gender,
      religion,
      organizationId,
    });

    ResponseHandler.success(req, res, 'Student onboarded successfully', 201, student);
  } catch (error) {
    console.error('Error creating student:', error);
    ResponseHandler.failure(req, res, 'An error occurred while creating the student', 500, error instanceof Error ? error : undefined);
  }
};

/**
 * Get all students.
 */
export const getAllStudents = async (req: Request, res: Response): Promise<void> => {
  try {
    const organizationId = req.user.organizationId; // Extract organizationId from the authenticated user

    const students = await getAllStudentsService(organizationId);
    ResponseHandler.success(req, res, 'Students retrieved successfully', 200, students);
  } catch (error) {
    console.error('Error fetching students:', error);
    ResponseHandler.failure(req, res, 'An error occurred while fetching students', 500, error instanceof Error ? error : undefined);
  }
};

/**
 * Get a student by its ID.
 */
export const getStudentById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const organizationId = req.user.organizationId; // Extract organizationId from the authenticated user

    const student = await getStudentByIdService(Number(id), organizationId);
    if (!student) {
      ResponseHandler.failure(req, res, 'Student not found', 404);
      return;
    }

    ResponseHandler.success(req, res, 'Student retrieved successfully', 200, student);
  } catch (error) {
    console.error('Error fetching student:', error);
    ResponseHandler.failure(req, res, 'An error occurred while fetching the student', 500, error instanceof Error ? error : undefined);
  }
};

/**
 * Update a student by its ID.
 */
export const updateStudent = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const organizationId = req.user.organizationId; // Extract organizationId from the authenticated user

    const updatedStudent = await updateStudentService(Number(id), req.body, organizationId);
    ResponseHandler.success(req, res, 'Student updated successfully', 200, updatedStudent);
  } catch (error) {
    console.error('Error updating student:', error);
    ResponseHandler.failure(req, res, 'An error occurred while updating the student', 500, error instanceof Error ? error : undefined);
  }
};

/**
 * Delete a student by its ID.
 */
export const deleteStudent = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const organizationId = req.user.organizationId; // Extract organizationId from the authenticated user

    await deleteStudentService(Number(id), organizationId);
    ResponseHandler.success(req, res, 'Student deleted successfully', 200);
  } catch (error) {
    console.error('Error deleting student:', error);
    ResponseHandler.failure(req, res, 'An error occurred while deleting the student', 500, error instanceof Error ? error : undefined);
  }
};

export const getAdmissionReport = async (req: Request, res: Response): Promise<void> => {
  try {
    const { startDate, endDate, class: studentClass, section, studentName } = req.query;

    const organizationId = req.user.organizationId; // Extract organizationId from the authenticated user

    const report = await getAdmissionReportService({
      startDate: startDate as string,
      endDate: endDate as string,
      class: studentClass as string,
      section: section as string,
      studentName: studentName as string,
      organizationId,
    });

    ResponseHandler.success(req, res, 'Admission report fetched successfully', 200, report);
  } catch (error) {
    console.error('Error fetching admission report:', error);
    ResponseHandler.failure(req, res, 'An error occurred while fetching the admission report', 500, error instanceof Error ? error : undefined);
  }
};