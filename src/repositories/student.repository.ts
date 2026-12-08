import Student from '../models/student.model';
import FeePayment from '../models/fee.payment.model';
import StudentFee from '../models/student.fee.model';
import { Op } from 'sequelize';
import { randomUUID } from 'crypto';
import { removeLinkedLogin } from '../services/login.provision';
import { ResponseHandler } from '../utils/response.handler';
import { toPascalKeys, STUDENT_KEY_OPTIONS } from '../utils/case.util';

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
}

export const createStudent = async (data: any) => {
  const payload = toPascalKeys(data, STUDENT_KEY_OPTIONS);
  // Id is a string PK without a DB default; generate one when the client doesn't provide it
  payload.Id = payload.Id ?? randomUUID();
  const createdStudent = await Student.create(payload);
  const fullStudent = await Student.findByPk(createdStudent.Id);
  return fullStudent;
};

export const getAllStudents = async (organizationId: number) => {
  return await Student.findAll({ where: { OrganizationId: organizationId } });
};

export const getStudentById = async (id: string, organizationId: number) => {
  return await Student.findOne({ where: { Id: id, OrganizationId: organizationId } });
};

export const updateStudent = async (id: string, data: any, organizationId: number) => {
  const student = await Student.findOne({ where: { Id: id, OrganizationId: organizationId } });
  if (!student) {
    throw new Error('Student not found');
  }
  return await student.update(toPascalKeys(data, STUDENT_KEY_OPTIONS));
};

export const deleteStudent = async (id: string, organizationId: number) => {
  const student = await Student.findOne({ where: { Id: id, OrganizationId: organizationId } });
  if (!student) {
    throw new Error('Student not found');
  }
  return await Student.sequelize!.transaction(async (transaction) => {
    await FeePayment.destroy({ where: { StudentId: id }, transaction });
    await StudentFee.destroy({ where: { StudentId: id }, transaction });
    await removeLinkedLogin('StudentId', id, transaction);
    return await student.destroy({ transaction });
  });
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
        OrganizationId: orgId
      }
    })
  } catch (error) {
    console.log(error)
  }
}