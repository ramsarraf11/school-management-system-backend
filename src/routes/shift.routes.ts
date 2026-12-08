import { Router } from 'express';
import { checkPermission } from '../middlewares/permission.middleware';
import {
  createShift,
  getAllShifts,
  getShiftById,
  updateShift,
  deleteShift,
} from '../controllers/shift.controller';

const shiftRoutes = Router();

shiftRoutes.post('/', checkPermission('CREATE_SHIFT'), createShift);
shiftRoutes.get('/', checkPermission('VIEW_SHIFT'), getAllShifts);
shiftRoutes.get('/:id', checkPermission('VIEW_SHIFT'), getShiftById);
shiftRoutes.put('/:id', checkPermission('UPDATE_SHIFT'), updateShift);
shiftRoutes.delete('/:id', checkPermission('DELETE_SHIFT'), deleteShift);

export default shiftRoutes;