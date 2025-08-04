import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Clock, CalendarDays, Tag, Edit, Trash2, Timer, Save, XCircle } from 'lucide-react';

const timeBlocks = [
  { id: 'tb1', label: '08:00 AM - 10:00 AM', start: '08:00', end: '10:00', duration: 120 },
  { id: 'tb2', label: '10:00 AM - 10:50 AM', start: '10:00', end: '10:50', duration: 50 },
  { id: 'tb3', label: '10:50 AM - 01:30 PM', start: '10:50', end: '13:30', duration: 160 },
  { id: 'tb4', label: '02:00 PM - 03:45 PM', start: '14:00', end: '15:45', duration: 105 },
  { id: 'tb5', label: '04:00 PM - 05:30 PM', start: '16:00', end: '17:30', duration: 90 },
];

const DailyLog = ({ logEntries = [], onEditEntry, onDeleteEntry }) => {
  const [editingId, setEditingId] = useState(null);
  const [editedTimeSpent, setEditedTimeSpent] = useState('');

  const handleEditClick = (entry) => {
    setEditingId(entry.id);
    setEditedTimeSpent(entry.timeSpent.toString());
  };

  const handleSaveEdit = (entry) => {
    if (editedTimeSpent.trim() === '' || isNaN(parseInt(editedTimeSpent))) {
      alert('Por favor, introduce un número válido para el tiempo empleado.');
      return;
    }
    onEditEntry({ ...entry, timeSpent: parseInt(editedTimeSpent) });
    setEditingId(null);
    setEditedTimeSpent('');
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditedTimeSpent('');
  };

  if (logEntries.length === 0) {
    return (
      <motion.div 
        className="bg-white/80 backdrop-blur-xl border border-gray-200/50 rounded-3xl p-12 text-center shadow-xl mt-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div
          className="w-24 h-24 bg-gradient-to-br from-purple-100 to-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5, type: "spring" }}
        >
          <FileText className="w-12 h-12 text-purple-500" />
        </motion.div>
        
        <motion.h3 
          className="text-2xl font-bold text-gray-800 mb-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          ¡Bitácora vacía!
        </motion.h3>
        
        <motion.p 
          className="text-gray-500 font-medium"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          Aún no hay entradas en tu bitácora diaria. ¡Empieza a registrar tus tareas!
        </motion.p>
      </motion.div>
    );
  }

  return (
    <motion.div 
      className="bg-white/90 backdrop-blur-xl border border-gray-200/50 rounded-3xl p-6 shadow-xl mt-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
        <FileText className="w-6 h-6 text-blue-500" />
        Bitácora Diaria
      </h2>
      <div className="space-y-4">
        <AnimatePresence>
          {logEntries.map((entry, index) => {
            return (
              <motion.div
                key={entry.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="bg-gray-50 border border-gray-200 rounded-2xl p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
              >
                <div className="flex-1">
                  <p className="text-lg font-semibold text-gray-900 mb-1">{entry.taskText}</p>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-gray-600 text-sm">
                    {editingId === entry.id ? (
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-blue-500" />
                        <input
                          type="number"
                          value={editedTimeSpent}
                          onChange={(e) => setEditedTimeSpent(e.target.value)}
                          className="w-20 px-2 py-1 border border-gray-300 rounded-md text-sm"
                          min="1"
                        />
                        <span>minutos</span>
                      </div>
                    ) : (
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4 text-blue-500" />
                        {entry.timeSpent} minutos
                      </span>
                    )}
                    <span className="flex items-center gap-1">
                      <CalendarDays className="w-4 h-4 text-purple-500" />
                      {new Date(entry.date).toLocaleDateString()}
                    </span>
                    <span className="flex items-center gap-1">
                      <Tag className="w-4 h-4 text-green-500" />
                      {entry.category}
                    </span>
                    <span className="flex items-center gap-1">
                      <Timer className="w-4 h-4 text-orange-500" />
                      {entry.timeBlock}
                    </span>
                  </div>
                  {entry.comment && (
                    <p className="text-gray-700 text-sm mt-2 italic">"{entry.comment}"</p>
                  )}
                </div>
                <div className="flex gap-2 flex-shrink-0">
                  {editingId === entry.id ? (
                    <>
                      <motion.button
                        onClick={() => handleSaveEdit(entry)}
                        className="p-2 bg-green-100 text-green-600 rounded-full hover:bg-green-200 transition-colors"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <Save className="w-4 h-4" />
                      </motion.button>
                      <motion.button
                        onClick={handleCancelEdit}
                        className="p-2 bg-red-100 text-red-600 rounded-full hover:bg-red-200 transition-colors"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <XCircle className="w-4 h-4" />
                      </motion.button>
                    </>
                  ) : (
                    <motion.button
                      onClick={() => handleEditClick(entry)}
                      className="p-2 bg-blue-100 text-blue-600 rounded-full hover:bg-blue-200 transition-colors"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Edit className="w-4 h-4" />
                    </motion.button>
                  )}
                  <motion.button
                    onClick={() => onDeleteEntry(entry.id)}
                    className="p-2 bg-red-100 text-red-600 rounded-full hover:bg-red-200 transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Trash2 className="w-4 h-4" />
                  </motion.button>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default DailyLog;