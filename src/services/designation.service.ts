import Designation from '../models/designation.model';
import { toPascalKeys } from '../utils/case.util';

/**
 * Create a new designation.
 */
export const createDesignationService = async (data: any): Promise<Designation> => {
  return await Designation.create(toPascalKeys(data));
};

/**
 * Get all designations for an organization.
 */
export const getAllDesignationsService = async (organizationId: number): Promise<Designation[]> => {
  return await Designation.findAll({ where: { OrganizationId: organizationId } });
};

/**
 * Get a designation by its ID.
 */
export const getDesignationByIdService = async (id: number, organizationId: number): Promise<Designation | null> => {
  return await Designation.findOne({ where: { Id: id, OrganizationId: organizationId } });
};

/**
 * Update a designation by its ID.
 */
export const updateDesignationService = async (id: number, data: any, organizationId: number): Promise<Designation | null> => {
  const designation = await getDesignationByIdService(id, organizationId);
  if (!designation) return null;

  await designation.update(toPascalKeys(data));
  return designation;
};

/**
 * Delete a designation by its ID.
 */
export const deleteDesignationService = async (id: number, organizationId: number): Promise<void> => {
  const designation = await getDesignationByIdService(id, organizationId);
  if (designation) await designation.destroy();
};