import { Router } from 'express';
import studentRoutes from './student.routes';
import organizationRoutes from './organization.routes';
import authRoutes from './auth.routes';
import userRoutes from './user.routes';
import employeeRoutes from './employee.routes';
import departmentRoutes from './department.routes';
import designationRoutes from './designation.routes';
import leaveRoutes from './leave.routes';
import payrollRoutes from './payroll.routes';
import shiftRoutes from './shift.routes';
import teacherRoutes from './teacher.routes';
import { authenticate } from '../middlewares/auth.middleware';

const router = Router();

/**
 * Initialize all routes
 * @param app - Express application instance
 * @param baseUrl - Base URL for the API
 */
export const initializeRoutes = (app: any, baseUrl: any): void => {
    app.use(`${baseUrl}/auth`, authRoutes);
    //app.use(authenticate); // Apply authentication middleware globally for all routes
    app.use(`${baseUrl}/students`, studentRoutes);
    app.use(`${baseUrl}/organizations`, organizationRoutes);
    app.use(`${baseUrl}/users`, userRoutes);
    app.use(`${baseUrl}/employee`, employeeRoutes);
    app.use(`${baseUrl}/departments`, departmentRoutes);
    app.use(`${baseUrl}/designations`, designationRoutes);
    app.use(`${baseUrl}/leaves`, leaveRoutes);
    app.use(`${baseUrl}/payroll`, payrollRoutes);
    app.use(`${baseUrl}/shifts`, shiftRoutes);
    app.use(`${baseUrl}/teachers`, teacherRoutes);
};

export default router;