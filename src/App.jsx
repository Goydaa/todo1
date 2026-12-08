import { Routes, Route, Link } from 'react-router-dom';
// Routes - контейнер маршрутов, Route - один маршрут, Link - ссылка без перезагрузки страницы.

import TaskPage from './TaskPage.jsx';
// Страница задач.

import AboutPage from './AboutPage.jsx';
// Страница "О приложении".

export default function App() {
// Корневой компонент: навигация сверху, под ней содержимое выбранной страницы.
  return (
    <div className="container">
      {/* Общий контейнер, ограничивает ширину и центрирует содержимое. */}
      <nav className="nav">
        {/* Блок навигации, виден на всех страницах. */}
        <Link to="/">Задачи</Link>
        {/* Ссылка на главную. Link меняет URL без перезагрузки страницы. */}
        <Link to="/about">О приложении</Link>
        {/* Ссылка на /about. */}
      </nav>

      <Routes>
        {/* Показывает ровно один Route - тот, чей path совпал с текущим URL. */}
        <Route path="/" element={<TaskPage />} />
        {/* Адрес "/" -> страница задач. */}
        <Route path="/about" element={<AboutPage />} />
        {/* Адрес "/about" -> страница "О приложении". */}
      </Routes>
    </div>
  );
}
