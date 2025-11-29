import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FaCalendarAlt, 
  FaUsers, 
  FaFolderOpen, 
  FaBell, 
  FaChartLine,
  FaMicrophone,
  FaTools,
  FaMapMarkerAlt,
  FaClock
} from 'react-icons/fa';
import { format, addDays } from 'date-fns';
import { de } from 'date-fns/locale';

const Dashboard = () => {
  const [stats] = useState({
    totalEvents: 24,
    upcomingEvents: 8,
    totalCustomers: 42,
    activeTechnicians: 5
  });

  const [events] = useState([
    {
      id: 1,
      title: 'Hochzeit Muster',
      date: addDays(new Date(), 2),
      time: '19:00',
      location: 'Schlosshotel Berlin',
      type: 'DJ',
      techNeeded: 3,
      status: 'confirmed'
    },
    {
      id: 2,
      title: 'Firmenfeier TechCorp',
      date: addDays(new Date(), 5),
      time: '20:00',
      location: 'TechCorp HQ',
      type: 'DJ + Tech',
      techNeeded: 2,
      status: 'confirmed'
    },
    {
      id: 3,
      title: 'Club Night @Bassline',
      date: addDays(new Date(), 7),
      time: '22:00',
      location: 'Bassline Club',
      type: 'DJ',
      techNeeded: 1,
      status: 'pending'
    },
    {
      id: 4,
      title: 'Jugendweihe Schmidt',
      date: addDays(new Date(), 10),
      time: '18:00',
      location: 'Gasthaus Schmidt',
      type: 'DJ + Tech',
      techNeeded: 2,
      status: 'confirmed'
    }
  ]);

  const [notifications] = useState([
    {
      id: 1,
      message: 'Neues Event eingetragen: Hochzeit Muster',
      time: 'vor 2 Stunden',
      type: 'event'
    },
    {
      id: 2,
      message: 'Vertrag für Firmenfeier hochgeladen',
      time: 'vor 4 Stunden',
      type: 'file'
    },
    {
      id: 3,
      message: 'Neue Kundenanfrage eingegangen',
      time: 'vor 6 Stunden',
      type: 'customer'
    }
  ]);

  const statCards = [
    { title: 'Gesamtevents', value: stats.totalEvents, icon: <FaCalendarAlt />, color: 'from-neon-pink to-neon-purple' },
    { title: 'Bevorstehend', value: stats.upcomingEvents, icon: <FaClock />, color: 'from-neon-blue to-neon-purple' },
    { title: 'Kunden', value: stats.totalCustomers, icon: <FaUsers />, color: 'from-neon-purple to-neon-blue' },
    { title: 'Aktive Techniker', value: stats.activeTechnicians, icon: <FaTools />, color: 'from-neon-blue to-neon-pink' }
  ];

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold glow-text mb-2">Dashboard</h1>
        <p className="text-gray-400">Übersicht über alle wichtigen Informationen</p>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-dark-card border border-dark-border rounded-xl p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">{stat.title}</p>
                <p className="text-3xl font-bold mt-1">{stat.value}</p>
              </div>
              <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${stat.color} flex items-center justify-center`}>
                {stat.icon}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upcoming Events */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 bg-dark-card border border-dark-border rounded-xl p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold glow-text-blue">Bevorstehende Events</h2>
            <button className="text-neon-blue hover:text-neon-pink transition-colors">
              Alle anzeigen
            </button>
          </div>
          
          <div className="space-y-4">
            {events.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-4 bg-dark-bg/50 rounded-lg border border-dark-border hover:border-neon-blue/30 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg">{event.title}</h3>
                    <div className="flex items-center space-x-4 mt-2 text-sm text-gray-400">
                      <div className="flex items-center space-x-1">
                        <FaCalendarAlt className="text-neon-pink" />
                        <span>{format(event.date, 'dd.MM.yyyy', { locale: de })}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <FaClock className="text-neon-blue" />
                        <span>{event.time}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4 mt-1 text-sm text-gray-400">
                      <div className="flex items-center space-x-1">
                        <FaMapMarkerAlt className="text-neon-purple" />
                        <span>{event.location}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <FaMicrophone className="text-neon-pink" />
                        <span>{event.type}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <FaTools className="text-neon-blue" />
                        <span>{event.techNeeded} Tech</span>
                      </div>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs ${
                    event.status === 'confirmed' 
                      ? 'bg-green-900/30 text-green-400 border border-green-700' 
                      : 'bg-yellow-900/30 text-yellow-400 border border-yellow-700'
                  }`}>
                    {event.status === 'confirmed' ? 'Bestätigt' : 'Ausstehend'}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Notifications & Quick Actions */}
        <div className="space-y-6">
          {/* Notifications */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-dark-card border border-dark-border rounded-xl p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold glow-text-pink">Benachrichtigungen</h2>
              <button className="text-neon-pink hover:text-neon-blue transition-colors">
                <FaBell />
              </button>
            </div>
            
            <div className="space-y-4">
              {notifications.map((notification, index) => (
                <motion.div
                  key={notification.id}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="p-3 bg-dark-bg/50 rounded-lg border border-dark-border"
                >
                  <p className="text-sm">{notification.message}</p>
                  <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-dark-card border border-dark-border rounded-xl p-6"
          >
            <h2 className="text-xl font-bold glow-text-purple mb-6">Schnellaktionen</h2>
            
            <div className="space-y-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full p-3 bg-gradient-to-r from-neon-pink to-neon-purple rounded-lg text-white font-medium flex items-center space-x-2 hover:shadow-neon-pink transition-shadow"
              >
                <FaCalendarAlt />
                <span>Event erstellen</span>
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full p-3 bg-dark-bg border border-dark-border rounded-lg text-white font-medium flex items-center space-x-2 hover:border-neon-blue transition-colors"
              >
                <FaUsers />
                <span>Neuer Kunde</span>
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full p-3 bg-dark-bg border border-dark-border rounded-lg text-white font-medium flex items-center space-x-2 hover:border-neon-blue transition-colors"
              >
                <FaFolderOpen />
                <span>Datei hochladen</span>
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;