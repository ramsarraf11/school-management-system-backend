import { Router } from 'express';
import {
  createStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
  getAdmissionReport,
  renderStudentIdCardForm,
  renderCreateStudentForm,
  renderStudentListPage,
  renderEditStudentForm,
} from '../controllers/student.controller';

import { authenticate } from '../middlewares/auth.middleware';
import { checkPermission } from '../middlewares/permission.middleware';
import { validateCreateStudent } from '../validators/student.validators';
import { upload } from '../middlewares/upload.middleware';

const studentRouter = Router();

// Render Forms
studentRouter.get('/create', renderCreateStudentForm);
studentRouter.get('/id-card-form', renderStudentIdCardForm);
studentRouter.get('/getAll', renderStudentListPage);
studentRouter.get('/:id/edit', renderEditStudentForm);

// API: Create Student
studentRouter.post(
  '/',
  upload.fields([
    { name: 'profilePhoto', maxCount: 1 },
    { name: 'signature', maxCount: 1 },
    { name: 'uploadFiles', maxCount: 5 },
  ]),
  createStudent
);

// API: Read
studentRouter.get('/searchAll', getAllStudents);
studentRouter.get('/:id', authenticate, checkPermission('VIEW_STUDENT'), getStudentById);

// API: Update Student
studentRouter.put(
  '/students/:id/edit',
  upload.fields([
    { name: 'profilePhoto', maxCount: 1 },
    { name: 'signature', maxCount: 1 },
    { name: 'uploadFiles', maxCount: 1 },
  ]),
  updateStudent
);

// API: Delete
studentRouter.delete('/:id', authenticate, checkPermission('DELETE_STUDENT'), deleteStudent);

// API: Report
studentRouter.get('/admission-report', authenticate, checkPermission('VIEW_ADMISSION_REPORT'), getAdmissionReport);

export default studentRouter;
