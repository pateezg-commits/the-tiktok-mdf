import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Ensure no 'esbuild' or 'jsx' overrides are here anymore
  // this fixes the issue after running npx run build command
})
