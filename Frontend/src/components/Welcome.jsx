import React from 'react';
import logo from '../assets/logo.png'; // Make sure you have this logo asset

const Welcome = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center p-4">
      <div className="bg-white dark:bg-dark-bg-secondary p-8 rounded-2xl shadow-lg max-w-lg w-full">
        <img src={logo} alt="Logo" className="w-20 h-20 mx-auto mb-4" />
        <h1 className="text-2xl font-bold text-gray-800 dark:text-dark-text mb-2">
          Welcome to Smart Career Coach
        </h1>
        <p className="text-gray-600 dark:text-dark-text-secondary mb-4">
          Start a conversation to get personalized career guidance, upload your resume for analysis, or ask questions about your career path.
        </p>
        <p className="text-sm text-gray-400 dark:text-gray-500">
          Type a message below to begin your coaching session.
        </p>
      </div>
    </div>
  );
};

export default Welcome;