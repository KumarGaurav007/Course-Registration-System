import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-indigo-600 text-white p-4 shadow-lg">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold">Course Registration System</h1>
          <div className="flex gap-4">
            <Link to="/login" className="bg-white text-indigo-600 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Login
            </Link>
            <Link to="/register" className="bg-purple-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-purple-700 transition-colors">
              Register
            </Link>
          </div>
        </div>
      </nav>
      
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-24">
        <div className="container mx-auto text-center px-4">
          <h1 className="text-5xl font-bold mb-6">Course Registration System</h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto">Easy course enrollment for students and comprehensive management for faculty and administrators</p>
          <div className="flex justify-center gap-4 flex-wrap">
            <Link to="/login" className="bg-white text-indigo-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors text-lg">
              Get Started
            </Link>
          </div>
        </div>
      </div>
      
      <div className="container mx-auto py-16 px-4">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Features</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-4">👨‍🎓</div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Student Registration & Login</h3>
            <p className="text-gray-600">Secure authentication system for students with easy registration and login functionality</p>
          </div>
          
          <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-4">📚</div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Course Management</h3>
            <p className="text-gray-600">Browse, create, and manage courses with full details including credits, department, and faculty</p>
          </div>
          
          <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-4">👨‍🏫</div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Faculty Assignment</h3>
            <p className="text-gray-600">Assign qualified faculty members to courses and manage teaching assignments</p>
          </div>
          
          <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-4">📝</div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Enrollment & Drop</h3>
            <p className="text-gray-600">Easy course enrollment with option to drop courses before the deadline</p>
          </div>
          
          <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Result Management</h3>
            <p className="text-gray-600">Faculty can add student grades and students can view their academic results</p>
          </div>
          
          <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-4">📈</div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Academic Tracking</h3>
            <p className="text-gray-600">Track GPA, credits, and academic progress with detailed result sheets</p>
          </div>
        </div>
      </div>
      
      <footer className="bg-gray-800 text-white py-8">
        <div className="container mx-auto text-center">
          <p>&copy; 2026 Course Registration System. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}