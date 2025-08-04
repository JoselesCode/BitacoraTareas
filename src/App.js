import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import TodoHeader from './components/TodoHeader';
import TaskScheduler from './components/TaskScheduler';
import DailyLog from './components/DailyLog';
import PdfExporter from './components/PdfExporter';
import UserProfile from './components/UserProfile'; // Import the new component
import { generateUniqueId } from './utils/helpers';

const App = () => {
  const [logEntries, setLogEntries] = useState([]);
  const [dailyComment, setDailyComment] = useState('');
  const [userName, setUserName] = useState('');
  const [employeeNumber, setEmployeeNumber] = useState('');

  // Load from local storage (temporal persistence)
  useEffect(() => {
    const storedLogEntries = localStorage.getItem('dailyLogEntries');
    const storedDailyComment = localStorage.getItem('dailyComment');
    const storedUserName = localStorage.getItem('userName');
    const storedEmployeeNumber = localStorage.getItem('employeeNumber');

    if (storedLogEntries) {
      setLogEntries(JSON.parse(storedLogEntries));
    }
    if (storedDailyComment) {
      setDailyComment(storedDailyComment);
    }
    setUserName(storedUserName || 'Daniela Caceres Escobar');
    setEmployeeNumber(storedEmployeeNumber || '0144');
  }, []);

  // Save to local storage
  useEffect(() => {
    localStorage.setItem('dailyLogEntries', JSON.stringify(logEntries));
  }, [logEntries]);

  useEffect(() => {
    localStorage.setItem('dailyComment', dailyComment);
  }, [dailyComment]);

  const handleAddTaskToLog = (newTask) => {
    setLogEntries(prevEntries => [...prevEntries, { ...newTask, id: generateUniqueId() }]);
  };

  const handleEditLogEntry = (updatedEntry) => {
    setLogEntries(prevEntries =>
      prevEntries.map(entry => (entry.id === updatedEntry.id ? updatedEntry : entry))
    );
  };

  const handleDeleteLogEntry = (id) => {
    setLogEntries(prevEntries => prevEntries.filter(entry => entry.id !== id));
  };

  const handleUpdateUser = (name, number) => {
    setUserName(name);
    setEmployeeNumber(number);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <TodoHeader 
            tasks={[]} // No tasks for this header, it's more for general app title
            filter="all"
            onFilterChange={() => {}}
          />
          
          <UserProfile onUpdateUser={handleUpdateUser} />

          <TaskScheduler onAddTaskToLog={handleAddTaskToLog} />
          
          <DailyLog 
            logEntries={logEntries} 
            onEditEntry={handleEditLogEntry} 
            onDeleteEntry={handleDeleteLogEntry} 
          />

          <motion.div 
            className="bg-white/90 backdrop-blur-xl border border-gray-200/50 rounded-3xl p-6 shadow-xl mt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <label htmlFor="dailyComment" className="block text-gray-700 font-medium mb-2">Comentario Final del Día:</label>
            <textarea
              id="dailyComment"
              value={dailyComment}
              onChange={(e) => setDailyComment(e.target.value)}
              placeholder="Resume tu día de trabajo o añade cualquier observación..."
              rows="4"
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/30 focus:border-purple-500 transition-all duration-300 text-gray-900 placeholder-gray-500"
            ></textarea>
          </motion.div>

          <PdfExporter 
            logEntries={logEntries} 
            dailyComment={dailyComment} 
            userName={userName}
            employeeNumber={employeeNumber}
          />
        </motion.div>
      </div>
    </div>
  );
};

export default App;