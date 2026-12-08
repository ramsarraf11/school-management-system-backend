import Department from '../models/department.model';
import { toPascalKeys } from '../utils/case.util';

/**
 * Create a new department.
 */
export const createDepartment = async (data: any): Promise<Department> => {
  return await Department.create(toPascalKeys(data));
};

/**
 * Get all departments for an organization.
 */
export const getAllDepartments = async (organizationId: number): Promise<Department[]> => {
  return await Department.findAll({ where: { OrganizationId: organizationId } });
};

/**
 * Get a department by its ID.
 */
export const getDepartmentById = async (id: number, organizationId: number): Promise<Department | null> => {
  return await Department.findOne({ where: { Id: id, OrganizationId: organizationId } });
};

/**
 * Update a department by its ID.
 */
export const updateDepartment = async (id: number, data: any): Promise<[any]> => {
  return await Department.update(toPascalKeys(data), { where: { Id: id } });
};

/**
 * Delete a department by its ID.
 */
export const deleteDepartment = async (id: number): Promise<number> => {
  return await Department.destroy({ where: { Id: id } });
};