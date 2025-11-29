import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FaUser, 
  FaEnvelope, 
  FaPhone, 
  FaMapMarkerAlt, 
  FaCalendarAlt, 
  FaFileContract, 
  FaSearch,
  FaPlus,
  FaEdit,
  FaTrash,
  FaCheck,
  FaTimes
} from 'react-icons/fa';

const Customers = () => {
  const [customers] = useState([
    {
      id: 1,
      name: 'Familie Muster',
      email: 'muster@beispiel.de',
      phone: '+49 123 456789',
      address: 'Musterstraße 1, 12345 Berlin',
      events: 5,
      lastEvent: '2023-11-15',
      status: 'active',
      notes: 'Vorliebe für House-Musik, ruhige Location gewünscht',
      contracts: 3,
      toDos: ['Anzahlung erhalten', 'Vertrag unterschreiben']
    },
    {
      id: 2,
      name: 'TechCorp GmbH',
      email: 'events@techcorp.de',
      phone: '+49 987 654321',
      address: 'Tech-Allee 10, 54321 München',
      events: 12,
      lastEvent: '2023-11-10',
      status: 'active',
      notes: 'Große Firma, regelmäßige Firmenfeiern',
      contracts: 7,
      toDos: ['Neue Anfrage prüfen', 'Kostenvoranschlag erstellen']
    },
    {
      id: 3,
      name: 'Bassline Club',
      email: 'booking@bassline.de',
      phone: '+49 555 123456',
      address: 'Clubstraße 5, 67890 Hamburg',
      events: 23,
      lastEvent: '2023-11-05',
      status: 'premium',
      notes: 'Stammkunde, Rabattvereinbarung',
      contracts: 15,
      toDos: ['Neue Sponsoring-Vereinbarung', 'Jahresvertrag verlängern']
    },
    {
      id: 4,
      name: 'Privat Event',
      email: 'info@privat.de',
      phone: '+49 333 987654',
      address: 'Privatweg 2, 11223 Dresden',
      events: 2,
      lastEvent: '2023-10-20',
      status: 'inactive',
      notes: 'Kleine Feier, persönliche Betreuung',
      contracts: 1,
      toDos: ['Rückmeldung einholen']
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [viewMode, setViewMode] = useState('list'); // list or detail

  const filteredCustomers = customers.filter(customer =>
    customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.phone.includes(searchTerm)
  );

  const getStatusColor = (status) => {
    switch(status) {
      case 'active': return 'bg-green-900/30 text-green-400 border-green-700';
      case 'premium': return 'bg-yellow-900/30 text-yellow-400 border-yellow-700';
      case 'inactive': return 'bg-gray-700/30 text-gray-400 border-gray-600';
      default: return 'bg-gray-700/30 text-gray-400 border-gray-600';
    }
  };

  const handleCustomerSelect = (customer) => {
    setSelectedCustomer(customer);
    setViewMode('detail');
  };

  const handleBackToList = () => {
    setViewMode('list');
    setSelectedCustomer(null);
  };

  return (
    <div className="space-y-6">
      {viewMode === 'list' ? (
        <>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-3xl font-bold glow-text mb-2">Kunden</h1>
            <p className="text-gray-400">Kundenkatalog und CRM-System</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-dark-card border border-dark-border rounded-xl p-6"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
              <div className="relative flex-1 max-w-md">
                <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Kunden suchen..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-dark-bg border border-dark-border rounded-lg focus:outline-none focus:border-neon-pink focus:ring-1 focus:ring-neon-pink neon-input"
                />
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center space-x-2 bg-gradient-to-r from-neon-pink to-neon-purple px-4 py-2 rounded-lg text-white font-medium shadow-neon-pink neon-button"
              >
                <FaPlus />
                <span>Neuer Kunde</span>
              </motion.button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-dark-border">
                    <th className="py-3 px-4 text-left">Kunde</th>
                    <th className="py-3 px-4 text-left">Kontakt</th>
                    <th className="py-3 px-4 text-left">Events</th>
                    <th className="py-3 px-4 text-left">Status</th>
                    <th className="py-3 px-4 text-left">Letztes Event</th>
                    <th className="py-3 px-4 text-left">Aktionen</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCustomers.map((customer, index) => (
                    <motion.tr
                      key={customer.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="border-b border-dark-border hover:bg-dark-bg/50 transition-colors cursor-pointer"
                      onClick={() => handleCustomerSelect(customer)}
                    >
                      <td className="py-4 px-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-neon-pink to-neon-purple flex items-center justify-center">
                            <FaUser className="text-white" />
                          </div>
                          <div>
                            <div className="font-medium">{customer.name}</div>
                            <div className="text-sm text-gray-400">{customer.address}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex flex-col">
                          <div className="flex items-center space-x-1 text-sm">
                            <FaEnvelope className="text-neon-blue" />
                            <span>{customer.email}</span>
                          </div>
                          <div className="flex items-center space-x-1 text-sm">
                            <FaPhone className="text-neon-pink" />
                            <span>{customer.phone}</span>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center space-x-1">
                          <FaCalendarAlt className="text-neon-purple" />
                          <span>{customer.events}</span>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <span className={`px-2 py-1 rounded-full text-xs border ${getStatusColor(customer.status)}`}>
                          {customer.status === 'active' ? 'Aktiv' : 
                           customer.status === 'premium' ? 'Premium' : 'Inaktiv'}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        {customer.lastEvent}
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex space-x-2">
                          <button className="p-2 rounded-lg bg-dark-bg border border-dark-border hover:border-neon-blue transition-colors">
                            <FaEdit className="text-neon-blue" />
                          </button>
                          <button className="p-2 rounded-lg bg-dark-bg border border-dark-border hover:border-neon-pink transition-colors">
                            <FaTrash className="text-neon-pink" />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <div className="flex items-center space-x-4 mb-6">
            <button
              onClick={handleBackToList}
              className="p-2 rounded-lg bg-dark-bg border border-dark-border hover:border-neon-pink transition-colors"
            >
              <FaTimes className="text-neon-pink" />
            </button>
            <h1 className="text-3xl font-bold glow-text">{selectedCustomer?.name}</h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Customer Info */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-dark-card border border-dark-border rounded-xl p-6">
                <h2 className="text-xl font-bold mb-4 glow-text-blue">Kundeninformationen</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-gray-400">Name</label>
                    <p className="font-medium">{selectedCustomer?.name}</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-400">E-Mail</label>
                    <p className="font-medium">{selectedCustomer?.email}</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-400">Telefon</label>
                    <p className="font-medium">{selectedCustomer?.phone}</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-400">Adresse</label>
                    <p className="font-medium">{selectedCustomer?.address}</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-400">Status</label>
                    <span className={`px-2 py-1 rounded-full text-xs border ${getStatusColor(selectedCustomer?.status)}`}>
                      {selectedCustomer?.status === 'active' ? 'Aktiv' : 
                       selectedCustomer?.status === 'premium' ? 'Premium' : 'Inaktiv'}
                    </span>
                  </div>
                  <div>
                    <label className="text-sm text-gray-400">Anzahl Events</label>
                    <p className="font-medium">{selectedCustomer?.events}</p>
                  </div>
                </div>
              </div>

              <div className="bg-dark-card border border-dark-border rounded-xl p-6">
                <h2 className="text-xl font-bold mb-4 glow-text-purple">Notizen</h2>
                <p className="text-gray-300">{selectedCustomer?.notes}</p>
              </div>

              <div className="bg-dark-card border border-dark-border rounded-xl p-6">
                <h2 className="text-xl font-bold mb-4 glow-text-pink">Verträge</h2>
                <div className="space-y-3">
                  {[...Array(selectedCustomer?.contracts)].map((_, i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-dark-bg/50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <FaFileContract className="text-neon-blue" />
                        <span>Vertrag #{i + 1}</span>
                      </div>
                      <button className="text-neon-blue hover:text-neon-pink transition-colors">
                        Herunterladen
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <div className="bg-dark-card border border-dark-border rounded-xl p-6">
                <h2 className="text-xl font-bold mb-4 glow-text">To-Dos</h2>
                <div className="space-y-3">
                  {selectedCustomer?.toDos.map((todo, i) => (
                    <div key={i} className="flex items-center space-x-3">
                      <FaCheck className="text-green-400" />
                      <span>{todo}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-dark-card border border-dark-border rounded-xl p-6">
                <h2 className="text-xl font-bold mb-4 glow-text-blue">Event-Historie</h2>
                <div className="space-y-3">
                  {[...Array(Math.min(5, selectedCustomer?.events))].map((_, i) => (
                    <div key={i} className="p-3 bg-dark-bg/50 rounded-lg">
                      <div className="font-medium">Event #{i + 1}</div>
                      <div className="text-sm text-gray-400">15.11.2023</div>
                    </div>
                  ))}
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full p-3 bg-gradient-to-r from-neon-pink to-neon-purple rounded-lg text-white font-medium shadow-neon-pink neon-button"
              >
                Event planen
              </motion.button>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default Customers;