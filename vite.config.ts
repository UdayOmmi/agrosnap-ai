import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  define: {
    'process.env.API_KEY': JSON.stringify("AIzaSyAFRpjZ-T5JHVeVBX6KFXsOntOTkgxZ2ng")
  }
});