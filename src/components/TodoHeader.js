import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, BarChart3, ClipboardList } from 'lucide-react';

const TodoHeader = ({ tasks = [], filter = 'all', onFilterChange = () => {} }) => {
  // These stats are now less relevant for a daily log, but keeping the component for general app title
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.completed).length;
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return (
    <motion.div 
      className="bg-white/80 backdrop-blur-xl border border-gray-200/50 rounded-3xl p-8 mb-8 shadow-xl"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div className="flex items-center gap-4">
          <motion.div 
            className="p-3 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <ClipboardList className="w-8 h-8 text-white" />
          </motion.div>
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
              Bitácora de Tareas
            </h1>
            <p className="text-gray-500 font-medium">Organiza tu jornada, registra tu progreso</p>
          </div>
        </div>

        {/* Removed filter buttons as they are not relevant for the daily log view */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
          <motion.div 
            className="flex items-center gap-3 px-4 py-2 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-200/50"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <BarChart3 className="w-5 h-5 text-green-600" />
            <span className="text-green-700 font-semibold">¡Productividad al máximo!</span>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default TodoHeader;