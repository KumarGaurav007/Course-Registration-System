import sequelize from '../config/database.js';
import User from './User.js';
import Course from './Course.js';
import Enrollment from './Enrollment.js';
import Result from './Result.js';

User.hasMany(Enrollment, { foreignKey: 'studentId', as: 'enrollments' });
Enrollment.belongsTo(User, { foreignKey: 'studentId', as: 'student' });

Course.hasMany(Enrollment, { foreignKey: 'courseId', as: 'enrollments' });
Enrollment.belongsTo(Course, { foreignKey: 'courseId', as: 'course' });

User.hasMany(Result, { foreignKey: 'studentId', as: 'results' });
Result.belongsTo(User, { foreignKey: 'studentId', as: 'student' });

Course.hasMany(Result, { foreignKey: 'courseId', as: 'results' });
Result.belongsTo(Course, { foreignKey: 'courseId', as: 'course' });

User.hasMany(Course, { foreignKey: 'facultyId', as: 'assignedCourses' });
Course.belongsTo(User, { foreignKey: 'facultyId', as: 'faculty' });

export {
  sequelize,
  User,
  Course,
  Enrollment,
  Result
};