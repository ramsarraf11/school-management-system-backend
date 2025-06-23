import { Router } from 'express';
import { createStudent, getAllStudents, getStudentById, updateStudent, deleteStudent } from '../controllers/student.controller';
import { authenticate } from '../middlewares/auth.middleware';
import { checkPermission } from '../middlewares/permission.middleware';
import { validateCreateStudent } from '../validators/student.validators';

const studentRouter = Router();

studentRouter.post('/', authenticate, checkPermission('CREATE_STUDENT'), validateCreateStudent, createStudent);
studentRouter.get('/', authenticate, checkPermission('VIEW_STUDENT'), getAllStudents);
studentRouter.get('/:id', authenticate, checkPermission('VIEW_STUDENT'), getStudentById);
studentRouter.put('/:id', authenticate, checkPermission('UPDATE_STUDENT'), updateStudent);
studentRouter.delete('/:id', authenticate, checkPermission('DELETE_STUDENT'), deleteStudent);

export default studentRouter;