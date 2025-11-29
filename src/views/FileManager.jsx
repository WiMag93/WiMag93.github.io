import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FaFolder, 
  FaFilePdf, 
  FaFileWord, 
  FaFileExcel, 
  FaFileImage, 
  FaFileContract, 
  FaMusic, 
  FaDownload, 
  FaUpload, 
  FaTrash,
  FaSearch,
  FaFilter,
  FaCalendarAlt,
  FaUser,
  FaTags
} from 'react-icons/fa';

const FileManager = () => {
  const [files] = useState([
    {
      id: 1,
      name: 'Vertrag_Muster.pdf',
      type: 'contract',
      size: '2.4 MB',
      date: '2023-11-15',
      customer: 'Familie Muster',
      category: 'Verträge',
      event: 'Hochzeit Muster'
    },
    {
      id: 2,
      name: 'Setliste_Event1.xlsx',
      type: 'spreadsheet',
      size: '1.1 MB',
      date: '2023-11-10',
      customer: 'TechCorp GmbH',
      category: 'Setlisten',
      event: 'Firmenfeier TechCorp'
    },
    {
      id: 3,
      name: 'Technikplan_Bassline.pdf',
      type: 'contract',
      size: '3.2 MB',
      date: '2023-11-05',
      customer: 'Bassline Club',
      category: 'Technik',
      event: 'Club Night @Bassline'
    },
    {
      id: 4,
      name: 'Buehnenplan_Eventhalle.jpg',
      type: 'image',
      size: '5.7 MB',
      date: '2023-10-28',
      customer: 'Privat Event',
      category: 'Bühnenpläne',
      event: 'Jugendweihe Schmidt'
    },
    {
      id: 5,
      name: 'Rechnung_Muster.pdf',
      type: 'document',
      size: '0.8 MB',
      date: '2023-10-20',
      customer: 'Familie Muster',
      category: 'Rechnungen',
      event: 'Hochzeit Muster'
    },
    {
      id: 6,
      name: 'Soundcheck_Bassline.docx',
      type: 'document',
      size: '0.5 MB',
      date: '2023-10-15',
      customer: 'Bassline Club',
      category: 'Technik',
      event: 'Soundcheck Event'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all');
  const [viewMode, setViewMode] = useState('grid'); // grid or list

  const categories = [
    { name: 'Alle', value: 'all', icon: <FaFolder /> },
    { name: 'Verträge', value: 'contract', icon: <FaFileContract /> },
    { name: 'Setlisten', value: 'playlist', icon: <FaMusic /> },
    { name: 'Technik', value: 'tech', icon: <FaFileContract /> },
    { name: 'Bühnenpläne', value: 'stage', icon: <FaFileImage /> },
    { name: 'Rechnungen', value: 'invoice', icon: <FaFileContract /> }
  ];

  const filteredFiles = files.filter(file => {
    const matchesSearch = file.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         file.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         file.event.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = filter === 'all' || file.category.toLowerCase().includes(filter) ||
                         (filter === 'contract' && file.type === 'contract') ||
                         (filter === 'playlist' && file.category === 'Setlisten') ||
                         (filter === 'tech' && file.category === 'Technik') ||
                         (filter === 'stage' && file.category === 'Bühnenpläne') ||
                         (filter === 'invoice' && file.category === 'Rechnungen');
    
    return matchesSearch && matchesFilter;
  });

  const getFileIcon = (type) => {
    switch(type) {
      case 'contract':
      case 'document':
        return <FaFilePdf className="text-red-400" />;
      case 'spreadsheet':
        return <FaFileExcel className="text-green-400" />;
      case 'image':
        return <FaFileImage className="text-blue-400" />;
      default:
        return <FaFileContract className="text-gray-400" />;
    }
  };

  const getFileSize = (size) => {
    return size;
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold glow-text mb-2">Datei-Manager</h1>
        <p className="text-gray-400">Upload, Download und Verwaltung aller Dateien</p>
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
              placeholder="Dateien suchen..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-dark-bg border border-dark-border rounded-lg focus:outline-none focus:border-neon-pink focus:ring-1 focus:ring-neon-pink neon-input"
            />
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <FaFilter className="text-gray-400" />
              <select 
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="bg-dark-bg border border-dark-border rounded-lg px-3 py-2 text-white"
              >
                {categories.map(cat => (
                  <option key={cat.value} value={cat.value}>{cat.name}</option>
                ))}
              </select>
            </div>
            
            <div className="flex items-center space-x-2">
              <button 
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-neon-pink/20 text-neon-pink border border-neon-pink' : 'bg-dark-bg border border-dark-border text-gray-300'}`}
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
              </button>
              <button 
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-neon-pink/20 text-neon-pink border border-neon-pink' : 'bg-dark-bg border border-dark-border text-gray-300'}`}
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center space-x-2 bg-gradient-to-r from-neon-pink to-neon-purple px-4 py-2 rounded-lg text-white font-medium shadow-neon-pink neon-button"
            >
              <FaUpload />
              <span>Datei hochladen</span>
            </motion.button>
          </div>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap gap-3 mb-6">
          {categories.map((cat, index) => (
            <motion.button
              key={cat.value}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => setFilter(cat.value === filter ? 'all' : cat.value)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg ${
                filter === cat.value 
                  ? 'bg-gradient-to-r from-neon-pink to-neon-purple text-white' 
                  : 'bg-dark-bg border border-dark-border text-gray-300'
              }`}
            >
              {cat.icon}
              <span>{cat.name}</span>
            </motion.button>
          ))}
        </div>

        {/* Files Display */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredFiles.map((file, index) => (
              <motion.div
                key={file.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                className="bg-dark-bg border border-dark-border rounded-xl p-4 hover:border-neon-blue/30 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="text-2xl">
                      {getFileIcon(file.type)}
                    </div>
                    <div>
                      <h3 className="font-medium truncate max-w-[160px]">{file.name}</h3>
                      <p className="text-sm text-gray-400">{file.size}</p>
                    </div>
                  </div>
                  <button className="p-1 rounded-full bg-dark-card hover:bg-dark-border transition-colors">
                    <FaDownload className="text-neon-blue" />
                  </button>
                </div>
                
                <div className="mt-4 space-y-2">
                  <div className="flex items-center space-x-2 text-sm text-gray-400">
                    <FaUser className="text-neon-pink" />
                    <span className="truncate">{file.customer}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-400">
                    <FaCalendarAlt className="text-neon-blue" />
                    <span>{file.date}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-400">
                    <FaTags className="text-neon-purple" />
                    <span className="truncate">{file.category}</span>
                  </div>
                  <div className="text-xs text-gray-500 truncate">{file.event}</div>
                </div>
                
                <div className="mt-4 flex space-x-2">
                  <button className="text-xs px-3 py-1 bg-dark-card rounded-lg hover:bg-dark-border transition-colors">
                    Bearbeiten
                  </button>
                  <button className="text-xs px-3 py-1 bg-red-900/30 rounded-lg hover:bg-red-800/50 transition-colors flex items-center space-x-1">
                    <FaTrash className="text-sm" />
                    <span>Löschen</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-dark-border">
                  <th className="py-3 px-4 text-left">Datei</th>
                  <th className="py-3 px-4 text-left">Kunde</th>
                  <th className="py-3 px-4 text-left">Event</th>
                  <th className="py-3 px-4 text-left">Kategorie</th>
                  <th className="py-3 px-4 text-left">Datum</th>
                  <th className="py-3 px-4 text-left">Größe</th>
                  <th className="py-3 px-4 text-left">Aktionen</th>
                </tr>
              </thead>
              <tbody>
                {filteredFiles.map((file, index) => (
                  <motion.tr
                    key={file.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="border-b border-dark-border hover:bg-dark-bg/50 transition-colors"
                  >
                    <td className="py-4 px-4">
                      <div className="flex items-center space-x-3">
                        <div className="text-lg">
                          {getFileIcon(file.type)}
                        </div>
                        <span className="font-medium">{file.name}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center space-x-2">
                        <FaUser className="text-neon-pink" />
                        <span>{file.customer}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-gray-400">{file.event}</td>
                    <td className="py-4 px-4">
                      <span className="px-2 py-1 bg-dark-bg rounded-lg text-xs">{file.category}</span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center space-x-2">
                        <FaCalendarAlt className="text-neon-blue" />
                        <span>{file.date}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-gray-400">{file.size}</td>
                    <td className="py-4 px-4">
                      <div className="flex space-x-2">
                        <button className="p-2 rounded-lg bg-dark-bg border border-dark-border hover:border-neon-blue transition-colors">
                          <FaDownload className="text-neon-blue" />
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
        )}

        {filteredFiles.length === 0 && (
          <div className="text-center py-12">
            <FaFolder className="text-5xl text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-medium text-gray-400 mb-2">Keine Dateien gefunden</h3>
            <p className="text-gray-500">Versuchen Sie, Ihre Suchkriterien zu ändern</p>
          </div>
        )}
      </motion.div>

      {/* Upload Area */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-dark-card border-2 border-dashed border-dark-border rounded-xl p-8 text-center"
      >
        <FaUpload className="text-4xl text-neon-pink mx-auto mb-4" />
        <h3 className="text-xl font-medium mb-2">Dateien hier ablegen</h3>
        <p className="text-gray-400 mb-4">oder klicken Sie zum Durchsuchen</p>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="px-6 py-3 bg-gradient-to-r from-neon-pink to-neon-purple rounded-lg text-white font-medium shadow-neon-pink neon-button"
        >
          Dateien auswählen
        </motion.button>
      </motion.div>
    </div>
  );
};

export default FileManager;