import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { Calendar, Clock, Tag, PlusCircle, FlaskConical, Factory } from 'lucide-react';

const predefinedTasks = [
  { id: 'pt1', text: 'Preparación de medios de cultivo', category: 'Produccion' },
  { id: 'pt2', text: 'Siembra aséptica de explantes', category: 'Produccion' },
  { id: 'pt3', text: 'Subcultivo y multiplicación in vitro', category: 'Produccion' },
  { id: 'pt4', text: 'Aclimatación de plántulas', category: 'Produccion' },
  { id: 'pt5', text: 'Control de calidad de cultivos', category: 'Operacional' },
  { id: 'pt6', text: 'Mantenimiento de equipos de laboratorio', category: 'Operacional' },
  { id: 'pt7', text: 'Esterilización de material', category: 'Operacional' },
  { id: 'pt8', text: 'Registro de datos de crecimiento', category: 'Operacional' },
  { id: 'pt9', text: 'Inspección de contaminaciones', category: 'Operacional' },
  { id: 'pt10', text: 'Preparación de soluciones madre', category: 'Produccion' },
];

const timeBlocks = [
  { label: '08:00 AM - 10:00 AM', id: 'tb1' },
  { label: '10:00 AM - 10:50 AM', id: 'tb2' },
  { label: '10:50 AM - 01:30 PM', id: 'tb3' },
  { label: '02:00 PM - 03:45 PM', id: 'tb4' },
  { label: '04:00 PM - 05:30 PM', id: 'tb5' },
];

