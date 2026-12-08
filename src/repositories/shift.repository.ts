import Shift from '../models/shift.model';
import { toPascalKeys } from '../utils/case.util';

/**
 * Create a new shift.
 */
export const createShift = async (data: any): Promise<Shift> => {
  return await Shift.create(toPascalKeys(data));
};

/**
 * Get all shifts.
 */
export const getAllShifts = async (): Promise<Shift[]> => {
  return await Shift.findAll();
};

/**
 * Get a shift by its ID.
 */
export const getShiftById = async (id: number): Promise<Shift | null> => {
  return await Shift.findByPk(id);
};

/**
 * Update a shift by its ID.
 */
export const updateShift = async (id: number, data: any): Promise<[any]> => {
  return await Shift.update(toPascalKeys(data), { where: { Id: id } });
};

/**
 * Delete a shift by its ID.
 */
export const deleteShift = async (id: number): Promise<number> => {
  return await Shift.destroy({ where: { Id: id } });
};