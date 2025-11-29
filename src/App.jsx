import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';

// Components
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import TeamChat from './components/TeamChat';
import StartScreen from './views/StartScreen';
import Login from './views/Login';
import Dashboard from './views/Dashboard';
import Calendar from './views/Calendar';
import Customers from './views/Customers';
import FileManager from './views/FileManager';
import Settings from './views/Settings';

// Contexts
import { AuthContext } from './contexts/AuthContext';

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isChatOpen, setIsChatOpen] = useState(false);

  // Simulate authentication check
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      // In a real app, you would verify the token with your backend
      setIsAuthenticated(true);
      setUser({
        id: 1,
        name: 'Max Mustermann',
        role: 'admin', // Could be 'admin', 'dj', or 'technician'
        email: 'max@example.com'
      });
    }
    setIsLoading(false);
  }, []);

  const login = (userData) => {
    localStorage.setItem('token', 'fake-jwt-token');
    setIsAuthenticated(true);
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem('token');
    setIsAuthenticated(false);
    setUser(null);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-dark-bg">
        <motion.div 
          className="text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex justify-center mb-4">
            <div className="equalizer-bar"></div>
            <div className="equalizer-bar"></div>
            <div className="equalizer-bar"></div>
            <div className="equalizer-bar"></div>
            <div className="equalizer-bar"></div>
            <div className="equalizer-bar"></div>
          </div>
          <h1 className="text-2xl font-bold glow-text-purple">Die 3 warmen Brüder</h1>
          <p className="text-neon-pink mt-2">Lade...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, logout }}>
      <div className="flex flex-col min-h-screen bg-dark-bg text-white">
        {!isAuthenticated ? (
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<StartScreen />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        ) : (
          <>
            <Navbar user={user} logout={logout} onChatToggle={() => setIsChatOpen(!isChatOpen)} />
            <div className="flex flex-1">
              <Sidebar />
              <main className="flex-1 p-6 overflow-auto">
                <Routes>
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/calendar" element={<Calendar />} />
                  <Route path="/customers" element={<Customers />} />
                  <Route path="/files" element={<FileManager />} />
                  <Route path="/settings" element={<Settings />} />
                  <Route path="/" element={<Navigate to="/dashboard" />} />
                  <Route path="*" element={<Navigate to="/dashboard" />} />
                </Routes>
              </main>
              <TeamChat isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
            </div>
          </>
        )}
      </div>
    </AuthContext.Provider>
  );
};

export default App;