#!/usr/bin/env node
/**
 * Поднимает shell (dev:app) и все remote-модули (catalog, cart, checkout).
 * Тот же сценарий, что раньше был в package.json через concurrently.
 */
import { spawn } from 'node:child_process'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const commands = [
  'npm --prefix shell run dev:app',
  'npm --prefix catalog run dev:remote',
  'npm --prefix cart run dev:remote',
  'npm --prefix checkout run dev:remote',
]

const child = spawn('npx', ['concurrently', ...commands], {
  cwd: rootDir,
  stdio: 'inherit',
})
child.on('exit', (code) => process.exit(code ?? 0))
