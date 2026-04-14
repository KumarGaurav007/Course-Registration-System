import { useState, useEffect } from 'react';
import { courseService, enrollmentService } from '../../services/api';

export default function CourseList() {
  const [courses, setCourses] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [coursesData, enrollData] = await Promise.all([
        courseService.getAllCourses(),
        enrollmentService.getMyEnrollments()
      ]);
      setCourses(coursesData);
      setEnrollments(enrollData);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleEnroll = async (courseId) => {
    setEnrolling(courseId);
    try {
      await enrollmentService.enrollCourse(courseId);
      await loadData();
    } catch (err) {
      alert(err.message);
    } finally {
      setEnrolling(null);
    }
  };

  const isEnrolled = (courseId) => enrollments.some(e => e.courseId === courseId && e.status === 'enrolled');

  if (loading) {
    return <div className="text-center py-8">Loading courses...</div>;
  }

  if (courses.length === 0) {
    return (
      <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded">
        No courses available yet. Check back later!
      </div>
    );
  }

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {courses.map(course => (
        <div key={course.id} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
          <div className="flex justify-between items-start mb-3">
            <div>
              <h3 className="font-bold text-xl text-gray-800">{course.courseName}</h3>
              <p className="text-indigo-600 font-semibold">{course.courseCode}</p>
            </div>
            <span className="bg-indigo-100 text-indigo-800 text-xs px-2 py-1 rounded-full">
              {course.credits} Credits
            </span>
          </div>
          
          <div className="text-sm text-gray-600 space-y-1 mb-4">
            <p><span className="font-medium">Department:</span> {course.department}</p>
            <p><span className="font-medium">Semester:</span> {course.semester}</p>
            {course.faculty && (
              <p><span className="font-medium">Instructor:</span> {course.faculty.firstName} {course.faculty.lastName}</p>
            )}
          </div>
          
          {course.description && (
            <p className="text-gray-500 text-sm mb-4">{course.description}</p>
          )}
          
          {isEnrolled(course.id) ? (
            <button
              disabled
              className="w-full bg-green-500 text-white py-2 rounded-lg cursor-default"
            >
              ✓ Enrolled
            </button>
          ) : (
            <button
              onClick={() => handleEnroll(course.id)}
              disabled={enrolling === course.id}
              className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition-colors disabled:bg-indigo-400"
            >
              {enrolling === course.id ? 'Enrolling...' : 'Enroll Now'}
            </button>
          )}
        </div>
      ))}
    </div>
  );
}