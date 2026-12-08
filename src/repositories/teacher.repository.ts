import Teacher from '../models/teacher.model';
import { toPascalKeys } from '../utils/case.util';

/**
 * Create a new teacher.
 */
export const createTeacher = async (data: any): Promise<Teacher> => {
  return await Teacher.create(toPascalKeys(data));
};

/**
 * Get all teachers for an organization.
 */
export const getAllTeachers = async (organizationId: number): Promise<Teacher[]> => {
  return await Teacher.findAll({ where: { OrganizationId: organizationId } });
};

/**
 * Get a teacher by its ID.
 */
export const getTeacherById = async (id: number, organizationId: number): Promise<Teacher | null> => {
  return await Teacher.findOne({ where: { Id: id, OrganizationId: organizationId } });
};

/**
 * Update a teacher by its ID.
 */
export const updateTeacher = async (id: number, data: any): Promise<[any]> => {
  return await Teacher.update(toPascalKeys(data), { where: { Id: id } });
};

/**
 * Delete a teacher by its ID.
 */
export const deleteTeacher = async (id: number): Promise<number> => {
  return await Teacher.destroy({ where: { Id: id } });
};