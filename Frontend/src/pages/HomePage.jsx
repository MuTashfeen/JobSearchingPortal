import React from 'react';
import { Link } from 'react-router-dom';
import { FiMessageSquare, FiFileText, FiBriefcase, FiArrowRight } from 'react-icons/fi';
import Footer from '../components/Footer';
import { color } from 'framer-motion';

const HomePage = () => {
  const features = [
    {
      icon: <FiMessageSquare className="text-4xl text-indigo-400" />,
      title: 'AI Job Search',
      description: 'Chat with our AI to discover job openings perfectly matched to your skills and career goals.',
      link: '/chat',
      linkText: 'Start Chatting',
      borderColor: 'border-indigo-500',
    },
    {
      icon: <FiFileText className="text-4xl text-green-400" />,
      title: 'ATS Resume Checker',
      description: 'Optimize your resume. Get an instant ATS score and actionable feedback to beat the bots.',
      link: '/ats-checker',
      linkText: 'Analyze Resume',
      borderColor: 'border-green-500',
    },
    {
      icon: <FiBriefcase className="text-4xl text-red-400" />,
      title: 'Track Applications',
      description: 'A centralized place to manage and track all the job opportunities you’ve saved or applied for.',
      link: '/applied-jobs',
      linkText: 'View Jobs',
      borderColor: 'border-red-500',
    },
  ];

  return (
    <div className="w-full">
      <div className="bg-gray-50 dark:bg-dark-bg text-gray-800 dark:text-gray-200">
        {/* Hero Section */}
        <section className="text-center py-20 sm:py-28 px-4">
          <h1 className="py-3 text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
            Navigate Your Career Path
          </h1>
          {/* <p className="mt-4 text-base md:text-xl dark:text-gray-300 max-w-2xl mx-auto" style={text-color: #6B7280}> */}
          <p
  className="mt-4 text-base md:text-xl dark:text-gray-300 max-w-2xl mx-auto"
  style={{ color: '#6B7280' }}
>
            Welcome to <span className='font-bold'>ResuMate</span>, your AI partner for landing your dream job. From discovery to application, we're with you every step of the way.
          </p>
        </section>

        {/* Features Section */}
        <section className="py-16 px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`bg-white dark:bg-dark-bg-secondary p-8 rounded-xl shadow-lg border-t-4 ${feature.borderColor} flex flex-col group transition-all duration-300 hover:shadow-2xl hover:-translate-y-2`}
              >
                <div className="mb-4">{feature.icon}</div>
                <h2 className="text-2xl font-semibold mb-2 text-gray-900 dark:text-white">{feature.title}</h2>
                <p className="text-gray-600 dark:text-gray-400 mb-6 flex-grow">{feature.description}</p>
                <Link
                  to={feature.link}
                  className="mt-auto self-start flex items-center text-indigo-600 dark:text-indigo-400 font-semibold"
                >
                  {feature.linkText} <FiArrowRight className="ml-2 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* Description Section */}
        <section className="py-20 px-4 bg-white dark:bg-dark-bg-secondary">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="relative h-80 rounded-lg overflow-hidden shadow-lg">
              <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop" alt="Professionals in a meeting" className="w-full h-full object-cover"/>
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
            </div>
            <div className="text-center md:text-left">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4" style={{ color: '#6B7280' }}>Unlock Your Full Potential</h2>
              <p className="text-gray-600 dark:text-gray-300 mb-4" style={{ color: '#6B7280' }}>
                The modern job market is competitive. Our platform is designed for both beginners seeking their first role and seasoned professionals aiming for the top. We provide the intelligent tools you need to stand out.
              </p>
              <p className="text-gray-600 dark:text-gray-300" style={{ color: '#6B7280' }}>
                Analyze your resume against real-world job descriptions, get AI-driven feedback, and discover opportunities you might have missed. Take control of your career journey today.
              </p>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
};

export default HomePage;