// hariii-codes/fitgen1/FitGen1-73ccf665a1d33a5a18e92b5b761b82eb29281a47/vite.config.ts

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  
  // 🎯 NEW SERVER CONFIGURATION TO FORCE BINDING
  server: {
    host: '0.0.0.0', // Binds to all network interfaces
    port: 5173,     // Explicitly set the port
    // If you were to integrate the proxy via Vite, you would add a proxy rule here.
    // Since we are using a separate node server, this section is enough.
  }
});