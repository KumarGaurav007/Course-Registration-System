import { useState, useEffect } from 'react';
import { enrollmentService } from '../../services/api';

export default function MyEnrollments() {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dropping, setDropping] = useState(null);

  useEffect(() => {
    loadEnrollments();
  }, []);

  const loadEnrollments = async () => {
    try {
      const data = await enrollmentService.getMyEnrollments();
      setEnrollments(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDrop = async (enrollmentId) => {
    if (!confirm('Are you sure you want to drop this course?')) return;
    
    setDropping(enrollmentId);
    try {
      await enrollmentService.dropCourse(enrollmentId);
      await loadEnrollments();
    } catch (err) {
      alert(err.message);
    } finally {
      setDropping(null);
    }
  };

  const activeEnrollments = enrollments.filter(e => e.status === 'enrolled');
  const droppedEnrollments = enrollments.filter(e => e.status === 'dropped');
  const completedEnrollments = enrollments.filter(e => e.status === 'completed');

  if (loading) {
    return <div className="text-center py-8">Loading enrollments...</div>;
  }

  return (
    <div className="space-y-6">
      {activeEnrollments.length > 0 && (
        <div>
          <h3 className="text-xl font-bold mb-4 text-indigo-600">Active Enrollments</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {activeEnrollments.map(enrollment => (
              <div key={enrollment.id} className="bg-white p-6 rounded-lg shadow-md border-l-4 border-indigo-500">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-bold text-lg">{enrollment.course?.courseName}</h4>
                    <p className="text-indigo-600">{enrollment.course?.courseCode}</p>
                  </div>
                  <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                    Enrolled
                  </span>
                </div>
                
                <div className="text-sm text-gray-600 space-y-1 mb-4">
                  <p><span className="font-medium">Credits:</span> {enrollment.course?.credits}</p>
                  <p><span className="font-medium">Department:</span> {enrollment.course?.department}</p>
                  <p><span className="font-medium">Enrolled on:</span> {new Date(enrollment.enrolledAt).toLocaleDateString()}</p>
                </div>
                
                <button
                  onClick={() => handleDrop(enrollment.id)}
                  disabled={dropping === enrollment.id}
                  className="w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition-colors disabled:bg-red-300"
                >
                  {dropping === enrollment.id ? 'Dropping...' : 'Drop Course'}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeEnrollments.length === 0 && (
        <div className="bg-yellow-50 border border-yellow-200 text-yellow-700 px-4 py-3 rounded-lg">
          You are not enrolled in any course. Go to Courses tab to enroll!
        </div>
      )}

      {droppedEnrollments.length > 0 && (
        <div>
          <h3 className="text-xl font-bold mb-4 text-red-600">Dropped Courses</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {droppedEnrollments.map(enrollment => (
              <div key={enrollment.id} className="bg-gray-100 p-4 rounded-lg opacity-75">
                <h4 className="font-bold">{enrollment.course?.courseName}</h4>
                <p className="text-sm text-gray-500">{enrollment.course?.courseCode}</p>
                <p className="text-xs text-red-500 mt-1">Dropped on {new Date(enrollment.droppedAt).toLocaleDateString()}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {completedEnrollments.length > 0 && (
        <div>
          <h3 className="text-xl font-bold mb-4 text-green-600">Completed Courses</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {completedEnrollments.map(enrollment => (
              <div key={enrollment.id} className="bg-green-50 p-4 rounded-lg border border-green-200">
                <h4 className="font-bold">{enrollment.course?.courseName}</h4>
                <p className="text-sm text-gray-600">{enrollment.course?.courseCode}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}