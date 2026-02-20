import React from 'react';
import { FiPlus, FiMessageSquare, FiX } from 'react-icons/fi';

const Sidebar = ({ chats, activeChatId, onNewChat, onSelectChat, toggleSidebar }) => {
  return (
    <div className="bg-white dark:bg-dark-bg-secondary w-[85vw] sm:w-80 p-4 flex flex-col h-full shadow-lg">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-bold">Chats</h2>
        {/* Close button for mobile */}
        <button onClick={toggleSidebar} className="md:hidden p-2">
          <FiX />
        </button>
      </div>

      {/* New Chat Button */}
      <button
        onClick={onNewChat}
        className="flex items-center justify-center w-full p-3 mb-6 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700"
      >
        <FiPlus className="mr-2" />
        New Chat
      </button>

      {/* Chat History */}
      <div className="flex-grow overflow-y-auto">
        <h2 className="text-sm font-bold text-gray-500 dark:text-dark-text-secondary uppercase tracking-wider mb-2">
          Chat History
        </h2>
        <ul className="space-y-2">
          {chats.map((chat) => (
            <li key={chat.id}>
              <button
                onClick={() => onSelectChat(chat.id)}
                className={`flex items-center w-full text-left p-3 rounded-lg transition-colors duration-200 ${
                  activeChatId === chat.id
                    ? 'bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-white'
                    : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-dark-text'
                }`}
              >
                <FiMessageSquare className="mr-3 flex-shrink-0" />
                <span className="truncate">{chat.title}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;