import Department from '../models/department.model';
import { toPascalKeys } from '../utils/case.util';

/**
 * Create a new department.
 */
export const createDepartmentService = async (data: any): Promise<Department> => {
  return await Department.create(toPascalKeys(data));
};

/**
 * Get all departments for an organization.
 */
export const getAllDepartmentsService = async (organizationId: number): Promise<Department[]> => {
  return await Department.findAll({ where: { OrganizationId: organizationId } });
};

/**
 * Get a department by its ID.
 */
export const getDepartmentByIdService = async (id: number, organizationId: number): Promise<Department | null> => {
  return await Department.findOne({ where: { Id: id, OrganizationId: organizationId } });
};

/**
 * Update a department by its ID.
 */
export const updateDepartmentService = async (id: number, data: any, organizationId: number): Promise<Department | null> => {
  const department = await getDepartmentByIdService(id, organizationId);
  if (!department) return null;

  await department.update(toPascalKeys(data));
  return department;
};

/**
 * Delete a department by its ID.
 */
export const deleteDepartmentService = async (id: number, organizationId: number): Promise<void> => {
  const department = await getDepartmentByIdService(id, organizationId);
  if (department) await department.destroy();
};