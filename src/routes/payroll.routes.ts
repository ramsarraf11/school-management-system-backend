import { Router } from 'express';
import * as PayrollController from '../controllers/payroll.controller';
import { validatePayrollPayment } from '../validators/payroll.validators';
import { validationResultHandler } from '../utils/validation.result.handler';
import { authenticate } from '../middlewares/auth.middleware';
import { getPayrollsByFilters } from '../controllers/payroll.controller';

const payrollRoutes = Router();

payrollRoutes.get('/employee/:employeeId', authenticate, PayrollController.getPayrollList);
// payrollRoutes.patch('/:id/pay', validatePayrollPayment, validationResultHandler, PayrollController.payPayroll);
payrollRoutes.get('employee/dashboard', authenticate, getPayrollsByFilters);

export default payrollRoutes;
