import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FaHome, 
  FaCalendarAlt, 
  FaUsers, 
  FaFolderOpen, 
  FaCog,
  FaMusic,
  FaMicrophone,
  FaTools
} from 'react-icons/fa';

const Sidebar = () => {
  const location = useLocation();
  
  const menuItems = [
    { path: '/dashboard', label: 'Dashboard', icon: <FaHome /> },
    { path: '/calendar', label: 'Kalender', icon: <FaCalendarAlt /> },
    { path: '/customers', label: 'Kunden', icon: <FaUsers /> },
    { path: '/files', label: 'Dateien', icon: <FaFolderOpen /> },
    { path: '/settings', label: 'Einstellungen', icon: <FaCog /> }
  ];

  return (
    <aside className="w-64 bg-dark-card border-r border-dark-border h-[calc(100vh-4rem)] sticky top-16 flex-shrink-0">
      <div className="p-6 border-b border-dark-border">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-neon-pink to-neon-purple flex items-center justify-center">
            <FaMusic className="text-white text-xl" />
          </div>
          <div>
            <h2 className="font-bold text-lg glow-text">3 W. Brüder</h2>
            <p className="text-xs text-gray-400">Event Management</p>
          </div>
        </div>
      </div>
      
      <nav className="p-4">
        <ul className="space-y-2">
          {menuItems.map((item, index) => (
            <motion.li
              key={item.path}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Link
                to={item.path}
                className={`flex items-center space-x-3 p-3 rounded-lg transition-all ${
                  location.pathname === item.path
                    ? 'bg-gradient-to-r from-neon-pink/20 to-neon-purple/20 border border-neon-pink/30 text-neon-pink shadow-neon-pink'
                    : 'hover:bg-dark-border text-gray-300'
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            </motion.li>
          ))}
        </ul>
      </nav>
      
      <div className="p-4 border-t border-dark-border mt-auto">
        <div className="text-xs text-gray-500 space-y-2">
          <div className="flex items-center space-x-2">
            <FaMicrophone className="text-neon-blue" />
            <span>DJ Team</span>
          </div>
          <div className="flex items-center space-x-2">
            <FaTools className="text-neon-purple" />
            <span>Technik Support</span>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;