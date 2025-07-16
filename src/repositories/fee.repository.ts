import FeeType from '../models/fee.type.model';
import StudentFee from '../models/student.fee.model';
import FeePayment from '../models/fee.payment.model';
import Student from '../models/student.model';

export const createFeeTypeRepo = async (data: any) => {
  return await FeeType.create(data);
};

export const getAllFeeTypesRepo = async () => {
  return await FeeType.findAll();
};

export const checkFeeAssignedRepo = async (studentId: number, feeTypeId: number, session: string) => {
  return await StudentFee.findOne({ where: { studentId, feeTypeId, session } });
};

export const assignFeeRepo = async (data: any) => {
  return await StudentFee.create(data);
};

export const collectFeeRepo = async (data: any) => {
  return await FeePayment.create(data);
};

export const getStudentWithFeesAndPaymentsRepo = async (studentId: number) => {
  const student = await Student.findByPk(studentId);
  if (!student) throw new Error('Student not found');

  const assignedFees = await StudentFee.findAll({
    where: { studentId },
    include: ['feeType'],
  });

  const payments = await FeePayment.findAll({
    where: { studentId },
    include: ['feeType'],
  });

  return { student, assignedFees, payments };
};
