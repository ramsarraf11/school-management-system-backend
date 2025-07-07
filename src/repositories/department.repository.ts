import Department from '../models/department.model';

/**
 * Create a new department.
 */
export const createDepartment = async (data: any): Promise<Department> => {
  return await Department.create(data);
};

/**
 * Get all departments for an organization.
 */
export const getAllDepartments = async (organizationId: number): Promise<Department[]> => {
  return await Department.findAll({ where: { organizationId } });
};

/**
 * Get a department by its ID.
 */
export const getDepartmentById = async (id: number, organizationId: number): Promise<Department | null> => {
  return await Department.findOne({ where: { id, organizationId } });
};

/**
 * Update a department by its ID.
 */
export const updateDepartment = async (id: number, data: any): Promise<[any]> => {
  return await Department.update(data, { where: { id } });
};

/**
 * Delete a department by its ID.
 */
export const deleteDepartment = async (id: number): Promise<number> => {
  return await Department.destroy({ where: { id } });
};