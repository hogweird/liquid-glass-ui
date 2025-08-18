/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    // e2e/ is playwright's
    include: ['src/**/*.test.ts'],
  },
})
