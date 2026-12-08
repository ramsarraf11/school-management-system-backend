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
import classRoutes from './class.routes';
import { authenticate } from '../middlewares/auth.middleware';
import feeRoutes from './fee.routes';
import { restrictStudents, studentSelfRoutes, teacherSelfRoutes } from './self.routes';
import {
    attendanceRoutes,
    libraryRoutes,
    transportRoutes,
    examRoutes,
    storeRoutes,
    frontOfficeRoutes,
    timetableRoutes,
} from './modules.routes';
import {
    academicsRoutes,
    examSetupRoutes,
    accountsRoutes,
    homeworkRoutes,
    communicateRoutes,
    frontOfficeExtraRoutes,
    transportExtraRoutes,
    storeExtraRoutes,
} from './extra.routes';

const router = Router();

/**
 * Initialize all routes
 * @param app - Express application instance
 * @param baseUrl - Base URL for the API
 */
export const initializeRoutes = (app: any): void => {
    app.use(`/auth`, authRoutes);
    app.use(authenticate); // Apply authentication middleware globally for all routes
    app.use(restrictStudents);
    app.use(`/students`, studentSelfRoutes);
    app.use(`/teachers`, teacherSelfRoutes);
    app.use(`/students`, studentRoutes);
    app.use(`/organizations`, organizationRoutes);
    app.use(`/users`, userRoutes);
    app.use(`/employee`, employeeRoutes);
    app.use(`/departments`, departmentRoutes);
    app.use(`/designations`, designationRoutes);
    app.use(`/leaves`, leaveRoutes);
    app.use(`/payroll`, payrollRoutes);
    app.use(`/shifts`, shiftRoutes);
    app.use(`/teachers`, teacherRoutes);
    app.use(`/classes`, classRoutes);
    app.use('/fees', feeRoutes);
    app.use('/attendance', attendanceRoutes);
    app.use('/library', libraryRoutes);
    app.use('/transport', transportRoutes);
    app.use('/exams', examRoutes);
    app.use('/store', storeRoutes);
    app.use('/front-office', frontOfficeRoutes);
    app.use('/timetable', timetableRoutes);
    app.use('/academics', academicsRoutes);
    app.use('/exam-setup', examSetupRoutes);
    app.use('/accounts', accountsRoutes);
    app.use('/homework', homeworkRoutes);
    app.use('/communicate', communicateRoutes);
    app.use('/front-office', frontOfficeExtraRoutes);
    app.use('/transport', transportExtraRoutes);
    app.use('/store', storeExtraRoutes);
};

export default router;