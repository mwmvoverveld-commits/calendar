#!/usr/bin/env node

// Start server script that handles TypeScript imports
import { spawn } from 'child_process';

const serverProcess = spawn('npx', ['tsx', 'server/vite.js'], {
  stdio: 'inherit',
  env: { ...process.env, NODE_ENV: 'development' }
});

serverProcess.on('error', (err) => {
  console.error('Server failed to start:', err);
  process.exit(1);
});

process.on('SIGINT', () => {
  serverProcess.kill();
  process.exit(0);
});

process.on('SIGTERM', () => {
  serverProcess.kill();
  process.exit(0);
});