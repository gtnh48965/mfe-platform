/// <reference types="vitest" />
import path from 'path'
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import federation from '@originjs/vite-plugin-federation'

export default defineConfig({
  resolve: {
    dedupe: ['react', 'react-dom'],
    alias: {
      react: path.resolve(__dirname, 'node_modules/react'),
      'react-dom': path.resolve(__dirname, 'node_modules/react-dom'),
    },
  },
  plugins: [
    react(),
    federation({
      name: 'catalog',
      filename: 'remoteEntry.js',
      exposes: {
        './RemoteApp': './src/RemoteApp.tsx',
      },
      shared: ['react', 'react-dom', 'zustand', '@mfe-practice/shared'],
    }),
  ],
  server: {
    port: 4171,
    strictPort: true,
  },
  preview: {
    port: 4171,
    strictPort: true,
    cors: true,
  },
  build: {
    // During `vite build --watch`, avoid wiping dist on each rebuild — that briefly removes
    // remoteEntry.js and breaks the host's dynamic import (Failed to fetch).
    emptyOutDir: process.env.MFE_WATCH === '1' ? false : true,
    target: 'esnext',
    minify: false,
    cssCodeSplit: false,
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/setupTests.ts',
    server: {
      deps: {
        inline: [/@mfe-practice\/shared/, /zustand/],
      },
    },
  },
})
