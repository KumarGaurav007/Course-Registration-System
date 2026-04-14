import { useState, useEffect } from 'react';
import { resultService } from '../../services/api';

export default function MyResults() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadResults();
  }, []);

  const loadResults = async () => {
    try {
      const data = await resultService.getStudentResults();
      setResults(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getGradeColor = (grade) => {
    const colors = {
      'A+': 'bg-green-500',
      'A': 'bg-green-400',
      'B+': 'bg-blue-400',
      'B': 'bg-blue-300',
      'C+': 'bg-yellow-400',
      'C': 'bg-yellow-300',
      'F': 'bg-red-500'
    };
    return colors[grade] || 'bg-gray-400';
  };

  const calculateGPA = () => {
    if (results.length === 0) return 0;
    const gradePoints = { 'A+': 4.0, 'A': 4.0, 'B+': 3.5, 'B': 3.0, 'C+': 2.5, 'C': 2.0, 'F': 0.0 };
    const totalPoints = results.reduce((sum, r) => sum + (gradePoints[r.grade] || 0), 0);
    return (totalPoints / results.length).toFixed(2);
  };

  if (loading) {
    return <div className="text-center py-8">Loading results...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-gray-800">Academic Summary</h3>
          <div className="text-right">
            <p className="text-sm text-gray-500">Current GPA</p>
            <p className="text-3xl font-bold text-indigo-600">{calculateGPA()}</p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="bg-gray-50 p-3 rounded-lg">
            <p className="text-2xl font-bold">{results.length}</p>
            <p className="text-sm text-gray-500">Courses Completed</p>
          </div>
          <div className="bg-gray-50 p-3 rounded-lg">
            <p className="text-2xl font-bold">{results.reduce((sum, r) => sum + (r.course?.credits || 0), 0)}</p>
            <p className="text-sm text-gray-500">Total Credits</p>
          </div>
          <div className="bg-gray-50 p-3 rounded-lg">
            <p className="text-2xl font-bold">{results.length > 0 ? Math.max(...results.map(r => r.marks)) : 0}%</p>
            <p className="text-sm text-gray-500">Highest Marks</p>
          </div>
        </div>
      </div>

      {results.length === 0 ? (
        <div className="bg-yellow-50 border border-yellow-200 text-yellow-700 px-4 py-3 rounded-lg">
          No results available yet. Complete courses to see your grades!
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-800 text-white">
              <tr>
                <th className="p-4 text-left">Course</th>
                <th className="p-4 text-left">Code</th>
                <th className="p-4 text-center">Credits</th>
                <th className="p-4 text-center">Marks</th>
                <th className="p-4 text-center">Grade</th>
                <th className="p-4 text-left">Semester</th>
              </tr>
            </thead>
            <tbody>
              {results.map((result, index) => (
                <tr key={result.id} className={`border-b ${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}`}>
                  <td className="p-4 font-medium">{result.course?.courseName}</td>
                  <td className="p-4 text-indigo-600">{result.course?.courseCode}</td>
                  <td className="p-4 text-center">{result.course?.credits}</td>
                  <td className="p-4 text-center">{result.marks}%</td>
                  <td className="p-4 text-center">
                    <span className={`${getGradeColor(result.grade)} text-white px-3 py-1 rounded-full text-sm font-bold`}>
                      {result.grade}
                    </span>
                  </td>
                  <td className="p-4 text-gray-600">{result.semester}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}