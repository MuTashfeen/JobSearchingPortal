import React from 'react';
import { Link } from 'react-router-dom';
import { FiSun, FiMoon, FiMenu, FiHome, FiMessageSquare, FiFileText, FiBriefcase } from 'react-icons/fi';

const Navbar = ({ onSignOut, isDarkMode, toggleDarkMode, toggleSidebar }) => {
  return (
    <nav className="bg-[#B4DEBD] dark:bg-dark-bg-secondary shadow-sm p-2 sm:p-4 flex justify-between items-center fixed top-0 w-full z-20">
      <div className="flex items-center space-x-2 sm:space-x-4">
        <button onClick={toggleSidebar} className="p-2">
          <FiMenu className="text-xl" />
        </button>
        <Link to="/" className="text-lg sm:text-xl font-bold text-gray-800 dark:text-dark-text">
          ResuMate
        </Link>
      </div>

      {/* Desktop Navigation */}
      <div className="hidden md:flex items-center space-x-4">
        <Link to="/" className="flex items-center p-2 rounded-lg hover:bg-gray-100 hover:text-[#fff] dark:hover:bg-gray-700"><FiHome className="mr-2" />Home</Link>
        <Link to="/chat" className="flex items-center p-2 rounded-lg hover:bg-gray-100 hover:text-[#fff] dark:hover:bg-gray-700"><FiMessageSquare className="mr-2" />Chat</Link>
        <Link to="/ats-checker" className="flex items-center p-2 rounded-lg hover:bg-gray-100 hover:text-[#fff] dark:hover:bg-gray-700"><FiFileText className="mr-2" />ATS Score</Link>
        <Link to="/applied-jobs" className="flex items-center p-2 rounded-lg hover:bg-gray-100 hover:text-[#fff] dark:hover:bg-gray-700"><FiBriefcase className="mr-2" />Applied Jobs</Link>
      </div>

      <div className="flex items-center space-x-2 sm:space-x-4">
        <button onClick={toggleDarkMode} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700">
          {isDarkMode ? <FiSun className="text-yellow-500" /> : <FiMoon className="text-gray-700" />}
        </button>
        <button
          onClick={onSignOut}
          className="px-3 py-2 sm:px-4 text-white text-xs sm:text-sm font-medium rounded-md bg-red-500 hover:bg-red-600"
        >
          Sign Out
        </button>
      </div>
    </nav>
  );
};

export default Navbar;