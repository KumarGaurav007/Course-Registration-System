import { useState, useEffect } from 'react';
import { courseService, enrollmentService, resultService } from '../../services/api';

export default function ResultManagement() {
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [enrollments, setEnrollments] = useState([]);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [addingResult, setAddingResult] = useState(null);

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

  const loadEnrollmentsAndResults = async (courseId) => {
    setSelectedCourse(courseId);
    try {
      const [enrollData, resultsData] = await Promise.all([
        enrollmentService.getCourseEnrollments(courseId),
        resultService.getCourseResults(courseId)
      ]);
      setEnrollments(enrollData);
      setResults(resultsData);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddResult = async (studentId, courseId) => {
    const marks = prompt('Enter marks for this student (0-100):');
    if (marks === null || marks === '') return;
    
    const marksNum = parseFloat(marks);
    if (isNaN(marksNum) || marksNum < 0 || marksNum > 100) {
      alert('Please enter a valid number between 0 and 100');
      return;
    }

    const semester = prompt('Enter semester (e.g., Fall 2026):', 'Fall 2026');
    if (!semester) return;

    setAddingResult(studentId);
    try {
      await resultService.addResult({
        studentId,
        courseId,
        marks: marksNum,
        semester
      });
      alert('Result added successfully!');
      loadEnrollmentsAndResults(courseId);
    } catch (err) {
      alert(err.message);
    } finally {
      setAddingResult(null);
    }
  };

  const getGrade = (marks) => {
    if (marks >= 90) return 'A+';
    if (marks >= 80) return 'A';
    if (marks >= 70) return 'B+';
    if (marks >= 60) return 'B';
    if (marks >= 50) return 'C+';
    if (marks >= 40) return 'C';
    return 'F';
  };

  const getResultForStudent = (studentId) => {
    return results.find(r => r.studentId === studentId);
  };

  if (loading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  return (
    <div>
      <h3 className="text-xl font-bold text-gray-800 mb-6">Result Management</h3>

      <div className="mb-6">
        <label className="block text-gray-700 text-sm font-bold mb-2">Select Course</label>
        <select
          className="w-full max-w-md px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          onChange={(e) => loadEnrollmentsAndResults(e.target.value)}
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
          <div className="p-4 bg-gray-50 border-b flex justify-between items-center">
            <h4 className="font-semibold">Student Results</h4>
            <div className="text-sm text-gray-600">
              Total: {enrollments.length} students | Graded: {results.length}
            </div>
          </div>
          
          {enrollments.length === 0 ? (
            <div className="p-4 text-center text-gray-500">No students enrolled in this course</div>
          ) : (
            <table className="w-full">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-3 text-left">Student Name</th>
                  <th className="p-3 text-left">Student ID</th>
                  <th className="p-3 text-center">Marks</th>
                  <th className="p-3 text-center">Grade</th>
                  <th className="p-3 text-left">Semester</th>
                  <th className="p-3 text-center">Action</th>
                </tr>
              </thead>
              <tbody>
                {enrollments.map((enrollment, index) => {
                  const result = getResultForStudent(enrollment.studentId);
                  return (
                    <tr key={enrollment.id} className={`border-t ${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}`}>
                      <td className="p-3">{enrollment.student?.firstName} {enrollment.student?.lastName}</td>
                      <td className="p-3 text-indigo-600">{enrollment.student?.studentId || 'N/A'}</td>
                      <td className="p-3 text-center">
                        {result ? `${result.marks}%` : '-'}
                      </td>
                      <td className="p-3 text-center">
                        {result ? (
                          <span className={`px-2 py-1 rounded text-sm font-bold ${
                            ['A+', 'A'].includes(result.grade) ? 'bg-green-100 text-green-800' :
                            ['B+', 'B'].includes(result.grade) ? 'bg-blue-100 text-blue-800' :
                            ['C+', 'C'].includes(result.grade) ? 'bg-yellow-100 text-yellow-800' :
                            'bg-red-100 text-red-800'
                          }`}>
                            {result.grade}
                          </span>
                        ) : '-'}
                      </td>
                      <td className="p-3 text-gray-600">{result?.semester || '-'}</td>
                      <td className="p-3 text-center">
                        {result ? (
                          <span className="text-green-600 font-semibold">Graded</span>
                        ) : (
                          <button
                            onClick={() => handleAddResult(enrollment.studentId, selectedCourse)}
                            disabled={addingResult === enrollment.studentId}
                            className="bg-indigo-600 text-white px-3 py-1 rounded text-sm hover:bg-indigo-700 disabled:bg-indigo-400"
                          >
                            {addingResult === enrollment.studentId ? 'Saving...' : 'Add Grade'}
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}