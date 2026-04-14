import { Result, Course, User, Enrollment } from '../models/index.js';

const calculateGrade = (marks) => {
  if (marks >= 90) return 'A+';
  if (marks >= 80) return 'A';
  if (marks >= 70) return 'B+';
  if (marks >= 60) return 'B';
  if (marks >= 50) return 'C+';
  if (marks >= 40) return 'C';
  return 'F';
};

export const addResult = async (req, res) => {
  try {
    const { studentId, courseId, marks, semester } = req.body;
    
    const enrollment = await Enrollment.findOne({
      where: { studentId, courseId, status: 'enrolled' }
    });
    
    if (!enrollment) {
      return res.status(400).json({ message: 'Student not enrolled in this course' });
    }
    
    const grade = calculateGrade(marks);
    
    const result = await Result.create({
      studentId,
      courseId,
      marks,
      grade,
      semester
    });
    
    await enrollment.update({ status: 'completed' });
    
    res.status(201).json({ message: 'Result added successfully', result });
  } catch (error) {
    res.status(500).json({ message: 'Error adding result', error: error.message });
  }
};

export const getStudentResults = async (req, res) => {
  try {
    const results = await Result.findAll({
      where: { studentId: req.user.id },
      include: [
        { model: Course, as: 'course', attributes: ['courseCode', 'courseName', 'credits'] }
      ]
    });
    res.json(results);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching results', error: error.message });
  }
};

export const getCourseResults = async (req, res) => {
  try {
    const results = await Result.findAll({
      where: { courseId: req.params.courseId },
      include: [
        { model: User, as: 'student', attributes: ['id', 'firstName', 'lastName', 'studentId'] }
      ]
    });
    res.json(results);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching results', error: error.message });
  }
};

export const updateResult = async (req, res) => {
  try {
    const { marks, semester } = req.body;
    const grade = calculateGrade(marks);
    
    await Result.update(
      { marks, grade, semester },
      { where: { id: req.params.id } }
    );
    
    res.json({ message: 'Result updated successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error updating result', error: error.message });
  }
};