import express from 'express';
import * as resultController from '../controllers/resultController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

router.post('/', authenticate, authorize('admin', 'faculty'), resultController.addResult);
router.get('/my-results', authenticate, authorize('student'), resultController.getStudentResults);
router.get('/course/:courseId', authenticate, authorize('admin', 'faculty'), resultController.getCourseResults);
router.put('/:id', authenticate, authorize('admin', 'faculty'), resultController.updateResult);

export default router;