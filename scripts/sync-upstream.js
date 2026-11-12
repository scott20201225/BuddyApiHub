#!/usr/bin/env node
/**
 * Synchronize backend engine files from the clean local workbuddy2api-hub fork.
 * Usage:
 *   npm run sync:upstream
 *   node scripts/sync-upstream.js [/path/to/workbuddy2api-hub]
 */

const fs = require('fs');
const path = require('path');

const targetBackendDir = path.resolve(__dirname, '..', 'backend');
const defaultSourceDir = path.resolve(__dirname, '..', '..', 'workbuddy2api-hub');
const sourceDir = process.argv[2] ? path.resolve(process.argv[2]) : defaultSourceDir;

console.log(`[Sync] Source repository: ${sourceDir}`);
console.log(`[Sync] Target backend:    ${targetBackendDir}`);

if (!fs.existsSync(sourceDir)) {
  console.error(`[Error] Source directory not found: ${sourceDir}`);
  process.exit(1);
}

fs.mkdirSync(targetBackendDir, { recursive: true });

function copyFile(src, dest) {
  fs.copyFileSync(src, dest);
  console.log(`  ✓ ${path.basename(dest)}`);
}

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  const entries = fs.readdirSync(src, { withFileTypes: true });
  for (const entry of entries) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== '__pycache__' && entry.name !== '.git') {
        copyDir(s, d);
      }
    } else if (entry.isFile()) {
      fs.copyFileSync(s, d);
    }
  }
}

// 1. Copy all wb_*.py files
const files = fs.readdirSync(sourceDir);
let count = 0;
for (const file of files) {
  if (file.startsWith('wb_') && file.endsWith('.py')) {
    copyFile(path.join(sourceDir, file), path.join(targetBackendDir, file));
    count++;
  }
}

// 2. Copy dashboard.html and core scripts
for (const extra of ['dashboard.html', 'console_tail.py']) {
  const p = path.join(sourceDir, extra);
  if (fs.existsSync(p)) {
    copyFile(p, path.join(targetBackendDir, extra));
  }
}

// 3. Copy catalog and pricing
for (const dirName of ['catalog', 'pricing']) {
  const dirPath = path.join(sourceDir, dirName);
  if (fs.existsSync(dirPath)) {
    console.log(`  📁 Syncing ${dirName}/...`);
    copyDir(dirPath, path.join(targetBackendDir, dirName));
  }
}

console.log(`\n🎉 Upstream sync complete! Synced ${count} Python modules and assets.`);
