import Leave from '../models/leave.model';

/**
 * Create a new leave.
 */
export const createLeave = async (data: any): Promise<Leave> => {
  return await Leave.create(data);
};

/**
 * Get all leaves for an organization.
 */
export const getAllLeaves = async (organizationId: number): Promise<Leave[]> => {
  return await Leave.findAll({ where: { organizationId } });
};

/**
 * Get a leave by its ID.
 */
export const getLeaveById = async (id: number, organizationId: number): Promise<Leave | null> => {
  return await Leave.findOne({ where: { id, organizationId } });
};

/**
 * Update a leave by its ID.
 */
export const updateLeave = async (id: number, data: any): Promise<[any]> => {
  return await Leave.update(data, { where: { id } });
};

/**
 * Delete a leave by its ID.
 */
export const deleteLeave = async (id: number): Promise<number> => {
  return await Leave.destroy({ where: { id } });
};