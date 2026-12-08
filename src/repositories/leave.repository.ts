import Leave from '../models/leave.model';
import Employee from '../models/employee.model';
import { toPascalKeys } from '../utils/case.util';

/**
 * Create a new leave.
 */
export const createLeave = async (data: any): Promise<Leave> => {
  return await Leave.create(toPascalKeys(data));
};

/**
 * Get all leaves for an organization.
 */
export const getAllLeaves = async (organizationId: number): Promise<Leave[]> => {
  return await Leave.findAll({ include: [{ model: Employee, where: { OrganizationId: organizationId } }] });
};

/**
 * Get a leave by its ID.
 */
export const getLeaveById = async (id: number, organizationId: number): Promise<Leave | null> => {
  return await Leave.findOne({ where: { Id: id }, include: [{ model: Employee, where: { OrganizationId: organizationId } }] });
};

/**
 * Update a leave by its ID.
 */
export const updateLeave = async (id: number, data: any): Promise<[any]> => {
  return await Leave.update(toPascalKeys(data), { where: { Id: id } });
};

/**
 * Delete a leave by its ID.
 */
export const deleteLeave = async (id: number): Promise<number> => {
  return await Leave.destroy({ where: { Id: id } });
};