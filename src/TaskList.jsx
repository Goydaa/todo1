import TaskItem from './TaskItem.jsx';

export default function TaskList({ tasks, onToggle, onDelete }) {
// Получаем массив задач и два колбэка.
  return (
    <div className="task-list">
      {tasks.map((task) => (
        // Превращаем каждый элемент массива в компонент - список рендерится из массива.
        <TaskItem
          key={task.id}
          // key нужен React, чтобы отличать элементы списка при обновлении. Должен быть уникальным.
          task={task}
          // Передаём одну задачу вниз.
          onToggle={onToggle}
          onDelete={onDelete}
          // Пробрасываем колбэки дальше.
        />
      ))}
    </div>
  );
}
