import { useState } from 'react';
// useState - хук для хранения данных, при изменении которых компонент перерисовывается.

import TaskForm from './TaskForm.jsx';
import TaskList from './TaskList.jsx';
// Дочерние компоненты: форма и список.

const INITIAL_TASKS = [
  { id: 1, text: 'Изучить React', done: false },
  { id: 2, text: 'Сделать Todo-приложение', done: false },
  { id: 3, text: 'Выпить кофе', done: true },
];
// Мок-данные: массив-константа с 3 задачами на старте.
// У каждой задачи есть уникальный id (для key и поиска), text и флаг done (выполнена или нет).
// Константа вынесена за компонент, чтобы не создаваться заново при каждой перерисовке.

export default function TaskPage() {
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  // Состояние списка задач. Начальное значение - мок-данные.
  // setTasks - единственный правильный способ изменить tasks.

  const addTask = (text) => {
  // Колбэк добавления задачи. Его вызовет форма, передав введённый текст.
    const newTask = { id: Date.now(), text, done: false };
    // Новая задача. Date.now() даёт уникальное число (миллисекунды) - простой id.
    setTasks([...tasks, newTask]);
    // Создаём НОВЫЙ массив: все старые задачи + новая.
    // Нельзя делать tasks.push(...) - React не заметит изменения мутируемого массива.
  };

  const toggleTask = (id) => {
  // Колбэк "Выполнено": переключает done у задачи с нужным id.
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
    // map возвращает новый массив: у нужной задачи копия с инвертированным done,
    // остальные остаются без изменений.
  };

  const deleteTask = (id) => {
  // Колбэк "Удалить".
    setTasks(tasks.filter((t) => t.id !== id));
    // filter оставляет все задачи, кроме той, чей id совпал, и возвращает новый массив.
  };

  const doneCount = tasks.filter((t) => t.done).length;
  // Считаем выполненные. Не храним в state: это вычисляемое значение, оно всегда актуально.

  return (
    <div>
      <h1>Мои задачи</h1>
      <TaskForm onAdd={addTask} />
      {/* Передаём форме колбэк вниз через props. Форма сообщит о новой задаче "наверх". */}
      <p className="counter">Всего: {tasks.length}, выполнено: {doneCount}</p>
      {/* Счётчик. tasks.length - всего задач, doneCount - выполненных. */}
      <TaskList tasks={tasks} onToggle={toggleTask} onDelete={deleteTask} />
      {/* Данные (tasks) идут вниз через props, события (onToggle, onDelete) идут вверх через колбэки. */}
    </div>
  );
}
