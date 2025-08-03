import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiMenu, FiX } from 'react-icons/fi';

const Layout = () => {
  const { userEmail, setUserEmail } = useAuth();
  const navigate = useNavigate();
  const initial = userEmail?.[0]?.toUpperCase() || '';
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    setUserEmail('');
    navigate('/');
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black bg-opacity-50 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-40 h-full w-64 bg-white shadow-lg p-6 transform transition-transform duration-300 ease-in-out
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 md:static md:shadow-none md:flex-shrink-0`}
      >
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-2xl font-extrabold text-indigo-700">Intern Portal</h2>
          <FiX
            className="md:hidden text-2xl text-gray-600 cursor-pointer hover:text-indigo-600 transition-colors"
            onClick={() => setSidebarOpen(false)}
          />
        </div>
        <nav className="flex flex-col gap-5">
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              `flex items-center gap-3 py-2 px-3 rounded-lg transition-colors
              ${isActive ? 'bg-indigo-100 text-indigo-700 font-semibold' : 'text-gray-700 hover:bg-gray-50 hover:text-indigo-600'}`
            }
            onClick={() => setSidebarOpen(false)} // Close sidebar on link click
          >
            Dashboard
          </NavLink>
          <NavLink
            to="/rewards"
            className={({ isActive }) =>
              `flex items-center gap-3 py-2 px-3 rounded-lg transition-colors
              ${isActive ? 'bg-indigo-100 text-indigo-700 font-semibold' : 'text-gray-700 hover:bg-gray-50 hover:text-indigo-600'}`
            }
            onClick={() => setSidebarOpen(false)}
          >
            Rewards
          </NavLink>
          <NavLink
            to="/leaderboard"
            className={({ isActive }) =>
              `flex items-center gap-3 py-2 px-3 rounded-lg transition-colors
              ${isActive ? 'bg-indigo-100 text-indigo-700 font-semibold' : 'text-gray-700 hover:bg-gray-50 hover:text-indigo-600'}`
            }
            onClick={() => setSidebarOpen(false)}
          >
            Leaderboard
          </NavLink>
          <NavLink
            to="/profile"
            className={({ isActive }) =>
              `flex items-center gap-3 py-2 px-3 rounded-lg transition-colors
              ${isActive ? 'bg-indigo-100 text-indigo-700 font-semibold' : 'text-gray-700 hover:bg-gray-50 hover:text-indigo-600'}`
            }
            onClick={() => setSidebarOpen(false)}
          >
            Profile
          </NavLink>
          <button
            onClick={handleLogout}
            className="mt-8 w-full text-left py-2 px-3 rounded-lg text-red-600 border border-red-600 hover:bg-red-50 hover:text-red-700 transition-colors font-medium"
          >
            Logout
          </button>
        </nav>
      </aside>

      {/* Main Content Area */}
      <div className="flex flex-col flex-1 overflow-hidden">
        {/* Header */}
        <header className="bg-white shadow-sm p-4 flex items-center justify-between md:justify-end border-b border-gray-200">
          <FiMenu
            className="md:hidden text-2xl text-gray-600 cursor-pointer hover:text-indigo-600 transition-colors"
            onClick={() => setSidebarOpen(true)}
          />
          <div
            onClick={() => navigate('/profile')}
            className="cursor-pointer w-10 h-10 bg-indigo-600 text-white rounded-full flex items-center justify-center font-semibold text-lg shadow-md hover:bg-indigo-700 transition-colors"
            title={userEmail}
          >
            {initial}
          </div>
        </header>

        {/* Main Outlet */}
        <main className="flex-1 overflow-y-auto md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;