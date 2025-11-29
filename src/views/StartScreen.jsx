import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaPlay, FaMusic, FaLightbulb, FaCrown } from 'react-icons/fa';

const StartScreen = () => {
  useEffect(() => {
    // Add background animation effect
    const handleMouseMove = (e) => {
      const x = e.clientX / window.innerWidth;
      const y = e.clientY / window.innerHeight;
      
      document.documentElement.style.setProperty('--mouse-x', x);
      document.documentElement.style.setProperty('--mouse-y', y);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen bg-dark-bg flex items-center justify-center relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full opacity-10"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 100 + 50}px`,
              height: `${Math.random() * 100 + 50}px`,
              background: i % 3 === 0 
                ? 'radial-gradient(circle, #ff00ff, transparent)' 
                : i % 3 === 1 
                  ? 'radial-gradient(circle, #00ffff, transparent)' 
                  : 'radial-gradient(circle, #9d00ff, transparent)',
            }}
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.1, 0.2, 0.1],
            }}
            transition={{
              duration: 4 + Math.random() * 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <motion.div
            className="flex justify-center mb-8"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          >
            <div className="w-32 h-32 rounded-full bg-gradient-to-r from-neon-pink via-neon-purple to-neon-blue flex items-center justify-center">
              <FaMusic className="text-white text-4xl" />
            </div>
          </motion.div>

          <motion.h1 
            className="text-6xl md:text-7xl font-bold mb-6 glow-text"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ 
              type: "spring", 
              stiffness: 100, 
              damping: 10,
              duration: 1 
            }}
          >
            <span className="glow-text-pink">Die 3</span> 
            <br />
            <span className="glow-text-blue">w</span>
            <span className="glow-text-purple">a</span>
            <span className="glow-text-pink">r</span>
            <span className="glow-text-blue">m</span>
            <span className="glow-text-purple">e</span>
            <br />
            <span className="glow-text-pink">Brüder</span>
          </motion.h1>

          <motion.p 
            className="text-xl md:text-2xl text-gray-300 mb-12 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            Professionelles Event-Management für DJs und Techniker. 
            Moderne Technologie trifft auf kreative Energie.
          </motion.p>

          <div className="flex flex-col sm:flex-row justify-center gap-6 mb-16">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link 
                to="/login" 
                className="inline-flex items-center space-x-2 bg-gradient-to-r from-neon-pink to-neon-purple px-8 py-4 rounded-full text-white font-bold text-lg shadow-neon-pink neon-button"
              >
                <FaPlay />
                <span>Anmelden</span>
              </Link>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <button className="inline-flex items-center space-x-2 border-2 border-neon-blue px-8 py-4 rounded-full text-neon-blue font-bold text-lg hover:bg-neon-blue/10 transition-colors">
                <FaLightbulb />
                <span>Demo ansehen</span>
              </button>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <motion.div 
              className="bg-dark-card/50 backdrop-blur-sm p-6 rounded-xl border border-dark-border"
              whileHover={{ y: -10 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="w-12 h-12 rounded-full bg-neon-pink/20 flex items-center justify-center mb-4 mx-auto">
                <FaCrown className="text-neon-pink text-xl" />
              </div>
              <h3 className="text-xl font-bold mb-2 glow-text-pink">Professionell</h3>
              <p className="text-gray-400">Alles unter einem Dach für erfolgreiche Events</p>
            </motion.div>

            <motion.div 
              className="bg-dark-card/50 backdrop-blur-sm p-6 rounded-xl border border-dark-border"
              whileHover={{ y: -10 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="w-12 h-12 rounded-full bg-neon-blue/20 flex items-center justify-center mb-4 mx-auto">
                <FaMusic className="text-neon-blue text-xl" />
              </div>
              <h3 className="text-xl font-bold mb-2 glow-text-blue">Musikalisch</h3>
              <p className="text-gray-400">Perfekt auf DJ- und Musik-Events abgestimmt</p>
            </motion.div>

            <motion.div 
              className="bg-dark-card/50 backdrop-blur-sm p-6 rounded-xl border border-dark-border"
              whileHover={{ y: -10 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="w-12 h-12 rounded-full bg-neon-purple/20 flex items-center justify-center mb-4 mx-auto">
                <FaLightbulb className="text-neon-purple text-xl" />
              </div>
              <h3 className="text-xl font-bold mb-2 glow-text-purple">Innovativ</h3>
              <p className="text-gray-400">Moderne Technologie für kreative Lösungen</p>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Equalizer animation at the bottom */}
      <div className="absolute bottom-0 left-0 right-0 flex justify-center py-8">
        <div className="flex">
          <div className="equalizer-bar" style={{ height: '30px' }}></div>
          <div className="equalizer-bar" style={{ height: '50px' }}></div>
          <div className="equalizer-bar" style={{ height: '70px' }}></div>
          <div className="equalizer-bar" style={{ height: '50px' }}></div>
          <div className="equalizer-bar" style={{ height: '30px' }}></div>
          <div className="equalizer-bar" style={{ height: '40px' }}></div>
        </div>
      </div>
    </div>
  );
};

export default StartScreen;