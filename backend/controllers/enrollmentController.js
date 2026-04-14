import { Enrollment, Course, User } from '../models/index.js';
import { Op } from 'sequelize';

export const enrollCourse = async (req, res) => {
  try {
    const { courseId } = req.body;
    const studentId = req.user.id;
    
    const course = await Course.findByPk(courseId);
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }
    
    const existingEnrollment = await Enrollment.findOne({
      where: {
        studentId,
        courseId,
        status: { [Op.in]: ['enrolled', 'completed'] }
      }
    });
    
    if (existingEnrollment) {
      return res.status(400).json({ message: 'Already enrolled in this course' });
    }
    
    const enrolledCount = await Enrollment.count({ where: { courseId, status: 'enrolled' } });
    if (enrolledCount >= course.maxStudents) {
      return res.status(400).json({ message: 'Course is full' });
    }
    
    const enrollment = await Enrollment.create({
      studentId,
      courseId,
      status: 'enrolled'
    });
    
    res.status(201).json({ message: 'Enrolled successfully', enrollment });
  } catch (error) {
    res.status(500).json({ message: 'Error enrolling', error: error.message });
  }
};

export const dropCourse = async (req, res) => {
  try {
    const enrollment = await Enrollment.findOne({
      where: {
        id: req.params.id,
        studentId: req.user.id
      }
    });
    
    if (!enrollment) {
      return res.status(404).json({ message: 'Enrollment not found' });
    }
    
    await enrollment.update({ status: 'dropped', droppedAt: new Date() });
    res.json({ message: 'Course dropped successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error dropping course', error: error.message });
  }
};

export const getMyEnrollments = async (req, res) => {
  try {
    const enrollments = await Enrollment.findAll({
      where: { studentId: req.user.id },
      include: [
        { model: Course, as: 'course' }
      ]
    });
    res.json(enrollments);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching enrollments', error: error.message });
  }
};

export const getCourseEnrollments = async (req, res) => {
  try {
    const enrollments = await Enrollment.findAll({
      where: { courseId: req.params.courseId, status: 'enrolled' },
      include: [
        { model: User, as: 'student', attributes: ['id', 'firstName', 'lastName', 'studentId'] }
      ]
    });
    res.json(enrollments);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching enrollments', error: error.message });
  }
};