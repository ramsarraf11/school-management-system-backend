import { Router } from 'express';
import { checkPermission } from '../middlewares/permission.middleware';
import { createTeacher, getAllTeachers, getTeacherById, updateTeacher, deleteTeacher } from '../controllers/teacher.controller';

const router = Router();

router.post('/', checkPermission('CREATE_TEACHER'), createTeacher);
router.get('/', checkPermission('VIEW_TEACHER'), getAllTeachers);
router.get('/:id', checkPermission('VIEW_TEACHER'), getTeacherById);
router.put('/:id', checkPermission('UPDATE_TEACHER'), updateTeacher);
router.delete('/:id', checkPermission('DELETE_TEACHER'), deleteTeacher);

export default router; 