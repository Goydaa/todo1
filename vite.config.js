import { defineConfig } from 'vite';
// defineConfig - помощник: даёт подсказки в редакторе при написании конфига.

import react from '@vitejs/plugin-react';
// Плагин Vite для React: понимает JSX и включает быструю перезагрузку при правках.

export default defineConfig({
  plugins: [react()],
  // Подключаем плагин React.
  server: { open: true },
  // При npm run dev браузер откроется сам - не нужно вводить адрес вручную.
});
