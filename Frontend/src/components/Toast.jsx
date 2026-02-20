import React, { useEffect } from 'react';
import { FiCheckCircle } from 'react-icons/fi';

const Toast = ({ message, show, onHide }) => {
  useEffect(() => {
    if (show) {
      const timer = setTimeout(() => {
        onHide();
      }, 3000); // Hide after 3 seconds
      return () => clearTimeout(timer);
    }
  }, [show, onHide]);

  return (
    <div
      className={`fixed top-20 right-5 z-50 flex items-center bg-green-500 text-white px-4 py-3 rounded-lg shadow-lg transition-all duration-300 ease-in-out
        ${show ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-full invisible'}`}
    >
      <FiCheckCircle className="mr-3 text-xl" />
      <span>{message}</span>
    </div>
  );
};

export default Toast;