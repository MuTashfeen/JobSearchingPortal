import React from 'react';
import { FiBriefcase, FiMapPin, FiCalendar, FiClock } from 'react-icons/fi';

const AppliedJobsPage = ({ appliedJobs }) => {
  // Dummy data for UI demonstration when no real jobs are saved
  const dummyJobs = [
    {
      id: 'dummy-1',
      title: 'Senior Frontend Developer',
      employer: 'Vercel',
      location: 'San Francisco, CA (Remote)',
      status: 'Applied',
      date: '2023-10-25',
    },
    {
      id: 'dummy-2',
      title: 'Full-Stack Engineer',
      employer: 'Netlify',
      location: 'Austin, TX',
      status: 'Saved',
      date: '2023-10-22',
    },
    {
      id: 'dummy-3',
      title: 'Product Manager',
      employer: 'Stripe',
      location: 'Dublin, Ireland',
      status: 'Interviewing',
      date: '2023-10-20',
    },
  ];

  // Use real appliedJobs if available, otherwise use dummy data for display
  const jobsToDisplay = appliedJobs && appliedJobs.length > 0 ? appliedJobs : dummyJobs;

  return (
    <div className="w-full p-4 sm:p-8 bg-gray-50 dark:bg-dark-bg">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="py-2 text-4xl font-bold justify-center gap-2 flex items-center bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
            Saved & Applied Jobs
          </h1>
          <p className="text-gray-600 dark:text-gray-300 mt-2">
            Here are the job opportunities you've saved for later.
          </p>
        </div>

        <div className="space-y-6">
          {jobsToDisplay.length > 0 ? (
            jobsToDisplay.map((job) => (
              <div
                key={job.id}
                className="bg-white dark:bg-dark-bg-secondary p-6 rounded-lg shadow-lg border border-transparent hover:border-indigo-500 transition-all duration-300"
              >
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between">
                  <div>
                    <h2 className="font-bold text-xl text-indigo-700 dark:text-indigo-400">{job.title}</h2>
                    <p className="text-gray-700 dark:text-gray-300 flex items-center mt-1">
                      <FiBriefcase className="mr-2" />{job.employer}
                    </p>
                    <p className="text-gray-500 dark:text-gray-400 text-sm flex items-center mt-1">
                      <FiMapPin className="mr-2" />{job.location}
                    </p>
                  </div>
                  <div className="mt-4 sm:mt-0 flex flex-col items-start sm:items-end">
                    <span className={`text-sm font-semibold px-3 py-1 rounded-full ${
                      job.status === 'Applied' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300' :
                      job.status === 'Interviewing' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300' :
                      'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300'
                    }`}>
                      {job.status}
                    </span>
                    <p className="text-xs text-gray-400 dark:text-gray-500 flex items-center mt-2">
                      <FiClock className="mr-1.5" /> Saved on {job.date}
                    </p>
                  </div>
                </div>
              </div>
            ))
          ) : (
            // This message will show if both appliedJobs and dummyJobs are empty
            <div className="bg-white dark:bg-dark-bg-secondary p-8 rounded-lg shadow-md text-center">
              <p className="text-gray-500">You haven't saved any jobs yet. Start a chat to find opportunities!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AppliedJobsPage;