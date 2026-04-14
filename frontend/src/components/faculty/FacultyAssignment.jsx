import { useState, useEffect } from 'react';
import { courseService, authService } from '../../services/api';

export default function FacultyAssignment() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [faculties, setFaculties] = useState([]);
  const [assigning, setAssigning] = useState(null);
  const [selectedFaculty, setSelectedFaculty] = useState({});

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [coursesData, usersData] = await Promise.all([
        courseService.getAllCourses(),
        authService.getAllUsers()
      ]);
      setCourses(coursesData);
      setFaculties(usersData.filter(u => u.role === 'faculty'));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAssignFaculty = async (courseId) => {
    const facultyId = selectedFaculty[courseId];
    if (!facultyId) {
      alert('Please select a faculty member');
      return;
    }
    setAssigning(courseId);
    try {
      await courseService.assignFaculty(courseId, parseInt(facultyId));
      alert('Faculty assigned successfully!');
      loadData();
      setSelectedFaculty({ ...selectedFaculty, [courseId]: '' });
    } catch (err) {
      alert(err.message);
    } finally {
      setAssigning(null);
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading courses...</div>;
  }

  return (
    <div>
      <h3 className="text-xl font-bold text-gray-800 mb-6">Faculty Assignment</h3>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-800 text-white">
            <tr>
              <th className="p-4 text-left">Course</th>
              <th className="p-4 text-left">Code</th>
              <th className="p-4 text-left">Credits</th>
              <th className="p-4 text-left">Department</th>
              <th className="p-4 text-left">Current Faculty</th>
              <th className="p-4 text-center">Assign Faculty</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((course, index) => (
              <tr key={course.id} className={`border-b ${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}`}>
                <td className="p-4 font-medium">{course.courseName}</td>
                <td className="p-4 text-indigo-600">{course.courseCode}</td>
                <td className="p-4">{course.credits}</td>
                <td className="p-4">{course.department}</td>
                <td className="p-4">
                  {course.faculty ? (
                    <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm">
                      {course.faculty.firstName} {course.faculty.lastName}
                    </span>
                  ) : (
                    <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-sm">
                      Not Assigned
                    </span>
                  )}
                </td>
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    <select
                      className="border rounded px-2 py-1 text-sm"
                      value={selectedFaculty[course.id] || ''}
                      onChange={(e) => setSelectedFaculty({ ...selectedFaculty, [course.id]: e.target.value })}
                    >
                      <option value="" disabled>Select Faculty</option>
                      {faculties.map(f => (
                        <option key={f.id} value={f.id}>{f.firstName} {f.lastName}</option>
                      ))}
                    </select>
                    <button
                      onClick={() => handleAssignFaculty(course.id)}
                      disabled={assigning === course.id}
                      className="bg-indigo-600 text-white px-3 py-1 rounded text-sm hover:bg-indigo-700 disabled:bg-indigo-400"
                    >
                      {assigning === course.id ? '...' : 'Assign'}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {courses.length === 0 && (
        <div className="bg-yellow-50 border border-yellow-200 text-yellow-700 px-4 py-3 rounded-lg mt-4">
          No courses available for faculty assignment.
        </div>
      )}
    </div>
  );
}