import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { wifiSyncPlugin } from './wifiSyncPlugin.js'

// https://vitejs.dev/config/
export default defineConfig({
  base: './',
  plugins: [react(), wifiSyncPlugin()],
  server: {
    port: 3000,
    host: '0.0.0.0' // Expose on all network interfaces including Wi-Fi (10.193.61.39)
  }
})
