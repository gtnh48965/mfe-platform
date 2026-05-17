/// <reference types="vitest" />
import path from 'path'
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import federation from '@originjs/vite-plugin-federation'

export default defineConfig({
  resolve: {
    dedupe: ['react', 'react-dom'],
    alias:
      process.env.VITEST === 'true'
        ? {
            'catalog/RemoteApp': path.resolve(__dirname, 'src/__mocks__/catalogRemote.tsx'),
            'cart/RemoteApp': path.resolve(__dirname, 'src/__mocks__/cartRemote.tsx'),
            'checkout/RemoteApp': path.resolve(__dirname, 'src/__mocks__/checkoutRemote.tsx'),
          }
        : {},
  },
  plugins: [
    react(),
    ...(process.env.VITEST !== 'true'
      ? [
          federation({
            name: 'shell',
            remotes: {
              catalog: 'http://localhost:4171/assets/remoteEntry.js',
              cart: 'http://localhost:4172/assets/remoteEntry.js',
              checkout: 'http://localhost:4173/assets/remoteEntry.js',
            },
            shared: ['react', 'react-dom', 'zustand', '@mfe-practice/shared'],
          }),
        ]
      : []),
  ],
  server: {
    port: 4170,
    strictPort: true,
    fs: {
      allow: [path.resolve(__dirname, '..'), path.resolve(__dirname, '../shared')],
    },
  },
  preview: {
    port: 4270,
    strictPort: true,
  },
  build: {
    target: 'esnext',
  },
  test: {
    globals: true,
    environment: 'jsdom',
    env: { VITEST: 'true' },
    setupFiles: './src/setupTests.ts',
  },
})
