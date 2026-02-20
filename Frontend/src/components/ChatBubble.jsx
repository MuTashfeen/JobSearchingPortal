import React from 'react';
import { FiBriefcase, FiMapPin, FiCheckSquare } from 'react-icons/fi';

// Function to parse job text into structured objects
const parseJobs = (text) => {
  if (typeof text !== 'string' || !text.includes('Title:')) {
    return null;
  }

  // This parser is made more robust to handle variations
  const jobBlocks = text.split(/Title:/).slice(1); // Split by "Title:" and discard the part before the first title
  return jobBlocks.map((block, index) => {
    const job = { id: Date.now() + index };
    const titleMatch = block.match(/(.*?)\n/);
    const employerMatch = block.match(/Employer:\s*(.*?)\n/);
    const locationMatch = block.match(/Location:\s*(.*?)\n/);

    job.title = titleMatch ? titleMatch[1].trim() : 'N/A';
    job.employer = employerMatch ? employerMatch[1].trim() : 'N/A';
    job.location = locationMatch ? locationMatch[1].trim() : 'N/A';

    // Only return a job object if all essential fields are found
    if (job.title !== 'N/A' && job.employer !== 'N/A' && job.location !== 'N/A') {
      return job;
    }
    return null;
  }).filter(Boolean); // Filter out any null entries
};

const ChatBubble = ({ message, onApplyJob }) => {
  const { text, isUser } = message;
  const jobs = !isUser ? parseJobs(text) : null;

  return (
    <div className={`flex mb-4 animate-fade-in-up ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-2xl p-4 rounded-lg shadow-md ${
          isUser
            ? 'bg-indigo-600 text-white rounded-br-none'
            : 'bg-slate-100 dark:bg-slate-700 rounded-bl-none' // New, more readable theme for the bot
        }`}
      >
        {jobs && jobs.length > 0 ? (
          // Render Job Cards with clear text colors
          <div className="space-y-4">
            {jobs.map(job => (
              <div key={job.id} className="p-2 border-t first:border-t-0 border-slate-200 dark:border-slate-600">
                <h3 className="font-bold text-indigo-600 dark:text-indigo-400">{job.title}</h3>
                <p className="text-sm flex items-center my-1 text-slate-700 dark:text-slate-300">
                  <FiBriefcase className="mr-2 flex-shrink-0" />{job.employer}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center">
                  <FiMapPin className="mr-2 flex-shrink-0" />{job.location}
                </p>
                <button
                  onClick={() => onApplyJob(job)}
                  className="mt-3 w-full text-sm bg-green-500 text-white px-3 py-1 rounded-md hover:bg-green-600 flex items-center justify-center transition-colors"
                >
                  <FiCheckSquare className="mr-2" /> Save to Applied
                </button>
              </div>
            ))}
          </div>
        ) : (
          // Render plain text with clear text colors
          <p className="text-sm text-slate-800 dark:text-slate-200" style={{ whiteSpace: 'pre-wrap' }}>
            {text}
          </p>
        )}
      </div>
    </div>
  );
};

export default ChatBubble;
