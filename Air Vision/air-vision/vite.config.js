import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'


// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  preview: {
    host: '0.0.0.0',
    allowedHosts: [
      'ad2a0aa9683ea46209bcec56374bf00d-773488970.eu-central-1.elb.amazonaws.com'
    ]
  }
})
