import React, { useState } from 'react';
import { FiPaperclip, FiImage } from 'react-icons/fi';

const MessageInput = ({ onSendMessage }) => {
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim()) {
      onSendMessage(message);
      setMessage('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center p-4 border-t border-gray-200 dark:border-dark-border bg-white dark:bg-dark-bg-secondary">
      <button type="button" className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700">
        <FiPaperclip />
      </button>
      <button type="button" className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700">
        <FiImage />
      </button>
      <input
        type="text"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Ask me anything about your career..."
        className="flex-grow px-4 py-2 mx-2 border border-gray-300 dark:border-dark-border rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-gray-100 dark:bg-dark-bg text-gray-900 dark:text-dark-text"
      />
      <button
        type="submit"
        className="px-6 py-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
      >
        Send
      </button>
    </form>
  );
};

export default MessageInput;