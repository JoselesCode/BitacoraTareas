import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { User, IdCard, Save, Edit, XCircle } from 'lucide-react';

const UserProfile = ({ onUpdateUser }) => {
  const [userName, setUserName] = useState('');
  const [employeeNumber, setEmployeeNumber] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    // Load from local storage
    const storedName = localStorage.getItem('userName');
    const storedEmployeeNumber = localStorage.getItem('employeeNumber');
    setUserName(storedName || 'Daniela Caceres Escobar');
    setEmployeeNumber(storedEmployeeNumber || '0144');
  }, []);

  const handleSave = () => {
    localStorage.setItem('userName', userName);
    localStorage.setItem('employeeNumber', employeeNumber);
    onUpdateUser(userName, employeeNumber);
    setIsEditing(false);
  };

  const handleCancel = () => {
    // Revert to stored values or default if cancelled
    setUserName(localStorage.getItem('userName') || 'Daniela Caceres Escobar');
    setEmployeeNumber(localStorage.getItem('employeeNumber') || '0144');
    setIsEditing(false);
  };

  return (
    <motion.div 
      className="bg-white/90 backdrop-blur-xl border border-gray-200/50 rounded-3xl p-6 shadow-xl mb-8"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-3">
          <User className="w-6 h-6 text-blue-500" />
          Perfil de Usuario
        </h2>
        {!isEditing ? (
          <motion.button
            onClick={() => setIsEditing(true)}
            className="p-2 bg-blue-100 text-blue-600 rounded-full hover:bg-blue-200 transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <Edit className="w-5 h-5" />
          </motion.button>
        ) : (
          <div className="flex gap-2">
            <motion.button
              onClick={handleSave}
              className="p-2 bg-green-100 text-green-600 rounded-full hover:bg-green-200 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Save className="w-5 h-5" />
            </motion.button>
            <motion.button
              onClick={handleCancel}
              className="p-2 bg-red-100 text-red-600 rounded-full hover:bg-red-200 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <XCircle className="w-5 h-5" />
            </motion.button>
          </div>
        )}
      </div>

      <div className="space-y-4">
        <div>
          <label htmlFor="userName" className="block text-gray-700 font-medium mb-2">Nombre:</label>
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              id="userName"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all duration-300 text-gray-900"
              readOnly={!isEditing}
            />
          </div>
        </div>
        <div>
          <label htmlFor="employeeNumber" className="block text-gray-700 font-medium mb-2">Número de Empleado:</label>
          <div className="relative">
            <IdCard className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              id="employeeNumber"
              value={employeeNumber}
              onChange={(e) => setEmployeeNumber(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all duration-300 text-gray-900"
              readOnly={!isEditing}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default UserProfile;