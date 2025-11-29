import React from 'react';
import { FaBell, FaUser, FaPowerOff } from 'react-icons/fa';
import { motion } from 'framer-motion';

const Navbar = ({ user, logout, onChatToggle }) => {
  return (
    <nav className="bg-dark-card border-b border-dark-border px-6 py-4 flex items-center justify-between">
      <div className="flex items-center space-x-2">
        <div className="w-10 h-10 rounded-full bg-gradient-to-r from-neon-pink to-neon-purple flex items-center justify-center">
          <span className="font-bold text-lg">3B</span>
        </div>
        <h1 className="text-xl font-bold glow-text">Die 3 warmen Brüder</h1>
      </div>
      
      <div className="flex items-center space-x-6">
        <motion.button 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="relative p-2 rounded-full bg-dark-bg hover:bg-dark-border transition-colors"
        >
          <FaBell className="text-neon-blue text-xl" />
          <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
        </motion.button>
        
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={onChatToggle}
          className="relative p-2 rounded-full bg-dark-bg hover:bg-dark-border transition-colors"
        >
          <svg className="text-neon-purple w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd" />
          </svg>
          <span className="absolute top-0 right-0 w-2 h-2 bg-green-500 rounded-full"></span>
        </motion.button>
        
        <div className="flex items-center space-x-3">
          <div className="text-right">
            <p className="font-medium">{user?.name}</p>
            <p className="text-xs text-gray-400 capitalize">{user?.role}</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-neon-purple to-neon-blue flex items-center justify-center">
            <FaUser className="text-white" />
          </div>
        </div>
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={logout}
          className="p-2 rounded-full bg-red-900/30 hover:bg-red-800/50 transition-colors"
        >
          <FaPowerOff className="text-red-400" />
        </motion.button>
      </div>
    </nav>
  );
};

export default Navbar;