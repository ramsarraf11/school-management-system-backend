import { Router } from 'express';
import {
  createEmployee,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
  searchEmployees,
  getEmployeeByRoleOrName
} from '../controllers/employee.controller';

import { validate } from '../middlewares/joi.middleware';
import { employeeCreateSchema, employeeUpdateSchema } from '../validators/employee.validators';

import { authenticate } from '../middlewares/auth.middleware';
import { authorizeSchoolAdmin } from '../middlewares/role.middleware';

const employeeRoutes = Router();

employeeRoutes.post('/', authenticate, validate(employeeCreateSchema), createEmployee);
employeeRoutes.get('/:id', authenticate, getEmployeeById);

employeeRoutes.put('/:id', authenticate, validate(employeeUpdateSchema), updateEmployee);
employeeRoutes.patch('/:id', authenticate, validate(employeeUpdateSchema), updateEmployee);

employeeRoutes.delete('/:id', authenticate, deleteEmployee);
employeeRoutes.get('/', authenticate, searchEmployees);

// search by roleId or name 
employeeRoutes.get('/search', authenticate, authorizeSchoolAdmin, getEmployeeByRoleOrName);

export default employeeRoutes;