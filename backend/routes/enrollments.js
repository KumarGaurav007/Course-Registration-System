import express from 'express';
import * as enrollmentController from '../controllers/enrollmentController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

router.post('/enroll', authenticate, authorize('student'), enrollmentController.enrollCourse);
router.delete('/drop/:id', authenticate, authorize('student'), enrollmentController.dropCourse);
router.get('/my-enrollments', authenticate, authorize('student'), enrollmentController.getMyEnrollments);
router.get('/course/:courseId', authenticate, authorize('admin', 'faculty'), enrollmentController.getCourseEnrollments);

export default router;