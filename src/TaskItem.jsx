export default function TaskItem({ task, onToggle, onDelete }) {
// Один элемент списка. Состояния нет: компонент только показывает props и вызывает колбэки.
  return (
    <div className={`task-card ${task.done ? 'done' : ''}`}>
      {/* Карточка задачи. Если задача выполнена, добавляем класс "done" для зачёркивания. */}
      <span className="task-text">{task.text}</span>
      {/* Текст задачи. */}
      <div className="task-buttons">
        <button className="btn btn-success" onClick={() => onToggle(task.id)}>
          {/* Стрелочная функция нужна, чтобы вызвать onToggle именно при клике и с нужным id. */}
          Выполнено
        </button>
        <button className="btn btn-danger" onClick={() => onDelete(task.id)}>
          Удалить
        </button>
      </div>
    </div>
  );
}
