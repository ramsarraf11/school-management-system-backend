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
import Student from '../models/student.model';
import Organization from '../models/organization.model';
import User from '../models/user.model';

/**
 * Create a new student.
 */
export const createStudent = async (req: Request, res: Response): Promise<void> => {
  try {

    // const profilePhotoUrl = (req.file as any)?.path;
    const profilePhotoUrl = (req.files as any)?.['profilePhoto']?.[0]?.path;
    // const signature = req.files?.['signature']?.[0]?.path || null;
    // const uploadFiles = req.files?.['uploadFiles']?.map((file: any) => file.path) || [];

    // const student = { ...req, profilePhotoUrl };
    // const student = { ...req.body, profilePhotoUrl };
    const student = { ...req.body, profilePhotoUrl, user: req.user };
    const data = await createStudentService(student);
    ResponseHandler.success(req, res, 'Student onboarded successfully', 201, data);
  } catch (error) {
    console.error('Error creating student:', error);
    // req.flash('error', 'Failed Student onboarded');
    ResponseHandler.failure(req, res, 'An error occurred while creating the student', 500, error instanceof Error ? error : undefined);
  }
};

/**
 * Get all students.
 */
export const getAllStudents = async (req: Request, res: Response): Promise<void> => {
  try {
    const organizationId = req.user.organizationId;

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
    const id = req.params.id;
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

export const updateStudent = async (req: Request, res: Response) => {
  try {
    // Use new uploaded files or retain existing
    const profilePhotoUrl = (req.files as any)?.['profilePhoto']?.[0]?.path;

    const signatureUrl = (req.files as any)?.['signatureUrl']?.[0]?.path;
    const uploadFilesUrl = (req.files as any)?.['uploadFilesUrl']?.[0]?.path;

    const Id = req.params.id;
    const data = {
      ...req.body,
      profilePhotoUrl,
      signatureUrl,
      uploadFilesUrl,
    } 

    const updatedStudent = await updateStudentService(Id, data);

    if (!updatedStudent) {
      return res.status(404).send('Failed to update student');
    }

    ResponseHandler.success(req, res, 'Student updated successfully', 200, updatedStudent);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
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

// export const saveStudentIdCardDetails = async (req: Request, res: Response): Promise<void> => {
//   try {
//     const studentIdCardData = req.body;
//     const savedData = await createStudentIdCardService(studentIdCardData);

//     res.status(201).json({
//       message: 'Student ID Card details saved successfully',
//       data: savedData,
//     });
//     return
//   } catch (error) {
//     console.error('Error saving Student ID Card details:', error);
//     res.status(500).json({ message: 'An error occurred while saving the details.' });
//   }
// };

// export const updateSchoolIdCardSettings = async (req: Request, res: Response): Promise<void> => {
//   try {
//     const schoolSettingsData = req.body;
//     const updatedSettings = await updateSchoolSettingsService(schoolSettingsData);

//     res.status(200).json({
//       message: 'School ID Card settings updated successfully',
//       data: updatedSettings,
//     });
//   } catch (error) {
//     console.error('Error updating School ID Card settings:', error);
//     res.status(500).json({ message: 'An error occurred while updating the settings.' });
//   }
// };