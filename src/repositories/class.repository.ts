import Class from '../models/class.model';
import Student from '../models/student.model';
import { toPascalKeys } from '../utils/case.util';

/**
 * Create a new class
 */
export const createClass = async (data: any) => {
  return await Class.create(toPascalKeys(data, { ignore: ['userId'] }));
};

/**
 * Get all classes for an organization
 */
export const getClasses = async (organizationId: number) => {
  return await Class.findAll({ where: { OrganizationId: organizationId } });
};

/**
 * Get class by ID and organization
 */
export const getClassById = async (id: number) => {
  return await Class.findOne({   where: { Id: id } });
};

/**
 * Update class by ID and organization
 */
export const updateClass = async (id: number, data: any) => {
  const classItem = await getClassById(id);
  if (!classItem) return null;

  await classItem.update(toPascalKeys(data));
  return classItem;
};

/**
 * Delete class by ID
 */
export const deleteClass = async (id: number) => {
  const classItem = await getClassById(id);
  if (!classItem) return false;

  // First delete students belonging to this class
  await Student.destroy({ where: { ClassId: id } });

  await classItem.destroy();
  return true;
};