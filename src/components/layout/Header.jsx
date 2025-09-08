import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogin = () => navigate('/auth');
  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-0 flex justify-between items-center h-20">
        {/* Logo & Brand */}
        <Link to="/" className="flex items-center gap-2 select-none">
          <span className="inline-block">
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="18" cy="18" r="18" fill="#C0392B" />
              <path d="M10 19L26 13M10 19L16 26M10 19L13 10" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </span>
          <span className="text-2xl font-bold tracking-tight text-gray-900">SkyConnect</span>
        </Link>
        {/* Navigation */}
        <nav>
          <ul className="flex space-x-8 items-center text-base font-medium">
            
            <li>
              {user ? (
                <div className="relative group">
                  <button className="ml-2 bg-[#C0392B] text-white px-5 py-2 rounded-lg font-semibold shadow hover:bg-[#A93226] transition-all duration-150">
                    {user.name || user.email || 'User'}
                  </button>
                  <div className="absolute right-0 mt-2 w-32 bg-white border rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity z-10">
                    <button onClick={handleLogout} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100">Logout</button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={handleLogin}
                  className="ml-2 bg-[#C0392B] text-white px-5 py-2 rounded-lg font-semibold shadow hover:bg-[#A93226] transition-all duration-150"
                >
                  Login
                </button>
              )}
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;