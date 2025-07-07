import Shift from '../models/shift.model';

/**
 * Create a new shift.
 */
export const createShiftService = async (data: any): Promise<Shift> => {
  return await Shift.create(data);
};

/**
 * Get all shifts.
 */
export const getAllShiftsService = async (): Promise<Shift[]> => {
  return await Shift.findAll();
};

/**
 * Get a shift by its ID.
 */
export const getShiftByIdService = async (id: number): Promise<Shift | null> => {
  return await Shift.findByPk(id);
};

/**
 * Update a shift by its ID.
 */
export const updateShiftService = async (id: number, data: any): Promise<Shift | null> => {
  const shift = await getShiftByIdService(id);
  if (!shift) return null;

  await shift.update(data);
  return shift;
};

/**
 * Delete a shift by its ID.
 */
export const deleteShiftService = async (id: number): Promise<void> => {
  const shift = await getShiftByIdService(id);
  if (shift) await shift.destroy();
};