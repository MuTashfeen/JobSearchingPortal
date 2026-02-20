import React from 'react';
import { FiX, FiUploadCloud } from 'react-icons/fi';

const AtsChecker = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleCvUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      console.log('CV for ATS check:', file.name);
      // Add logic here to process the CV file
      alert(`Uploaded ${file.name} for ATS analysis!`);
      onClose(); // Close modal after upload
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-dark-bg-secondary rounded-lg shadow-xl p-6 w-full max-w-md relative">
        <button onClick={onClose} className="absolute top-3 right-3 p-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700">
          <FiX />
        </button>
        <h2 className="text-xl font-bold mb-4">ATS Score Checker</h2>
        <p className="text-gray-600 dark:text-dark-text-secondary mb-6">
          Upload your CV (PDF, DOC, DOCX) to see how well it scores against Applicant Tracking Systems.
        </p>
        <div className="border-2 border-dashed border-gray-300 dark:border-dark-border rounded-lg p-10 text-center">
          <FiUploadCloud className="mx-auto text-4xl text-gray-400 mb-4" />
          <label htmlFor="cv-upload" className="cursor-pointer bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700">
            Upload CV
          </label>
          <input
            id="cv-upload"
            type="file"
            onChange={handleCvUpload}
            className="hidden"
            accept=".pdf,.doc,.docx"
          />
        </div>
      </div>
    </div>
  );
};

export default AtsChecker;