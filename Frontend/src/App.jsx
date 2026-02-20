import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import AuthPage from './pages/AuthPage.jsx';
import HomePage from './pages/HomePage.jsx';
import ChatPage from './pages/Chatpage.jsx';
import AtsCheckerPage from './pages/AtsCheckerPage.jsx';
import AppliedJobsPage from './pages/AppliedJobsPage.jsx';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Toast from './components/Toast.jsx';

// Layout for pages with Navbar (e.g., Chat, ATS)
const AppLayout = ({ onSignOut, isDarkMode, toggleDarkMode, toggleSidebar }) => (
  <div className="flex flex-col h-screen">
    <Navbar
      onSignOut={onSignOut}
      isDarkMode={isDarkMode}
      toggleDarkMode={toggleDarkMode}
      toggleSidebar={toggleSidebar}
    />
    <main className="flex-grow pt-16 flex overflow-hidden">
      <Outlet />
    </main>
  </div>
);

function App() {
  // --- STATE MANAGEMENT ---
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showWelcomeToast, setShowWelcomeToast] = useState(false);
  
  const [chats, setChats] = useState([
    { id: 1, title: 'Welcome Chat', messages: [{ id: Date.now(), text: 'Hello! As your career coach, how can I assist you today?', isUser: false }] },
  ]);
  const [activeChatId, setActiveChatId] = useState(1);
  const [appliedJobs, setAppliedJobs] = useState([]);

  // --- PERSISTENCE & THEME ---
  useEffect(() => {
    const savedAuthState = localStorage.getItem('isAuthenticated');
    if (savedAuthState === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('isAuthenticated', String(isAuthenticated));
  }, [isAuthenticated]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkMode);
  }, [isDarkMode]);

  // --- HANDLERS ---
  const handleLogin = () => {
    setIsAuthenticated(true);
    setShowWelcomeToast(true);
  };
  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('isAuthenticated');
  };
  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);
  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const handleApplyJob = (job) => {
    if (!appliedJobs.some(applied => applied.id === job.id)) {
      setAppliedJobs(prevJobs => [...prevJobs, job]);
      alert(`Job "${job.title}" has been saved!`);
    } else {
      alert('You have already saved this job.');
    }
  };

  const handleSelectChat = (id) => {
    setActiveChatId(id);
    if (window.innerWidth < 1024) setIsSidebarOpen(false);
  };

  const handleNewChat = () => {
    const newChatId = Date.now();
    const newChat = {
      id: newChatId,
      title: 'New Conversation',
      messages: [{ id: 1, text: 'Hi there! What shall we talk about?', isUser: false }],
    };
    setChats(prevChats => [...prevChats, newChat]);
    setActiveChatId(newChatId);
    if (window.innerWidth < 1024) setIsSidebarOpen(false);
  };

  const handleSendMessage = async (text) => {
    // This is the working send message logic with API call
    const newUserMessage = { id: Date.now(), text, isUser: true };
    const typingIndicatorId = Date.now() + 1;
    const typingIndicator = { id: typingIndicatorId, text: '...', isUser: false, isTyping: true };

    setChats(prevChats =>
      prevChats.map(chat => {
        if (chat.id === activeChatId) {
          let newTitle = chat.title;
          if (chat.messages.length <= 1) {
            newTitle = text.substring(0, 30) + (text.length > 30 ? '...' : '');
          }
          return { ...chat, title: newTitle, messages: [...chat.messages, newUserMessage, typingIndicator] };
        }
        return chat;
      })
    );

    try {
      const response = await fetch('http://127.0.0.1:8000/chat/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user_id: "user123", text }),
      });
      if (!response.ok) throw new Error('Network response failed');
      
      const data = await response.json();
      const botMessage = { id: typingIndicatorId, text: data.reply, isUser: false };

      setChats(prevChats =>
        prevChats.map(chat => chat.id === activeChatId
          ? { ...chat, messages: chat.messages.map(msg => msg.id === typingIndicatorId ? botMessage : msg) }
          : chat
        )
      );
    } catch (error) {
      console.error("API Error:", error);
      const errorMessage = { id: typingIndicatorId, text: "Sorry, I couldn't get a response. Please try again.", isUser: false };
      setChats(prevChats =>
        prevChats.map(chat => chat.id === activeChatId
          ? { ...chat, messages: chat.messages.map(msg => msg.id === typingIndicatorId ? errorMessage : msg) }
          : chat
        )
      );
    }
  };

  const activeChat = chats.find((chat) => chat.id === activeChatId);

  return (
    <>
      <Toast message="Login Successful! Welcome back." show={showWelcomeToast} onHide={() => setShowWelcomeToast(false)} />
      <Routes>
        <Route path="/auth" element={!isAuthenticated ? <AuthPage onLoginSuccess={handleLogin} /> : <Navigate to="/" />} />
        
        <Route path="/" element={isAuthenticated ? <HomePage /> : <Navigate to="/auth" />} />

        <Route element={isAuthenticated ? <AppLayout onSignOut={handleLogout} isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} toggleSidebar={toggleSidebar} /> : <Navigate to="/auth" />}>
          <Route 
            path="/chat" 
            element={
              <ChatPage 
                chats={chats}
                activeChat={activeChat}
                isSidebarOpen={isSidebarOpen}
                toggleSidebar={toggleSidebar}
                onNewChat={handleNewChat}
                onSelectChat={handleSelectChat}
                onSendMessage={handleSendMessage}
                onApplyJob={handleApplyJob}
              />
            } 
          />
          <Route path="/ats-checker" element={<AtsCheckerPage />} />
          <Route path="/applied-jobs" element={<AppliedJobsPage appliedJobs={appliedJobs} />} />
        </Route>
        
        <Route path="*" element={<Navigate to={isAuthenticated ? "/" : "/auth"} />} />
      </Routes>
    </>
  );
}

export default App;

