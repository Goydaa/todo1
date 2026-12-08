import { useState } from 'react';

export default function TaskForm({ onAdd }) {
// Получаем из props колбэк onAdd (деструктуризация объекта props).
  const [text, setText] = useState('');
  // Текст в поле ввода. Локальное состояние формы: странице оно не нужно.
  const [error, setError] = useState('');
  // Сообщение об ошибке. Пустая строка = ошибки нет.

  const handleSubmit = (e) => {
  // Обработчик отправки формы.
    e.preventDefault();
    // Отменяем стандартное поведение формы (перезагрузку страницы).

    if (text.trim() === '') {
    // trim убирает пробелы по краям, значит, строка из одних пробелов тоже считается пустой.
      setError('Введите текст задачи');
      // Показываем сообщение об ошибке.
      return;
      // Выходим: задачу не добавляем.
    }

    onAdd(text.trim());
    // Вызываем колбэк родителя и передаём текст - событие "идёт вверх".
    setText('');
    // Очищаем поле ввода.
    setError('');
    // Убираем ошибку, если она была.
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      {/* onSubmit срабатывает и по кнопке, и по Enter. */}
      <input
        type="text"
        value={text}
        // Controlled input: значение поля всегда берётся из state.
        onChange={(e) => setText(e.target.value)}
        // При каждом нажатии клавиши обновляем state.
        placeholder="Новая задача"
        // Подсказка внутри пустого поля.
      />
      <button type="submit" className="btn btn-primary">Добавить</button>
      {/* type="submit" запускает onSubmit формы. */}
      {error && <p className="error">{error}</p>}
      {/* Условный рендер: если error не пустая строка, показываем сообщение. */}
    </form>
  );
}
