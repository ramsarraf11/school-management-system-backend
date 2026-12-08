import { Router } from 'express';
import * as PayrollController from '../controllers/payroll.controller';
import { validatePayrollPayment } from '../validators/payroll.validators';
import { validationResultHandler } from '../utils/validation.result.handler';
import { authenticate } from '../middlewares/auth.middleware';
import { getPayrollsByFilters } from '../controllers/payroll.controller';

const payrollRoutes = Router();

payrollRoutes.get('/dashboard', authenticate, getPayrollsByFilters);
payrollRoutes.get('/employee/:employeeId', authenticate, PayrollController.getPayrollList);
payrollRoutes.post('/', authenticate, PayrollController.createPayroll);
payrollRoutes.get('/:id', authenticate, PayrollController.getPayrollById);
payrollRoutes.patch('/:id/pay', authenticate, validatePayrollPayment, validationResultHandler, PayrollController.payPayroll);

export default payrollRoutes;
