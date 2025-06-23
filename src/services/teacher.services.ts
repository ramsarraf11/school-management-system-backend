import Teacher from '../models/teacher.model';

/**
 * Create a new teacher.
 */
export const createTeacherService = async (data: any): Promise<Teacher> => {
  return await Teacher.create(data);
};

/**
 * Get all teachers for an organization.
 */
export const getAllTeachersService = async (organizationId: number): Promise<Teacher[]> => {
  return await Teacher.findAll({ where: { organizationId } });
};

/**
 * Get a teacher by its ID.
 */
export const getTeacherByIdService = async (id: number, organizationId: number): Promise<Teacher | null> => {
  return await Teacher.findOne({ where: { id, organizationId } });
};

/**
 * Update a teacher by its ID.
 */
export const updateTeacherService = async (id: number, data: any, organizationId: number): Promise<Teacher | null> => {
  const teacher = await getTeacherByIdService(id, organizationId);
  if (!teacher) return null;

  await teacher.update(data);
  return teacher;
};

/**
 * Delete a teacher by its ID.
 */
export const deleteTeacherService = async (id: number, organizationId: number): Promise<void> => {
  const teacher = await getTeacherByIdService(id, organizationId);
  if (teacher) await teacher.destroy();
};