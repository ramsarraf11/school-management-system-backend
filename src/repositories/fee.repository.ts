import FeeType from '../models/fee.type.model';
import StudentFee from '../models/student.fee.model';
import FeePayment from '../models/fee.payment.model';
import Student from '../models/student.model';
import { toPascalKeys } from '../utils/case.util';

export const createFeeTypeRepo = async (data: any) => {
  return await FeeType.create(toPascalKeys(data));
};

export const getAllFeeTypesRepo = async () => {
  return await FeeType.findAll();
};

export const checkFeeAssignedRepo = async (studentId: string, feeTypeId: number, session: string) => {
  return await StudentFee.findOne({ where: { StudentId: studentId, FeeTypeId: feeTypeId, Session: session } });
};

export const assignFeeRepo = async (data: any) => {
  return await StudentFee.create(toPascalKeys(data));
};

export const collectFeeRepo = async (data: any) => {
  return await FeePayment.create(toPascalKeys(data));
};

export const getStudentWithFeesAndPaymentsRepo = async (studentId: string) => {
  const student = await Student.findByPk(studentId);
  if (!student) throw new Error('Student not found');

  const assignedFees = await StudentFee.findAll({
    where: { StudentId: studentId },
    include: ['feeType'],
  });

  const payments = await FeePayment.findAll({
    where: { StudentId: studentId },
    include: ['feeType'],
  });

  return { student, assignedFees, payments };
};

const studentInclude = (organizationId: number) => ({
  model: Student,
  as: 'student',
  where: { OrganizationId: organizationId },
  attributes: ['Id', 'AdmissionNumber', 'FirstName', 'LastName', 'Class', 'Section'],
});

export const getAllPaymentsRepo = async (organizationId: number) => {
  return await FeePayment.findAll({
    include: [studentInclude(organizationId), 'feeType'],
    order: [['PaidOn', 'DESC']],
  });
};

export const getAllAssignmentsRepo = async (organizationId: number) => {
  return await StudentFee.findAll({
    include: [studentInclude(organizationId), 'feeType'],
    order: [['Id', 'DESC']],
  });
};
