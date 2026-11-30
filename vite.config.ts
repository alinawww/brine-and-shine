/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import { reactCompilerPreset } from '@vitejs/plugin-react'
import { reactRouter } from '@react-router/dev/vite'
import babel from '@rolldown/plugin-babel'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    tailwindcss(),
    // The React Router plugin builds the app; vitest only needs plain TS.
    !process.env.VITEST && reactRouter(),
    babel({ presets: [reactCompilerPreset()] }),
  ],
  test: {
    // Playwright owns e2e/*.spec.ts
    include: ['src/**/*.test.ts'],
  },
})
