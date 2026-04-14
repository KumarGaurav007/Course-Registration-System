import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function Navbar() {
  const { user, logout, isAuthenticated } = useAuth();
  
  if (!isAuthenticated) return null;
  
  return (
    <nav className="bg-indigo-600 text-white p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-xl font-bold hover:text-white">Course Registration</Link>
        <div className="flex items-center gap-4">
          <span className="text-sm bg-indigo-700 px-3 py-1 rounded">{user?.firstName} ({user?.role})</span>
          <button 
            onClick={logout} 
            className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded transition-colors text-sm"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}