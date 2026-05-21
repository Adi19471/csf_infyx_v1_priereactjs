import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
  },
  build: {
    chunkSizeWarningLimit: 1100,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react') || id.includes('node_modules/react-dom') || id.includes('node_modules/react-router-dom')) return 'react'
          if (id.includes('node_modules/primereact') || id.includes('node_modules/primeicons')) return 'prime'
          if (id.includes('node_modules/recharts')) return 'charts-recharts'
          if (id.includes('node_modules/apexcharts') || id.includes('node_modules/react-apexcharts')) return 'charts-apex'
          if (id.includes('node_modules/chart.js')) return 'charts-chartjs'
          if (id.includes('node_modules/xlsx') || id.includes('node_modules/jspdf') || id.includes('node_modules/jspdf-autotable') || id.includes('node_modules/file-saver')) return 'exports'
          if (id.includes('node_modules/zustand') || id.includes('node_modules/@tanstack/react-query') || id.includes('node_modules/axios')) return 'state'
          return undefined
        },
      },
    },
  },
})
