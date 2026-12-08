import {
  createFeeTypeRepo,
  getAllFeeTypesRepo,
  assignFeeRepo,
  checkFeeAssignedRepo,
  collectFeeRepo,
  getStudentWithFeesAndPaymentsRepo,
  getAllPaymentsRepo,
  getAllAssignmentsRepo
} from '../repositories/fee.repository';

export const createFeeTypeService = async (data: any) => {
  return await createFeeTypeRepo(data);
};

export const getAllFeeTypesService = async () => {
  return await getAllFeeTypesRepo();
};

export const assignFeesToStudentService = async (data: any) => {
  const { studentId, feeTypeId, session } = data;
  const alreadyAssigned = await checkFeeAssignedRepo(studentId, feeTypeId, session);

  if (alreadyAssigned) {
    throw new Error('Fee already assigned to student for this session');
  }

  return await assignFeeRepo(data);
};

export const collectFeeService = async (data: any) => {
  return await collectFeeRepo(data);
};

export const getStudentFeeReportService = async (studentId: string) => {
  return await getStudentWithFeesAndPaymentsRepo(studentId);
};

export const getAllPaymentsService = async (organizationId: number) => {
  return await getAllPaymentsRepo(organizationId);
};

export const getAllAssignmentsService = async (organizationId: number) => {
  return await getAllAssignmentsRepo(organizationId);
};
