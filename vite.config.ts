import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Served from https://<user>.github.io/dbms-exam-simulator/
export default defineConfig({
  base: '/dbms-exam-simulator/',
  plugins: [react()],
});
