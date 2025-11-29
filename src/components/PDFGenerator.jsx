import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaFilePdf, FaDownload, FaFileContract, FaFileAlt, FaCogs } from 'react-icons/fa';
import { generateContractPDF, generateTechPlanPDF, generateOfferPDF } from '../utils/PDFGenerator';

const PDFGenerator = () => {
  const [activeTab, setActiveTab] = useState('contract');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedFile, setGeneratedFile] = useState(null);

  const handleGenerate = async () => {
    setIsGenerating(true);
    setGeneratedFile(null);
    
    // Simulate PDF generation
    let result;
    const mockData = {
      name: 'Muster-Event',
      date: '2023-12-01',
      customer: 'Familie Muster'
    };
    
    if (activeTab === 'contract') {
      result = await generateContractPDF({name: 'Familie Muster'}, mockData);
    } else if (activeTab === 'tech') {
      result = await generateTechPlanPDF(mockData);
    } else {
      result = await generateOfferPDF({name: 'Familie Muster'}, {items: [], total: 0});
    }
    
    setGeneratedFile(result);
    setIsGenerating(false);
  };

  const tabs = [
    { id: 'contract', label: 'Vertrag', icon: <FaFileContract /> },
    { id: 'tech', label: 'Technikplan', icon: <FaCogs /> },
    { id: 'offer', label: 'Angebot', icon: <FaFileAlt /> }
  ];

  return (
    <div className="bg-dark-card border border-dark-border rounded-xl p-6">
      <h3 className="text-xl font-bold mb-4 glow-text">PDF Generator</h3>
      
      <div className="flex space-x-2 mb-6">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg ${
              activeTab === tab.id
                ? 'bg-gradient-to-r from-neon-pink to-neon-purple text-white'
                : 'bg-dark-bg border border-dark-border text-gray-300'
            }`}
          >
            <span>{tab.icon}</span>
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {activeTab === 'contract' && (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Kunde</label>
            <input
              type="text"
              defaultValue="Familie Muster"
              className="w-full px-4 py-2 bg-dark-bg border border-dark-border rounded-lg focus:outline-none focus:border-neon-pink neon-input"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Event-Daten</label>
            <input
              type="text"
              defaultValue="Hochzeit Muster - 15.12.2023"
              className="w-full px-4 py-2 bg-dark-bg border border-dark-border rounded-lg focus:outline-none focus:border-neon-pink neon-input"
            />
          </div>
        </div>
      )}

      {activeTab === 'tech' && (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Event-Name</label>
            <input
              type="text"
              defaultValue="Club Night @Bassline"
              className="w-full px-4 py-2 bg-dark-bg border border-dark-border rounded-lg focus:outline-none focus:border-neon-pink neon-input"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Bühnenplan</label>
            <select className="w-full px-4 py-2 bg-dark-bg border border-dark-border rounded-lg focus:outline-none focus:border-neon-pink neon-input">
              <option>Standard-Bühnenplan</option>
              <option>Erweiterter Bühnenplan</option>
              <option>Spezial-Bühnenplan</option>
            </select>
          </div>
        </div>
      )}

      {activeTab === 'offer' && (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Kunde</label>
            <input
              type="text"
              defaultValue="TechCorp GmbH"
              className="w-full px-4 py-2 bg-dark-bg border border-dark-border rounded-lg focus:outline-none focus:border-neon-pink neon-input"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Angebotsnummer</label>
            <input
              type="text"
              defaultValue="A2023-1234"
              className="w-full px-4 py-2 bg-dark-bg border border-dark-border rounded-lg focus:outline-none focus:border-neon-pink neon-input"
            />
          </div>
        </div>
      )}

      <div className="mt-6">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleGenerate}
          disabled={isGenerating}
          className="flex items-center space-x-2 bg-gradient-to-r from-neon-pink to-neon-purple px-6 py-3 rounded-lg text-white font-medium shadow-neon-pink neon-button disabled:opacity-50"
        >
          <FaFilePdf />
          <span>{isGenerating ? 'Generiere...' : 'PDF erstellen'}</span>
        </motion.button>
      </div>

      {generatedFile && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 p-4 bg-dark-bg border border-dark-border rounded-lg flex items-center justify-between"
        >
          <div className="flex items-center space-x-3">
            <FaFilePdf className="text-red-400 text-xl" />
            <div>
              <p className="font-medium">{generatedFile.fileName}</p>
              <p className="text-sm text-gray-400">Erfolgreich generiert</p>
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="flex items-center space-x-2 px-4 py-2 bg-dark-border rounded-lg hover:bg-dark-bg transition-colors"
          >
            <FaDownload />
            <span>Herunterladen</span>
          </motion.button>
        </motion.div>
      )}
    </div>
  );
};

export default PDFGenerator;