// Базовый URL API JSONPlaceholder (тестовый сервер для демо)
const API_URL = "https://jsonplaceholder.typicode.com/todos";

// Загрузить 10 примеров задач с сервера
export async function fetchSampleTasks() {
  const res = await fetch(`${API_URL}?_limit=10`); // Лимит 10 записей
  if (!res.ok) throw new Error("Ошибка сервера"); // Проверка статуса ответа
  return await res.json(); // Преобразуем в массив задач
}

// Создать новую задачу на сервере (POST-запрос)
export async function createTaskOnServer(text) {
    const res = await fetch(API_URL, {
      method: "POST", // Создание ресурса
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ 
        title: text,     // Текст задачи
        completed: false, // По умолчанию не выполнена
        userId: 1        // Тестовый ID пользователя
      }),
    });
    return await res.json(); // Возвращаем созданную задачу с сервера
}

// Обновить статус задачи на сервере (PATCH - частичное обновление)
export async function updateTaskOnServer(id, completed) {
    await fetch(`${API_URL}/${id}`, {
      method: "PATCH", // Обновление только переданных полей
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed }), // Отправляем только новый статус
    });
    // Не ждём ответ, так как результат не обрабатываем
}

// Удалить задачу с сервера
export async function deleteTaskOnServer(id) {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" }); // DELETE-запрос
  // Сервер вернёт пустой ответ, результат не нужен
}