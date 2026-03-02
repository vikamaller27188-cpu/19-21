// Ключи для хранения данных в localStorage и sessionStorage
export const STORAGE_KEY = "todo_tasks";        // Для задач (долгое хранение)
export const FILTER_KEY = "todo_filter";        // Для фильтра (на время сессии)

// Загрузить задачи из localStorage
export const loadTasks = () => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : []; // Если данных нет - пустой массив
};

// Сохранить задачи в localStorage
export const saveTasks = (tasks) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks)); // Преобразуем в JSON
};

// Загрузить активный фильтр из sessionStorage
export const loadFilter = () => sessionStorage.getItem(FILTER_KEY) || "all";

// Сохранить активный фильтр в sessionStorage
export const saveFilter = (filter) => 
  sessionStorage.setItem(FILTER_KEY, filter);