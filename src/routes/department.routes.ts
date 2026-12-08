import { Router } from 'express';
import { checkPermission } from '../middlewares/permission.middleware';
import {
  createDepartment,
  getAllDepartments,
  getDepartmentById,
  updateDepartment,
  deleteDepartment,
} from '../controllers/department.controller';

const departmentRoutes = Router();

departmentRoutes.post('/', checkPermission('CREATE_DEPARTMENT'), createDepartment);
departmentRoutes.get('/', checkPermission('VIEW_DEPARTMENT'), getAllDepartments);
departmentRoutes.get('/:id', checkPermission('VIEW_DEPARTMENT'), getDepartmentById);
departmentRoutes.put('/:id', checkPermission('UPDATE_DEPARTMENT'), updateDepartment);
departmentRoutes.delete('/:id', checkPermission('DELETE_DEPARTMENT'), deleteDepartment);

export default departmentRoutes;