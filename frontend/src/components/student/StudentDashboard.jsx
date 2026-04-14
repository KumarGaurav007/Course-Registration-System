import { useState } from 'react';
import Navbar from '../layout/Navbar';
import CourseList from './CourseList';
import MyEnrollments from './MyEnrollments';
import MyResults from './MyResults';

export default function StudentDashboard() {
  const [activeTab, setActiveTab] = useState('courses');

  const tabs = [
    { id: 'courses', label: 'Available Courses', icon: '📚' },
    { id: 'enrollments', label: 'My Enrollments', icon: '📋' },
    { id: 'results', label: 'My Results', icon: '📊' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="container mx-auto py-8 px-4">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800">Student Dashboard</h2>
          <p className="text-gray-600 mt-2">Manage your courses, enrollments, and view your academic results</p>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                activeTab === tab.id
                  ? 'bg-indigo-600 text-white shadow-lg'
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              <span className="mr-2">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          {activeTab === 'courses' && <CourseList />}
          {activeTab === 'enrollments' && <MyEnrollments />}
          {activeTab === 'results' && <MyResults />}
        </div>
      </div>
    </div>
  );
}