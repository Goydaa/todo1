import React from 'react';
// Подключаем React (нужен для JSX).

import ReactDOM from 'react-dom/client';
// Библиотека, которая рисует React-компоненты в настоящем DOM браузера.

import { BrowserRouter } from 'react-router-dom';
// BrowserRouter включает маршрутизацию по адресу в строке браузера (/ и /about).

import App from './App.jsx';
// Главный компонент приложения.

import './index.css';
// Глобальные стили.

ReactDOM.createRoot(document.getElementById('root')).render(
// Находим <div id="root"> в index.html и делаем его корнем React-приложения.
  <BrowserRouter>
    {/* Оборачиваем App в роутер, чтобы Routes и Link работали внутри него. */}
    <App />
  </BrowserRouter>
);
