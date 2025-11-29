import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FaUser, 
  FaCog, 
  FaBell, 
  FaLock, 
  FaPalette, 
  FaMusic, 
  FaSave,
  FaExclamationTriangle,
  FaTrash
} from 'react-icons/fa';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [formData, setFormData] = useState({
    name: 'Max Mustermann',
    email: 'max@diewarmenbrueder.de',
    role: 'admin',
    notifications: {
      email: true,
      push: true,
      calendar: true
    },
    theme: 'dark',
    autoUpdate: true,
    dataConsent: true
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleNotificationChange = (setting) => {
    setFormData(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [setting]: !prev.notifications[setting]
      }
    }));
  };

  const tabs = [
    { id: 'profile', label: 'Profil', icon: <FaUser /> },
    { id: 'notifications', label: 'Benachrichtigungen', icon: <FaBell /> },
    { id: 'privacy', label: 'Datenschutz', icon: <FaLock /> },
    { id: 'appearance', label: 'Erscheinungsbild', icon: <FaPalette /> },
    { id: 'system', label: 'System', icon: <FaCog /> }
  ];

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold glow-text mb-2">Einstellungen</h1>
        <p className="text-gray-400">Verwalten Sie Ihre Kontoeinstellungen und Präferenzen</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-1"
        >
          <div className="bg-dark-card border border-dark-border rounded-xl p-4">
            <div className="space-y-2">
              {tabs.map((tab, index) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-neon-pink to-neon-purple text-white'
                      : 'hover:bg-dark-bg text-gray-300'
                  }`}
                >
                  <span>{tab.icon}</span>
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-3"
        >
          <div className="bg-dark-card border border-dark-border rounded-xl p-6">
            {activeTab === 'profile' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold glow-text-pink flex items-center space-x-2">
                  <FaUser />
                  <span>Profil-Einstellungen</span>
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-dark-bg border border-dark-border rounded-lg focus:outline-none focus:border-neon-pink focus:ring-1 focus:ring-neon-pink neon-input"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">E-Mail</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-dark-bg border border-dark-border rounded-lg focus:outline-none focus:border-neon-pink focus:ring-1 focus:ring-neon-pink neon-input"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Rolle</label>
                    <select
                      name="role"
                      value={formData.role}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-dark-bg border border-dark-border rounded-lg focus:outline-none focus:border-neon-pink focus:ring-1 focus:ring-neon-pink neon-input"
                    >
                      <option value="admin">Administrator</option>
                      <option value="dj">DJ</option>
                      <option value="technician">Techniker</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Profilbild</label>
                    <div className="flex items-center space-x-4">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-r from-neon-pink to-neon-purple flex items-center justify-center">
                        <FaUser className="text-white text-xl" />
                      </div>
                      <button className="px-4 py-2 bg-dark-bg border border-dark-border rounded-lg hover:border-neon-blue transition-colors">
                        Ändern
                      </button>
                    </div>
                  </div>
                </div>
                
                <div className="pt-4">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center space-x-2 bg-gradient-to-r from-neon-pink to-neon-purple px-6 py-3 rounded-lg text-white font-medium shadow-neon-pink neon-button"
                  >
                    <FaSave />
                    <span>Änderungen speichern</span>
                  </motion.button>
                </div>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold glow-text-blue flex items-center space-x-2">
                  <FaBell />
                  <span>Benachrichtigungseinstellungen</span>
                </h2>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-dark-bg rounded-lg border border-dark-border">
                    <div>
                      <h3 className="font-medium">E-Mail-Benachrichtigungen</h3>
                      <p className="text-sm text-gray-400">Erhalten Sie E-Mails zu wichtigen Ereignissen</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.notifications.email}
                        onChange={() => handleNotificationChange('email')}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gradient-to-r peer-checked:from-neon-pink peer-checked:to-neon-purple"></div>
                    </label>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 bg-dark-bg rounded-lg border border-dark-border">
                    <div>
                      <h3 className="font-medium">Push-Benachrichtigungen</h3>
                      <p className="text-sm text-gray-400">Erhalten Sie Benachrichtigungen direkt in der App</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.notifications.push}
                        onChange={() => handleNotificationChange('push')}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gradient-to-r peer-checked:from-neon-pink peer-checked:to-neon-purple"></div>
                    </label>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 bg-dark-bg rounded-lg border border-dark-border">
                    <div>
                      <h3 className="font-medium">Kalender-Erinnerungen</h3>
                      <p className="text-sm text-gray-400">Erinnerungen an bevorstehende Events</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.notifications.calendar}
                        onChange={() => handleNotificationChange('calendar')}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gradient-to-r peer-checked:from-neon-pink peer-checked:to-neon-purple"></div>
                    </label>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'privacy' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold glow-text-purple flex items-center space-x-2">
                  <FaLock />
                  <span>Datenschutzeinstellungen</span>
                </h2>
                
                <div className="space-y-4">
                  <div className="p-4 bg-dark-bg rounded-lg border border-dark-border">
                    <div className="flex items-start space-x-3">
                      <FaExclamationTriangle className="text-yellow-400 mt-1" />
                      <div>
                        <h3 className="font-medium">Datenschutz-Einwilligung</h3>
                        <p className="text-sm text-gray-400 mt-1">
                          Sie haben der Verarbeitung Ihrer personenbezogenen Daten für die 
                          Erfüllung des Vertragsverhältnisses zugestimmt.
                        </p>
                        <div className="flex items-center mt-3">
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input
                              type="checkbox"
                              checked={formData.dataConsent}
                              onChange={(e) => setFormData(prev => ({ ...prev, dataConsent: e.target.checked }))}
                              className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gradient-to-r peer-checked:from-neon-pink peer-checked:to-neon-purple"></div>
                          </label>
                          <span className="ml-2 text-sm">Einwilligung erteilen</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-red-900/20 rounded-lg border border-red-700/50">
                    <div className="flex items-start space-x-3">
                      <FaTrash className="text-red-400 mt-1" />
                      <div>
                        <h3 className="font-medium text-red-400">Kontodaten löschen</h3>
                        <p className="text-sm text-gray-400 mt-1">
                          Löschen Sie Ihr Konto und alle damit verbundenen Daten. 
                          Diese Aktion kann nicht rückgängig gemacht werden.
                        </p>
                        <button className="mt-3 px-4 py-2 bg-red-700 hover:bg-red-600 rounded-lg text-sm">
                          Konto löschen
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'appearance' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold glow-text flex items-center space-x-2">
                  <FaPalette />
                  <span>Erscheinungsbild</span>
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Design</label>
                    <select
                      name="theme"
                      value={formData.theme}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-dark-bg border border-dark-border rounded-lg focus:outline-none focus:border-neon-pink focus:ring-1 focus:ring-neon-pink neon-input"
                    >
                      <option value="dark">Dunkles Design</option>
                      <option value="light">Helles Design</option>
                      <option value="neon">Neon-Design</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Hauptfarbe</label>
                    <div className="flex space-x-3">
                      {['neon-pink', 'neon-blue', 'neon-purple', 'neon-green'].map(color => (
                        <button
                          key={color}
                          className={`w-8 h-8 rounded-full bg-${color.replace('neon-', '')}-500 border-2 ${
                            color === 'neon-pink' ? 'border-white' : 'border-transparent'
                          }`}
                          style={{ backgroundColor: `var(--${color})` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="pt-4">
                  <h3 className="font-medium mb-3">Vorschau</h3>
                  <div className="bg-dark-bg border border-dark-border rounded-lg p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-medium">Beispiel-Header</h4>
                      <button className="px-4 py-2 bg-gradient-to-r from-neon-pink to-neon-purple rounded-lg text-white text-sm">
                        Beispielbutton
                      </button>
                    </div>
                    <p className="text-gray-400">So wird Ihre App mit den gewählten Einstellungen aussehen.</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'system' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold glow-text flex items-center space-x-2">
                  <FaCog />
                  <span>Systemeinstellungen</span>
                </h2>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-dark-bg rounded-lg border border-dark-border">
                    <div>
                      <h3 className="font-medium">Automatische Updates</h3>
                      <p className="text-sm text-gray-400">App automatisch auf dem neuesten Stand halten</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.autoUpdate}
                        onChange={(e) => setFormData(prev => ({ ...prev, autoUpdate: e.target.checked }))}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gradient-to-r peer-checked:from-neon-pink peer-checked:to-neon-purple"></div>
                    </label>
                  </div>
                  
                  <div className="p-4 bg-dark-bg rounded-lg border border-dark-border">
                    <h3 className="font-medium mb-2">App-Informationen</h3>
                    <div className="space-y-2 text-sm text-gray-400">
                      <p>Version: 1.0.0</p>
                      <p>Build: 2023.11.29.001</p>
                      <p>Entwickelt für: Die 3 warmen Brüder</p>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-dark-bg rounded-lg border border-dark-border">
                    <h3 className="font-medium mb-2">Datenexport</h3>
                    <p className="text-sm text-gray-400 mb-3">
                      Exportieren Sie Ihre Daten im JSON-Format
                    </p>
                    <button className="px-4 py-2 bg-dark-border rounded-lg hover:bg-dark-bg transition-colors">
                      Daten exportieren
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Settings;