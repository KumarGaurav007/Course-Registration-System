import { useState, useEffect } from 'react';
import Navbar from '../layout/Navbar';
import { courseService, enrollmentService, authService } from '../../services/api';

export default function AdminDashboard() {
  const [courses, setCourses] = useState([]);
  const [stats, setStats] = useState({
    totalCourses: 0,
    totalEnrollments: 0,
    activeStudents: 0,
    totalFaculties: 0
  });
  const [loading, setLoading] = useState(true);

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
      
      const enrollmentsPromises = coursesData.map(c => enrollmentService.getCourseEnrollments(c.id));
      const enrollmentsResults = await Promise.all(enrollmentsPromises);
      const totalEnrollments = enrollmentsResults.reduce((sum, e) => sum + e.length, 0);
      
      const students = usersData.filter(u => u.role === 'student');
      const faculties = usersData.filter(u => u.role === 'faculty');
      
      setStats({
        totalCourses: coursesData.length,
        totalEnrollments,
        activeStudents: students.length,
        totalFaculties: faculties.length
      });
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  const statCards = [
    { title: 'Total Courses', value: stats.totalCourses, icon: '📚', color: 'bg-indigo-500' },
    { title: 'Total Enrollments', value: stats.totalEnrollments, icon: '📋', color: 'bg-green-500' },
    { title: 'Active Students', value: stats.activeStudents || 'N/A', icon: '👨‍🎓', color: 'bg-blue-500' },
    { title: 'Total Faculty', value: stats.totalFaculties || 'N/A', icon: '👨‍🏫', color: 'bg-purple-500' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="container mx-auto py-8 px-4">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800">Admin Dashboard</h2>
          <p className="text-gray-600 mt-2">System overview and management</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statCards.map((stat, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm">{stat.title}</p>
                  <p className="text-3xl font-bold text-gray-800 mt-1">{stat.value}</p>
                </div>
                <div className={`${stat.color} p-3 rounded-full`}>
                  <span className="text-2xl">{stat.icon}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">System Status</h3>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 bg-green-500 rounded-full"></span>
                <span className="font-semibold text-green-700">Database</span>
              </div>
              <p className="text-sm text-green-600 mt-1">Connected</p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 bg-green-500 rounded-full"></span>
                <span className="font-semibold text-green-700">API Server</span>
              </div>
              <p className="text-sm text-green-600 mt-1">Running</p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 bg-green-500 rounded-full"></span>
                <span className="font-semibold text-green-700">Frontend</span>
              </div>
              <p className="text-sm text-green-600 mt-1">Operational</p>
            </div>
          </div>
        </div>

        <div className="mt-6 bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Recent Courses</h3>
          {courses.length === 0 ? (
            <p className="text-gray-500">No courses available</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="p-3 text-left">Course Code</th>
                    <th className="p-3 text-left">Course Name</th>
                    <th className="p-3 text-left">Department</th>
                    <th className="p-3 text-center">Credits</th>
                    <th className="p-3 text-left">Semester</th>
                  </tr>
                </thead>
                <tbody>
                  {courses.slice(0, 5).map((course, index) => (
                    <tr key={course.id} className={`border-t ${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}`}>
                      <td className="p-3 text-indigo-600 font-medium">{course.courseCode}</td>
                      <td className="p-3">{course.courseName}</td>
                      <td className="p-3">{course.department}</td>
                      <td className="p-3 text-center">{course.credits}</td>
                      <td className="p-3 text-gray-600">{course.semester}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}