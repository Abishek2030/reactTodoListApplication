import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import federation from '@originjs/vite-plugin-federation'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    federation({
      name: 'remote-app',
      filename: 'remoteEntry.js',
      exposes: {
        './Calendar': './src/Components/Layout/Pages/Calendar/Calendar.tsx',
         './Contact':'./src/Components/Layout/Pages/Contact/Contact.tsx',
         './ToDoList': './src/Components/Layout/Pages/ToDo/ToDoList.tsx',
         './Gallery':'./src/Components/Layout/Pages/Images/Gallery.tsx',
      },
      shared: ['react', 'react-dom'],
    
    }),
  ],
  server: {
    port: 5001,             
  },
  build: {
    modulePreload: false,
    target: 'esnext',
    minify: false,
    cssCodeSplit: true,
  },
})
