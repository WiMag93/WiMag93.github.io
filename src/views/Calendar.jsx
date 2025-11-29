import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FaCalendarAlt, 
  FaUser, 
  FaTools, 
  FaMusic, 
  FaHome,
  FaFilter,
  FaChevronLeft,
  FaChevronRight
} from 'react-icons/fa';
import { format, addMonths, subMonths, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addDays } from 'date-fns';
import { de } from 'date-fns/locale';

const CalendarView = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [filter, setFilter] = useState('all'); // all, dj, tech, internal

  // Sample events data
  const [events] = useState([
    {
      id: 1,
      title: 'Hochzeit Muster',
      date: new Date(2023, 11, 15),
      time: '19:00',
      type: 'dj',
      customer: 'Familie Muster',
      location: 'Schlosshotel Berlin',
      techNeeded: 2
    },
    {
      id: 2,
      title: 'Firmenfeier TechCorp',
      date: new Date(2023, 11, 18),
      time: '20:00',
      type: 'dj-tech',
      customer: 'TechCorp GmbH',
      location: 'TechCorp HQ',
      techNeeded: 3
    },
    {
      id: 3,
      title: 'Team Meeting',
      date: new Date(2023, 11, 20),
      time: '10:00',
      type: 'internal',
      customer: 'Intern',
      location: 'Büro',
      techNeeded: 0
    },
    {
      id: 4,
      title: 'Club Night @Bassline',
      date: new Date(2023, 11, 22),
      time: '22:00',
      type: 'dj',
      customer: 'Bassline Club',
      location: 'Bassline Club',
      techNeeded: 1
    },
    {
      id: 5,
      title: 'Soundcheck Event',
      date: new Date(2023, 11, 25),
      time: '14:00',
      type: 'tech',
      customer: 'Privat',
      location: 'Eventhalle',
      techNeeded: 2
    }
  ]);

  // Filter events based on selected filter
  const filteredEvents = filter === 'all' 
    ? events 
    : events.filter(event => 
        filter === 'dj' ? event.type === 'dj' || event.type === 'dj-tech' :
        filter === 'tech' ? event.type === 'tech' || event.type === 'dj-tech' :
        event.type === 'internal'
      );

  // Get days for current month view
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });

  // Add days from previous and next month to fill the grid
  const startDay = new Date(monthStart);
  startDay.setDate(startDay.getDate() - startDay.getDay()); // Start from Sunday

  const endDay = new Date(monthEnd);
  endDay.setDate(endDay.getDate() + (6 - endDay.getDay())); // End on Saturday

  const allDays = eachDayOfInterval({ start: startDay, end: endDay });

  const getEventsForDay = (day) => {
    return filteredEvents.filter(event => isSameDay(event.date, day));
  };

  const goToPreviousMonth = () => {
    setCurrentDate(subMonths(currentDate, 1));
  };

  const goToNextMonth = () => {
    setCurrentDate(addMonths(currentDate, 1));
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold glow-text mb-2">Kalender</h1>
        <p className="text-gray-400">Synchronisierter Team-Kalender für alle Events</p>
      </motion.div>

      {/* Calendar Controls */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-dark-card border border-dark-border rounded-xl p-6"
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center space-x-4">
            <button 
              onClick={goToPreviousMonth}
              className="p-2 rounded-lg bg-dark-bg border border-dark-border hover:border-neon-pink transition-colors"
            >
              <FaChevronLeft className="text-neon-pink" />
            </button>
            <h2 className="text-xl font-bold">
              {format(currentDate, 'MMMM yyyy', { locale: de })}
            </h2>
            <button 
              onClick={goToNextMonth}
              className="p-2 rounded-lg bg-dark-bg border border-dark-border hover:border-neon-pink transition-colors"
            >
              <FaChevronRight className="text-neon-pink" />
            </button>
            <button 
              onClick={goToToday}
              className="px-4 py-2 rounded-lg bg-dark-bg border border-dark-border hover:border-neon-blue transition-colors"
            >
              Heute
            </button>
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <FaFilter className="text-gray-400" />
              <select 
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="bg-dark-bg border border-dark-border rounded-lg px-3 py-2 text-white"
              >
                <option value="all">Alle Events</option>
                <option value="dj">DJ Einsätze</option>
                <option value="tech">Technik Jobs</option>
                <option value="internal">Interne Termine</option>
              </select>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Calendar Grid */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-dark-card border border-dark-border rounded-xl p-6"
      >
        <div className="grid grid-cols-7 gap-1 mb-2">
          {['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'].map((day, index) => (
            <div key={index} className="p-2 text-center text-sm font-medium text-gray-400">
              {day}
            </div>
          ))}
        </div>
        
        <div className="grid grid-cols-7 gap-1">
          {allDays.map((day, index) => {
            const dayEvents = getEventsForDay(day);
            const isCurrentMonth = isSameMonth(day, currentDate);
            const isToday = isSameDay(day, new Date());
            
            return (
              <div
                key={index}
                className={`min-h-24 p-1 border rounded-lg ${
                  isCurrentMonth 
                    ? 'bg-dark-bg border-dark-border' 
                    : 'bg-dark-bg/30 border-dark-border/50 text-gray-500'
                } ${isToday ? 'border-neon-pink/50 bg-dark-bg/70' : ''}`}
              >
                <div className={`text-right p-1 ${isToday ? 'text-neon-pink font-bold' : ''}`}>
                  {format(day, 'd')}
                </div>
                <div className="space-y-1 max-h-20 overflow-y-auto">
                  {dayEvents.slice(0, 3).map(event => (
                    <div
                      key={event.id}
                      className={`text-xs p-1 rounded truncate ${
                        event.type === 'dj' ? 'bg-neon-pink/20 border border-neon-pink/50' :
                        event.type === 'tech' ? 'bg-neon-blue/20 border border-neon-blue/50' :
                        event.type === 'dj-tech' ? 'bg-neon-purple/20 border border-neon-purple/50' :
                        'bg-gray-600/20 border border-gray-500/50'
                      }`}
                    >
                      <div className="font-medium truncate">{event.title}</div>
                      <div className="text-xs opacity-75">{event.time}</div>
                    </div>
                  ))}
                  {dayEvents.length > 3 && (
                    <div className="text-xs text-gray-400">
                      +{dayEvents.length - 3} weitere
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* Legend */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-dark-card border border-dark-border rounded-xl p-6"
      >
        <h3 className="text-lg font-bold mb-4">Legende</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-4 h-4 rounded bg-neon-pink"></div>
            <span>DJ Einsätze</span>
          </div>
          <div className="flex items-center space-x-3">
            <div className="w-4 h-4 rounded bg-neon-blue"></div>
            <span>Technik Jobs</span>
          </div>
          <div className="flex items-center space-x-3">
            <div className="w-4 h-4 rounded bg-neon-purple"></div>
            <span>DJ + Technik</span>
          </div>
          <div className="flex items-center space-x-3">
            <div className="w-4 h-4 rounded bg-gray-500"></div>
            <span>Interne Termine</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default CalendarView;