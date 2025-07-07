import Designation from '../models/designation.model';

/**
 * Create a new designation.
 */
export const createDesignation = async (data: any): Promise<Designation> => {
  return await Designation.create(data);
};

/**
 * Get all designations for an organization.
 */
export const getAllDesignations = async (organizationId: number): Promise<Designation[]> => {
  return await Designation.findAll({ where: { organizationId } });
};

/**
 * Get a designation by its ID.
 */
export const getDesignationById = async (id: number, organizationId: number): Promise<Designation | null> => {
  return await Designation.findOne({ where: { id, organizationId } });
};

/**
 * Update a designation by its ID.
 */
export const updateDesignation = async (id: number, data: any): Promise<any> => {
  return await Designation.update(data, { where: { id } });
};

/**
 * Delete a designation by its ID.
 */
export const deleteDesignation = async (id: number): Promise<number> => {
  return await Designation.destroy({ where: { id } });
};