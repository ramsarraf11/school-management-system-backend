import Class from '../models/class.model';
import Student from '../models/student.model';

/**
 * Create a new class
 */
export const createClass = async (data: any) => {
  return await Class.create(data);
};

/**
 * Get all classes for an organization
 */
export const getClasses = async (organizationId: number) => {
  return await Class.findAll({ where: { organizationId } });
};

/**
 * Get class by ID and organization
 */
export const getClassById = async (id: number) => {
  return await Class.findOne({ where: { id } });
};

/**
 * Update class by ID and organization
 */
export const updateClass = async (id: number, data: any) => {
  const classItem = await getClassById(id);
  if (!classItem) return null;

  await classItem.update(data);
  return classItem;
};

/**
 * Delete class by ID
 */
export const deleteClass = async (id: number) => {
  const classItem = await getClassById(id);
  if (!classItem) return false;

  // First delete students belonging to this class
  await Student.destroy({ where: { classId: id } });

  await classItem.destroy();
  return true;
};