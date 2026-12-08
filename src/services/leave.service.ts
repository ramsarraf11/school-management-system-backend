import * as LeaveRepo from '../repositories/leave.repository';

/**
 * Create a new leave.
 */
export const createLeaveService = async (data: any) => {
  return await LeaveRepo.createLeave(data);
};

/**
 * Get all leaves for an organization.
 */
export const getAllLeavesService = async (organizationId: number) => {
  return await LeaveRepo.getAllLeaves(organizationId);
};

/**
 * Get a leave by its ID.
 */
export const getLeaveByIdService = async (id: number, organizationId: number) => {
  return await LeaveRepo.getLeaveById(id, organizationId);
};

/**
 * Update a leave by its ID.
 */
export const updateLeaveService = async (id: number, data: any, organizationId: any) => {
  return await LeaveRepo.updateLeave(id, data);
};

/**
 * Delete a leave by its ID.
 */
export const deleteLeaveService = async (id: number, organizationId: any) => {
  return await LeaveRepo.deleteLeave(id);
};