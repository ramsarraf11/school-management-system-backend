import {
  createStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
} from "../repositories/student.repository";
import * as StudentRepo from "../repositories/student.repository";
import Organization from "../models/organization.model";
import { ApiError } from "../utils/api.error";
import Student from "../models/student.model";
import User from "../models/user.model";
import Class from '../models/class.model';

interface CreateStudentInput {
  admissionNumber: string;
  aadharNumber?: string;
  firstName: string;
  middleName?: string;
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
  classId: string;
}

export const createStudentService = async (data: any) => {
  let userId = data.userId;
  let classId = data.classId;

  // fetch organizationId from the user table
  const user = await User.findOne({ where: { Id: userId } });
  if (!user) {
    throw new ApiError(404, "User not found");
  }

  const selectedClass = await Class.findByPk(classId);
  if (!selectedClass) {
    throw new ApiError(404, "Class not found");
  }

  // Attach organizationId and class fee to data
  data.organizationId = user.OrganizationId;
  data.classFee = selectedClass.Fee;

  // Call repository to create the student
  const student = await createStudent(data);
  return student;
};

export const getAllStudentsService = async (organizationId: number) => {
  return await getAllStudents(organizationId);
};

export const getStudentByIdService = async (
  id: string,
  organizationId: number
) => {
  return await getStudentById(id, organizationId);
};

export const updateStudentService = async (
  id: string,
  data: Partial<CreateStudentInput>
) => {
  // Step 1: Fetch student to get organizationId
  const student = await Student.findByPk(id);
  if (!student) {
    throw new ApiError(404, "Student not found");
  }

  const organizationId = student.OrganizationId;
  if (!organizationId) {
    throw new ApiError(400, "Student does not belong to any organization");
  }

  // Step 2: Proceed to update student
  return await updateStudent(id, data, organizationId);
};

export const deleteStudentService = async (
  id: string,
  organizationId: number
) => {
  return await deleteStudent(id, organizationId);
};

export const getAdmissionReportService = async (filters: any) => {
  const data = await StudentRepo.getAdmissionReport(filters);
  return data;
};

// export const createStudentIdCardService = async (data: any) => {
//   return await createStudentIdCard(data);
// };
