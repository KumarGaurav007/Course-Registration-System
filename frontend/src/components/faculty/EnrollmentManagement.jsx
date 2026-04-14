import { useState, useEffect } from 'react';
import { enrollmentService, courseService } from '../../services/api';

export default function EnrollmentManagement() {
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = async () => {
    try {
      const data = await courseService.getAllCourses();
      setCourses(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const loadEnrollments = async (courseId) => {
    setSelectedCourse(courseId);
    try {
      const data = await enrollmentService.getCourseEnrollments(courseId);
      setEnrollments(data);
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  return (
    <div>
      <h3 className="text-xl font-bold text-gray-800 mb-6">Enrollment Management</h3>

      <div className="mb-6">
        <label className="block text-gray-700 text-sm font-bold mb-2">Select Course to View Enrollments</label>
        <select
          className="w-full max-w-md px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          onChange={(e) => loadEnrollments(e.target.value)}
          value={selectedCourse || ''}
        >
          <option value="">Select a course</option>
          {courses.map(course => (
            <option key={course.id} value={course.id}>
              {course.courseCode} - {course.courseName}
            </option>
          ))}
        </select>
      </div>

      {selectedCourse && (
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="p-4 bg-gray-50 border-b">
            <h4 className="font-semibold">Enrolled Students ({enrollments.length})</h4>
          </div>
          {enrollments.length === 0 ? (
            <div className="p-4 text-center text-gray-500">No students enrolled in this course</div>
          ) : (
            <table className="w-full">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-3 text-left">Student Name</th>
                  <th className="p-3 text-left">Student ID</th>
                  <th className="p-3 text-left">Enrollment Date</th>
                  <th className="p-3 text-left">Status</th>
                </tr>
              </thead>
              <tbody>
                {enrollments.map((enrollment, index) => (
                  <tr key={enrollment.id} className={`border-t ${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}`}>
                    <td className="p-3">{enrollment.student?.firstName} {enrollment.student?.lastName}</td>
                    <td className="p-3 text-indigo-600">{enrollment.student?.studentId || 'N/A'}</td>
                    <td className="p-3">{new Date(enrollment.enrolledAt).toLocaleDateString()}</td>
                    <td className="p-3">
                      <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm">
                        {enrollment.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}