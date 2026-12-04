import react from '@vitejs/plugin-react'

import { defineConfig } from 'vite' // brings helpful Vite config functions into scope
import { react } from '@vitejs/plugin-react' // brings the React plugin into scope
import { tailwindcss } from '@tailwindcss/vite' // imports the Tailwind CSS plugin for Vite

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react()],
})
