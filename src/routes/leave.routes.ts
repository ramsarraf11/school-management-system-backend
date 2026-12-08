import { Router } from 'express';
import { checkPermission } from '../middlewares/permission.middleware';
import {
  createLeave,
  getAllLeaves,
  getLeaveById,
  updateLeave,
  deleteLeave,
} from '../controllers/leave.controller';

const leaveRoutes = Router();

leaveRoutes.post('/', checkPermission('CREATE_LEAVE'), createLeave);
leaveRoutes.get('/', checkPermission('VIEW_LEAVE'), getAllLeaves);
leaveRoutes.get('/:id', checkPermission('VIEW_LEAVE'), getLeaveById);
leaveRoutes.put('/:id', checkPermission('UPDATE_LEAVE'), updateLeave);
leaveRoutes.delete('/:id', checkPermission('DELETE_LEAVE'), deleteLeave);

export default leaveRoutes;