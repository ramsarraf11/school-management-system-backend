import { Router } from 'express';
import { createStudent, getAllStudents, getStudentById, updateStudent, deleteStudent, getAdmissionReport } from '../controllers/student.controller';
import { authenticate } from '../middlewares/auth.middleware';
import { checkPermission } from '../middlewares/permission.middleware';
import { validateCreateStudent } from '../validators/student.validators';
import { upload } from '../middlewares/upload.middleware';


////////////////////////////////////////////////////////////////////////////

const studentRouter = Router();

studentRouter.get('/searchAll', authenticate, getAllStudents);
studentRouter.get('/admission-report', authenticate, getAdmissionReport);
studentRouter.get('/:id', authenticate, getStudentById);
studentRouter.post('/', authenticate, upload.fields([{ name: 'profilePhoto', maxCount: 1 }, { name: 'signature', maxCount: 1 }, { name: 'uploadFiles', maxCount: 5 }]), createStudent);
studentRouter.patch('/:id/edit', authenticate, upload.fields([{ name: 'profilePhoto', maxCount: 1 }, { name: 'signature', maxCount: 1 }, { name: 'uploadFiles', maxCount: 5 }]), updateStudent);
studentRouter.delete('/:id', authenticate, checkPermission('DELETE_STUDENT'), deleteStudent);

export default studentRouter;