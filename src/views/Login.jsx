import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaUser, FaLock, FaMusic } from 'react-icons/fa';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    
    // Simple validation
    if (!credentials.email || !credentials.password) {
      setError('Bitte füllen Sie alle Felder aus');
      return;
    }
    
    // Simulate login - in a real app, you would call your backend API
    if (credentials.email === 'admin@diewarmenbrueder.de' && credentials.password === 'admin123') {
      login({
        id: 1,
        name: 'Admin User',
        role: 'admin',
        email: 'admin@diewarmenbrueder.de'
      });
      navigate('/dashboard');
    } else if (credentials.email === 'dj@diewarmenbrueder.de' && credentials.password === 'dj123') {
      login({
        id: 2,
        name: 'DJ Max',
        role: 'dj',
        email: 'dj@diewarmenbrueder.de'
      });
      navigate('/dashboard');
    } else if (credentials.email === 'tech@diewarmenbrueder.de' && credentials.password === 'tech123') {
      login({
        id: 3,
        name: 'Tech Tim',
        role: 'technician',
        email: 'tech@diewarmenbrueder.de'
      });
      navigate('/dashboard');
    } else {
      setError('Ungültige Anmeldedaten');
    }
  };

  const handleInputChange = (e) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value
    });
    if (error) setError('');
  };

  return (
    <div className="min-h-screen bg-dark-bg flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="bg-dark-card rounded-2xl border border-dark-border p-8 shadow-2xl">
          <div className="text-center mb-8">
            <motion.div
              className="flex justify-center mb-4"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <div className="w-20 h-20 rounded-full bg-gradient-to-r from-neon-pink to-neon-purple flex items-center justify-center">
                <FaMusic className="text-white text-2xl" />
              </div>
            </motion.div>
            <h1 className="text-3xl font-bold glow-text mb-2">Die 3 warmen Brüder</h1>
            <p className="text-gray-400">Anmeldung zum Event-Management</p>
          </div>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 p-3 bg-red-900/30 border border-red-700 rounded-lg text-red-300"
            >
              {error}
            </motion.div>
          )}

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                E-Mail-Adresse
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaUser className="text-gray-400" />
                </div>
                <input
                  type="email"
                  name="email"
                  value={credentials.email}
                  onChange={handleInputChange}
                  className="w-full pl-10 pr-4 py-3 bg-dark-bg border border-dark-border rounded-lg focus:outline-none focus:border-neon-pink focus:ring-1 focus:ring-neon-pink neon-input"
                  placeholder="ihre@email.de"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Passwort
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaLock className="text-gray-400" />
                </div>
                <input
                  type="password"
                  name="password"
                  value={credentials.password}
                  onChange={handleInputChange}
                  className="w-full pl-10 pr-4 py-3 bg-dark-bg border border-dark-border rounded-lg focus:outline-none focus:border-neon-pink focus:ring-1 focus:ring-neon-pink neon-input"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  className="rounded bg-dark-bg border-dark-border text-neon-pink focus:ring-neon-pink"
                />
                <span className="ml-2 text-sm text-gray-400">Angemeldet bleiben</span>
              </label>
              <a href="#" className="text-sm text-neon-blue hover:underline">
                Passwort vergessen?
              </a>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full bg-gradient-to-r from-neon-pink to-neon-purple text-white py-3 rounded-lg font-bold shadow-neon-pink neon-button"
            >
              Anmelden
            </motion.button>
          </form>

          <div className="mt-8 pt-6 border-t border-dark-border">
            <p className="text-center text-sm text-gray-400">
              Demo-Zugangsdaten:
            </p>
            <div className="mt-2 space-y-2 text-xs text-gray-500">
              <p>Admin: admin@diewarmenbrueder.de / admin123</p>
              <p>DJ: dj@diewarmenbrueder.de / dj123</p>
              <p>Techniker: tech@diewarmenbrueder.de / tech123</p>
            </div>
          </div>
        </div>

        <div className="text-center mt-6">
          <p className="text-gray-500">
            Noch kein Konto?{' '}
            <a href="#" className="text-neon-blue hover:underline">
              Registrieren
            </a>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;