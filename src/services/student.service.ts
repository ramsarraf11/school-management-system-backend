import {
  createStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
} from '../repositories/student.repository';
import * as StudentRepo from '../repositories/student.repository';
import Organization from '../models/organization.model';
import { ApiError } from '../utils/api.error';
import Student from '../models/student.model';


interface CreateStudentInput {
  ecNumber: string;
  admissionNumber: string;
  udiseNumber?: string;
  aadharNumber?: string;
  panNumber?: string;
  firstName: string;
  lastName: string;
  dateOfBirth: Date;
  email: string;
  mobileNumber?: string;
  class: string;
  section: string;
  rollNumber: string;
  gender: string;
  religion?: string;
  organizationId: number;
}

export const createStudentService = async (data: any) => {
  let organizationId = data.organizationId;

  // If no organizationId, try to fetch it using email
  if (!organizationId) {
    const adminEmail = data.schoolEmail;
    if (!adminEmail) {
      throw new ApiError(400, 'Email is required to determine organization.');
    }

    const organization = await Organization.findOne({ where: { email: adminEmail } });
    if (!organization) {
      throw new ApiError(404, 'No organization found with the provided email.');
    }

    organizationId = organization.id;
  }

  // Attach organizationId to data
  data.organizationId = organizationId;

  // Call repository to create the student
  return await createStudent(data);
};

export const getAllStudentsService = async (organizationId: number) => {
  return await getAllStudents(organizationId);
};

export const getStudentByIdService = async (id: number, organizationId: number) => {
  return await getStudentById(id, organizationId);
};

export const updateStudentService = async (id: number, data: Partial<CreateStudentInput>) => {
  // Step 1: Fetch student to get organizationId
  const student = await Student.findByPk(id);

  if (!student) {
    throw new ApiError(404, 'Student not found');
  }

  const organizationId = student.organizationId;

  if (!organizationId) {
    throw new ApiError(400, 'Student does not belong to any organization');
  }

  // Step 2: Proceed to update student
  return await updateStudent(id, data, organizationId);
};

export const deleteStudentService = async (id: number, organizationId: number) => {
  return await deleteStudent(id, organizationId);
};

export const getAdmissionReportService = async (filters: {
  startDate: string;
  endDate: string;
  class: string;
  section: string;
  studentName: string;
  organizationId: number;
}) => {
  return await StudentRepo.getAdmissionReport(filters);
};

// export const createStudentIdCardService = async (data: any) => {
//   return await createStudentIdCard(data);
// };