import React, { useRef, useEffect, useState } from 'react';
import ChatBubble from '../components/ChatBubble';
import MessageInput from '../components/MessageInput';
import Sidebar from '../components/Sidebar';
import Welcome from '../components/Welcome';
import { FiSliders, FiMapPin } from 'react-icons/fi';

const ChatPage = ({
  chats,
  activeChat,
  onNewChat,
  onSelectChat,
  onSendMessage,
  onApplyJob,
  isSidebarOpen,
  toggleSidebar,
}) => {
  const messagesEndRef = useRef(null);
  const showWelcome = activeChat?.messages.length <= 1;
  const [locationFilter, setLocationFilter] = useState('');

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [activeChat?.messages]);

  const handleSendMessageWithFilter = (message) => {
    if (onSendMessage) {
      const fullQuery = locationFilter ? `${message} in ${locationFilter}` : message;
      onSendMessage(fullQuery);
    }
  };

  if (!activeChat) {
    return <div className="w-full flex items-center justify-center"><p>Loading chat...</p></div>;
  }

  return (
    <div className="w-full h-full flex relative">
      {/* Sidebar for Mobile (as an overlay) */}
      <div
        className={`fixed inset-y-0 left-0 z-40 h-full pt-16 transform transition-transform duration-300 ease-in-out lg:hidden ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <Sidebar
          chats={chats}
          activeChatId={activeChat.id}
          onNewChat={onNewChat}
          onSelectChat={onSelectChat}
          toggleSidebar={toggleSidebar}
        />
      </div>
      {isSidebarOpen && (
        <div className="fixed inset-0 bg-black opacity-50 z-30 lg:hidden" onClick={toggleSidebar}></div>
      )}

      {/* Sidebar for Desktop (pushes content) */}
      <div className={`hidden lg:flex flex-shrink-0 transition-all duration-300 ease-in-out ${isSidebarOpen ? 'w-80' : 'w-0'}`}>
        <div className="w-80 h-full overflow-hidden">
          <Sidebar
            chats={chats}
            activeChatId={activeChat.id}
            onNewChat={onNewChat}
            onSelectChat={onSelectChat}
            toggleSidebar={toggleSidebar}
          />
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full">
        {/* Filter Bar */}
        <div className="flex items-center space-x-4 p-4 border-b dark:border-gray-700 bg-white dark:bg-dark-bg-secondary">
          <FiSliders className="text-gray-500" />
          <div className="relative flex-grow">
            <FiMapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Filter by location (e.g., Florida, USA)"
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border rounded-full dark:bg-dark-bg dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-grow overflow-y-auto">
          {showWelcome ? (
            <Welcome />
          ) : (
            <div className="p-4 space-y-4">
              {activeChat.messages.map((msg) => (
                <ChatBubble key={msg.id} message={msg} onApplyJob={onApplyJob} />
              ))}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* Message Input */}
        <MessageInput onSendMessage={handleSendMessageWithFilter} />
      </main>
    </div>
  );
};

export default ChatPage;