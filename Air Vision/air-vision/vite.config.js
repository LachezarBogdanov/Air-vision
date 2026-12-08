import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import process from 'node:process'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: Number(process.env.PORT),
    strictPort: true,
    allowedHosts: ['host.docker.internal', 'ad2a0aa9683ea46209bcec56374bf00d-773488970.eu-central-1.elb.amazonaws.com'],
  },
  ws: {
      protocol: 'ws', 
      host: 'ad2a0aa9683ea46209bcec56374bf00d-773488970.eu-central-1.elb.amazonaws.com',
      clientPort: 80
    }
})
