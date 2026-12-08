import { Router } from 'express';
import { checkPermission } from '../middlewares/permission.middleware';
import {
  createDesignation,
  getAllDesignations,
  getDesignationById,
  updateDesignation,
  deleteDesignation,
} from '../controllers/designation.controller';

const designationRoutes = Router();

designationRoutes.post('/', checkPermission('CREATE_DESIGNATION'), createDesignation);
designationRoutes.get('/', checkPermission('VIEW_DESIGNATION'), getAllDesignations);
designationRoutes.get('/:id', checkPermission('VIEW_DESIGNATION'), getDesignationById);
designationRoutes.put('/:id', checkPermission('UPDATE_DESIGNATION'), updateDesignation);
designationRoutes.delete('/:id', checkPermission('DELETE_DESIGNATION'), deleteDesignation);

export default designationRoutes;