import React, { useState } from 'react';
import AuthForm from '../components/AuthForm.jsx';

const AuthPage = ({ onLoginSuccess }) => {
  const [formType, setFormType] = useState('login'); 

  // Hardcoded login credentials for testing purposes
  const testEmail = 'test@example.com';
  const testPassword = 'password';

  const handleSubmit = ({ email, password }) => {
    if (formType === 'login') {
      // Check if the provided credentials match the test credentials
      if (email === testEmail && password === testPassword) {
        onLoginSuccess(); // If they match, call the login function from App.jsx
      } else {
        alert('Invalid credentials. Please use the test email and password.');
      }
    } else if (formType === 'signup') {
      alert('Signup feature is for demonstration. Please log in with the test credentials.');
      setFormType('login'); // Switch to the login form
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 p-4">
      <div className="text-center mb-8">
        <h1 className="text-4xl sm:text-5xl font-bold text-white animate-fade-in-grow">
          Smart Career Coach
        </h1>
        <p className="text-white/80 mt-2 text-sm sm:text-base">AI-powered career guidance and coaching</p>
      </div>
      <AuthForm
        formType={formType}
        onSubmit={handleSubmit}
        onSwitchForm={setFormType}
        defaultEmail={testEmail}
        defaultPassword={testPassword}
      />
    </div>
  );
};

export default AuthPage;