const TaskScheduler = ({ onAddTaskToLog }) => {
  const [selectedTask, setSelectedTask] = useState('');
  const [customTask, setCustomTask] = useState('');
  const [timeSpent, setTimeSpent] = useState(''); // This will be the user-entered minutes
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [comment, setComment] = useState('');
  const [category, setCategory] = useState('');
  const [isCustomTask, setIsCustomTask] = useState(false);
  const [selectedTimeBlockId, setSelectedTimeBlockId] = useState(''); // Stores the ID of the selected block

  useEffect(() => {
    if (!isCustomTask && selectedTask) {
      const task = predefinedTasks.find(t => t.id === selectedTask);
      if (task) {
        setCategory(task.category);
      }
    } else if (isCustomTask && customTask) {
      // For custom tasks, category is selected manually
    } else {
      setCategory(''); // Clear category if no task selected or custom task cleared
    }
  }, [selectedTask, isCustomTask, customTask]);

  const handleSubmit = (e) => {
    e.preventDefault();
    let taskTextToLog = '';
    let categoryToLog = category;

    if (isCustomTask) {
      taskTextToLog = customTask.trim();
    } else {
      const task = predefinedTasks.find(t => t.id === selectedTask);
      taskTextToLog = task ? task.text : '';
      categoryToLog = task ? task.category : category; // Ensure category is from predefined if not custom
    }

    const selectedBlockLabel = timeBlocks.find(block => block.id === selectedTimeBlockId)?.label || '';

    if (taskTextToLog && timeSpent && categoryToLog && selectedTimeBlockId) {
      onAddTaskToLog({
        id: Date.now().toString(), // Simple unique ID for temporary log
        taskText: taskTextToLog,
        timeSpent: parseInt(timeSpent),
        date: selectedDate.toISOString(),
        category: categoryToLog,
        comment: comment.trim(),
        timeBlock: selectedBlockLabel // Store the label of the selected block
      });
      setSelectedTask('');
      setCustomTask('');
      setTimeSpent('');
      setComment('');
      setCategory('');
      setIsCustomTask(false);
      setSelectedTimeBlockId('');
    }
  };

  return (
    <motion.div 
      className="bg-white/90 backdrop-blur-xl border border-gray-200/50 rounded-3xl p-6 shadow-xl"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
        <PlusCircle className="w-6 h-6 text-green-500" />
        Registrar Tarea Diaria
      </h2>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="task-type" className="block text-gray-700 font-medium mb-2">Tipo de Tarea:</label>
          <div className="flex gap-3 mb-4">
            <button
              type="button"
              onClick={() => setIsCustomTask(false)}
              className={`flex-1 px-4 py-3 rounded-xl font-medium transition-all duration-300 flex items-center justify-center gap-2 ${
                !isCustomTask ? 'bg-blue-500 text-white shadow-md' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <FlaskConical className="w-5 h-5" /> Tarea Predeterminada
            </button>
            <button
              type="button"
              onClick={() => setIsCustomTask(true)}
              className={`flex-1 px-4 py-3 rounded-xl font-medium transition-all duration-300 flex items-center justify-center gap-2 ${
                isCustomTask ? 'bg-purple-500 text-white shadow-md' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Factory className="w-5 h-5" /> Crear Tarea
            </button>
          </div>

          {isCustomTask ? (
            <div>
              <label htmlFor="custom-task" className="block text-gray-700 font-medium mb-2">Nombre de la Tarea:</label>
              <input
                type="text"
                id="custom-task"
                value={customTask}
                onChange={(e) => setCustomTask(e.target.value)}
                placeholder="Ej: Investigar nueva técnica de cultivo"
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all duration-300 text-gray-900"
                required
              />
            </div>
          ) : (
            <div>
              <label htmlFor="task" className="block text-gray-700 font-medium mb-2">Selecciona una Tarea:</label>
              <select
                id="task"
                value={selectedTask}
                onChange={(e) => setSelectedTask(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all duration-300 text-gray-900"
                required
              >
                <option value="">-- Selecciona una tarea --</option>
                {predefinedTasks.map(task => (
                  <option key={task.id} value={task.id}>{task.text}</option>
                ))}
              </select>
            </div>
          )}
        </div>

        <div>
          <label htmlFor="category" className="block text-gray-700 font-medium mb-2">Categoría:</label>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setCategory('Produccion')}
              className={`flex-1 px-4 py-3 rounded-xl font-medium transition-all duration-300 flex items-center justify-center gap-2 ${
                category === 'Produccion' ? 'bg-blue-500 text-white shadow-md' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Tag className="w-5 h-5" /> Producción
            </button>
            <button
              type="button"
              onClick={() => setCategory('Operacional')}
              className={`flex-1 px-4 py-3 rounded-xl font-medium transition-all duration-300 flex items-center justify-center gap-2 ${
                category === 'Operacional' ? 'bg-purple-500 text-white shadow-md' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Tag className="w-5 h-5" /> Operacional
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label htmlFor="time-block-select" className="block text-gray-700 font-medium mb-2">Bloque de Horario:</label>
            <div className="relative">
              <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <select
                id="time-block-select"
                value={selectedTimeBlockId}
                onChange={(e) => setSelectedTimeBlockId(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all duration-300 text-gray-900"
                required
              >
                <option value="">-- Selecciona un bloque de horario --</option>
                {timeBlocks.map(block => (
                  <option key={block.id} value={block.id}>{block.label}</option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label htmlFor="timeSpentInput" className="block text-gray-700 font-medium mb-2">Minutos Realizados:</label>
            <div className="relative">
              <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="number"
                id="timeSpentInput"
                value={timeSpent}
                onChange={(e) => setTimeSpent(e.target.value)}
                placeholder="Ej: 45"
                className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all duration-300 text-gray-900"
                min="1"
                required
              />
            </div>
          </div>
        </div>

        <div>
          <label htmlFor="date" className="block text-gray-700 font-medium mb-2">Fecha:</label>
          <div className="relative">
            <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <DatePicker
              selected={selectedDate}
              onChange={(date) => setSelectedDate(date)}
              dateFormat="dd/MM/yyyy"
              className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all duration-300 text-gray-900"
              required
            />
          </div>
        </div>

        <div>
          <label htmlFor="comment" className="block text-gray-700 font-medium mb-2">Comentario (Opcional):</label>
          <textarea
            id="comment"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Añade un comentario sobre la tarea..."
            rows="3"
            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all duration-300 text-gray-900 placeholder-gray-500"
          ></textarea>
        </div>

        <motion.button
          type="submit"
          className="w-full px-6 py-4 bg-gradient-to-r from-green-500 to-teal-600 text-white rounded-2xl font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <PlusCircle className="w-5 h-5" />
          Añadir a Bitácora
        </motion.button>
      </form>
    </motion.div>
  );
};

export default TaskScheduler;