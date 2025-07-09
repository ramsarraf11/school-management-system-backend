import { Router } from 'express';
import { createStudent, getAllStudents, getStudentById, updateStudent, deleteStudent, getAdmissionReport, renderStudentIdCardForm, renderCreateStudentForm, renderStudentListPage, renderEditStudentForm } from '../controllers/student.controller';
import { authenticate } from '../middlewares/auth.middleware';
import { checkPermission } from '../middlewares/permission.middleware';
import { validateCreateStudent } from '../validators/student.validators';
import { upload } from '../middlewares/upload.middleware';

const studentRouter = Router();

studentRouter.get('/getAll', renderStudentListPage);

studentRouter.get('/create', renderCreateStudentForm);

studentRouter.post('/',
    upload.fields([
        { name: 'profilePhoto', maxCount: 1 },
        { name: 'signature', maxCount: 1 },
        { name: 'uploadFiles', maxCount: 5 },
    ]), createStudent
);

studentRouter.get('/:id/edit', renderEditStudentForm);



// studentRouter.post('/', authenticate, checkPermission('CREATE_STUDENT'), validateCreateStudent, createStudent);
studentRouter.get('/searchAll', getAllStudents);
studentRouter.get('/:id', authenticate, checkPermission('VIEW_STUDENT'), getStudentById);
// studentRouter.put('/:id/edit', authenticate, checkPermission('UPDATE_STUDENT'), updateStudent);
studentRouter.put(
    '/students/:id/edit',
    upload.fields([
        { name: 'profilePhoto', maxCount: 1 },
        { name: 'signature', maxCount: 1 },
        { name: 'uploadFiles', maxCount: 1 },
    ]),
    updateStudent
);
studentRouter.delete('/:id', authenticate, checkPermission('DELETE_STUDENT'), deleteStudent);
studentRouter.get('/admission-report', authenticate, checkPermission('VIEW_ADMISSION_REPORT'), getAdmissionReport);
studentRouter.get('/id-card-form', renderStudentIdCardForm);
// studentRouter.post('/id-card', authenticate, saveStudentIdCardDetails);
// studentRouter.post('/id-card-settings', updateSchoolIdCardSettings);

export default studentRouter;