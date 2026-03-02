// Хранилище всех задач приложения
let tasks = [];

// Замена массива задач новым (например, после загрузки с сервера)
export const initializeTasks = (initialTasks) => {
  tasks = [...initialTasks];  // Копируем, чтобы избежать мутаций
};

// Получить все задачи
export const getTasks = () => tasks;

// Добавить новую задачу
export const addTask = (text, priority = "medium") => {
    const task = {
      id: Date.now().toString(),      // Уникальный ID на основе времени
      text: text.trim(),               // Очищаем от пробелов
      completed: false,                // По умолчанию не выполнена
      priority: priority,              // Приоритет (low/medium/high)
      createdAt: new Date().toISOString(),  // Дата создания
    };
    tasks.push(task);
    return task;
};

// Изменить приоритет задачи
export const updatePriority = (id, newPriority) => {
  const task = tasks.find(t => t.id === id);
  if (task) task.priority = newPriority;  // Если задача найдена - обновляем
};

// Переключить статус выполнения задачи
export const toggleTask = (id) => {
  const task = tasks.find((t) => t.id === id);
  if (task) task.completed = !task.completed;  // Инвертируем флаг completed
};

// Удалить задачу по ID
export const deleteTask = (id) => {
  tasks = tasks.filter((t) => t.id !== id);  // Оставляем все, кроме удаляемой
};

// Очистить все выполненные задачи
export const clearCompleted = () => {
  tasks = tasks.filter((t) => !t.completed);  // Оставляем только активные
};

// Получить задачи по фильтру (all/active/completed)
export const getFilteredTasks = (filter) => {
  if (filter === "active") return tasks.filter((t) => !t.completed);
  if (filter === "completed") return tasks.filter((t) => t.completed);
  return tasks;  // По умолчанию возвращаем все задачи
};