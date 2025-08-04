export const generateUniqueId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

export const sortTasksByPriority = (tasks) => {
  const priorityOrder = { high: 3, medium: 2, low: 1 };
  return [...tasks].sort((a, b) => {
    if (a.completed !== b.completed) {
      return a.completed - b.completed;
    }
    return priorityOrder[b.priority] - priorityOrder[a.priority];
  });
};

export const filterTasksByStatus = (tasks, status) => {
  if (status === 'all') return tasks;
  if (status === 'active') return tasks.filter(task => !task.completed);
  if (status === 'completed') return tasks.filter(task => task.completed);
  return tasks;
};