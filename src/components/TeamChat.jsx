import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaPaperPlane, FaPaperclip, FaSmile, FaTimes } from 'react-icons/fa';

const TeamChat = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      user: 'Max Mustermann',
      message: 'Habt ihr schon die neuen Technikpläne für das Bassline Event gesehen?',
      time: '14:30',
      role: 'admin'
    },
    {
      id: 2,
      user: 'Tech-Tim',
      message: 'Ja, ich habe sie gerade durchgesehen. Sieht gut aus, aber wir brauchen noch einen zusätzlichen Subwoofer.',
      time: '14:32',
      role: 'technician'
    },
    {
      id: 3,
      user: 'DJ-Mike',
      message: 'Kann ich mich am Samstag um 16 Uhr in den Club einwählen, um die Anlage zu testen?',
      time: '14:35',
      role: 'dj'
    }
  ]);

  const [newMessage, setNewMessage] = useState('');

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      const newMsg = {
        id: messages.length + 1,
        user: 'Max Mustermann',
        message: newMessage,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        role: 'admin'
      };
      setMessages([...messages, newMsg]);
      setNewMessage('');
    }
  };

  const getUserRoleColor = (role) => {
    switch(role) {
      case 'admin': return 'text-neon-pink';
      case 'dj': return 'text-neon-blue';
      case 'technician': return 'text-neon-purple';
      default: return 'text-gray-400';
    }
  };

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0, x: 300 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 300 }}
      className="fixed right-0 top-16 w-96 h-[calc(100vh-4rem)] bg-dark-card border-l border-dark-border z-50 flex flex-col"
    >
      <div className="p-4 border-b border-dark-border flex items-center justify-between">
        <h3 className="text-lg font-bold glow-text">Team-Chat</h3>
        <button 
          onClick={onClose}
          className="p-1 rounded-full hover:bg-dark-bg transition-colors"
        >
          <FaTimes className="text-gray-400" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className="flex flex-col">
            <div className="flex items-center space-x-2 mb-1">
              <span className={`font-medium ${getUserRoleColor(msg.role)}`}>
                {msg.user}
              </span>
              <span className="text-xs text-gray-500">{msg.time}</span>
            </div>
            <div className="bg-dark-bg rounded-lg p-3 ml-2 max-w-[80%]">
              <p className="text-sm">{msg.message}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 border-t border-dark-border">
        <div className="flex items-center space-x-2">
          <button className="p-2 rounded-full hover:bg-dark-bg transition-colors">
            <FaPaperclip className="text-gray-400" />
          </button>
          <button className="p-2 rounded-full hover:bg-dark-bg transition-colors">
            <FaSmile className="text-gray-400" />
          </button>
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Nachricht eingeben..."
            className="flex-1 bg-dark-bg border border-dark-border rounded-full px-4 py-2 focus:outline-none focus:border-neon-pink neon-input"
          />
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleSendMessage}
            className="p-2 rounded-full bg-gradient-to-r from-neon-pink to-neon-purple hover:shadow-neon-pink transition-shadow"
          >
            <FaPaperPlane className="text-white" />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default TeamChat;