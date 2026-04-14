import { Course, User, Enrollment } from '../models/index.js';

export const createCourse = async (req, res) => {
  try {
    const course = await Course.create(req.body);
    res.status(201).json({ message: 'Course created successfully', course });
  } catch (error) {
    res.status(500).json({ message: 'Error creating course', error: error.message });
  }
};

export const getAllCourses = async (req, res) => {
  try {
    const courses = await Course.findAll({
      include: [{ model: User, as: 'faculty', attributes: ['id', 'firstName', 'lastName'] }]
    });
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching courses', error: error.message });
  }
};

export const getCourseById = async (req, res) => {
  try {
    const course = await Course.findByPk(req.params.id, {
      include: [{ model: User, as: 'faculty', attributes: ['id', 'firstName', 'lastName'] }]
    });
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }
    res.json(course);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching course', error: error.message });
  }
};

export const updateCourse = async (req, res) => {
  try {
    await Course.update(req.body, { where: { id: req.params.id } });
    res.json({ message: 'Course updated successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error updating course', error: error.message });
  }
};

export const deleteCourse = async (req, res) => {
  try {
    const course = await Course.findByPk(req.params.id, {
      include: [{ model: Enrollment, as: 'enrollments' }]
    });
    
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }
    
    const activeEnrollments = course.enrollments?.filter(e => e.status === 'enrolled').length || 0;
    if (activeEnrollments > 0) {
      return res.status(400).json({ 
        message: `Cannot delete course with ${activeEnrollments} active enrollments. Drop all enrollments first.`
      });
    }
    
    await Course.destroy({ where: { id: req.params.id } });
    res.json({ message: 'Course deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting course', error: error.message });
  }
};

export const assignFaculty = async (req, res) => {
  try {
    const { facultyId } = req.body;
    const course = await Course.findByPk(req.params.id);
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }
    const faculty = await User.findOne({ where: { id: facultyId, role: 'faculty' } });
    if (!faculty) {
      return res.status(404).json({ message: 'Faculty not found' });
    }
    await course.update({ facultyId });
    res.json({ message: 'Faculty assigned successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error assigning faculty', error: error.message });
  }
};

export const getCoursesByFaculty = async (req, res) => {
  try {
    const courses = await Course.findAll({ where: { facultyId: req.user.id } });
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching courses', error: error.message });
  }
};