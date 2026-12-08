import Teacher from '../models/teacher.model';
import { toPascalKeys } from '../utils/case.util';
import { removeLinkedLogin } from './login.provision';

/**
 * Create a new teacher.
 */
export const createTeacherService = async (data: any): Promise<Teacher> => {
  return await Teacher.create(toPascalKeys(data));
};

/**
 * Get all teachers for an organization.
 */
export const getAllTeachersService = async (organizationId: number): Promise<Teacher[]> => {
  return await Teacher.findAll({ where: { OrganizationId: organizationId } });
};

/**
 * Get a teacher by its ID.
 */
export const getTeacherByIdService = async (id: number, organizationId: number): Promise<Teacher | null> => {
  return await Teacher.findOne({ where: { Id: id, OrganizationId: organizationId } });
};

/**
 * Update a teacher by its ID.
 */
export const updateTeacherService = async (id: number, data: any, organizationId: number): Promise<Teacher | null> => {
  const teacher = await getTeacherByIdService(id, organizationId);
  if (!teacher) return null;

  await teacher.update(toPascalKeys(data));
  return teacher;
};

/**
 * Delete a teacher by its ID.
 */
export const deleteTeacherService = async (id: number, organizationId: number): Promise<void> => {
  const teacher = await getTeacherByIdService(id, organizationId);
  if (teacher) {
    await removeLinkedLogin('TeacherId', teacher.Id);
    await teacher.destroy();
  }
};