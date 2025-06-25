import { Router } from 'express';
import { createStudent, getAllStudents, getStudentById, updateStudent, deleteStudent, getAdmissionReport } from '../controllers/student.controller';
import { authenticate } from '../middlewares/auth.middleware';
import { checkPermission } from '../middlewares/permission.middleware';
import { validateCreateStudent } from '../validators/student.validators';

const studentRouter = Router();

studentRouter.post('/', authenticate, checkPermission('CREATE_STUDENT'), validateCreateStudent, createStudent);
studentRouter.get('/', authenticate, checkPermission('VIEW_STUDENT'), getAllStudents);
studentRouter.get('/:id', authenticate, checkPermission('VIEW_STUDENT'), getStudentById);
studentRouter.put('/:id', authenticate, checkPermission('UPDATE_STUDENT'), updateStudent);
studentRouter.delete('/:id', authenticate, checkPermission('DELETE_STUDENT'), deleteStudent);

studentRouter.get('/admission-report', authenticate, checkPermission('VIEW_ADMISSION_REPORT'), getAdmissionReport);

export default studentRouter;