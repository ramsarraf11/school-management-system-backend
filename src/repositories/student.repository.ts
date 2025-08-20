import Student from '../models/student.model';
import { Op } from 'sequelize';
import { ResponseHandler } from '../utils/response.handler';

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

export const createStudent = async (data: any) => {
  const createdStudent = await Student.create(data);
  const fullStudent = await Student.findByPk(createdStudent.id);
  return fullStudent;
};

export const getAllStudents = async (organizationId: number) => {
  return await Student.findAll({ where: { organizationId } });
};

export const getStudentById = async (id: number, organizationId: number) => {
  return await Student.findOne({ where: { id, organizationId } });
};

export const updateStudent = async (id: number, data: Partial<CreateStudentInput>, organizationId: number) => {
  const student = await Student.findOne({ where: { id, organizationId } });
  if (!student) {
    throw new Error('Student not found');
  }
  return await student.update(data);
};

export const deleteStudent = async (id: number, organizationId: number) => {
  const student = await Student.findOne({ where: { id, organizationId } });
  if (!student) {
    throw new Error('Student not found');
  }
  return await student.destroy();
};

// export const getAdmissionReport = async (filters: {
//   startDate?: string;
//   endDate?: string;
//   class?: string;
//   organizationId: number;
// }) => {
//   try {
//     const whereClause: any = {
//       organizationId: filters.organizationId,
//     };

//     if (filters.startDate && filters.endDate) {
//       whereClause.createdAt = {
//         [Op.gte]: new Date(filters.startDate),
//         [Op.lte]: new Date(filters.endDate),
//       };
//     }

//     if (filters.class) {
//       whereClause.class = filters.class;
//     }

//     return await Student.findAll({
//       where: whereClause,
//       attributes: [
//         'admissionNumber',
//         'createdAt',
//         'firstName',
//         'lastName',
//         'class',
//         'rollNumber',
//         // Include fee columns when available
//       ],
//       order: [['createdAt', 'ASC']],
//     });
//   } catch (error: any) {
//     console.error('[ERROR] getAdmissionReport failed:', error?.message || error);
//     throw new Error('Failed to fetch admission report');
//   }
// };

export const getAdmissionReport = async (filters: any) => {
  try {
    const orgId = filters.organizationId;
    return await Student.findAll({
      where: {
        organizationId: orgId
      }
    })
  } catch (error) {
    console.log(error)
  }
}