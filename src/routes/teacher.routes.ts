import { Router } from 'express';
import { checkPermission } from '../middlewares/permission.middleware';
import {
    createTeacher,
    getAllTeachers,
    getTeacherById,
    updateTeacher,
    deleteTeacher,
} from '../controllers/teacher.controller';

const router = Router();

/**
 * Routes for teacher management
 */
router.post('/', checkPermission('CREATE_TEACHER'), createTeacher); // Create a new teacher
router.get('/', checkPermission('VIEW_TEACHER'), getAllTeachers); // Get all teachers
router.get('/:id', checkPermission('VIEW_TEACHER'), getTeacherById); // Get a teacher by ID
router.put('/:id', checkPermission('UPDATE_TEACHER'), updateTeacher); // Update a teacher by ID
router.delete('/:id', checkPermission('DELETE_TEACHER'), deleteTeacher); // Delete a teacher by ID

export default router;