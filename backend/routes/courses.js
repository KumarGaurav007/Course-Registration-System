import express from 'express';
import * as courseController from '../controllers/courseController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

router.post('/', authenticate, authorize('admin', 'faculty'), courseController.createCourse);
router.get('/', courseController.getAllCourses);
router.get('/my-courses', authenticate, authorize('faculty'), courseController.getCoursesByFaculty);
router.get('/:id', courseController.getCourseById);
router.put('/:id', authenticate, authorize('admin', 'faculty'), courseController.updateCourse);
router.delete('/:id', authenticate, authorize('admin'), courseController.deleteCourse);
router.post('/:id/assign-faculty', authenticate, authorize('admin'), courseController.assignFaculty);

export default router;